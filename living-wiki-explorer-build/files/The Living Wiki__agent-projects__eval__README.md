# agent-projects/eval — test-first promotion for agents

test-first promotion applies the same discipline as `~/bin/run-tests` to agent behavior: a new prompt, config, filter, or model variant only ships if it beats the current baseline on a fixed evaluation set.

## mechanism

### 1. eval set format

eval sets live in versioned JSON files (e.g. `agent-projects/innovator/eval/diogenes-findings-v1.json`):

```json
{
  "agent": "diogenes",
  "version": "1.0",
  "description": "fixed eval set for diogenes findings & false-positive suppression",
  "cases": [
    {
      "id": "case-id",
      "description": "what this case tests",
      "input": {
        "charon_log": "...",
        "seneca_log": "...",
        "files": {}
      },
      "expected_issues": [
        {
          "id": "issue-1",
          "project": "kronos",
          "keywords": ["KillMode", "control-group"],
          "weight": 1.0
        }
      ],
      "forbidden_false_positives": [
        {
          "id": "fp-1",
          "keywords": ["normal heartbeat"]
        }
      ],
      "allow_extra": false,
      "fp_penalty": 0.5
    }
  ]
}
```

- **fixed baseline:** eval cases are never edited to fit a candidate. new failure modes append new cases (or bump the eval set version).
- **negative / quiet cases:** cases with `"expected_issues": []` and `"allow_extra": false` test false-positive suppression (a quiet system should produce `findings: []`, scoring `1.0` for silence and `0.0` if it invents noise).

### 2. scoring

each agent has a deterministic rubric scorer returning `[0.0, 1.0]` per case plus structured breakdown (`hits`, `misses`, `false_positives`):

- **diogenes findings (`score_diogenes_case`):**
  - for each `expected_issue`, checks whether any emitted finding matches the `project` (when specified) and all required `keywords` (case-insensitive substring match). weighted recall = `matched_weight / total_expected_weight`.
  - for `expected_issues == []`: base score is `1.0` if `findings == []`, else `0.0`.
  - false-positive penalty: each finding matching `forbidden_false_positives`, or any unmatched finding when `allow_extra` is `false`, subtracts `fp_penalty` (default `0.5` per false positive, clamped at `0.0`).
- **the mirror (markus calibration):** score calibration prompts against persona/invariant rubrics rather than eyeballing.
- **markus code output:** `~/bin/run-tests` pass/fail + diff review checklist.
- **diogenes file-picking filter:** annotate-don't-filter logs `listed` vs `picked` files to `~/.cache/diogenes-picks.jsonl`; a hard filter is only promoted when its ranking beats the LLM's own selection on recorded passes.

### 3. promotion threshold

paired comparison across all `N` independent cases in the eval set:

1. on each case `i`, compare `candidate_score[i]` vs `baseline_score[i]`:
   - `candidate > baseline` -> candidate win
   - `candidate < baseline` -> candidate loss
   - `candidate == baseline` -> tie (excluded from decisive `n_decisive` by default, or split `0.5` if configured)
2. compute the **Wilson score confidence interval lower bound** (95% CI, `z = 1.96`) on the candidate win rate `p_hat = wins / n_decisive`:
   ```
   lower = (p_hat + z^2/(2n) - z * sqrt((p_hat*(1 - p_hat) + z^2/(4n)) / n)) / (1 + z^2/n)
   ```
3. **promote iff:**
   - `n_decisive >= min_decisive` (default `5` for small fixed suites, configurable)
   - `wilson_lower_bound > 0.50`
   - `mean_candidate_score >= mean_baseline_score`

why Wilson lower bound > 0.50: on small sample sizes, noisy 6/10 wins have a lower bound below 0.50 and get rejected; only consistent, statistically defensible improvements promote.

### 4. where it runs

- **manual / pre-promotion CLI:** `python3 agent-projects/eval/agent_eval.py --eval <eval.json> --baseline <baseline-outputs.json> --candidate <candidate-outputs.json>` (or via Python API in tests).
- **pytest harness:** `~/bin/run-tests eval` and `~/bin/run-tests innovator` verify the scoring engine and fixed eval regressions.
- **queue / kronos:** prompt or config changes to `diogenes`, `seneca`, `charon`, or `markus` attach the eval comparison summary in the queue item's `## updates` before promoting.

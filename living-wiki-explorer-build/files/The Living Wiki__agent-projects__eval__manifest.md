# manifest — agent-projects/eval

- **reads:** eval set JSON files (e.g. `agent-projects/innovator/eval/*.json`), baseline/candidate output JSON payloads
- **writes:** stdout JSON/text promotion reports (read-only on eval sets)
- **provides:** `agent_eval.py` (`wilson_lower_bound`, `score_diogenes_case`, `evaluate_outputs`, `compare_variants`)
- **needs:** Python 3 stdlib (`math`, `json`, `argparse`)
- **tests:** `~/bin/run-tests eval`

# manifest — agent-projects/agy-router

- **reads:** caller identity, prompt, workspace `--add-dir` list
- **writes:** none directly (delegates to `agy` under caller's enforced mode)
- **provides:** permission-enforcing `agy` invocation chokepoint (`janus.py`, `~/bin/agy-router`, `invoke_agy`)
- **needs:** `agy` CLI
- **tests:** `~/bin/run-tests agy-router`

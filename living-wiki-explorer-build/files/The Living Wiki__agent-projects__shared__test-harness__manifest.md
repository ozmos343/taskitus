# manifest — agent-projects/shared/test-harness

- **reads:** `agent-projects/*/test/`
- **writes:** stdout/stderr pytest summary
- **provides:** `~/bin/run-tests` shared pytest runner
- **needs:** `pytest` (`python3 -m pytest`)
- **entry point:** `~/bin/run-tests` (`~/miscellanea/bin/run-tests`)

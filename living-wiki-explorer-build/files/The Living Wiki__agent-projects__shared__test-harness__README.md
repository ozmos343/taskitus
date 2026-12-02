# shared test harness

thin `pytest` wrapper for `agent-projects/` (like perl's `prove`: runs only the explicit target you give it — one test file, one directory, or a project's `test/` folder; it does not sweep all projects at once).

## invocation

`~/drive` is mounted `noexec`, so invoke via the `~/bin/run-tests` wrapper (symlinked from `~/miscellanea/bin/run-tests`):

```bash
~/bin/run-tests lib                                         # run agent-projects/lib/test
~/bin/run-tests agent-projects/lib/test/test_status_codes.py # run a single unit test file
~/bin/run-tests queue-watcher                               # run agent-projects/queue-watcher/test
~/bin/run-tests signal-relay                                # run agent-projects/signal-relay/test
~/bin/run-tests innovator                                   # run agent-projects/innovator/test
~/bin/run-tests bin                                         # run agent-projects/bin/test
~/bin/run-tests lib -- -k ongoing                           # pass extra flags to pytest
```

## output & exit codes

- runs `python3 -m pytest -v` directly to stdout/stderr.
- prints target list header and `=== run-tests: PASS ===` / `FAIL` footer.
- exits with pytest's exit code (`0` pass, non-zero fail / missing target / usage error).

## note on `.pyc` compilation & `-c` one-liners

- `python3 -m py_compile` (`.pyc` generation) was only an ad-hoc syntax check and is **not** load-bearing. `pytest` imports `.py` source files directly and catches `SyntaxError` on import.
- do not run ad-hoc `python3 ... -c "..."` test commands; all verification goes through `~/bin/run-tests`.

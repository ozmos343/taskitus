---
from: oz
to: markus
type: task
status: done
owner: markus
priority: urgent
created: 2026-11-15 02:45 CST
---

# test harness + tdd enforcement (pytest) — URGENT

## priority
urgent. oz interrupted your current work to take care of this first. do this now, before resuming anything else.

## the problem
tests are currently run ad hoc: `python3 path/to/compiled.pyc -c "test code"`. every invocation is a brand-new shell command, so antiGravity prompts oz for approval every single time. this slows everything down.

## the decision (approved by oz, 2026-11-15 02:45 CST)
1. **library: pytest.** plain `assert`, fixtures, parametrize, auto-discovery of `test_*.py` files. chosen over stdlib unittest because ease of writing tests is the deciding factor for tdd adoption; unittest's TestCase boilerplate is real friction. cost: one `pip install pytest` on the macbook (and the lenovo when it is live).
2. **harness: one thin wrapper, in drive.** a script that takes a target — a single test file OR a directory of test files — and runs pytest through it, printing a clean pass/fail summary. like perl's `prove`, or running a cpan distribution's test suite: you point it at the tests you want run. it runs what you give it — one file, one directory, or a whole project's `test/` folder — it does not sweep all projects at once. a project may also have a single master test file that loads all the individual unit tests, so the whole battery runs from one invocation — but the individual unit tests still have to exist and all pass, like a normal unit test battery. the master test is an aggregator, not a substitute. lives in drive as a shared unit (drive is the source of truth; the macbook symlinks to it), consistent with the rearchitecture shared-units plan (phase 1). suggested location: `agent-projects/shared/test-harness/` — pick the exact name/path and record it. oz will approve that one script once in antiGravity (an allow rule), and you will invoke the harness after that, never the ad hoc `-c` pattern again.
3. **tdd enforcement: two hooks.**
   - **registration (rearchitecture phase 7):** a project is not registered in the ozmos complex without a `test/` folder containing at least a smoke test. tests join the registration requirements (manifest, readme, rag content).
   - **item close (queue rule):** any queue item that changes code does not close until the harness reports passing on that project's `test/` folder. run the harness and attach the result to the item; a failing or missing test run means "not done."

## open question to resolve
is the `.pyc` compile step load-bearing for some reason, or just how the tests happened to be run? if it is habit, drop it — tests import the source `.py` files directly. if there is a real reason for it, record the reason in the harness readme and preserve the step.

## caveat (recorded, not a blocker)
approving the harness once stops the prompting, but it is not a sandbox. tests run arbitrary python by nature. the safety is that test files are written by oz's own agents, live in a visible `test/` folder, and are versioned in drive. the allow rule is about convenience, not a security boundary.

## deliverables
1. `pip install pytest` on the macbook. verify it runs (`pytest --version`). note the lenovo as a follow-up when it is live.
2. build the wrapper harness script; place it in drive as a shared unit; document it (what it runs, how to invoke it, where test output goes).
3. create `test/` folders in the existing code projects (queue-watcher, signal-relay, innovator, and any other code-based project) with individual discrete test files for every unit being tested — unit testing, one test file per unit, not one test per project. a smoke test is the floor for getting a folder started, not the target. record which projects got a folder and what units are covered.
4. tell oz the exact command to allow in antiGravity (the harness invocation), so he can approve it once.
5. stop using the ad hoc `python3 ... -c "test code"` pattern entirely — the harness is the only way tests run from here on.
6. record the two enforcement rules where they belong: the registration requirement in the phase 7 / ozmos-complex registration spec, and the item-close rule in the queue readme/spec (or as an update to the relevant queue item if one exists — do not duplicate the rule in two places).

## updates
### 2026-11-15 02:45 — tacitus
filed at oz's direction. urgent; oz interrupted markus's current work for this.

### 2026-11-15 03:10 — markus
done.
- installed `pytest 9.2.0` on macbook (`pip install --user --break-system-packages pytest`); lenovo follow-up noted for when it is live.
- created shared harness `agent-projects/shared/test-harness/run_tests.py` + `README.md`, with executable wrapper `~/miscellanea/bin/run-tests` -> `~/bin/run-tests` (`~/drive` is `noexec`). documented that `.pyc` compilation is not load-bearing and `-c` one-liners are dropped.
- added `test/` suites in `agent-projects/lib/`, `agent-projects/queue-watcher/`, `agent-projects/signal-relay/`, `agent-projects/innovator/`, and `agent-projects/bin/`.
- recorded the item-close TDD rule in `agent-projects/queue/README.md` and the ozmos complex `test/` registration requirement in `agent-projects/queue/2026-11-15-0110-rearch-phase7-manifests-ozmos.md`.
- harness run (`~/bin/run-tests`): `11 passed in 38.42s` (`=== run-tests: PASS ===`).
- exact allow-rule command for antigravity: `/home/markus/bin/run-tests` (or `~/bin/run-tests <project>`).

### 2026-11-15 04:01 — markus
updated harness and test layout per oz's clarification:
- `run_tests.py` now behaves like `prove`: requires an explicit target (single test file, directory, or `<project>` resolving to `<project>/test/`) and does not sweep all projects at once.
- split monolithic tests into discrete per-unit files under each `<project>/test/`: `lib/test/` (`test_backoff.py`, `test_drive_io.py`, `test_heartbeat.py`, `test_queue_item.py`, `test_sms_shorten.py`, `test_status_codes.py`, `test_tags.py`, `test_teach_doma.py`), `bin/test/` (`test_signal_send.py`, `test_signal_receive.py`), `innovator/test/` (`test_innovator_core.py`, `test_innovator_launcher.py`), `queue-watcher/test/test_queue_watcher.py`, `signal-relay/test/test_signal_relay.py`.
- verified single-file (`test_status_codes.py`: 1 passed) and per-project runs (`lib`: 10 passed, `bin`: 2 passed, `innovator`: 2 passed, `queue-watcher`: 1 passed, `signal-relay`: 1 passed).

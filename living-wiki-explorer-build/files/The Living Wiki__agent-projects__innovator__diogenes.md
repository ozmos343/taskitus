# innovator — innovator

observed problems and improvement ideas for `~/miscellanea/bin/innovator.py`, `innovator-launcher.py`, and `agent-projects/innovator/`. record-only; no designs or implementations.

## observations

- **2026-11-15 — `innovator.py` persists log offsets before `agy` succeeds:**
  - observed in `~/miscellanea/bin/innovator.py` (`run_pass`, lines 213–250): `read_new_log_tail()` updates `signal_log_offset` and `watcher_log_offset` in `state`, and `save_json(STATE_PATH, state)` writes them (along with `last_run_epoch`) *before* `subprocess.run(["timeout", ..., "agy", ...])`.
  - effect: if `agy` fails or times out (`rc != 0`), those new `signal-relay.log` and `queue-watcher.log` lines are never re-inspected on the next pass.
  - proposed rule: persist `signal_log_offset` and `watcher_log_offset` only after `agy` exits with `returncode == 0`.

- **2026-11-15 — `innovator.py` heartbeat reports `+ notified` even if `send_for_oz_signal()` fails:**
  - observed in `~/miscellanea/bin/innovator.py` (`run_pass`, lines 289–301): `update_heartbeat(now, "ok" + (" + notified" if notify_msg and cfg["notify"] else " (quiet)"))` checks `notify_msg and cfg["notify"]` rather than whether `send_for_oz_signal(payload)` returned `True`.
  - effect: if `signal-cli send` times out (60s) or fails, `agent-projects/innovator/index.md` still records `ok + notified` even though oz was never notified.
  - proposed rule: set the heartbeat suffix from the actual `send_for_oz_signal()` result (e.g. `ok + notified` vs `ok (notify failed)`).
## 2026-11-16
- **2026-11-16 — `diogenes` step 1 read all-NUL bytes from `2026-11-16-0122-queue-refactor-tickets-comms-pool.md` during concurrent watcher write (`07:31`):**
  - observed in the `2026-11-16 07:31` `diogenes` payload (`REQUESTED FILE CONTENTS` for `agent-projects/queue/2026-11-16-0122-queue-refactor-tickets-comms-pool.md` contained only `\u0000` bytes while `seneca`/`markus` was updating the file at `07:30`–`07:32`, even though the file on disk was intact immediately afterward).
  - effect: `diogenes` step 2 receives corrupted NUL content when a read overlaps a write on the `drive/` mount.
  - proposed rule: have the `diogenes` file-loader check for all-NUL (`\x00`) content and briefly retry the read before passing `REQUESTED FILE CONTENTS` to step 2.

## 2026-11-20
- **2026-11-20 — `diogenes` retries every 5m without backoff on `rc=1` auth timeouts and `rc=3` 429 quota errors:**
  - observed in `agent-projects/logs/diogenes.log` and `agent-projects/logs/kronos.log`: `diogenes step1 failed (rc=1): error: authentication failed or timed out` repeated 23 consecutive times on `2026-11-19` (`11:53:04`–`16:13:02`), following 49 consecutive `rc=3` (`RESOURCE_EXHAUSTED (code 429)`) failures on `2026-11-16` (`18:27:05`–`22:47:04`). `kronos` continued dispatching `diogenes.py` every 5 minutes throughout, occasionally colliding with the lock (`skip diogenes: previous run still holding lock` on `2026-11-18 13:31`–`13:51` and `2026-11-19 14:46`, `15:26`).
  - proposed rule: add cooldown/backoff in `diogenes.py` (or `kronos` dispatch) on consecutive `rc=1` auth/timeout and `rc=3` quota failures so it does not hammer `agy` every 5 minutes during an outage.


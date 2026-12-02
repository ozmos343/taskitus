---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 5 — innovator finished on the new primitives

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 5. depends on phases 1–4. this completes the 2323 innovator redesign, built on the new primitives instead of the old code.

**what:** build the standalone `innovator.py` + 1-min launcher (the launcher reads config each tick — interval, paused, last run — and only starts the headless AntiGravity session when enough time has passed and it's not paused; otherwise it exits without starting anything). the innovator reads items through the `queue-item` library, texts oz through the relay (which routes `[for oz]`), writes its heartbeat through the `heartbeat` helper, and reads its config/instructions/inbox through `drive-io`. the interpreter (watcher, phase 4) routes `[innovator]` messages through its table and confirms back to oz (default-yes). remove `run_innovator_pass` / `read_new_log_tail` from `queue-watcher.py` if they're still in the live copy, and syntax-check the file after removal (that check is still outstanding from the 1629 follow-ups).

**files:** `innovator.py`, the launcher script, `agent-projects/innovator/config.md` / `instructions.md` / `inbox.md` / `feedback.md` (these four already exist), plus the interpreter rows in the watcher's table.
**note:** the file structure (config/inbox/instructions/feedback) already exists in drive as of nov 14 23:44, but the standalone loop had not run yet and no `innovator.py` was visible — verify before assuming.
**test:** the launcher starts the innovator only when the interval has elapsed and it's not paused; the innovator reads a log, finds a new idea, logs it to `agent-projects/innovator/<project>.md`, updates the heartbeat, and texts oz only when it found something new; `queue-watcher.py` passes a syntax check after the removal.

## updates

### 2026-11-15 02:41 — markus
claimed — building `heartbeat.py` and `drive_io.py` in `agent-projects/lib/`, and updating `innovator.py` to use `drive_io`, `heartbeat`, and `~/bin/signal-send`.

### 2026-11-15 03:16 — markus
done.
- wired `innovator.py` (`read_text_or` -> `drive_io.read_text`, `send_for_oz_signal` -> `~/bin/signal-send`, `update_heartbeat` -> `heartbeat.update_heartbeat`).
- verified `queue-watcher.py` no longer has `run_innovator_pass` (`read_new_log_tail` remains for `process_innovator_inbox`).
- harness run (`~/bin/run-tests innovator queue-watcher`): `3 passed in 58.76s` (`=== run-tests: PASS ===`).

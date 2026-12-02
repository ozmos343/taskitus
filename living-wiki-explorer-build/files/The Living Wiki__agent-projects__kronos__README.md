# kronos — unified 1-minute scheduler

`kronos` is the single clock for all recurring time-gated elements (`signal-relay`, `seneca` / watcher, `diogenes` / innovator). workers own no timing logic; they do their job when invoked.

## design choices

- **single registry (`schedules.md`):** all recurring elements live in one markdown table (`element`, `interval_min`, `offset_min`, `paused`, `command`) at `agent-projects/kronos/schedules.md`.
- **runtime `last_run` state in `~/.cache/kronos-state.json`:** keeps 1-minute state writes off Google Drive so Drive stays quiet.
- **on-change + hourly drive heartbeat (`heartbeat.md`):** writes to `agent-projects/kronos/heartbeat.md` via `heartbeat.py` only when status changes (flock skip, dispatch error, or recovery to `ok`) and once per hour with an hourly summary (`ticks`, `dispatches`, `skips`, `errors`).
- **deterministic due check:** on each 1-minute tick (`now_minute = int(now_epoch // 60)`), an unpaused element is due iff `(now_minute % interval_min) == (offset_min % interval_min)` and `last_run_epoch // 60 != now_minute`.
- **non-blocking dispatch with per-element flock:** due elements are launched via `subprocess.Popen` with a non-blocking `flock` held for the child's lifetime so overlapping ticks skip cleanly without blocking other elements.

## systemd unit & migrations

- executable wrapper: `~/miscellanea/bin/kronos` -> `~/bin/kronos` (`~/drive` is `noexec`).
- single timer: `~/.config/systemd/user/kronos.timer` (`OnCalendar=*:*:00`, `AccuracySec=1s`) -> `kronos.service`.
- migrated onto kronos:
  - `signal-relay` (`interval_min: 1`, `offset_min: 0`)
  - `seneca` (`interval_min: 5`, `offset_min: 0`)
  - `diogenes` (`interval_min: 60`, `offset_min: 1`)

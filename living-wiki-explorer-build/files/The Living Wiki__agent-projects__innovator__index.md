# diogenes — standing hourly research log

standalone hourly research loop (`diogenes.py` via `kronos`).

last pass: 2026-11-21 19:51 (ok (quiet))

## control & feedback files
- [config.md](config.md) — `interval`, `focus`, `notify`, `paused`
- [instructions.md](instructions.md) — free-form standing guidance
- [inbox.md](inbox.md) — append-only raw `[innovator]` feedback from oz
- [feedback.md](feedback.md) — ratings & watcher interpretation audit log

## rules
- **read-only on all sources:** reads `signal-relay.log`, `queue-watcher.log`, `agent-projects/queue/watcher-log/`, `agent-projects/queue/`, and `agent-projects/` library material without ever modifying any of them.
- **record only:** logs newly observed problems or improvement ideas. does not design, propose, or implement changes to any running system.
- **one running file per project considered:** `<project-slug>.md` in this folder.
- **deduplicate before appending:** always read the relevant `<project-slug>.md` before appending so the same problem or idea is never recorded twice.

## project files

| project | file | last updated |
| --- | --- | --- |
| diogenes | [diogenes.md](diogenes.md) | 2026-11-15 |
| interop | [interop.md](interop.md) | 2026-11-15 |
| queue | [queue.md](queue.md) | 2026-11-15 |

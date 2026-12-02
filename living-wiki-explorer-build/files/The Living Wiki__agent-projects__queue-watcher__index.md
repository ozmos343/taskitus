# queue-watcher — index

unattended 5-minute queue poller using `agy --mode auto -p`.

## files
- `queue-watcher.sh` (installed at `~/bin/queue-watcher.sh`) — pre-checks `agent-projects/queue/` for open items addressed to `markus`, `antigravity`, or `all` (or stale `in-progress` >1h), then invokes `agy -p` if work is found. logs to `~/.cache/queue-watcher.log`.
- `queue-watcher.service` / `queue-watcher.timer` (installed in `~/.config/systemd/user/`, enabled) — polls every 5 minutes (`OnUnitActiveSec=5min`, `Persistent=true`).

## status
- status: active
- last updated: 2026-11-12

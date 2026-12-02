# manifest — agent-projects/kronos

- **reads:** `agent-projects/kronos/schedules.md`, `~/.cache/kronos-state.json`
- **writes:** `~/.cache/chronos-state.json` -> `~/.cache/kronos-state.json`, `~/.cache/kronos.log`, `~/.cache/kronos-locks/*.lock`, `agent-projects/kronos/heartbeat.md` (on-change + hourly)
- **provides:** unified 1-minute deterministic scheduler (`~/bin/kronos`)
- **needs:** `systemd --user` (`kronos.timer` / `kronos.service`)
- **tests:** `~/bin/run-tests kronos`

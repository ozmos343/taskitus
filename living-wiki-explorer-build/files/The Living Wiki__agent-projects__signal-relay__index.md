# signal-relay — index

bidirectional bridge between oz's Signal group (with doma ai for SMS relay) and `agent-projects/queue/`.

## files
- `signal-relay.py` (installed at `~/bin/signal-relay.py`) — polls `signal-cli receive` for `queue:` messages (ignoring its own outbound posts) and posts new queue items/`## updates` to the Signal group using `~/.config/signal-relay/seen.json`. logs to `~/.cache/signal-relay.log`.
- `link-signal.sh` (installed at `~/bin/link-signal.sh`) — one-time helper to link `signal-cli` (`~/.local/bin/signal-cli` v0.14.10) to oz's existing Signal account via QR code and write `~/.config/signal-relay/config.json` (local only, never synced).
- `signal-relay.service` / `signal-relay.timer` (installed in `~/.config/systemd/user/`, enabled) — polls every 5 minutes. exits cleanly until `config.json` is populated.

## status
- status: staged (awaiting one-time `~/bin/link-signal.sh` QR scan by oz on wifi)
- last updated: 2026-11-12

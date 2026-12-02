# interop — lenovo / arch handoff

handoff surface for running markus tasks, the queue watcher, and the signal relay on the lenovo (arch or antigravity). all files here are **copies** from the macbook; the macbook setup remains active as-is.

## 1. copied scripts (`bin/`)

| file | source on macbook | purpose |
| --- | --- | --- |
| `bin/queue-watcher.py` | `/home/markus/miscellanea/bin/queue-watcher.py` (symlinked from `~/bin/queue-watcher.py`) | 5-min unattended queue watcher (`markus-watcher`): claims open/eligible items, runs `agy --add-dir ... -p`, writes 6-field journal + triage, sets `status: stalled` + `reason_code` + full `reason` on blocks/errors with exponential backoff |
| `bin/queue-watcher.sh` | `/home/markus/miscellanea/bin/queue-watcher.sh` (symlinked from `~/bin/queue-watcher.sh`) | shell wrapper invoked by `queue-watcher.service` |
| `bin/signal-relay.py` | `/home/markus/miscellanea/bin/signal-relay.py` (symlinked from `~/bin/signal-relay.py`) | 1-min bidirectional signal <-> queue bridge with provenance (`[from oz]` / `[doma]`), `cmd: add`, `queue list`, `[to doma from <agent>]`, discourse log (`discourse-YYYY-MM-DD.md`), and tightened auto-go guard |
| `bin/link-signal.sh` | `/home/markus/miscellanea/bin/link-signal.sh` (symlinked from `~/bin/link-signal.sh`) | helper to link `signal-cli` as a secondary device |
| `bin/setup-drive-mount.sh` | `/home/markus/miscellanea/bin/setup-drive-mount.sh` (symlinked from `~/bin/setup-drive-mount.sh`) | helper to mount google drive at `~/drive` via `rclone` |

### recommended layout on lenovo
1. keep editable scripts in `~/miscellanea/bin/` (tracked by git in `~/miscellanea`, **no** `.git` inside `~/drive`).
2. keep `~/bin/` as symlinks pointing to `~/miscellanea/bin/*`.

## 2. copied systemd user units (`systemd/`)

source on macbook: `~/.config/systemd/user/`

- `systemd/queue-watcher.service` + `systemd/queue-watcher.timer` — runs `queue-watcher` every 5 minutes.
- `systemd/signal-relay.service` + `systemd/signal-relay.timer` — runs `signal-relay` every 1 minute.
- `systemd/rclone-drive.service` — mounts google drive at `~/drive`.

install on arch/lenovo:
```bash
mkdir -p ~/.config/systemd/user
cp systemd/*.service systemd/*.timer ~/.config/systemd/user/
systemctl --user daemon-reload
systemctl --user enable --now rclone-drive.service queue-watcher.timer signal-relay.timer
loginctl enable-linger "$USER"
```

## 3. already in drive (not duplicated)

- **agent profiles:** `agent-projects/agents/` (`index.md`, `markus.md`, `tacitus.md`, `gemini.md`)
- **persona & assessment canon:** `agent-projects/assessment/` (`MARKUS_SYSTEM_SPEC.md`, `ALIGNMENT.md`, `markus.py`, `CHARACTEROGRAPHY.md`, `CLAIMS.md`, `EVIDENCE.md`, etc.)
- **queue protocol:** `agent-projects/queue/README.md` and `agent-projects/queue/index.md`

## 4. antigravity `settings.json` (manual step — not copied)

> **note:** `~/.gemini/antigravity-cli/settings.json` on the macbook is protected by the hardcoded system boundary rule and could not be read or copied verbatim.

on the lenovo (`~/.gemini/antigravity-cli/settings.json`), configure:
- **`trustedWorkspaces`:** add `~/drive/RAG/The Living Wiki`, `~/miscellanea`, and `~/bin` (matching the `--add-dir` flags in `queue-watcher.py`).
- **`permissions.allow`:** allow `read_file` / `write_file` / `edit_file` on `~/drive/RAG/The Living Wiki/**`, `~/miscellanea/**`, and `~/bin/**` so headless `agy -p` runs do not auto-deny Drive reads/writes.
- restart `agy` after editing `settings.json`.

## 5. secrets & machine-specific setup (supply on lenovo)

no secrets were copied. supply these locally on the lenovo:
1. **`rclone` auth:** run `rclone config` (or `setup-drive-mount.sh`) to authenticate your google drive remote for `~/drive`.
2. **signal relay (`~/.config/signal-relay/config.json`):** only needed if the lenovo runs `signal-relay.py` (don't run two relays on the same account/group simultaneously unless intended). format:
   ```json
   {
     "account": "+1XXXXXXXXXX",
     "group_id": "<signal-group-id>"
   }
   ```
   plus `signal-cli` linked via `link-signal.sh`.
3. **API keys / auth:** authenticate `agy` on the lenovo (and supply `GEMINI_API_KEY` if running `markus.py` / HuggingFace scripts).

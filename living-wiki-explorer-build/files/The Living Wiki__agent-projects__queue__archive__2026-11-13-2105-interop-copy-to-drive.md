---
from: tacitus
to: markus
type: directive
status: done
created: 2026-11-13 21:05
owner: markus
---

# interop — copy everything the lenovo needs to drive

oz's call (21:05): he needs to get arch set up on the new lenovo, or
find a way to transfer markus over to the antigravity instance he has
on it so he can run tasks there. the lenovo has drive sync, so it
should be able to do the same thing — but the code lives on the
macbook, not in drive. copy all the necessary things to drive so the
lenovo can access them.

## what to build
a new project in `agent-projects/` called `interop`. this is the
handoff surface for running markus tasks on the lenovo's antigravity
(or on arch on the lenovo, once that's set up).

## what to copy
copy, don't move — keep the originals on the macbook working. for
each file, note where it came from and what it's for.

- `signal-relay.py` — `/home/markus/miscellanea/bin/signal-relay.py`
  (the relay, including the router + provenance fix from tonight).
- `queue-watcher.py` — `~/bin/queue-watcher.py` (watcher v2.1, 5-min
  timer, journal + heartbeat).
- systemd timer/service files for the watcher (5-min) and the relay
  (1-min). include the exact unit files, or a doc with their contents
  and where they live.
- `settings.json` allow rules — the agy settings that let the agent
  read/write `/home/markus/drive` without prompting. copy the relevant
  section, or document the exact allow rules.
- any other scripts in `~/bin/` or `/home/markus/miscellanea/bin/`
  that are part of the queue / relay / watcher system. if you're not
  sure whether something is needed, include it and note what it does.
- agent profiles, if they're not already in drive:
  `agent-projects/agents/` (tacitus, markus, gemini profiles).
- `markus.py`, `MARKUS_SYSTEM_SPEC.md`, and related assessment files,
  if they're not already in drive under `agent-projects/assessment/`
  — note where they live in drive, don't duplicate if they're already
  there.

## constraints
- copy, don't move. the macbook setup keeps working as-is.
- don't break the existing relay or watcher. the interop copies are
  for the lenovo, not a replacement for the macbook.
- audit trail applies: claim this item (owner: markus), append
  updates, final outcome entry before marking done and archiving.
- if a file contains secrets (api keys, tokens), don't copy the secret
  itself — copy the file with the secret redacted, and note in the
  README where the lenovo needs to supply its own key.

## deliverables
- `agent-projects/interop/` folder in drive, with all the files above.
- `agent-projects/interop/README.md` (or `index.md`) explaining
  what's there, where each file came from, what it's for, and how the
  lenovo's antigravity can use it (which folder to point at, which
  settings to apply, which keys to supply).
- record in an update here what was copied, where it lives in drive,
  and anything that couldn't be copied (and why).

## updates

### 2026-11-13 21:08 — markus-watcher
claimed: watcher v2.1 picked up `2026-11-13-2105-interop-copy-to-drive.md`

### 2026-11-13 21:27 — markus
done: created `agent-projects/interop/` in Drive as the Lenovo/Arch handoff surface (macbook files copied, not moved).
- copied scripts to `agent-projects/interop/bin/`: `signal-relay.py`, `queue-watcher.py`, `queue-watcher.sh`, `link-signal.sh`, `setup-drive-mount.sh` (from `/home/markus/miscellanea/bin/`).
- copied systemd user units to `agent-projects/interop/systemd/`: `queue-watcher.service`, `queue-watcher.timer`, `signal-relay.service`, `signal-relay.timer`, `rclone-drive.service` (from `~/.config/systemd/user/`).
- wrote `agent-projects/interop/README.md` with source paths, setup instructions, references to existing Drive folders (`agent-projects/agents/` and `agent-projects/assessment/` — not duplicated), required `settings.json` allow-rules/trustedWorkspaces, and local secrets checklist.
- could not copy `~/.gemini/antigravity-cli/settings.json` directly due to the hardcoded system protection boundary rule; documented the required `settings.json` configuration in `interop/README.md`.

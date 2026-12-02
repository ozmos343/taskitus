---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 2 — signal as a unix pipe

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 2 and §3a. depends on phase 1.

**what:** build the signal pipe wrapper — two commands only, a thin wrapper (~100 lines) over signal-cli:
- `signal-send --group <id> --text <text>` (or text on stdin). sends a string. knows nothing about queue, doma, `[for oz]`, or any prefix.
- `signal-receive --group <id>`. prints new messages as JSON lines `{"ts","sender","text"}`. owns its cursor under `~/.cache/signal-pipe/`. no classification, routing, dedupe, or reply.
auth lives in the tool's own config on the laptop. explicitly NO auto-go, handshake, `[for oz]` handling, queue parsing, or prefix matching in the pipe — all of that belongs to the caller (the relay). the relay calls the pipe instead of signal-cli directly. transport only, routing unchanged. per oz's decision 00:52 nov 15, the pipe is open: anything that can call the script can send (no gate).

**files:** `signal-send`, `signal-receive` (in the drive agent-projects directory, symlinked to the macbook for binaries per oz's setup); `signal-relay.py` (call the pipe instead of signal-cli).
**test:** send a message through the pipe and confirm it arrives in the group; receive prints new messages as JSON lines with the cursor advancing; the relay's behavior is unchanged (it still routes, the pipe only transports).

## updates

### 2026-11-15 01:49 — markus
claimed — building `agent-projects/bin/signal-send` and `agent-projects/bin/signal-receive` (symlinked to `~/bin/`) and switching `signal-relay.py` to use them.

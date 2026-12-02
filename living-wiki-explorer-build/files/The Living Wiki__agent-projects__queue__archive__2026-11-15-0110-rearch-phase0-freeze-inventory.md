---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 0 — freeze + inventory

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md` (289 lines, all 8 open questions answered). this item is phase 0 of that roadmap. read the roadmap before starting — the phases depend on each other in order.

**what:** freeze the current system and take inventory before any code changes. no code changes in this phase.
- write the tag registry (first version): every tag in use, what it means, who emits it, which layer routes it. tags: `[for oz]`, `[queue update]`, `[cmd reply]`, `[from oz]`, `[doma]`, `[to doma from <agent>]`, `[ans]`, `[innovator]`, `ask:`, `cmd:`, `queue:`. record which tags are on the relay exclusion list.
- write down the actual routing rules as they behave today (not as they're supposed to behave) — read `signal-relay.py` and `queue-watcher.py` and document what each branch actually does.
- inventory live vs interop: list every live file on the macbook and every interop copy in drive, and note where they differ. (known drift: the interop `queue-watcher.py` has no innovator code; the live macbook copy does.)
- write `agent-projects/interop/ARCHITECTURE.md` (or the drive agent-projects equivalent, per oz's decision that drive is the source of truth and interop sunsets on the laptop migration) describing the current architecture as it is.

**files:** the tag registry file (drive agent-projects), `ARCHITECTURE.md`, the inventory list.
**unblocks:** every later phase (they all need the registry and the inventory to know what they're changing).
**test:** the registry lists every tag the relay and watcher actually handle; the inventory names the drift between live and interop copies; no code was changed.

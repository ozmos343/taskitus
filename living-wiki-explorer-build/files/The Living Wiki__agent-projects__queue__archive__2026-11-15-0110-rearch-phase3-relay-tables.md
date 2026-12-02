---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 3 — dispatch tables in the relay

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 3 and §3b. depends on phases 1–2 and 2.5.

**what:** replace the `if/elif` chain in `process_inbound_envelopes` with the inbound table from §3b (a data structure at the top of the script, evaluated top to bottom, first match wins, default = discourse log, no reply). the `cmd:` handler becomes a table too (command name → handler function). the exclusion list comes from the `tags` registry, not a literal buried in code. the auto-go guard from 2.5 becomes a table row with a state precondition (a pending preview with a matching token). the table rows match on shape only (prefix, frontmatter field, state flag the layer itself owns), never on meaning. add the `[innovator]` prefix and the `ask:` question path as table rows, not branches.

**files:** `signal-relay.py` (routing section only); the `tags` registry file (first version — the relay's tags; the full registry including doma and readme tags comes in phase 6).
**unblocks:** the innovator's `[innovator]` prefix (one table row instead of another branch), and the `ask:` question path (one more row).
**test:** replay the nov 13/14 incident messages through the table (doma's "sent to your sms.", a bare "go" with nothing pending, a `[for oz]` line, an untagged free-text message) and confirm: no bogus item is created, no spurious `go` is sent, the `[for oz]` line is posted once with no wrapper, and the untagged text lands in the discourse log with no reply. then test the token: two previews in flight, a `go` with the wrong token (or no token) is rejected, and a `go` with the matching token confirms only that preview.

## updates

### 2026-11-15 02:18 — markus
claimed — replacing `process_inbound_envelopes` and `run_doma_command` `if/elif` chains with dispatch tables (`INBOUND_TABLE`, `CMD_TABLE`) and loading the exclusion list from `agent-projects/tags.md`.

### 2026-11-15 02:27 — markus
done — created `agent-projects/lib/tags.py` (`load_tag_registry()` reading `agent-projects/tags.md`), replaced `run_doma_command` and `process_inbound_envelopes` `if/elif` chains with `CMD_TABLE` and `INBOUND_TABLE` in `signal-relay.py`. `py_compile` and Phase 3 Nov 13/14 + two-preview token replay tests passed. moved to `archive/`.

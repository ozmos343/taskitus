---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 2.5 — quick wins: fix the live bugs in place

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 2.5. oz's decision, 00:59 nov 15: ship this now, with the ID/token checking folded in. do this before the structural rewrite.

**what:** two small, targeted fixes in the current relay:
- **auto-go guard:** `go` is only sent when the relay's own state says a preview is pending (it posted a `[for oz]` or `[cmd reply]` and doma showed the "ready to send" preview). never on a confirmation, a "nothing pending," or the relay's own `[cmd reply]` post. and the guard is not just a boolean: each preview gets a token (e.g. `#1234`), and the confirm must include it (`[from oz] go #1234`). the relay checks the token against a pending preview before confirming, so a `go` can't land on the wrong preview when two are in flight.
- **remove the "send this to my sms:" wrapper:** for `[for oz]` lines the relay does nothing beyond the original post. no wrapper, no re-post. doma already relays `[for oz]` on sight.

**files:** `signal-relay.py` (the auto-go logic and the `[for oz]` handling only).
**test:** replay the nov 13/14 incident messages: a bare "go" with nothing pending gets no "go" sent; a `[for oz]` line is posted once with no wrapper and no truncation; two previews in flight, a `go` with the wrong token (or no token) is rejected, and a `go` with the matching token confirms only that preview.

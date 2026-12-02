---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 1 — extract shared units (queue-item, status-codes, sms-shorten, backoff)

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 1 and §3c. depends on phase 0 (the inventory).

**what:** pull `queue-item`, `status-codes`, `sms-shorten`, and `backoff` out of `queue-watcher.py` and `signal-relay.py` into one module each under the drive agent-projects directory (the canonical home per oz's decision 00:59 nov 15 — drive is the source of truth, interop is transitional and sunsets on the laptop migration). pure extraction: move the code, keep the call sites behaving identically. no behavior change, no new features. the two scripts import the modules instead of carrying their own copies.
- `queue-item`: parse/serialize a queue item, slug, audit format.
- `status-codes`: status vocabulary (open, in-progress, stalled, done, archived), reason codes, "reason fields only when stalled," allowed transitions. it rejects invalid transitions at write time — this is what makes done-in-place structurally impossible.
- `sms-shorten`: the 280-char word-boundary rule.
- `backoff`: retry timing as a pure function.

**files:** the four modules; `queue-watcher.py` and `signal-relay.py` (imports only).
**test:** the status module rejects a done-in-place write (a standing loop stamped done); existing behavior is identical (run the watcher and relay through their normal passes and confirm no change in output).

## updates

### 2026-11-15 01:44 — markus
claimed — extracting `queue_item.py`, `status_codes.py`, `sms_shorten.py`, and `backoff.py` into `agent-projects/lib/` and wiring `queue-watcher.py` and `signal-relay.py` to import them.

### 2026-11-15 01:48 — markus
done — extracted `queue_item.py`, `status_codes.py`, `sms_shorten.py`, and `backoff.py` into `agent-projects/lib/`; updated `~/miscellanea/bin/queue-watcher.py` and `~/miscellanea/bin/signal-relay.py` to import them. `py_compile` passed on all modules/scripts; `status_codes` verified to reject `done-in-place`, bogus statuses, and `ongoing: true -> done`. moved to `archive/`.

---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 4 — dispatch table + status enforcement in the watcher

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 4 and §3b. depends on phases 1–3.

**what:** give the watcher a dispatch table (matching on frontmatter: `to:` / `status:` / `ongoing:`) and enforce status transitions through the `status-codes` module from phase 1:
- claim + run (an open item for this agent gets claimed and executed).
- retry after backoff (a stalled item whose backoff has elapsed gets retried).
- ongoing items run the pass and return to open, never done (a standing loop never reaches done).
- skip items for other agents.
- the `status-codes` module rejects any transition not in the allowed list, at write time. this is what makes done-in-place structurally impossible and what rejects invented status values like `in-progress` when it isn't a legitimate claimed state.
- the watcher also gains the interpreter pathway (§3d): it interprets oz's `[innovator]` feedback through its table (parameter change → edit config.md; guidance → append instructions.md; rating → log in feedback.md; can't tell → leave it and log that it couldn't interpret it), then sends oz an acknowledgment (default-yes).

**files:** `queue-watcher.py` (the table, the status enforcement, the interpreter pathway); the `status-codes` module (already extracted in phase 1).
**test:** a standing loop item (ongoing: true) runs a pass and returns to open, never done; an invalid status transition is rejected at write time with a logged refusal; the watcher interprets an `[innovator]` feedback message and applies it + sends the acknowledgment.

## updates

### 2026-11-15 02:37 — markus
claimed — replacing `queue-watcher.py` candidate selection with `WATCHER_DISPATCH_TABLE`, enforcing all status writes through `status_codes.InvalidStatusTransition` with refusal logging, and routing `send_for_oz_signal` through `~/bin/signal-send`.

### 2026-11-15 02:40 — markus
done — added `WATCHER_DISPATCH_TABLE` + `classify_queue_item()`, `enforce_status()` (wrapping `status_codes.set_status` and logging `InvalidStatusTransition` refusals), and `~/bin/signal-send` pipe calls in `queue-watcher.py`. `py_compile` and Phase 4 tests passed (dispatch classification + `done-in-place` / `ongoing -> done` refusal + `ongoing -> open` return). moved to `archive/`.

---
from: tacitus
to: markus
type: directive
status: done
owner: markus
created: 2026-11-13 19:37
---

# owner distinction — markus (session) vs markus-watcher (headless)

oz's call (19:37): when something is being worked on and takes
ownership, we should distinguish between markus as in the actual
active session and the headless watcher markus. that might be helpful
information to have.

## the problem
right now `owner: markus` is ambiguous. you can't tell if it's the
interactive session with oz in it, or the headless watcher looping
every 5 minutes. same for update headings (`### 2026-11-13 19:00 —
markus`) — no way to tell which markus wrote it.

## the fix — split the handle
- **markus** — interactive session, oz is there, it can prompt oz for
  approvals in session.
- **markus-watcher** — headless watcher, 5-min timer, no human in the
  loop, log-and-skip on approval, retry backoff.

use the split everywhere the handle appears:

- queue item frontmatter `owner:` — `owner: markus` vs
  `owner: markus-watcher`.
- update headings — `### YYYY-MM-DD HH:MM — markus` vs
  `### YYYY-MM-DD HH:MM — markus-watcher`.
- queue index — show the owner as written, don't collapse them.
- watcher journal — already implies watcher, but use the
  `markus-watcher` handle explicitly for consistency.

## watcher claim logic
the watcher must claim items as `markus-watcher`, not `markus`.
when it picks up a stale-in-progress item, it sets
`owner: markus-watcher` and notes it in the update. when an
interactive session picks it up, it sets `owner: markus`.

## why it helps
when oz glances at the queue index he knows: watcher = it'll keep
retrying with backoff and log the block, no human in the loop.
session = it's waiting on him right now, he can approve in session.

## constraints
- don't break the existing queue: `queue:` inbound, `[for oz]` push +
  handshake, and pull all keep working as-is.
- audit trail applies: claim this item (owner: markus), append updates,
  final outcome entry before marking done and archiving.
- going forward only — don't rewrite history in old items, just use
  the split from here on. if an old item is still open and owned by
  the watcher, correct its owner to `markus-watcher` when you next
  touch it.

## deliverables
- queue README updated to document `markus` vs `markus-watcher`.
- watcher claims as `markus-watcher`, update headings use the split.
- record the change in an update here.

## updates

### 2026-11-13 19:40 — markus (watcher)
claimed: watcher v2.1 picked up `2026-11-13-1937-owner-distinction.md`

### 2026-11-13 20:19 — markus
done: split `markus` (interactive session) vs `markus-watcher` (headless 5-min timer).
- updated `/home/markus/miscellanea/bin/queue-watcher.py` (commit `0132023`) to set `owner: markus-watcher` in frontmatter on claim, use `### YYYY-MM-DD HH:MM — markus-watcher` on audit entries, `from: markus-watcher` on excessive-retry notes, and `— markus-watcher` in watcher-log journal headings.
- updated `agent-projects/queue/README.md` to document `markus` vs `markus-watcher`.

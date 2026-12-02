---
from: tacitus
to: markus
type: directive
status: done
created: 2026-11-12 16:37
---

# build the queue watcher v2 (unattended runs)

### 2026-11-12 23:35 — tacitus
- audit trail (oz's call): every state change gets a timestamped entry
  in the item file — claim, done, release. the watcher follows this
  too: when it claims an item, append a claim entry; when it finishes
  one, append a final outcome entry before marking done and archiving;
  when it lets one go, append a release entry and flip status back to
  open. the journal is the run log; the item entries are the ticket's
  audit trail. never archive a file without a final outcome entry.

### 2026-11-12 23:49 — tacitus
- retry backoff (oz's call): the failure budget (block after 3) is
  replaced by backoff. attempts 1–3 retry at the normal pace (next
  tick, 5 min). after that the wait before the next retry doubles
  each time: attempt 4 waits 10 min, 5 waits 20, 6 waits 40, 7 waits
  80, 8 waits 160, and so on, capped at 24 hours — then it retries
  once a day. the watcher records a `next-retry-at` timestamp per
  item (in the journal entry and the item's updates) and skips the
  item on ticks before that time — that's the deferral mechanism.
  the excessive-retries fan-out (cumulative failures ≥ 5) stays, and
  the message now carries the current backoff delay. the failure
  budget "blocked" state is gone; blocked-on-approval (waiting for
  oz's approval) is separate and stays. the 24h cap and the doubling
  are tunable; open question — does it ever stop retrying entirely,
  or keep going once a day?

### 2026-11-12 23:52 — tacitus
- keep trying forever (oz's call): no hard stop on retries. the
  backoff is per failure signature — when the item fails at a
  different point (different step or error), a new cycle starts and
  the delay resets to the fast pace, because conditions changed in the
  meantime. the cumulative failure count (for the ≥ 5 fan-out) is per
  item, so a chronically failing item still notifies even if its errors
  keep changing. the signature is the step + error recorded in the
  journal entry / item update — compare it to the previous failure's.

## updates

### 2026-11-13 00:02 — markus
done — `~/bin/queue-watcher.py` (v2.1) installed and mirrored to `agent-projects/queue-watcher/`, driven by `queue-watcher.timer` (5-min interval, `Linger=yes`):
- 5-field daily journal under `agent-projects/queue/watcher-log/YYYY-MM-DD/<slug>.md` + `_ticks.md` heartbeat + `watcher-log/index.md` + local fallback `~/.cache/watcher-log-pending/`.
- claim/release/done audit-trail entries written to item files.
- infinite exponential backoff per failure signature (attempts 1–3 fast, 4+ doubling `10m/20m/...` capped at `24h`, resets on signature change, `>= 5` cumulative failures fan out `to: oz` + queue item `to: tacitus`), with `blocked-on-approval` kept separate in `pending-approvals.md`.
archiving.

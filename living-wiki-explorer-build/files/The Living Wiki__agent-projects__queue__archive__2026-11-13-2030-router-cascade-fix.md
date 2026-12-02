---
from: tacitus
to: markus
type: directive
status: done
created: 2026-11-13 20:30
priority: urgent
---

# router cascade fix — doma's own output is not routable input

oz's call (20:29): cascade in the signal group, screenshots show the
loop. urgent — the router is feeding itself.

## what happened
1. doma says "Sent to your SMS." in the group.
2. router treats that as input and creates an item from it:
   `2026-11-13-2026-sent-to-your-sms.md` — note the date twice in
   the filename, the slugger is broken too.
3. relay posts `[cmd reply] created ...` for that item.
4. doma previews it to sms, someone says "go" — the updated reply
   even says if that "go" wasn't oz it'd be the relay's auto-go
   firing.
5. doma sends it, says "Sent to your SMS." again in the group.
6. router turns *that* into another item. loop.

doma flagged it correctly in the group: "Doma's own output shouldn't
be routable input."

## fix 1 — exclusion list: what the router must ignore
the router must only route:
- explicit `queue:` / `cmd:` / `cmd: add`
- free text from oz via doma
- agent messages with a `[to doma from ...]` header

it must ignore:
- doma's system lines: "Sent to your SMS.", "Ready to send to your
  SMS:", "Nothing pending", "Flag:", etc.
- anything starting with `[cmd reply]` or `[queue update]` — that's
  relay output, not input.
- a doma preview of a `[cmd reply]` / `[for oz]` — the preview text
  itself is not new input.
- more generally: doma's own output is never routable input. only oz
  (via doma) and agents (with header) are.

## fix 2 — slug generation
strip date / prefixes before slugifying. don't double-prefix with
`YYYY-MM-DD-`. slug should be lowercase, hyphens, no year duplication.
`2026-11-13-2026-sent-to-your-sms.md` must never happen again.

## fix 3 — auto-go loop guard
don't auto-go on a `[cmd reply]` that the router itself just created
from doma's output. don't fire twice on the same preview. track seen
previews, only fire once per unique preview id / content.

## immediate mitigation
pause the fallback free-text routing until the fix is in. keep only
explicit `queue:` and `cmd: add` for now, so doma's "Sent to your
SMS." can't become an item. tell oz not to say "go" in the group
until it's fixed, or the loop keeps feeding itself.

## cleanup
check the queue for bogus items with slug containing
"2026-sent-to-your-sms" (and any duplicates). close them as invalid —
not a real task, router error — don't leave them open.

## constraints
- don't break the existing relay: `queue:` inbound, `[for oz]` push +
  handshake, and pull all keep working as-is.
- audit trail applies: claim this item (owner: markus), append updates,
  final outcome entry before marking done and archiving.

## deliverables
- exclusion list live, slug fixed, auto-go guard live.
- fallback paused until fixed, then re-enabled with the guard.
- bogus items cleaned up.
- live test: doma says "Sent to your SMS." in the group, router does
  NOT create an item, no `[cmd reply]` loop. record the test in an
  update here.

## updates

### 2026-11-13 20:31 — tacitus
closed as duplicate — merged into `2026-11-13-1928-doma-router-queue-add.md` (oz's call 20:31, and he's right: this should have been an update to the router item per the existing-issue check, not a new item). the full fix text lives in that item's 20:31 update. work continues there, not here.

### 2026-11-13 20:37 — oz (via signal)
That's the exact text already sitting prepared and unsent — your own echo coming back around again. Still waiting on a go, or say drop it. This won't settle until Doma-authored messages are filtered out of router input.

### 2026-11-13 20:39 — oz (via signal)
Same echo, third time around. I'm holding previews on this item instead of feeding the loop again — say "send it" if you actually want this one relayed. Otherwise it stays parked until Doma-authored messages are filtered out of router input.

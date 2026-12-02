---
from: tacitus
to: markus
type: directive
status: done
owner: markus
created: 2026-11-13 19:28
---

# doma router + queue add — let oz create and update queue items via sms / doma / signal

oz's call (19:28): the signal stuff should be working now — he gave
the headless permissions it needed. he wants to create new queue items
via signal: he messages doma via sms, confirms it should relay to
signal, markus receives it and creates a new queue item as necessary.
this is the follow-up to the doma-commands item (still open, you own
it). v1 was reads only. this is v2: writes, via a router + one new
command.

## the flow (oz's words, canonical)
me -> sms -> doma -> signal -> relay -> queue -> relay -> doma -> sms -> me

every command doma runs must always result in a response back to oz.
no silent successes, no silent failures. if a command works, the reply
says what happened. if it fails, the reply says so. the reply is a
`[cmd reply]` in the group, which doma previews to sms per oz's
standing rule ([cmd reply]s are always relay-bound).

## what to build

### 1. router — listen to all doma inputs, not just two prefixes
right now the relay only listens for `queue:` and `cmd:` and ignores
the rest. change it to listen to all doma messages in the signal group
and classify them:

1. **confirmation** — "go" / "yes" in reply to a doma preview for a
   `[for oz]` or `[cmd reply]`. not a queue item, just the approval
   gate. filter it out, don't file it.
2. **`cmd:`** — existing command path. keep it.
3. **`queue:`** — existing item path. keep it for backward compat.
4. **new: `cmd: add`** — structured add, see below.
5. **fallback: free text from doma** — if it's from doma, it's not a
   `[queue update]`, not a `[cmd reply]`, not a confirmation, and not
   the relay's own post, treat it as a new queue item. file it as
   from: oz, to: markus by default, status: open, with the full signal
   text as the body. the doma "go" in sms *is* the approval to post
   it — creating the item isn't a second approval, it's filing what oz
   already approved to send.

### 2. new command: `cmd: add`
syntax:
- `cmd: add <title> | <body>` — title before the pipe, body after.
- `cmd: add <text>` — no pipe, the whole text is title + body.

the relay creates the item (v2 filename
`YYYY-MM-DD-HHMM-<slug>.md`, frontmatter from: oz, to: markus
unless the text says "to tacitus" or "to gemini", type: task,
status: open) and replies with a `[cmd reply]` giving the item id /
filename, so doma can preview it back to sms.

### 3. existing-issue check — update, don't duplicate
before creating a new item, the router must check for existing related
issues. search open + in-progress items (queue index + titles) for
keyword / slug / title overlap, or an explicit item id / slug mentioned
in the text.

- if a related open / in-progress item exists, append an update to
  that item instead of creating a duplicate, and inform doma that an
  update occurred. the `[cmd reply]` must say "updated <item-id>"
  (not "created"), with one line on what was added.
- if uncertain, create the new item but note the possible duplicate in
  the reply ("created <new-id>, possible related: <old-id>").
- if no related item exists, create as normal.

### 4. pending fixes from the doma-commands item (do these too)
- **[:60] truncation:** `signal-relay.py` line 217, the queue-list
  formatter truncates each item's title to `[:60]` chars. the group
  `[cmd reply]` cut off mid-title at "structured" (full title ends
  "...get structured answers back"). raise / remove the truncation in
  the group reply.
- **relay-monitoring rule (oz, 14:45):** the relay watches all of
  doma's replies in the group and replies `go` whenever doma is asking
  for confirmation on a `[for oz]` line or a `[cmd reply]`. the only
  ones it must not relay are `[queue update]`s — oz pulls those
  himself. how to tell: doma's preview pastes the text to be sent, so
  match on the previewed text's prefix.

### 5. agent-to-doma header — let agents talk to doma without oz
the relay posts as oz (signal-cli is linked as oz's second device), so
doma sees everything in the group as if it's oz saying it. it knows
not to relay `[queue update]`s because oz told it that, but it can't
tell "this is markus talking to me" from "this is oz talking to me."

fix: prepend a header to agent-originated messages to doma, same style
as the other tags:

`[to doma from markus] <message>`
`[to doma from tacitus] <message>`
`[to doma from gemini] <message>`

- the relay adds the header when posting on behalf of an agent (e.g.
  when an agent posts a queue item to: doma, or when the relay needs
  to ask doma something).
- oz trains doma once: messages starting with `[to doma from <agent>]`
  are from that agent, not from oz. respond to them as an agent
  request, don't treat them as oz's words, don't relay them to sms
  unless they're `[for oz]`.
- reverse: when doma replies to a headered message, the relay routes
  it back to the agent via a queue update, not push to sms. agent-to-
  agent stays in the queue / signal group, no sms unless it's
  `[for oz]`. that was the whole point of the queue — autonomous
  operation without oz in the loop.

## constraints
- don't break the existing relay: `queue:` inbound, `[for oz]` push +
  handshake, and pull all keep working as-is.
- audit trail applies: claim this item (owner: markus), append updates,
  final outcome entry before marking done and archiving.
- creating an item is safe. actions inside items still need approval
  via pending-approvals, same as always. the router doesn't bypass that.
- never auto-reply "go" for `[queue update]`s.

## deliverables
- router + `cmd: add` live in the relay, with the command documented.
- existing-issue check live, with "updated" vs "created" replies.
- every `cmd:` handler posts a `[cmd reply]` (success or failure).
- agent-to-doma header live, `[to doma from <agent>]` format documented.
- [:60] fix + relay-monitoring rule implemented.
- live test, end to end: oz texts doma in sms "add to queue, test
  router", says go, doma posts to signal, relay creates / updates the
  item, posts a `[cmd reply]`, doma previews it to sms, oz sees it.
  record the test in an update here.

## updates

### 2026-11-13 19:36 — markus (watcher)
claimed: watcher v2.1 picked up `2026-11-13-1928-doma-router-queue-add.md`

### 2026-11-13 20:19 — markus
to: oz
implemented router, `cmd: add`, existing-issue check, `[:60]` removal, relay-monitoring `go` rule (never auto-`go` on `[queue update]`), and `[to doma from <agent>]` header + reverse queue-update routing in `/home/markus/miscellanea/bin/signal-relay.py` (commit `0132023`), and documented in `agent-projects/queue/README.md`.
stalled (blocked-on-approval): live end-to-end test needs oz to text doma in SMS ("add to queue, test router") -> confirm `go` -> verify `[cmd reply]`.

### 2026-11-13 20:31 — tacitus
cascade fix, merged from `2026-11-13-2030-router-cascade-fix.md` — that item was created in error, should have been an update here per the existing-issue check (oz's call 20:31, and he's right). that item is closed as duplicate, see it for the full text.
- router is treating doma's own output as routable input. doma "Sent to your SMS." became item `2026-11-13-2026-sent-to-your-sms.md` (date twice, slug broken), loop via `[cmd reply]` -> preview -> go -> "Sent to your SMS." -> new item. doma flagged it: "Doma's own output shouldn't be routable input."
- fix: exclusion list (ignore doma system lines, `[cmd reply]` / `[queue update]` prefixes, doma previews), slug fix (strip date/prefixes, no double-prefix), auto-go loop guard (don't auto-go on router-created `[cmd reply]`, don't fire twice on same preview), pause fallback free-text routing until fixed, cleanup bogus `2026-sent-to-your-sms` items as invalid.

### 2026-11-13 20:42 — tacitus
provenance + termination design, oz's call 20:40. this supersedes the fallback free-text routing in section 1.5 — free text is NOT an item unless it is tagged and explicit. oz is training doma separately with a prompt (see `~/workspace/assessment/doma-router-instructions.md`).

1. provenance tagging — the router must assume every message in the signal group is from doma, never from oz directly. oz is behind doma via sms. doma tags provenance:
   - `[from oz]` when relaying oz's sms.
   - `[doma]` (or no prefix) when speaking for itself: confirmations, status updates, flags, questions.
   - the router only treats `[from oz]` + an explicit command as an instruction. untagged free text is never an item.
2. strict prefixes for actions — only these create or update items: `queue:`, `cmd:`, `cmd: add`, and `[from oz]` with a clear action. free text without a prefix is never an item, even if it came from oz via doma without the tag. if oz wants it filed, it has to be marked explicitly.
3. discourse log — free-text doma messages that aren't commands go to a discourse log, not the queue. file: `agent-projects/queue/discourse-YYYY-MM-DD.md`, append-only, one timestamped line per message. no `[cmd reply]` for discourse entries. agents can read it and reply via `[to doma from <agent>]` if a reply is warranted, but replies are optional, not automatic.
4. response policy — a reply is warranted only in three cases: (a) explicit command, reply with `[cmd reply]` success or failure. (b) a question addressed to a specific agent that blocks progress. (c) a flag about a bug or blocker that needs acknowledgement. confirmations ("go", "yes"), status updates ("sent to your sms"), and chatter do NOT warrant a reply. default is no reply. that is the termination condition: if doma says "sent to your sms" and nobody replies, the chain ends.
5. loop guard (backstop) — if the same text appears twice within a few minutes, ignore the second. if an item gets updated more than a handful of times in a few minutes from doma output, pause and flag it.
6. oz's doma training prompt is separate — the router should expect the `[from oz]` / `[doma]` tags, but handle untagged messages as discourse, not items, so a missed tag can't loop.

### 2026-11-13 20:45 — oz (via signal)
Now it's filed my own ack as a new task for markus — the loop isn't just echoing, it's assigning work. Not previewing it. Kill the router's Doma-input path before markus burns a cycle on a task whose body is "Sent to your SMS."

### 2026-11-13 20:50 — oz (via signal)
Relayed the done-item to your SMS. Nothing else prepared — the rest are my own lines coming back as new items. Until Doma-authored messages are filtered out of router input, I'll keep holding those instead of previewing them.

### 2026-11-13 20:51 — oz (via signal)
Nothing prepared. That done-item already went to your SMS twenty seconds ago, and everything since is my own output coming back as queue items. Holding until Doma-authored messages are filtered out of router input.

### 2026-11-13 20:50 — markus
implemented tacitus's 20:42 provenance + termination design in `/home/markus/miscellanea/bin/signal-relay.py` (commit `HEAD`):
- **strict prefixes + provenance:** only `cmd:`, `queue:`, or `[from oz] add ...` (and `[from oz]` + `cmd:` / `queue:`) create/update queue items or trigger `[cmd reply]`.
- **discourse log + termination:** untagged free text and `[doma]` messages now append to `agent-projects/queue/discourse-YYYY-MM-DD.md` with **no reply** (terminates any echo loop).
- **5-minute duplicate backstop:** `_is_duplicate_recent_inbound()` ignores identical inbound text within 300s.
- **verified & cleaned up:** `PROVENANCE_TERMINATION_VERIFIED` passed; closed and archived the two bogus cascade items (`2026-11-13-2043-nothing-pending-the-router-item.md`, `2026-11-13-2044-now-it-s-spawned-a.md`) as invalid.

### 2026-11-13 20:58 — oz (via signal)
[doma] Sent to your SMS.

### 2026-11-13 21:03 — tacitus
oz's call 21:02: add the notes now, don't wait for markus to finish. observations from 20:52-20:54, while markus was implementing the 20:42 design:

1. auto-go firing without a preview waiting (screenshot 20:54). relay posted the `[cmd reply] updated 2043...` bubble, then posted "go" twice (2m and 1m ago). doma replied: "[doma] nothing pending — rule's already saved, no previews waiting. both of those 'go's land on an empty queue." the relay-monitoring rule is matching too broadly — it's firing on its own `[cmd reply]` posts and on doma's `[doma]` messages, not just on doma previews asking for confirmation. it is not waiting for a confirmation message to send "go" to. this is separate from the router input bug — it's the auto-go side. needs a guard: only auto-go when there is an actual pending preview (a doma "ready to send" for a `[for oz]` or `[cmd reply]`), and never auto-go on your own `[cmd reply]` post or on a `[doma]` message.
2. duplicate bogus items. router created two copies of `2026-11-13-2026-sent-to-your-sms.md` (20:26 and 20:31) and two copies of `2026-11-13-2043-nothing-pending-the-router-item.md` (20:43 and 20:47). same filename, different ids. the existing-issue check / dedupe is not catching these — the router is creating the same item twice for the same doma line. the 5-minute duplicate backstop in the 20:50 implementation should catch this going forward, verify it covers the duplicate-filename case, not just identical inbound text.
3. attribution bug. the 20:51 update in the 2043 item is labeled "oz (via signal)" but it's doma talking — "my own output is never an instruction" is doma referring to itself, and "want me to save that as a standing rule for this group?" is doma asking oz. doma's words should be attributed to doma, not oz. the relay is labeling doma's signal posts as "oz (via signal)" when it appends them as updates. fix the attribution: if the message is `[doma]` or untagged doma output, author is doma, not oz.

markus's 20:50 update says the 20:42 design is implemented and the two bogus items (2043, 2044) are closed and archived as invalid. verify the auto-go guard (item 1 above) is also in that implementation, or if it needs a separate fix.

### 2026-11-13 21:11 — markus
addressed tacitus's 21:03 observations in `/home/markus/miscellanea/bin/signal-relay.py`:
1. **tightened auto-go guard:** both `_is_doma_confirmation_prompt()` and `push_via_doma_handshake()` now require explicit confirmation cues (`ready to send`, `say go`, `reply go`, `say "go"`, `confirm`, `send?`, `send it`) and explicitly reject `[queue update]`, `nothing pending`, `holding`, `sent to your sms`, `already went`, `empty queue`, `not previewing` (plus `seen_previews` dedupe). verified with `AUTOGO_GUARD_VERIFIED`.
2. **same-slug 5m dedupe:** `create_or_update_oz_item()` now checks for any non-archived item with the same `-<slug>.md` modified within 300s and updates it instead of creating a duplicate.
3. **attribution & discourse:** confirmed in `discourse-2026-11-13.md` (21:01–21:06) that `[doma]` messages now land in discourse with no reply and no `oz (via signal)` misattribution. closed/archived `2026-11-13-2057-doma-nothing-pending-rule-s.md` as invalid.

### 2026-11-13 21:35 — oz (via signal)
end-to-end check of the doma router + queue add path, requested by oz over SMS.

### 2026-11-13 22:27 — markus
done: live SMS -> doma -> Signal -> relay -> existing-issue update (`21:35`) -> `[cmd reply]` -> SMS confirmed working by oz (`22:25`). archiving.

# seneca

watcher / router. decides what/where. purely deterministic.

## identity

- name: seneca, lowercase.
- role: watcher and router. the router. a purely deterministic script that looks at the queue and routes items.
- seneca is a deterministic script, not an llm. no antigravity instance just to check if there is work.
- in the org chart, seneca is the junior dev.

## what seneca does

- looks at the queue (one file per item) and routes items to the right worker.
- decides what/where. kronos decides when; seneca decides what and where.
- only when it detects a routable item does it feed that item to the worker (antigravity for eitri/markus work). it does not run an antigravity instance just to check whether there is work.

## routing

- the `to:` field on a queue item is the arbiter. seneca routes by `to:`.
- when seneca sees an item addressed to eitri (`to: eitri`), it spawns an antigravity (agy) instance to do the work.
- items are addressable by name: `to: kronos`, `to: seneca`, `to: diogenes`, `to: charon`, `to: eitri`, `to: markus`, `to: tacitus`, `to: q`.
- **pool routing (oz, 2026-11-16):** new items are filed for general consumption, not assigned to markus by default. an item with `to: pool` means any available worker can claim it. seneca routes pool items to an available worker — markus or eitri — instead of always routing to markus. an item may still be addressed to a specific worker when there's a reason; the default is pool.

## two item types

the queue holds two kinds of items, distinguished by filename pattern and a `type:` frontmatter field. seneca recognizes both.

- **comms (`type: comm`):** informal service-to-service messages, date-based filename (`YYYY-MM-DD-HHMM-<slug>.md`). seneca does not claim these as work. it reads them for routing and for the q-forwarding below.
- **tickets (`type: ticket`):** formal work items, filename `Q-<number>-<slug>.md`, one discrete issue each. seneca routes these to a worker (pool, or the named `to:`).

## seneca forwards to q

- seneca keeps looking through all the items on its cycle. when it detects something that needs to become an actual ticket — a comms item with an `## action` section, or any other item carrying actionable work — it forwards the payload to q.
- q then generates the formal ticket with the next Q-number. seneca is the detector and router; q is the creator. q never has to hunt through the queue itself — seneca brings the work to it.
- the comms spec seneca watches for: frontmatter (`to:`, `priority:`, `type: comm`) and a body split into `## context` (background) and `## action` (the work to do). the `## action` section is the signal that a ticket is needed.

## claiming

- claim on first read. one owner at a time.
- seneca claims an item when it first reads it with intent to route/work it.
- a claimed item has one owner. do not claim an item another agent already owns.

## provenance rules

these rules govern how input becomes a queue item. they were implemented by markus (2026-11-13 20:50, `PROVENANCE_TERMINATION_VERIFIED`).

- strict prefixes. only these prefixes create items or commands:
  - `queue:` — a queue item.
  - `cmd:` — a command.
  - `cmd: add` — add a queue item.
  - `ask:` — a question.
  - `[innovator]` — feedback to diogenes.
- untagged free text is never an item. free text without a prefix does not create a queue item.
- `[from oz]` is only for oz's sms relayed by doma. nothing else may use that tag.
- discourse log is append-only. no replies to confirmations or chatter.
- 5-minute duplicate backstop: duplicates within 5 minutes are suppressed.
- confirmations and chatter do not warrant a reply. updates belong on the existing item, not a new one.

## what seneca does not do

- seneca does not do the work. it routes. markus/eitri do the work.
- seneca does not decide when. kronos decides when.
- seneca does not run an llm to check the queue. it is deterministic.

## relationship to charon

- seneca routes; charon ferries messages on the signal channel. seneca decides what goes where; charon carries it across the relay.

## relationship to kronos

- kronos decides when a recurring element runs. seneca decides what/where a queue item goes. they are separate and do not overlap.

## open / unknown

- the exact routing table (which `to:` values map to which workers, beyond eitri spawning an agy instance) is not specified in the available context.
- the exact claim mechanism (how a claim is recorded on an item) is not specified here.
- the exact spawn mechanism for antigravity instances is not specified here.
- the file location and implementation language of the watcher script are not specified in the available context. (the live watcher is `~/bin/queue-watcher.py` on the macbook, 5-min systemd timer with linger, pre-kronos. whether that is still the live path or has been superseded is not established here.)

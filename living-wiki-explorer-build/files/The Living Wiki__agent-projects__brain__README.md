# org chart — brain

how the system is organized, who does what, and how the brain files fit together.

## the chain

one straight line, all names lowercase, no branches:

```
oz → tacitus → markus
```

- **oz** — project manager (the lead). human. sets direction, approves, gives feedback, decides. see oz.md.
- **tacitus** — senior dev. muse. oversees and directs markus, reviews, orchestrates. see tacitus.md (written separately).
- **markus** — regular dev. marcus aurelius. an antigravity/gemini agent. implements queue items. see markus.md.

## workers and components

these are the workers and components that support the chain. each has its own file in this directory.

| entity | kind | what it does |
| --- | --- | --- |
| kronos | deterministic script | scheduler. runs every minute, monitors config files, decides when each recurring element runs. see kronos.md. |
| seneca | deterministic script | watcher / router. looks at the queue, routes items, decides what/where. routes pool items to any available worker. scans for items that need to become tickets and forwards them to q. no antigravity instance just to check for work. see seneca.md. |
| diogenes | llm agent | innovator / qa analyst. hourly loop, reads logs/queue/library, texts oz only on a new idea, sms tagged [🏮], read-only. can ask q to file a ticket for a finding it makes. see diogenes.md. |
| charon | signal worker | owns the signal channel, accesses the signal relay (the relay is the transport/pipe). signal-cli runs as a daemon now; the relay is being switched from polling to a streaming subscriber. not a gate — does not approve or block. see charon.md. |
| eitri | headless worker | headless markus worker. write privileges. spawned by seneca when an item is addressed to eitri, or when eitri claims a pool item. see eitri.md. |
| janus | router (script) | antigravity router. diogenes (read-only) and eitri (write) both call through it; permissions enforced at the router. see janus.md. |
| q | service | queue creation service. generates formal tickets and assigns the unique ticket identifiers. reads comms items, extracts the actionable material, creates the ticket. writes through hermes. see q.md. |
| hermes | service (script) | disk service, renamed from "disk service" (oz, 2026-11-16). the messenger of the gods — all disk io goes through hermes. one interface, one permission model, drive-tree lockdown. see hermes.md. |

## collaborators (no brain file in this set)

- **doma** — commercial assistant in sms/signal/telegram/slack/email. only acts when oz messages it. every send needs oz's approval of the exact text. doma is the assistant on the other end of the signal channel, not part of the agent org chart.
- **gemini** — conversational/observer, occasional collaborator. a third agent in the system, not a worker in the chain.

## the split

- kronos decides **when**.
- seneca decides **what/where**, and forwards what needs to become a ticket to q.
- q creates the **tickets** and assigns the numbers.
- hermes does the **disk io** for everything that doesn't write directly.
- markus/eitri do the **work**.
- diogenes finds problems; markus fixes them.
- janus routes antigravity calls and enforces read/write at the router.
- charon carries messages on the signal channel; the relay is the pipe.
- tacitus directs and reviews; oz decides.

## queue protocol (summary)

the queue is a google drive folder (one file per item). the full protocol is in the queue readme; the essentials:

- **two item types.** comms (`type: comm`, date-based `YYYY-MM-DD-HHMM-<slug>.md`) — informal service-to-service messages, written to a spec (`## context` / `## action`) so q can parse them. tickets (`type: ticket`, `Q-<number>-<slug>.md`) — formal work items, one discrete issue each, referenced by number. only q creates tickets and assigns numbers; nobody manually creates a Q-numbered item.
- **pool assignment.** new items go to the pool (`to: pool`) by default, not to markus. markus and eitri both pull from the pool. claim on first read, one owner at a time. an item may still be addressed to a specific worker when there's a reason.
- **seneca forwards to q.** seneca scans the queue and, when it detects something that needs to become a ticket, forwards it to q. q generates the ticket.
- **live documentation.** workers update the ticket as they go — each step gets a timestamped entry appended under `## updates` while the work is happening, not after. final entry summarizes the whole thing.
- one file per item. `to:` is the arbiter. claim on first read. one owner at a time.
- timestamped audit entries. progress goes under `## updates`.
- final outcome on the item before archiving. archive only when fully done. never delete.
- never block on approval. log it to `pending-approvals.md`, mark the item `status: stalled` with a `reason_code` and a plain-english `reason`, and move on.
- stalled form: `status: stalled` + `reason_code:` (permission-denied, blocked-on-approval, error, waiting-on-item, other) + `reason:` in plain english. the reason fields exist only when status is stalled.
- retry backoff: doubling to a 24h cap, then daily, per failure signature.
- granularity: one discrete piece of work per item. multiple things share an item only if related (same component/concern).
- provenance: strict prefixes (`queue:`, `cmd:`, `cmd: add`, `ask:`, `[innovator]`). untagged free text is never an item. `[from oz]` only for oz's sms relayed by doma. discourse log append-only, no replies to confirmations/chatter, 5-min duplicate backstop.
- all agent names lowercase.

## how the brain files fit together

- each file in this directory describes one entity: what it does, how it receives work, how it reports, what it must not do, and what is still open/unknown.
- `tacitus.md` is written separately (by tacitus). it describes the senior dev role.
- the files are specifications, not essays. they are written so that another llm could step into the role (for llm roles) or implement/operate it (for script roles).
- where a detail is not established in the available context, the file marks it as open/unknown rather than guessing.
- the design principles that recur across the files:
  - scripts do deterministic work; llms do reasoning only.
  - capabilities are centralized and permissions enforced at the center (janus for antigravity, hermes for disk io, seneca for routing, q for ticket creation).
  - one discrete piece of work per queue item.
  - never block on approval; log it, mark it stalled, move on.
  - document live: the ticket is updated as each step happens, not written up after the fact.

## files in this directory

- `README.md` — this overview.
- `oz.md` — project manager / lead (human).
- `tacitus.md` — senior dev (written separately).
- `markus.md` — regular dev.
- `diogenes.md` — innovator / qa analyst.
- `eitri.md` — headless markus worker.
- `charon.md` — signal worker.
- `kronos.md` — scheduler (script spec).
- `seneca.md` — watcher / router (script spec).
- `janus.md` — antigravity router (script spec).
- `q.md` — queue creation service (service spec).
- `hermes.md` — disk service (service spec).
- `voice-card.md` (`markus-persona-card.md`) — the markus voice & persona specification (v3.1) calibrated via ALIGNMENT.md and anti-caricature audit.
- `rules/` — global antigravity workspace rules (`auto-mirror.md`, `living-wiki.md`, `project-startup-sync.md`, `session-learning.md`).
- `config/` — workspace configurations and project resource mappings (`config/projects/`).
- `skills/` — custom user skills (`caveman/`, `self-map/`).
- `prompts/` — procedural prompt templates (`bootstrap-prompt.md`, `drive-mount-prompt.md`, `session-learning-prompt.md`, etc.).
- `state/` — runtime state tracking files for daemons and agents (`diogenes-state.json`, `diogenes-picks.jsonl`, `kronos-state.json`, `watcher-state.json`, plus `state/logs/`).
- `local-bin/` — executable orchestration engines, daemons, and launcher scripts (`seneca.py`, `diogenes.py`, `signal-relay.py`, `run-tests`, etc.).
- `local-systemd/` — systemd timer stamps (`stamp-kronos.timer`, etc.).
- `miscellanea-meta/` — machine-level environment setup and session audit notes (`DRIVE-MOUNT.md`, `SYSTEM-AUDIT.md`, `SESSION-LOG.md`).

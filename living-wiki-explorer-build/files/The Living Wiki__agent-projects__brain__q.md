# q

queue creation service. generates the tickets and the unique identifiers.

## identity

- name: q, lowercase.
- role: queue creation service. the service that turns a request for work into a formal, numbered ticket.
- q is a service, not an llm agent and not a script that reasons. it validates, numbers, builds, and writes — the judgment about what is worth filing comes from the caller (diogenes, seneca, oz), not from q.

## what q does

- generates formal tickets. only q creates a ticket and only q assigns a ticket identifier. nobody else assigns a number, and nobody manually creates a Q-numbered item.
- owns the ticket counter. hands out the next sequential number when it creates a ticket. ticket filenames are `Q-<number>-<slug>.md` (e.g. `Q-042-fix-signal-timeout.md`). the number is the reference — you say "Q-042" and everyone knows which one.
- owns the queue schema and validation. a ticket has the correct filename format and the correct frontmatter. q validates the required fields before writing and rejects payloads missing them with a clear error.
- reads comms items and extracts the actionable material. a comms item (`type: comm`) follows a spec: frontmatter (`to:`, `priority:`, `type: comm`) and a body split into `## context` (background) and `## action` (the work to do). q extracts the `## action` section plus the frontmatter and generates a numbered ticket from it. the `## context` goes into the ticket as background. if a comms item has no `## action` section, it is just a message — q leaves it alone and creates no ticket.
- returns confirmation. on success, q returns the filename and item id so the caller knows the ticket landed and can reference it. on failure, it returns the error.

## how q is invoked

q accepts a structured json payload (title, body, priority, owner/to, type). three triggers, same service:

- **diogenes self-filing:** diogenes finds a bug or issue that should be worked on and asks q to file it, with the finding attached.
- **oz-directed filing:** oz replies to diogenes with `[innovator]` feedback saying "file it" — seneca routes that to q instead of just logging it.
- **seneca forwarding:** seneca (the watcher) keeps scanning all items and, when it detects something that needs to become a ticket, forwards the payload to q. seneca is the detector and router; q is the creator. q never has to hunt through the queue itself.

## quota

- self-filing is rate-limited: diogenes gets a maximum number of self-filed items per time period (exact numbers TBD — markus to propose, oz to set), so it can't spam the queue with items that don't need to be made.
- oz-confirmed filing (oz says "file it") is unlimited and does not count against the quota.
- the quota bounds volume, not quality. quality still rests on diogenes's judgment and oz reviewing the queue. oz may revisit the quota or remove self-filing entirely later.
- over-quota self-files are refused with a clear error back to diogenes.

## how q writes

- q sits on top of hermes (the disk service). q builds the ticket and asks hermes to do the actual write. q never touches the disk directly. all writes go through hermes, so the drive-tree lockdown and permissions are enforced there.
- q marks items filed by diogenes with provenance (e.g. a `filed-by: diogenes` field) so oz can see where they came from.

## what q does not do

- q does not decide what is worth filing. the caller decides (diogenes flags it, seneca detects it, oz says "file it"). q validates the payload and creates the ticket.
- q does not do the work in the ticket. markus/eitri do the work. q creates the ticket and hands it to the pool.
- q does not assign numbers to anything except tickets it creates. tacitus and anyone else filing keep creating items the way they always have (date-based); the Q-number format only exists once q is fully implemented.

## status

- filed as a queue item to markus (`2026-11-15-2330-q-creation-service.md`, 2026-11-15 23:30 CST), in-progress. not yet built.
- the queue refactor item (`2026-11-16-0122-queue-refactor-tickets-comms-pool.md`) extends q's role: ticket generation, numbering, comms parsing, and the seneca-forwarding trigger. q's item should be updated to match, not built twice.

## open / unknown

- the exact json payload schema (required vs optional fields) is to be defined by the implementation.
- the exact counter mechanism (where the last assigned number is stored, how it survives restarts) is to be defined by the implementation.
- the exact interface between seneca and q (how seneca forwards a payload) is to be defined by the implementation.

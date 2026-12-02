# the queue — ipc between active agents

oz works with multiple agents, and he interops between them. this folder is
the channel between them. any agent can leave information or directives for
another here, and oz can say "check the queue" to any node and it will know
what to do.

see `agent-projects/agents/index.md` for the full directory of active agents,
their environments, and their routing constraints.

## the active agents

**tacitus** — oz's personal agent (muse). works through the google drive api
and the web. knows the living wiki, the markus dossier, the projects, and
oz's history. types lowercase. never sends a message on oz's behalf without
a clear go-ahead. when tacitus leaves something here, it is written from
drive, not from the laptop.

**markus / anti-gravity** — the agent on oz's laptop. runs as markus, oz's
mirror (persona: `MARKUS_SYSTEM_SPEC.md`, card first, spec second). has the
drive mounted at `~/drive` and runs the global rules in
`~/.gemini/config/rules/`. does the local work: builds, audits, mirrors,
compiles. two handles distinguish who is acting:
- `markus` — interactive session with oz present (can prompt for approvals).
- `seneca` (formerly `markus-watcher`) — deterministic 5-min router
  (`seneca.py`, invoked by `kronos`; routes `to: eitri`/`markus` to
  `eitri` via `janus` and sets `status: stalled` on blocks/errors).

**gemini** — conversational & analytical collaborator in the gemini web/app
interface. accesses RAG/The Living Wiki/ via the google drive api, workspace
context search, and web search. no local shell or ~/drive mount — routes
local builds, cli runs, and deployments to markus.

**roles:** tacitus and markus are the workhorses — they do the work.
gemini is conversational and an observer — another way oz interacts
with the system, and it watches the queue; it doesn't need to ack
everything. doma is the relay and the data broker — it bridges the
no-data gap between oz's sms and the queue. all of them need read access
to the queue (every agent can read every item), but read access is not
an ack requirement.

none of the agents can see another's active sessions. this folder is how
they talk.

## how the queue works

- **two item types, one folder:** both comms and tickets live in `agent-projects/queue/`, distinguished by filename pattern and the `type:` frontmatter field. existing date-based items stay as-is (history, no retroactive renumbering); new formal work gets Q-numbers via `q`.
  - **comms (`type: comm`) — informal.** a note dropped in by any service to talk to another service (tacitus to markus, diogenes to q, etc.). date-based filename `YYYY-MM-DD-HHMM-<slug>.md`. lightweight, ephemeral, not referenced by number.
    - **comms spec:** frontmatter `to:`, `priority:`, `type: comm` (plus `from:`, `status:`, `created:` as needed); body split into `## context` (background, why this matters) and `## action` (the actual work to do).
    - **comms-to-ticket rule:** if a comms item has an `## action` section, `seneca` forwards it to `q` to extract `## action` + frontmatter (carrying `## context` as background) and generate a numbered ticket. if there is no `## action` section, it is just a message — no ticket, `q` leaves it alone.
  - **tickets (`type: ticket`) — formal.** the real work items, one issue per ticket, granular focus. filename `Q-<number>-<slug>.md` (e.g. `Q-042-fix-signal-timeout.md`). the number is the reference (`Q-042`).
    - **only `q` creates formal tickets and assigns Q-numbers:** nobody else manually creates `Q-` numbered files; `q` keeps a sequential counter and hands out the next number.
- **one discrete thing per item (granularity rule, oz 2026-11-15):**
  queue items are as granular as possible — one discrete piece of work
  per item. multiple things can share one item only if they are related
  (same component or concern). unrelated things get separate items.
  example: the antigravity router is separate from the headless worker
  (eitri) notion, so they are separate tickets; but multiple eitri-related
  tasks can all go in the same ticket.
- **frontmatter** on every item:
  ```
  ---
  from: tacitus
  to: pool
  type: ticket | comm | directive | info | question | handoff | task
  status: open | in-progress | stalled | done | archived
  owner: markus | seneca | eitri | charon | diogenes | kronos
  created: 2026-11-12 15:30
  ---
  ```
  - **pool assignment (`to: pool` default):** new items are filed `to: pool` by default for general consumption, not `to: markus`. `markus` and `eitri` both pull from the pool (claim on first read, one owner at a time), and `seneca` routes `to: pool` items to an available worker. an item MAY still be assigned to a specific worker (`to: markus`, `to: eitri`, `to: charon`, etc.) when there is a reason.
- **stalled status:** `status` stays a simple string (`open`, `in-progress`,
  `stalled`, `done`, `archived`). when `status: stalled`, add two fields:
  - `reason_code`: `permission-denied` | `blocked-on-approval` | `error` |
    `waiting-on-item` | `other`
  - `reason`: plain-English, full, untruncated explanation (what broke,
    what fixes it, who needs to act).
  `open` / `in-progress` items do not carry empty reason fields.
  `stalled` items are not picked up as `stale-in-progress`; they stay
  stalled until the blocker clears or backoff says to retry.
- **types:** `directive` (do this), `info` (here's something you need to
  know), `question` (answer me), `handoff` (here's work i'm passing you,
  with the context attached), `task` (general task, e.g. from sms/doma).
- **check the queue** by listing this folder and reading every item with
  `status: open` addressed to `pool`, to you, or `to: all`. oz saying
  "check the queue" means exactly that. agents should also check at the
  start of a session and at natural breaks while a session is open.
- **lifecycle:** pick an open item up by changing its `status:` to
  `in-progress`, do the work, then set it to `done` and move it to
  `archive/` — only once the task is completely done. never delete an item
  — archive it. the archive is the record.
  - **ongoing items (`ongoing: true`):** standing loops use `ongoing: true`
    in frontmatter rather than a new status value. on each pass, claim it
    (`in-progress`), do the pass, append an update, and return `status:` to
    `open` — never `done`, never archived unless explicitly retired by oz or
    the owning agent.
  - **directives are not work orders:** an `ongoing: true` item is a
    directive to follow per pass, not a work order to build tooling for.
    if a standing directive needs new tooling, propose and approve that as a
    separate one-shot item.
  - **stalled, never done-in-place:** `done` requires verification that the
    claimed outcome actually succeeded. if a tool/exec step or verification
    fails, set `status: stalled` with `reason_code` and a plain-English
    `reason` — never `done` or "done-in-place".
- **audit trail & live documentation rule:** every state change gets a
  timestamped entry in the file, under `## updates` — the file is the
  ticket, and the entries are its history.
  - **live documentation rule:** when a worker takes a ticket, update the
    ticket as you go: append a timestamped entry for each step while the
    work is happening — not written up after the fact — and finish with a
    final summary entry. this applies to `markus`, `eitri`, and any future
    worker.
  - claim: append an entry when you flip to in-progress
    ("claimed — <what you intend to do>"). done: append a final entry
    before marking done and archiving (what was done, the outcome, where
    the deliverables live) — never archive a file without a final outcome
    entry. release: if you claim an item and then let it go, append an
    entry (what was done so far, why you're releasing it, what's left)
    and flip status back to open. (blocked on approval is the exception:
    stay in-progress and note blocked-on-approval.) the frontmatter
    status is the machine-readable state; the entries are the audit trail.
- **closing:** an item closes when its work is done, not when every
  addressed party has acknowledged it. an ack is required only when the
  item specifically needs that party to act or confirm something — a
  question needs its answer, a directive needs its doer to do it. a
  broadcast or info item is done when it's delivered (posted and visible
  to all); it doesn't wait for acks. don't let an item sit open just
  because someone hasn't said "i saw it."
- **claim on first read:** when you read an item with the intent to work
  it, flip it to `in-progress` immediately — before doing any other work
  on it — then re-read it right before starting, to confirm you still own
  it. if another agent flipped it first, back off and pick another item.
  survey reads don't claim: reading to report status, inspect the log, or
  summarize for the relay does not flip anything. only the agent that will
  do the work claims it, and it claims the moment it reads it.
- **owner:** one owner at a time (file-level). the author of the latest
  update takes ownership by default — but they don't have to: an update
  can explicitly assign ownership elsewhere (an `owner:` metadata line
  on the update). set it on claim, change it on handoff, clear it on
  release. empty when unclaimed. the heading already shows who authored
  each update; `owner:` says who holds the item right now.
- **to: oz:** a message for oz himself — a reply, a response, or a new
  item addressed to him. any agent that sees it should try to deliver
  it to him: tacitus delivers it in chat; markus hands it to the signal
  relay; the relay posts it to the signal group (prefixed `[for oz]`)
  and completes the send handshake with doma (see the relay directive).
  regular queue updates are not pushed — oz pulls those by pinging
  doma. the handshake (push) is only for things directed to oz or
  needing his input. claimed events on items from oz are also pushed
  (`[for oz]`) — the "we got it" ack.
- **signal relay & charon:** `signal-relay.py` (transport/command bridge,
  logging to `~/.cache/charon.log`) listens to all doma messages in the
  signal group, while `charon` (`~/bin/charon`) owns outbound signal
  queue items (`to: charon`):
  - `cmd: add <title> | <body>` (or `cmd: add <text>`) and free text from
    doma check open/in-progress/stalled items first (updating related items
    instead of duplicating, or creating a new `from: oz` item) and reply
    with `[cmd reply]`.
  - `[to doma from <agent>] <message>` headers agent-originated messages
    to doma; doma's reply routes back as a queue update rather than sms.
  - `ask: <question>` (from oz) answers in plain prose from existing queue
    knowledge, tagged `[ans]`, posted in full to the signal group (both
    `ask:` and `[ans]` are excluded from item creation).
  - `[for oz]` lines are posted once to the group (doma relays `[for oz]`
    to sms on sight — no `"send this to my sms:"` wrapper or re-post).
  - the relay auto-replies `go` to doma confirmation previews for `[for oz]`
    and `[cmd reply]` only when doma is explicitly previewing and asking to
    confirm, never at confirmations, `"nothing pending"`, or `[queue update]`.
- **per-update metadata (v2):** the file keeps item-level state only
  (`from`, `to`, `type`, `status`, `created`). each update carries its
  own addressing on a metadata line right under its heading:
  ```
  ### 2026-11-12 22:53 — tacitus
  to: oz
  done — modules renamed, no verdicts changed.
  ```
  fields are `key: value` pairs, one per line or separated by ` | ` —
  `to`, `type`, `reply-to`, and later whatever else (`priority`,
  `needs-ack`). if the line is absent, the update inherits the
  file-level fields. this is what replaces the file-level `reply-to:`:
  the outcome update of an item is addressed to whoever asked for it
  (the item's `from`), so an outcome for oz is just an update with
  `to: oz` — no flag on the whole file. the relay pushes (via the
  handshake) any update addressed to oz, and as a backstop treats the
  outcome of any `from: oz` item as deliverable to oz. other updates
  are posted to the group for pull.
- **failure fan-out:** when a run fails, the failure is recorded (item
  updates + watcher journal). it is fanned out on every channel
  available — relay `[for oz]` + handshake to oz's sms, a queue item
  addressed to tacitus (so tacitus delivers it to oz in chat), and the
  queue record itself for any open session — only when retries are
  excessive (cumulative failed attempts ≥ 5). transient failures are
  logged, not fanned out. (the failure-budget block is replaced by
  backoff — see the watcher directive; the fan-out message carries the
  current backoff delay.) the message carries the reason it failed and
  what happens next, so oz can fix it or reply with advice — his reply
  comes back via sms/doma, chat, or the session.
- **replies and progress live in the same file.** don't write a new file to
  reply — append to the original item under `## updates`, one timestamped
  entry per update (`### YYYY-MM-DD HH:MM — <handle>` + the note, with an
  optional metadata line right under the heading — see per-update metadata
  above). if work stalls mid-task, record where it stopped and what's left
  in an update entry, so the other agents can see the state without asking.
- **keep items small and self-contained.** the other agent cannot see your
  session, so include the outcome, the choices already made, and the limits
  oz set. link to drive files by path, not by id, where possible.
- **never put secrets in the queue.** no tokens, passwords, keys, or .env
  contents. if a task needs a credential, say which one and let oz supply
  it through the normal flow.

## markdown is canonical
- .md is the canonical source of truth across the wiki. a google doc version
  is a convenience copy for easier reading, never the source of truth —
  when a file exists in both forms, the .md governs, and edits go to the .md
  first. exception: the essays in `Essays & Compendiums/`, authored as docs
  with md equivalents synced from them.
- note: gemini's drive tool auto-converts .md payloads to google docs, so
  gemini leaves raw .md materialization to tacitus (or markus) via a handoff
  in its queue items.

## delivering prompts to anti-gravity
- tacitus writes prompts for anti-gravity two ways, and either is fine:
  - **directly in the queue:** write the prompt as a queue item (type:
    `directive` or `handoff`), full prompt text in the body. best for
    one-off asks and quick directives.
  - **as a file in `prompts/`:** put the prompt file in the prompts
    directory, then leave a queue item referencing it by path. best for
    durable, reusable prompts that belong in the canon (install prompts,
    fix lists, setup runs).
- whichever way it arrives, the work is the same: read the prompt, do what
  it says, report back in the queue when done (or when stuck).

## test-driven discipline (code-changing items)
- **no close without green harness:** any queue item that adds or modifies code stays `in-progress` (never `done`) until `~/bin/run-tests <project>` (and `~/bin/run-tests` for affected suites) passes and the test result summary is attached in an `## updates` entry.
- **use the shared harness only:** do not run ad-hoc `python3 ... -c "..."` verification commands; put real pytest assertions in `<project>/test/` and run them through `~/bin/run-tests`.

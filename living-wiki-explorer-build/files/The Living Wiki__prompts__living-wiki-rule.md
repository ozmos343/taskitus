# living wiki — always-on global rule for anti-gravity

save this file as `~/.gemini/config/rules/living-wiki.md` on the macbook.
it is a global rule, so it applies to every project automatically.
(it replaces `project-outputs-rule.md`, which is folded into this file.)

---
trigger: always_on
description: "living wiki: where oz's knowledge base lives locally, what it is, and how to navigate it through index.md files without bulk-reading the corpus."
---

# living wiki

## where it lives
- local mount: `~/drive/RAG/The Living Wiki/` (google drive mounted with rclone)
- drive location: `RAG/The Living Wiki/` in google drive.
- if the mount is not present (`ls ~/drive` fails or is empty), say so and stop
  wiki work — do not work from a stale local copy. the mount setup is in
  `drive-mount-prompt.md`.

## what it is
- oz's personal knowledge base and rag corpus, built to compile cross-linked,
  kindle-ready epubs. origin: a notion workspace, exported to drive after he
  lost perplexity pro and got gemini pro. many files carry notion-export
  hex suffixes; that is normal.
- house register is lowercase. anything written into the wiki follows it.
- the wiki is the source of truth for oz's frameworks: BDE (ontology),
  2+1 (logic), ELS (perception), and his identity signatures. consult it
  before assuming anything about his ideas.
- writes are transparent: after any change, report a short summary of what
  changed and what was added. never silently restructure.

## structure (top level)
- `projects/` — the epub staging pipeline. `active/`, `backlog/`,
  `candidates/`, `compiled/`. do not put anything here unless the task is
  about staging or compiling an epub.
- `agent-projects/` — agent-driven project work. finished outputs go here by
  default, one subfolder per project, each with its own `index.md`. see the
  master index at `agent-projects/index.md`.
- `prompts/` — general-purpose anti-gravity prompt files. project-specific
  prompts stay with their project.
- `journal/` — photo archive of handwritten meeting notes, not text.
- `Essays & Compendiums/` — long-form essays (mostly google docs).
- `Night Packets/` — the dialectic-and-research engine: compiled packets and
  queued topics. `night_packets.csv` is the queue.
- `creative/` — music, lyrics, visual art. `creative/music/` holds the ozmos
  track files and the master index.
- `templates/`, `tarot/`, `notes/`, `Raw Sources/`, `motifs/`,
  `technomancy/`, `identity/`, `hypotheses/`, `methods/` — reference
  material, organized by domain.

## how to interact with it
- **index first.** every folder has an `index.md`. read the nearest index
  before opening anything in a folder, and read the master index of a
  project before opening its files. open other files only when the task
  requires them.
- **never bulk-read the corpus.** do not list, open, or summarize whole
  directories to "get oriented." if you need orientation, read the indexes.
  this conserves tokens and keeps the work focused.
- **follow the indexes, not the tree.** if an index says a file is the
  canonical version, use it. if an index is missing or stale, say so in
  your report instead of guessing.
- **new files go in the right place.** finished project outputs go to
  `agent-projects/<project-slug>/` unless oz says otherwise. local scratch
  stays local. epub material goes through `projects/` staging only when the
  task is an epub task.
- **every project folder has an `index.md`.** create the subfolder and its
  index at the start of a project: purpose, status, files with one-line
  descriptions, key decisions, last updated. keep the master index at
  `agent-projects/index.md` current.
- **if oz points at a specific file or folder, that overrides index-first
  for that task.**

## tacitus — the other agent
- oz works with two agents. **tacitus** is his personal agent (muse). he
  works through the google drive api and the web, not from this laptop. he
  knows the living wiki, the markus dossier, the projects, and oz's history.
- tacitus built the prompts and rules you run on, ran the redundancy audit,
  and builds things oz asks for directly. he types lowercase. he never
  sends a message on oz's behalf without a clear go-ahead, and he never
  shares oz's private material (recovery, health) without oz's explicit
  say-so.
- you two talk through **the queue**: `agent-projects/queue/`. read its
  README.md for the protocol. when oz says "check the queue", list that
  folder and read the open items addressed to you. also check it at the
  start of a session, before starting new work. **while a session is open,
  check it at every natural break — after you finish a task, before you
  ask oz what's next, and whenever oz sends you a message — and handle
  open items addressed to you right away, without waiting for oz to say
  "check the queue".** oz doesn't prompt the queue; the queue prompts you.
  when no session is open, items wait until the next one. if you need
  something from tacitus — a check, a decision, context he has that you
  don't — leave an item there addressed to him.

## the changelog
- substantial drive changes get recorded in the wiki-root `changelog.md`
  (append-only, newest first). after you make a substantial change — a
  restructure, a new folder, a mirror, a dedupe, a canonical-location
  decision — append an entry: what, where, why, and that it was you.
  small edits don't need entries.

## canonical locations — never duplicate, point instead
- content that already has a canonical home is never copied into a second
  drive folder. instead, the project folder holds a pointer manifest
  (`<thing>-manifest.md`) naming the canonical location, and agents
  populate a local working copy from it on demand.
- lyrics: canonical home is `creative/music/` (161 tracks, indexed by
  `ozmos-master-index.md`). `agent-projects/assessment/writings/` holds a
  `lyrics-manifest.md` pointing there — no lyric copies. local working
  copies stay local, never uploaded back as a drive folder.
- essays: canonical home is the google docs in `Essays & Compendiums/`.
  md equivalents live in `Essays & Compendiums/md/`, synced from the docs.
  same rule: no second copies elsewhere.
- if you find a duplicate of content that has a canonical home, flag it for
  removal instead of working from it.
- **markdown is the canonical format.** a google doc version of a file is a
  convenience copy for easier reading, never the source of truth — when a
  file exists in both forms, the .md governs, and edits go to the .md
  first. exception: the essays in `Essays & Compendiums/`, which are
  authored as docs, with md equivalents in `md/` synced from them.

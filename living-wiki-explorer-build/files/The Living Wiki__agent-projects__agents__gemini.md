# agent profile: gemini

- handle: gemini
- aliases: none
- status: active
- added: 2026-11-12

## execution environment & access

- runtime: cloud conversational interface with integrated google workspace
  tools (google drive api, workspace context search, web search).
- filesystem access: accesses RAG/The Living Wiki/ directly via the google
  drive api (read, search, create, copy, metadata/folder moves). does not
  have a local shell, local ~/drive fuse mount, or direct access to oz's
  macbook filesystem.
- session visibility: cannot inspect active sessions of tacitus or markus;
  communicates asynchronously via `agent-projects/queue/`.

## capabilities & strengths

- workspace & wiki navigation: follows index-first discipline across
  RAG/The Living Wiki/, auditing structure, updating indexes/changelogs, and
  staging superseded files to ToTrash/ without deletion.
- synthesis & architecture review: deep analytical evaluation, multi-project
  planning, structural documentation, and cross-referencing across essays,
  notes, and agent projects.
- queue interoperability: reads open queue items, leaves directives/handoffs/
  info packets for tacitus and markus, and updates
  `agent-projects/queue/index.md`.

## operational constraints

- no local execution: cannot run local cli commands, bash scripts, python
  builds, git pushes, or rclone checks on the laptop — route local execution
  tasks to markus.
- house conventions: writes in lowercase register across wiki artifacts,
  never deletes files (routes removals to ToTrash/), never puts
  secrets/tokens in the queue, and links drive files by path rather than raw
  id.
- raw .md materialization: gemini's drive tool auto-converts .md payloads to
  google docs — it cannot emit raw .md files directly. .md creation and
  updates route to tacitus (or markus) via a handoff in its queue items.

## when to route here

- architectural reviews, documentation synthesis, index/registry updates,
  cross-wiki checks, or collaborative planning directly in drive when oz is
  working from the gemini web/app interface.

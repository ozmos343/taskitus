# living wiki — changelog

append-only log of substantial changes to the wiki. one entry per change:
what, where, why, and who did it (tacitus / anti-gravity / oz). small edits
don't need entries; restructures, new folders, mirrors, dedupes, and
canonical-location decisions do. newest first.

## 2026-11-13 — ALIGNMENT.md fixes + spec v3.1 decision
- what: fixed the ALIGNMENT.md scorecard (33/6/3 → 31/8/3, 73.8%/19.0%/7.1%) and the two `writings/lyrics/` path lines (201, 329) to `creative/music/`; oz approved both fixes. spec v3.1 kept (oz deferred the call to tacitus): the anti-caricature audit is sound and already live in the spec, the laptop GEMINI.md, and the HF space — rolling back would be churn. the propose-only violation is recorded: future spec/kernel changes go through proposal + approval.
- where: `agent-projects/assessment/ALIGNMENT.md`
- why: the scorecard arithmetic was off by two and the lyric paths pointed at a location that doesn't exist; both verified against the live drive copy.
- by: tacitus (fixes + decision)

## 2026-11-12 — gemini joins the queue; agents/ directory created
- what: gemini joined as the third node on the queue; created `agent-projects/agents/` (index + tacitus/markus/gemini profiles) and registered in the master index; queue readme/index rewritten as google docs, then reconciled back to canonical .md (gemini's drive tool auto-converts .md to docs, so .md materialization routes to tacitus via queue handoffs).
- where: `agent-projects/agents/`, `agent-projects/queue/`
- why: oz linked gemini in; three agents need a shared roster and routing rules, and md stays the source of truth.
- by: gemini (directory + onboarding), tacitus (.md reconciliation)

## 2026-11-12 — queue created (ipc between tacitus and anti-gravity)
- what: new folder `agent-projects/queue/` with a protocol readme, an index,
  and a first message from tacitus introducing himself to anti-gravity.
- where: `agent-projects/queue/`
- why: oz works with two agents and interops between them; the queue is the
  channel for information and directives in both directions. "check the
  queue" is now a real instruction for either agent.
- by: tacitus

## 2026-11-12 — changelog created
- what: this file.
- where: wiki root
- why: substantial drive changes need a record future sessions can refer to.
- by: tacitus

## 2026-11-12 — redundancy fixes running (anti-gravity)
- what: the nov 12 redundancy audit's fix list (sections a–f) is being
  executed from `prompts/redundancy-fixes-prompt.md`. removals go by move to
  a drive-root `ToTrash/` folder, never by delete. essays md/ (19 exports)
  and 7 files moved to ToTrash already done by tacitus's worker before the
  run moved to anti-gravity.
- where: whole wiki; report at `agent-projects/redundancy-audit-2026-11-12.md`
- why: the nov 12 project sweep ballooned the wiki from 72 folders / 933
  items to 572 folders / 1,986 items (358 empty folders, unindexed mirrors).
- by: anti-gravity (prompt + audit by tacitus)

## 2026-11-12 — canonical locations: point, don't duplicate
- what: new rule (living-wiki rule, "canonical locations" section) plus
  `agent-projects/assessment/writings/lyrics-manifest.md`. lyrics live in
  `creative/music/` (161 tracks); essays live as google docs in
  `Essays & Compendiums/` with md equivalents in `Essays & Compendiums/md/`.
  content with a canonical home gets a pointer manifest, never a second copy.
- where: `agent-projects/assessment/writings/`, `Essays & Compendiums/md/`
- why: the sweep created a 161-track lyric mirror and 19-essay triplicates.
- by: tacitus

## 2026-11-12 — agent infrastructure: prompts, rules, projects
- what: new folders `prompts/` (general-purpose anti-gravity prompt + rule
  files) and `agent-projects/` (agent project outputs, own master index);
  10 projects mirrored in from anti-gravity's local work plus a `skills/`
  project; global rules written for living-wiki navigation, session
  learning (skills + knowledge base), auto-mirror, project startup sync,
  and the markus persona.
- where: wiki root, `agent-projects/`
- why: oz wants anti-gravity to move stuff in and out of drive instead of
  him running a browser, and to keep agent outputs indexed and canonical.
- by: tacitus (prompts/rules) + anti-gravity (project sweep)

## 2026-11-12 — full index.md coverage
- what: all 72 wiki folders now have an index.md (65 generated this day).
  agents navigate index-first instead of bulk-reading the corpus.
- where: whole wiki
- why: the wiki is a rag corpus; index discipline keeps agent reads cheap
  and targeted.
- by: tacitus

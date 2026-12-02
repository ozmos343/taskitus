# living wiki redundancy fixes — run this prompt in anti-gravity

paste this whole block into anti-gravity as one prompt. it executes the full
fix list from the nov 12 redundancy audit. work on the mounted drive at
`~/drive` — everything below is a path under
`~/drive/RAG/The Living Wiki/` unless it says otherwise.

```
execute the living wiki redundancy fixes. read the audit report first:
`~/drive/RAG/The Living Wiki/agent-projects/redundancy-audit-2026-11-12.md`
(325 lines: method, headline numbers, sections 1–6, fix list A–F, and a
corrections section at the end). the fix list in that report is the plan;
this prompt restates it with the decisions oz already made. where the two
disagree, this prompt wins.

## ground rules — these override everything else
- NEVER delete anything. no `rm`, no drive delete, no emptying trash. every
  item the plan says to remove gets MOVED to `~/drive/ToTrash/` instead
  (create it at the drive root if it doesn't exist). moving is reversible;
  deleting is not. oz deletes the ToTrash folder himself once he's reviewed
  it.
- ToTrash layout: one subfolder per origin, e.g. `ToTrash/bounty-targets/`,
  `ToTrash/assessment-writings/`, `ToTrash/plates-duplicates/`,
  `ToTrash/csv-duplicates/`, `ToTrash/essay-exports/`. move whole folders
  where possible instead of their contents one by one.
- IDEMPOTENCY: another agent started this work and was stopped partway, so
  some fixes may already be done. before each fix, check current state — if
  it's already done, skip it and note that in the fix log. never create a
  duplicate by re-running a fix that already landed.
- verify after each fix: re-list the folder, re-read the index, re-count.
  if a fix turns out wrong or blocked, record it in the fix log and move on
  — don't force it.
- work section by section, A through F, in order. B2 (essays md/) must come
  before B1's writings/ move, so the md equivalents exist before their
  copies are moved away.
- house register is lowercase for anything written into the wiki.

## A. sweep cleanup (biggest win, lowest risk)
- A1. `agent-projects/bounty/targets/` — 364 empty folders, the fastchat +
  mage-ai directory trees with zero files. move the whole `targets/` folder
  to `ToTrash/bounty-targets/`. keep `bounty/index.md` + `session-log.md`;
  add a note to `bounty/index.md` saying where the target repos live
  instead (local git clones on the laptop).
- A2. mobile-games + ipso-fable: move ONLY genuinely empty subfolders to
  `ToTrash/mobile-games-empty/` and `ToTrash/ipso-fable-empty/`. IMPORTANT:
  mobile-games is NOT empty — it holds 59 files (58 game folders with
  info.md pages, archero-2 with real run logs). never move a folder that
  holds files. ipso-fable/wiki/ has 13 empty subfolders. add
  `agent-projects/mobile-games/session-log.md` (an index.md already exists
  there — read it first, update it if it doesn't reflect the real
  contents).
- A3. add `agent-projects/miscellanea/session-log.md` (the only project
  missing one).
- A4. night packet csv pairs at the wiki root: two pairs, each byte-identical
  (`Night Packet — Topic Queue ... .csv` vs `..._all.csv`, and
  `Night Packets ... .csv` vs `..._all.csv`). keep the plain-named copy of
  each pair, move the `_all` copy to `ToTrash/csv-duplicates/`, then move
  the survivors into their folders (`Night Packet — Topic Queue/` and
  `Night Packets/`).

## B. mirrors — index or remove (oz's canonical-location pattern)
the pattern, already established: content that has a canonical home is
never copied into a second drive folder. instead the project folder holds a
pointer manifest naming the canonical location, and agents populate a local
working copy from it on demand. see the living-wiki rule for the general
form, and `agent-projects/assessment/writings/lyrics-manifest.md` for the
lyrics example.
- B2 FIRST. essays: canonical stays the google docs in
  `Essays & Compendiums/`. create `Essays & Compendiums/md/` and export one
  .md per doc into it — all 19 essays, clean filenames (no `.md.docx` /
  `.md.md` double extensions). use rclone's drive export to markdown (or
  the drive export command) — one file per doc. this md/ folder is the
  single home for md equivalents and the sync target going forward. note
  the choice in the essays index.
- B1. `agent-projects/assessment/writings/`: the `lyrics-manifest.md`
  pointer is already in place. after B2 is done, move the 161 lyric mirror
  files (`writings/lyrics/`), the 19 .docx essay copies, and the 19 .md
  essay copies to `ToTrash/assessment-writings/`. then add a `writings/`
  section to `agent-projects/assessment/index.md` stating the manifest
  pattern and the canonical locations (lyrics → `creative/music/`, essays
  → `Essays & Compendiums/` + `Essays & Compendiums/md/`).
- B3. `antigravity-prompts.md`: keep the wiki-root copy, move the
  `agent-projects/assessment/` copy to `ToTrash/prompts-duplicate/`, and
  note in the assessment index where the canonical copy lives.
- B4. `ipso-fable/raw/` vs `raw sources/`: keep the cleaner ipso-fable
  copies of the 4 proposal files; move the notion-export duplicates in
  `raw sources/` to `ToTrash/raw-sources-dupes/`. the other 13 files in
  `ipso-fable/raw/` (extra pdfs/md variants, `llm_wiki_seed.tar.gz`) need a
  keep-or-archive call each — record your call per file in the fix log;
  archive means moving to an `archive/` subfolder under `ipso-fable/raw/`.

## C. poetry / old.log third copy
- C1. extract `agent-projects/gemini/raw/poetry/corpus.zip`'s poem-055…138
  into `agent-projects/gemini/raw/poetry/` (84 files; the zip is verified
  to contain them, poem-001 inside is byte-identical to the folder copy).
- C2. link `agent-projects/gemini/raw/poetry/` and
  `creative/music/cito-nihil-lyrics/` to each other, both ways, and add a
  provenance line to the cito index noting this folder holds the same
  pieces 1–54 in `poem-nnn.md` form. LINK ONLY — do not merge the
  collections; oz hasn't decided merge vs link.
- C3. fix `loggern_index.md` so its 138 rows match the files present
  (after C1 they will).

## D. plates
- D1. merge the 12 duplicated plate folders into 5 (09, 10, 11, 12, 13):
  one folder each holding `image.jpg` + the current `meta.md` +
  `index.md`. for plates 10 and 12, read both `meta.md` docs and keep the
  better one (wording differs only) — record which you picked and why in
  the fix log. move the emptied duplicate folders to
  `ToTrash/plates-duplicates/`.
- D2. bundle plates 16–23 into subfolders from the 8 loose jpgs at
  `plates/` level; reconcile the registry's bundle slugs with the actual
  filenames (e.g. registry `18-shadow-cloak-collar` vs file
  `plate-shadow-cloak-yellow-collar.jpg`; registry `20-diptych-violet-oculus`
  vs `plate-diptych-violet-oculus-chamber.jpg`).
- D3. move the ledger index (`plates/index.md`, "plates index & codex
  ledger", covers only plates I–II with nonexistent .png refs) to
  `ToTrash/plates-duplicates/`.
- D4. plate 06 (`06-hell-oh-crown`): no image exists anywhere for it, so
  it can't be created from available material — remove its row from the
  registry index (an edit, not a deletion of content).

## E. index links
- E1. `creative/music/ozmos-master-index.md`: fix the 8 doc-only rows
  (tracks 04, 11, 127, 131, 152, 153, 154, 155) — convert those tracks to
  .md (preferred; then the index is uniformly 161 .md links). export each
  of the 8 google docs to markdown and create the .md files in
  `creative/music/`, then update the index rows.
- E2. plates registry: fix the 9 bundle paths after D2/D4 so every row
  resolves.
- E3. make the generated `index.md` filename tables linkable (relative
  markdown links), including the cito + deviantart index tables. all 72
  generated indexes + the two collection indexes; verify a sample of links
  resolve.
- E4. night packet csvs: fill the queue `packet` column with links to the
  compiled packets; update the 5 stale queue statuses (2+1 pattern or
  projection, bde's determinism problem, games that mutate their own rules,
  governance without suzerainty, olo without ontology) from
  proposed/accepted/in progress to exported; fill or drop the empty
  `gemini link` / `kindle pdf` / `perplexity link` / `bed-read verdict`
  columns in the packets csv.
- E5. regenerate the wiki-root `index.md` — ONLY after the wiki-root
  `assessment/` folder is gone (oz is deleting that himself). check first
  whether it still exists; if it does, skip E5 and note it in the fix log.

## F. naming + small fixes
- F1. rename the 7 hex role pages `index <hex>.md` →
  `about-<section>.md` (creative, tarot, notes, motifs, technomancy,
  identity, hypotheses). a rename is a move, not a deletion.
- F2. rename the `\` file in `agent-projects/gemini/` to a real name
  (e.g. `hyprland-autogenerated.conf`); diff it against `hyprland.conf`
  first and record the diff result in the fix log; keep the current config.
- F3. `creative/music/lyrics/` docs: pick the canonical form per track
  (md vs doc); restore the 3 lost tags on track-03's md
  (`#chip-hop #snake-jazz #trap`) or confirm the doc is the stale one.
  tracks 158/159/160 were not compared in the audit — compare them before
  consolidating.
- F4. vogon verse vols 1/2/11: mark the canonical build per volume. vols
  1–2 share track sets but differ in commentary — compare the builds
  against the log/index and pick the one matching canonical track content
  best; suffix the alternate `-alt-build`. do NOT move either copy to
  trash; record your reasoning. vol 11's two copies cover different track
  sets (24 tracks only in one, 23 only in the other): check which set
  matches the intended volume scope and pick; if genuinely ambiguous, flag
  it in the fix log and leave both unmarked.
- F5. create the two motif entries (`the validating witness`,
  `signal precedes instrument`) as proper motif pages in `motifs/`,
  following the existing motif entry format and grounding them in the
  essays that use them (see `on_friction_and_traction` and the
  essays/tracks survey notes). if you cannot ground them in actual wiki
  content, remove them from the motifs index intro instead and say so.
  same treatment for the wren / little bird synchronicity entry and the
  `wso_track_sequence` audit if they are quick; otherwise note them as
  remaining todo.
- F6. `todo.md`: mark "establish session log convention" done (after A2/A3
  all 10 projects have session-log.md) or note what is still missing.

## judgment calls
- vol 11 track set: decide from evidence if you can; flag in the fix log
  if ambiguous.
- plate 06: resolved above — drop the row, no source material exists.
- meta.md picks for plates 10/12: pick the better wording, record why.
- vogon canonical builds: pick from evidence, record reasoning; flag vol
  11 if ambiguous.
- poetry merge vs link: LINK only (do not merge).

## deliverables + final report
1. all fixes applied in drive (except removals, which are moves to
   `~/drive/ToTrash/`).
2. `~/drive/RAG/The Living Wiki/agent-projects/redundancy-fix-log.md` —
   per-item log: what was done, what was moved to ToTrash, what was
   skipped as already-done, what was flagged, verification steps.
3. `~/drive/RAG/The Living Wiki/agent-projects/trash-manifest.md` — one
   line per moved item: name, original path, new location in ToTrash, why.
4. report back to oz: counts of fixes applied by section, how much is in
   ToTrash, and the flagged items needing his call.
```

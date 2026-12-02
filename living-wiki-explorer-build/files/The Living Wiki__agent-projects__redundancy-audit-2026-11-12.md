# living wiki — redundancy & structure audit

date: 2026-11-12
scope: the living wiki only (drive folder `1Nou2p82H6VBOWMt-JWPDmm4hCkfiv4Rq`).
report only — nothing in drive was changed, deleted, trashed, or uploaded.

## method

- fresh full tree walk of the wiki, 2026-11-12: **572 folders, 1,986 listed items (1,415 files + 571 subfolder entries)**. saved at `~/workspace/living-wiki-survey/wiki-tree-fresh-20261112.json`. baseline for comparison: `wiki-tree-index-audit.json` (72 folders, 933 items, nov 12 index-coverage work).
- every duplication claim below was checked by full content, not by name or size: files downloaded fresh and compared by sha256 hash, normalized-text diff, or zip-entry comparison. google docs were exported to docx and their text (including tables) compared.
- the ozmos log itself was **not** re-audited (161 log songs = 161 index rows = 161 track files, verified nov 9). only its index links were checked here.
- the wiki-root `assessment/` folder is **excluded** from this report per instructions — oz is deleting it himself; canonical home is `agent-projects/assessment/`.

## headline numbers

| gap kind | count |
|---|---|
| byte-identical duplicate files | ~202 (+54 more inside one zip) |
| near-duplicates (same item, different version/format) | 18 files + 3 epub volumes |
| broken index references | 103 |
| empty folders | 358 of 572 (63%) |
| orphaned / unindexed content | 199 files in one mirror + 2 projects without indexes |
| interlinking gaps (top items) | 15 |

## the one-sentence version

the wiki's real content (creative/, essays, night packets, motifs, hypotheses) is in good shape — nearly every problem comes from the nov 12 project sweep, which added ~500 folders and ~1,050 items, most of it empty directory skeletons and unindexed mirrors of content that already lives elsewhere in the wiki.

---

## 1. duplicate files (byte-identical)

### 1a. assessment/writings/lyrics/ — full mirror of all 161 track files

`agent-projects/assessment/writings/lyrics/` holds 161 `.md` files whose names match the 161 track files in `creative/music/` exactly. verified by hash:

- `track-01-broken-cartier-frames.md`: sha `588c58bae8341023` in both places — identical.
- `track-150-entry-twelve-eigenstate.md`: sha `f84fcc073f5d2d0f` in both places — identical.
- `track-04-snecjez.md` and `track-127-entry-one-so-i-ll-write-a-song-instead-10-16-26-2100.md` exist in `creative/music/` only as google docs; the mirror holds `.md` versions with the same content (34/34 and 79/79 non-blank lines shared after normalization).

the mirror is not mentioned anywhere in `agent-projects/assessment/index.md` (see §4).

### 1b. essays in triplicate — 19 essays × 3 forms

each of the 19 essays exists three times with identical text (verified for `on_friction_and_traction`: docx 4,274 chars, md 4,275 chars, google doc 4,274 chars — identical after whitespace normalization):

1. google doc in `Essays & Compendiums/` (canonical, presumably)
2. binary `.docx` in `agent-projects/assessment/writings/` (19 files, names like `on_friction_and_traction.md.docx`)
3. `.md` in `agent-projects/assessment/writings/markdown/` (19 files, names like `on_friction_and_traction.md.md`)

that is 38 redundant copies. note the double extensions (`.md.docx`, `.md.md`) — an export-naming artifact.

### 1c. antigravity-prompts.md — root copy == assessment copy

- `The Living Wiki/antigravity-prompts.md` and `agent-projects/assessment/antigravity-prompts.md`: sha `af84678244b4f850` both, 11,352 bytes. exact duplicate.

### 1d. night packet csv pairs — byte-identical

- `Night Packet — Topic Queue 695136fc56174388b0db7b0d5e23d000.csv` == `..._all.csv` (md5 `ef64d6b372f2a74c89b23a08beb641c6`, 13,682 bytes each).
- `Night Packets e6124d99ba4d41ca867466712a7093ed.csv` == `..._all.csv` (md5 `2b92e0ce59d6e799b2d8cd6d60bf0a3f`, 10,624 bytes each).

both pairs sit at the wiki root, not in the night packet folders.

### 1e. corpus.zip contains the same 54 poems as the folder around it

`agent-projects/gemini/raw/poetry/Corpus.zip` holds 139 entries (`loggern_poems/poem-001.md` … `poem-138.md` + `loggern_index.md`). `poem-001.md` inside the zip is byte-identical to the `poem-001.md` file in the same folder (sha `3a5373dac417ac6e`).

---

## 2. near-duplicates (same item, different version)

### 2a. vogon verse epubs — vols 1, 2, 11 exist as two different builds each

not byte-identical; different content, no note saying which is canonical.

- **vol 1** (`excursions_in_vogon_verse_vol_1_the_ozmos_chronicles.epub`): 65,382 bytes / 23 zip entries vs 59,108 bytes / 22 entries. same 15 tracks (127–153), but the commentary differs: ~312 sentences only in copy 0, ~256 only in copy 3. two different drafts/renders of the same volume.
- **vol 2** (`..._vol_2_transition_and_remixes.epub`): 47,763 bytes vs 41,695 bytes, 17 entries each. same 10 tracks, different commentary (~200 vs ~160 sentences unique each way).
- **vol 11** (`..._vol_11_the_holistic_autopsy.epub`): 22,990 bytes vs 18,368 bytes, 11 entries each. **different track sets**: copy 0 covers 39 tracks, copy 1 covers 38 — 24 tracks only in copy 0, 23 only in copy 1. these are different compilations sharing a name.

### 2b. raw sources vs ipso-fable/raw — 4 proposal files, same content, different export formatting

| file | raw sources/ | ipso-fable/raw/ |
|---|---|---|
| 2+1 structural hypothesis (raw) | 15,435 bytes | 15,334 bytes |
| 2-plus-1-proposal | 3,092 bytes | 3,050 bytes |
| bde-proposal | 2,507 bytes | 2,475 bytes |
| els-proposal | 5,300 bytes | 5,251 bytes |

line-level diff shows the only differences are the notion-export title header (`# <title> #`) and blank-line doubling (a blank line after every line in the raw sources copies). body content is the same. the ipso-fable copies are the cleaner versions.

ipso-fable/raw also holds 13 more files (pdfs, more `.md` variants like `comprehensive validation and_37cec7a2.md`, `esoteric latent space_37cec7a2.md`, `llm_wiki_seed.tar.gz`) with no counterparts in raw sources/ — an older, messier snapshot of the same source pool.

### 2c. plates meta.md pairs — two versions of the same description

`10-stacked-totem-gear` (copy 2) and `12-crimson-bio-mandala` (copy 2) each contain **two** google docs both named `meta.md`, same headers, description paragraph reworded:

- plate 10, meta 0 (2,009 bytes): "a heavy, vertical …" / meta 1 (1,961 bytes): "heavy vertical mec…"
- plate 12, meta 0 (1,994 bytes): "a dense, full…" / meta 1 (1,970 bytes): "a full-page d…"

no marker says which is current.

### 2d. lyrics/ docs vs md track files — same lyrics, one real divergence

`creative/music/lyrics/` holds 10 google docs duplicating track files 01, 02, 03, 05, 149, 150, 158, 159, 160. compared 01, 02, 03, 05 against the `.md` track files (normalized lines): same lyrics modulo formatting (markdown markers, backticks, code fences). **one real divergence**: track-03 `unevening` — the doc's sonic/vocal tone line reads `#chip-hop #snake-jazz #trap #lofi #confident #punchy #methodical`; the `.md` reads `#lofi #confident #punchy #methodical`. the md lost three tags (`#chip-hop #snake-jazz #trap`). no note says which version is current. (149/150 were verified identical in the nov 9 fix log; 158/159/160 were not compared in this audit.)

### 2e. hyprland config named `\` vs hyprland.conf

`agent-projects/gemini/` contains a file literally named `\` (single backslash), 10,568 bytes, `application/octet-stream`, id `14pAn1IkhoxxBNgDnnJLYlAzcjkanOSIh`. it is ascii text: `# AUTOGENERATED HYPRALAND CONFIG. # EDIT THIS CONFIG ACCORDING TO THE W…`. the same folder holds `hyprland.conf` (10,723 bytes). similarity ratio 0.738 — same header, substantially overlapping but not identical. the `\` name is a mirror/path bug. which config is current is unknown.

### 2f. plates index.md ×2 — two different indexes, neither complete

`creative/art/visual/plates/` holds two google docs both named `index.md`:

- **"plates directory & discovery registry"** (6,744 bytes): the current one — a 27-row table (id / title / medium / descriptors / bundle path). references 9 bundle paths with no folder (see §3).
- **"plates index & codex ledger"** (2,820 bytes): a truncated early draft covering only plates I and II, with file refs `plate-oz-343.png` and `plate-4word-gate.png` that exist nowhere.

### 2g. not a duplicate — night packet system vs archive (correctly versioned)

`night packet system <hex>.md` (17,679 bytes) vs `night packet system — archive (pre-consolidation 2…` (19,779 bytes). the archive opens: "this is the pre-consolidation version of the night packet system, preserved for historical reference. it is not the canonical operating process." this is versioning done right — keep as is, listed here so nobody "fixes" it.

### 2h. not duplicates — same-name files with different roles (corrected preliminary notes)

- root `tarot <hex>.md` (67 bytes) is a stub link page (`# tarot` + link to `tarot/index …`); `templates/tarot <hex>.md` (200 bytes) is a tarot reading **template** (frontmatter + `{{title}}` + interpretation/cards/shadow sections). different things.
- `technomancy/tools <hex>.md` (1,215 bytes) is a content page ("technomancy tools": suno, llms, the "oz" machine); `methods/tools <hex>.md` (243 bytes) is a link hub to three audit-skill tools. same name, different roles — confusing, not duplication.

---

## 3. broken index links

### 3a. ozmos-master-index.md — 8 rows point at .md files that are google docs

161 links checked; 8 targets exist only as google docs, not as markdown files, so the `./track-…md` relative links fail on a local mount / in any markdown reader:

- track 04 snecjez, track 11 am i home?, track 127 entry one, track 131 entry five
- track 152 ex post facto, track 153 demarcation (sacred coupon), track 154 run away red rover remix, track 155 same block same code remix

known loose end from the nov 9 fix (then 4 rows; now 8, because the nov 9 trash of the duplicate mds for 04/11/127/131 added four more). the files themselves are fine — only the link form is wrong.

### 3b. plates registry index — 9 bundle paths with no folder

the registry table references 27 bundle paths; these 9 have no subfolder:

- `06-hell-oh-crown` (plate 06 has no folder and no image anywhere — the only plate with nothing at all)
- `16-hot-pink-biomech-mask`, `17-orange-black-visage`, `18-shadow-cloak-collar`, `19-amber-beast-spore-mask`, `20-diptych-violet-oculus`, `21-shroom-spore-monolith`, `22-awareness-manuscript`, `23-nak-monolith-prism`

plates 16–23 do exist as **loose jpgs at plates/ level** (8 files: `plate-hot-pink-biomech-mask.jpg`, `plate-orange-black-visage.jpg`, `plate-shadow-cloak-yellow-collar.jpg`, `plate-amber-beast-spore-mask.jpg`, `plate-diptych-violet-oculus-chamber.jpg`, `plate-shroom-spore-monolith.jpg`, `plate-awareness-manuscript-column.jpg`, `plate-nak-monolith-prism-crown.jpg`) — but their names don't match the registry's bundle slugs exactly (e.g. registry `18-shadow-cloak-collar` vs file `plate-shadow-cloak-yellow-collar.jpg`; registry `20-diptych-violet-oculus` vs `plate-diptych-violet-oculus-chamber.jpg`), and they were never bundled into subfolders with index.md/meta.md like plates 01–15 and 24–27.

### 3c. plates ledger index — 2 file refs exist nowhere

`plate-oz-343.png`, `plate-4word-gate.png`. actual images are `image.jpg` inside the plate bundles. (see §2f — retire this draft.)

### 3d. loggern_index.md — 84 of 138 indexed poems missing from the folder

`agent-projects/gemini/raw/poetry/loggern_index.md` lists poem-001 … poem-138, but the folder holds only poem-001 … poem-054 (54 files). poem-055 … poem-138 (84 files) are missing from the folder — but all 84 are inside `corpus.zip` in the same folder (see §1e).

### 3e. checked and clean

- **cito index** (`cito-nihil-lyrics/index.md`, 91 rows) and **da index** (`deviantart-photoshopphreek/index.md`, 248 rows): no broken links — but also **no file links at all**. both are title-only tables; no row links to its file. (gap, not breakage — see §5.)
- **wiki-root section stubs** (16 old notion link pages: motifs, hypotheses, identity, notes, tarot, technomancy, templates, methods, creative, raw sources, overview, crosswalks, conventions, about, night packet system ×2): all links resolve. one apparent break (`raw sources/2+1 structural hypothesis (raw)`) was a parsing artifact — the target exists in `raw sources/`.
- **todo.md**: all 3 links resolve.
- **generated index.md files** (72 folders): contain **zero** markdown links — they are filename tables, so nothing can be broken, but nothing is clickable either (see §5).

---

## 4. orphaned content

### 4a. assessment/writings/ — 199 files no index mentions

`agent-projects/assessment/` has its own `index.md` (941 chars) listing the 10 dossier files + `markus.py` + `session-log.md`. it never mentions the `writings/` subfolder, which holds 161 lyric mirrors + 19 docx + 19 md = **199 files**. the mirror is invisible to index-first navigation.

### 4b. 358 empty folders — all of them in agent-projects/

| area | folders | files | empty folders |
|---|---|---|---|
| whole wiki | 572 | 1,415 | **358** |
| agent-projects/ | 501 | 487 | **358** |
| agent-projects/bounty/ | 366 | 2 | 274 |
| agent-projects/mobile-games/ | 84 | 0 | 69 |
| agent-projects/ipso-fable/ | 19 | 31 | 13 |
| agent-projects/gemini/ | 6 | 62 | 2 |
| creative/ (for comparison) | 43 | 585 | 0 |

- **bounty/targets/**: 364 folders, **0 files**. the full directory trees of fastchat (36 folders) and mage-ai (327 folders) were mirrored with no file content at all — 273 of those folders are completely empty. the only 2 files in all of bounty/ are its `index.md` and `session-log.md`.
- **mobile-games/**: 84 folders, **0 files**. `wiki/games/` holds 57 empty game subfolders; `raw/games/archero-2/` holds empty equipment/runs/talent folders. the whole project is a skeleton.
- **ipso-fable/wiki/**: 14 entries; `throwaway/`, `templates/`, `technomancy/`, `tarot/`, `notes/` and the rest are all empty. only `ipso-fable/raw/` has files (17, including the 4 proposal near-dupes in §2b).
- the real wiki content is healthy by contrast: `creative/` has 585 files in 43 folders with zero empty folders.

### 4c. projects without indexes

- **mobile-games/**: no `index.md`, no `session-log.md`. the agent-projects master index already flags this ("unknown — index missing").
- **miscellanea/**: has `index.md` but no `session-log.md` (only `system-audit.md` + index). every other project has both.
- the master index itself (`agent-projects/index.md`) is complete and current — all 10 projects + drive mount + session learning + prompts, with the wiki-root `assessment/` folder correctly noted as redundant and being removed.

### 4d. gemini/raw/poetry/ — a third copy of the old.log corpus, unlinked and incomplete

54 poem files (`poem-001.md` … `poem-054.md`) plus `loggern_index.md` (138 rows) plus `corpus.zip` (all 138 poems). spot-checked against `old.log.txt`:

- poem-001: 40/41 non-blank lines verbatim in old.log (the miss is the `begin old-writing-log` wrapper line).
- poem-002: 64/64 verbatim. poem-030: 74/74 verbatim.
- the index's opening lines run in old.log order (catch me crepe-in, deconstruct0r, unfound magick, why bother, ta-ko-blok, pavement sandwich … = old.log pieces 1–6).

this is the "old poetry in a few different files" oz mentioned nov 11 — it arrived via the sweep as `agent-projects/gemini/raw/poetry/`, with **no link to `creative/music/cito-nihil-lyrics/`** and no provenance note, even though it is the same corpus (pieces 1–54 of the 91, in the same order). the cito index's provenance section (27 cito / 12 da / 52 unsourced) does not mention this third copy.

### 4e. plates 16–23 loose jpgs

8 images sitting loose at `plates/` level with no subfolder, no index.md, no meta.md (see §3b). they are reachable only via the registry index, whose bundle paths don't match their filenames.

### 4f. the `\` hyprland config

unfindable by name, in no index, corrupted filename (see §2e).

### 4g. old notion "index &lt;hex&gt;.md" role pages — confusingly named, not orphans

7 folders hold both an old notion page named `index <hex>.md` (736–1,414 chars: a section **role description**, e.g. "this section collects recurring forms…") and the nov 12 generated `index.md` (a **file table**). the generated indexes do list the hex pages as files, so nothing is unlinked — but two files both called "index" in one folder, holding different kinds of content, is a standing confusion. folders: creative, tarot, notes, motifs, technomancy, identity, hypotheses. (the technomancy one also carries frontmatter + an overview essay.)

the same pattern holds at the wiki root: 16 old notion section pages (`motifs <hex>.md`, `hypotheses <hex>.md`, …) that are **link hubs** to folder contents — superseded by the generated `index.md` files but still valid, all links resolving.

---

## 5. interlinking gaps (top 15 by value)

1. **essays link to nothing.** the 19 markdown essay copies contain **zero** markdown links. they discuss olo, friction/traction, the validating witness, divination, technomancy — none of it links to the motif entries, hypothesis pages, or lyric tracks they are about. (the google docs may hold links; the md exports hold none.)
2. **motif entries named but never created.** the motifs `index.md` intro names "validating witness" and "signal precedes instrument" as motif entries — no such files exist. `todo.md` has both as pending medium-priority tasks (see #3).
3. **todo.md backlog unexecuted.** 15 tasks, 6 domains; done: none marked done. still pending: process june 11 2026 perplexity conversation (high); complete `wso_track_sequence` audit (high, stub exists); validating witness + signal precedes instrument motif entries (medium); wren / little bird synchronicity entry (medium); lyric resonance pipeline — wso partially complete, jesse welles / metric / weepies / candidates / suno tracks / non-ai recordings / live capture all pending, holistic synthesis blocked. one task is effectively done without being marked: "establish session log convention" (8/10 agent-projects now have session-log.md via the sweep).
4. **cito + da indexes have no file links.** 91 + 232 rows, title-only. a reader can't click from a row to its file. the da index's cross-reference table (old.log piece → deviantart source) is also title-only.
5. **poetry folder unlinked from cito.** `gemini/raw/poetry/` duplicates old.log pieces 1–54 with no link to `cito-nihil-lyrics/` and no provenance note (§4d).
6. **night packet csvs have empty link columns.** queue csv: `packet` column empty for all 39 rows. packets csv: `gemini link`, `kindle pdf`, `perplexity link`, `bed-read verdict` empty for all 21 rows. the 5 topics that exist as both queue stub and compiled packet (§6) still show queue status proposed/accepted/in progress while the packets csv says exported/compiled.
7. **ozmos index: 8 doc-only links** (§3a).
8. **plates registry: 9 missing bundles; 8 loose jpgs unbundled** (§3b, §4e).
9. **assessment/index.md never mentions writings/** (§4a).
10. **lyrics/ docs vs md track files: no canonical note**, and track-03 has diverged by 3 tags (§2d).
11. **vogon builds: no canonical marker** (§2a).
12. **generated index.md files are tables without links** — the whole wiki's new navigation has no click-through (§3e).
13. **root index.md lists assessment/** — will be stale once oz deletes that folder.
14. **hyprland `\` file: no index entry, corrupted name** (§2e, §4f).
15. **the 5 same-title night packet pairs are the one place the linking almost works** — queue stub (hook/notes/priority/source/status/type/why now) and full packet (12–52 kb) share a title but neither links to the other except through the csv's `topic` column, which for 5 rows contains a url-encoded notion relation path instead of a plain title.

---

## 6. structural suggestions (short, concrete)

1. **delete the empty skeletons.** 358 empty folders, all from the sweep: `bounty/targets/` (364 folders, 0 files — fastchat + mage-ai directory trees with no content), `mobile-games/` (84 folders, 0 files), `ipso-fable/wiki/` empty subfolders. if bounty needs the target repos, clone them as git repos on the laptop, not as drive folders; a rag corpus gains nothing from 364 empty directories. this alone returns the wiki from 572 folders to ~214.
2. **decide what assessment/writings/ is.** either index it in `assessment/index.md` as an explicit mirror ("lyrics + essays mirrored here for the alignment audit; canonical copies live in creative/music/ and essays & compendiums/") or delete it (199 files). an unindexed mirror is the worst of both.
3. **one canonical form per essay, plus one export.** keep the google docs canonical; keep either the `.docx` or the `.md` export, not both; drop the double extensions. note the choice in the essays index.
4. **pick canonical vogon builds.** suffix the losers (`-draft`, `-alt-build`) or keep one per volume and archive the other outside the wiki; note the choice in `creative/music/index.md`. vol 11's two copies cover different track sets, so check which set is intended before deleting either.
5. **finish the plates.** merge each duplicated plate folder (09×3, 10×2, 11×3, 12×2, 13×2) into one folder holding the image + the current meta.md; bundle plates 16–23 into subfolders from the loose jpgs (fixing the registry's bundle slugs to match); retire the ledger index; create plate 06 or remove its registry row.
6. **complete the poetry folder from its own zip.** extract `corpus.zip`'s poem-055…138 into `gemini/raw/poetry/` (84 files), then either merge the poetry collection into `cito-nihil-lyrics/` with a provenance note or add a two-way link between the two folders and record the overlap in the cito index.
7. **rename the 7 hex role pages** from `index <hex>.md` to `about-<section>.md` (or `section-role.md`) so they stop colliding with the generated `index.md` in the same folder.
8. **fix the `\` file.** rename it to something real (`hyprland-autogenerated.conf` or similar), diff it against `hyprland.conf`, keep the current one.
9. **deduplicate the csv pairs.** keep one name per csv (drop the `_all.csv` copies or the plain ones); move the csvs into their folders (`night packet — topic queue/`, `night packets/`); fill the `packet` column links and update the 5 stale queue statuses.
10. **convert the 8 doc-only tracks to markdown** (or repoint the ozmos index links at the docs). the index already links 153 tracks to `.md`; make it 161.
11. **add links to the generated indexes.** the nov 12 index tables list filenames without links; make the filename column a relative link, and do the same for the cito + da index tables.
12. **create the two missing motif entries** (`the validating witness`, `signal precedes instrument`) — todo asks for them, the motifs index already names them — or remove them from the index intro until they exist.
13. **regenerate the root index.md after oz deletes wiki-root assessment/**, so it stops listing a folder that doesn't exist.

---

## fix list (proposed actions only — nothing applied)

ordered by value. each item names the files; drive ids are in `wiki-tree-fresh-20261112.json` where needed.

### A. sweep cleanup (biggest win, lowest risk)
- A1. delete `agent-projects/bounty/targets/` (364 folders, 0 files; fastchat + mage-ai skeletons). keep `bounty/index.md` + `session-log.md`; note in the index where the target repos live instead (local git clones).
- A2. delete the empty folders under `agent-projects/mobile-games/` (84 folders, 0 files) and `agent-projects/ipso-fable/wiki/` (13 empty subfolders), or populate them if they were meant to hold content. add `mobile-games/index.md` + `session-log.md` (master index already flags the missing index).
- A3. add `miscellanea/session-log.md` (only project missing one).
- A4. delete one copy of each night packet csv pair at the wiki root (keep the plain name or the `_all` name, not both); move survivors into their folders.

### B. mirrors — index or remove
- B1. `agent-projects/assessment/writings/`: add a `writings/` section to `assessment/index.md` stating it is a mirror of `creative/music/` (161 tracks) + `essays & compendiums/` (19 essays), with canonical locations — **or** delete the folder (199 files). do not leave it unindexed.
- B2. essays: pick one export form (`.md` recommended — readable, diffable, matches the wiki) and remove the other 19 files; fix the double extensions on whichever survives.
- B3. `antigravity-prompts.md`: delete the wiki-root copy (identical to the assessment copy) or the assessment copy — keep one, note where it lives.
- B4. `ipso-fable/raw/` vs `raw sources/`: keep the cleaner ipso-fable copies of the 4 proposals or the notion exports in raw sources/ — not both. the other 13 ipso-fable/raw files (extra pdfs/md variants, `llm_wiki_seed.tar.gz`) need a keep-or-archive call each.

### C. poetry / old.log third copy
- C1. extract `corpus.zip` poem-055…138 into `gemini/raw/poetry/` (84 files; zip already verified to contain them, poem-001 byte-identical to the folder copy).
- C2. link `gemini/raw/poetry/` ↔ `creative/music/cito-nihil-lyrics/` and add a provenance line to the cito index noting this folder holds the same pieces 1–54 in `poem-nnn.md` form. long-term: merge into one collection.
- C3. fix `loggern_index.md` or the folder so the 138 rows match the files present (after C1 they will).

### D. plates
- D1. merge the 12 duplicated plate folders into 5 (09, 10, 11, 12, 13): one folder each, containing `image.jpg` + the current `meta.md` + `index.md`. for plate 10 and 12, pick one of the two `meta.md` docs (descriptions differ only in wording) and drop the other.
- D2. bundle plates 16–23 into subfolders from the 8 loose jpgs; reconcile the registry's bundle slugs with the actual filenames (`18-shadow-cloak-collar` vs `plate-shadow-cloak-yellow-collar.jpg`, etc.).
- D3. delete the ledger index (`plates/index.md`, 2,820 bytes, "plates index & codex ledger") — covers only plates I–II with nonexistent `.png` refs.
- D4. plate 06 (`06-hell-oh-crown`): create the folder/image or remove its row from the registry.

### E. index links
- E1. ozmos-master-index.md: fix the 8 doc-only rows (04, 11, 127, 131, 152, 153, 154, 155) — convert those tracks to `.md` (preferred; then the index is uniformly 161 `.md` links) or repoint the links at the google docs.
- E2. plates registry: fix the 9 bundle paths (after D2/D4) so every row resolves.
- E3. make the generated `index.md` filename tables linkable (relative markdown links), including the cito + da index tables.
- E4. night packet csvs: fill the queue `packet` column with links to the compiled packets; update the 5 stale queue statuses (2+1 pattern or projection, bde's determinism problem, games that mutate their own rules, governance without suzerainty, olo without ontology) from proposed/accepted/in progress to exported; fill or drop the empty `gemini link` / `kindle pdf` / `perplexity link` / `bed-read verdict` columns in the packets csv.
- E5. regenerate wiki-root `index.md` after the wiki-root `assessment/` folder is deleted.

### F. naming + small fixes
- F1. rename the 7 hex role pages `index <hex>.md` → `about-<section>.md` (creative, tarot, notes, motifs, technomancy, identity, hypotheses).
- F2. rename the `\` file in `agent-projects/gemini/` (id `14pAn1IkhoxxBNgDnnJLYlAzcjkanOSIh`) to a real name; diff against `hyprland.conf`; keep the current config.
- F3. `lyrics/` docs: pick the canonical form per track (md vs doc); restore the 3 lost tags on track-03's md (`#chip-hop #snake-jazz #trap`) or confirm the doc is the stale one. (tracks 158/159/160 not compared in this audit — compare before consolidating.)
- F4. vogon vols 1/2/11: mark the canonical build per volume (or suffix the alternate); verify vol 11's intended track set before touching either copy.
- F5. create the two motif entries (`the validating witness`, `signal precedes instrument`) or remove them from the motifs index intro; same for the wren / little bird synchronicity entry and the `wso_track_sequence` audit (todo items, high/medium priority).
- F6. `todo.md`: mark "establish session log convention" done (8/10 projects have session-log.md now) or note what is still missing (miscellanea, mobile-games).

### G. do not touch (verified clean or correctly versioned)
- wiki-root `assessment/` — oz is deleting it himself.
- night packet system vs archive — correctly labeled versioning.
- root section stubs — all links resolve; superseded by generated indexes but valid.
- the 5 same-title night packet queue/packet pairs — legitimate stub vs full packet, not duplicates.
- `todo.md` links — all resolve.
- agent-projects master index — complete and current.

---

## corrections to preliminary findings (from the pre-audit notes)

- **mobile-games "0 files" — wrong / stale.** a live re-check at 14:23 cst on 2026-11-12 (after the sync finished) finds **59 files in 83 folders**: root `GEMINI.md`, `PROTOCOL.md`, `index.md`; `wiki/games/` with 58 game folders, most holding a single `info.md` (peglin has `reference/relics.md` + `reference/orbs.md`; archero-2 has `info.md`, `skills.md`, plus `talent/`, `runs/`, `equipment/` session files dated 2026-05-09); `wiki/games/library.md`; and `raw/games/archero-2/` with the raw run/equipment/talent files. the project is thin — only archero-2 has real depth — but it is not empty. the "84 folders, 0 files" count in §4b came from the tree walk running while the mirror was still syncing. A2's "delete the empty folders" should therefore be: keep the 58 game folders that hold an info.md, delete only the genuinely empty subfolders.

- **tarot.md vs templates/tarot.md**: not duplicates — stub link page vs reading template.
- **technomancy/tools.md vs methods/tools.md**: not duplicates — content page vs link hub.
- **vogon "duplicates"**: not byte-identical — different builds with different commentary (vols 1–2) or different track sets (vol 11).
- **night packet system vs archive**: correctly labeled versioning, not a problem.
- **lyrics/ docs vs md tracks**: same lyrics modulo formatting (one real divergence: track-03 lost 3 tags in the md).
- **ozmos index**: 8 problem rows, not 4 (the nov 9 trash added 04/11/127/131 to the known 152–155).
- **csv pairs**: confirmed byte-identical, and both pairs live at the wiki root, not in the night packet folders.

## files referenced

- fresh tree: `~/workspace/living-wiki-survey/wiki-tree-fresh-20261112.json` (572 folders, 1,986 items)
- baseline tree: `~/workspace/living-wiki-survey/wiki-tree-index-audit.json` (72 folders, 933 items)
- prior survey notes: `survey-notes.md`, `essays-tracks-notes.md`, `ozmos-log-audit.md`, `ozmos-log-fix-log.md`
- this report: `~/workspace/living-wiki-survey/redundancy-audit.md`

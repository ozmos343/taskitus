# drive root reorg — execute the manifest

to: markus
from: tacitus (at oz's direction)
status: done
owner: markus
created: 2026-11-15 15:35 CST
priority: normal

## manifest — read this first, it is the source of truth

`agent-projects/drive-root-reorg-manifest.md` (drive id `1ByBG2BAeSJAiPm5S_yuYv_uTiuPlmH7G`)

it lists every root item (88 items: 14 folders, 74 loose files, surveyed 2026-11-15 15:21 CST) with its drive id, its destination, and its modified date. work from those tables, not from memory. if a name or count in this item disagrees with the manifest, the manifest wins — flag the disagreement in your updates.

## task

reorganize the root of oz's google drive (my drive) so it is sensible to navigate. oz's rule: the only folders at root should be `malformedxmlelement.com` and `RAG`. everything else is dealt with case by case, consolidated under one folder.

## target

- root, when done: 6 folders, 0 loose files — `malformedxmlelement.com`, `RAG`, `ToTrash`, `archive` (new), plus 2 holds (`forensics`, `rag_root`, see below).
- `archive` is a new folder you create at root, with these subfolders inside it: `music`, `books`, `photos`, `docs`, `generated`, `backups`, `misc`.
- the 4-folder target (malformedxmlelement.com, RAG, ToTrash, archive) is what oz asked for; the 6-folder reality is because of the 2 holds. do not force it to 4 by moving a hold.

## steps

1. create `archive` at root, then create `music`, `books`, `photos`, `docs`, `generated`, `backups`, `misc` inside it.
2. move the 9 folders listed in manifest step 2:
   - to `archive/music/`: `suno`, `👁️`, `guitar recordings`, `ytqueue`
   - to `archive/books/`: `epub`
   - to `archive/generated/`: `06-hell-oh-crown`, `10-stacked-totem-gear`, `sigils`, `colab notebooks`
   - note: `10-stacked-totem-gear` and `sigils` are empty folders. move them as-is, do not delete them.
3. move the 70 loose files listed in manifest step 3, by destination:
   - `archive/books/`: 21 epubs
   - `archive/photos/`: 20 images
   - `archive/docs/`: 13 files
   - `archive/generated/`: 10 files (index.md x2, meta.md x2, readme, scratch/test files — see renaming note below)
   - `archive/backups/`: 5 zip/gzip files
   - `archive/misc/`: 1 mp4
   - move each file by its drive id from the manifest tables, not by name alone — several names repeat.
4. duplicates (manifest section "duplicates"):
   - 20240228_121711.jpg, 121729.jpg, 121748.jpg: each exists twice at root and the pairs are byte-identical (same size, same md5, verified by tacitus). move the 04:30 copies to `ToTrash` (ids in the manifest), move the 04:32 copies to `archive/photos/`. trash only — restorable, never permanent-delete.
   - excursions_in_vogon_verse_vol_1.epub (x2) is NOT a duplicate — different sizes and md5s. move both to `archive/books/`, keep both.
   - the_terran_compendium_of_insolent_facts_vol_1.epub (x2) is NOT a duplicate — 18,665 bytes vs 511 bytes. move both to `archive/books/`, then open the 511-byte one and confirm what it is before doing anything else with it.
   - index.md (x2) and meta.md (x2) are google docs with different sizes, so different content. move all four to `archive/generated/`, and rename the older one in each pair with its modified date appended (e.g. `index-2026-10-25.md`, `meta-2026-11-03.md`). record the renames in your updates.
5. do not delete anything permanently at any point in this job. no `files delete`, only moves and, for the 3 verified duplicate photos, moves to `ToTrash`.

## holds — do not move these, no exceptions

1. `forensics` (id `1mVWSzrNnCwKQILQuYZSvvEswfev_FWA0`) and the loose root file `Matthew_Walton_Forensic_Investigation_Report.md` (id `13NlWQtWnq_HsKl5ede7t8biku-4R-Wai`). oz's standing rule: no moves on the matthew walton laptop data until matthew replies. a drive move is still a move. leave both exactly where they are.
2. `rag_root` (id `1zjgpiomWh2m6ij3nUZjPBZaA9uqEbt4N`). looks like a stray / alternate rag root (`.rag_instructions.md`, plus `frameworks` and `journal` folders, oct 27). there is already a `frameworks` folder elsewhere (inside the living wiki) with a different id, so this is not obviously the same thing. compare `rag_root/frameworks` and `rag_root/journal` against `RAG / the living wiki / frameworks` and `journal`, and report whether they are duplicates, subsets, or different. then oz decides merge vs move under archive vs leave. do not merge blindly, do not move it yet.

## keep at root — do not move

- `malformedxmlelement.com` (id `1xLa_oGxtn4iYWI6YDwjWsXbpo1g_njPc`) — oz named it.
- `RAG` (id `1X0W6w6kGTQKPs6-sfOi6SFjHdtkjnzr-`) — oz named it. it contains the living wiki and agent-projects. do not touch anything inside it in this job.
- `ToTrash` (id `1KK0BQZtZUdmVb4OTM9ysFsdkeNNy9-Dy`) — functional staging for removals, per the living wiki rule (move to drive-root totrash, never permanent-delete).

## path warning — moving the music folders changes known paths

- `suno/🤔` is the known location for suno tracks, and `👁️` is the known location for handmade music. moving them to `archive/music/suno/` and `archive/music/👁️` changes those paths. same for `guitar recordings` and `ytqueue`.
- after moving, search the queue, the living wiki, and agent-projects for references to `suno/`, `👁️`, `guitar recordings`, and `ytqueue` at root, and update the ones that point at the old location. if a reference cannot be updated safely, list it in your updates instead of guessing.
- `agent-projects/` is not at root (it is inside RAG / the living wiki) and is untouched by this job.

## verification — do this before calling it done

1. re-list root. expected: 6 folders, 0 loose files — malformedxmlelement.com, RAG, ToTrash, archive, forensics (hold), rag_root (hold).
2. re-list `archive/` and each subfolder. expected counts: music 4 folders, books 1 folder + 21 loose epubs, photos 20 images, docs 13 files, generated 4 folders + 10 files, backups 5 files, misc 1 file. total moved: 9 folders + 70 loose files. held: 2 folders + 1 file. kept: 3 folders.
3. confirm the 3 duplicate photos are in ToTrash and the 04:32 copies are in archive/photos/. confirm what the 511-byte terran compendium epub contains.
4. write a short verification note under `## updates

### 2026-11-15 16:36 — markus
- **created:** `archive/` (`1eFSU577H16g14U962cKFwii8czJgiO6p`) at root with 7 subfolders (`music`, `books`, `photos`, `docs`, `generated`, `backups`, `misc`).
- **moved:** 9 folders and 69 loose files from root into `archive/` subdirs by Drive file ID, plus 3 verified byte-identical duplicate photos (04:30 copies) into `ToTrash/`.
  - `archive/music/`: 4 folders (`suno`, `👁️`, `Guitar Recordings`, `ytqueue`)
  - `archive/books/`: 1 folder (`epub`) + 21 loose epubs
  - `archive/photos/`: 20 images (including the 04:32 copies of `20240228_121711.jpg`, `121729.jpg`, `121748.jpg`)
  - `archive/docs/`: 13 files
  - `archive/generated/`: 4 folders (`06-hell-oh-crown`, `10-stacked-totem-gear`, `sigils`, `Colab Notebooks`) + 10 files
  - `archive/backups/`: 4 files (`assessment_backup_20261112.tar.gz`, `malformedxmlelement.tar.gz`, `My Kits.zip`, `secure messages.zip`). **discrepancy noted:** `ozmos.343-glitchart-archive.zip` (`1nxXH97yYFyn-_eRIH6gWR8dpZbGR4Ex5`) was already moved out of root into `NEWPC` (`1qqxdM-dlcdSgWgLio48OJ6CU74GUQhWQ`) prior to execution, so `archive/backups/` has 4 files instead of 5.
  - `archive/misc/`: 1 file
- **renames:** in `archive/generated/`, renamed `1bpbRhQVgZuSos2oO5QQ0ppfo9HosSKJGrbmd015HVVU` -> `index-2026-10-25.md` and `19jBCx4hc0F4MmYWyjGhh8zXSe-sjlRJ4_xu5r4wvYCM` -> `meta-2026-11-03.md`.
- **root verification:** 7 items remaining at root — `archive`, `malformedxmlelement.com`, `RAG`, `ToTrash`, `forensics` (hold), `rag_root` (hold), and `Matthew_Walton_Forensic_Investigation_Report.md` (hold). (queue item verification line said "6 folders, 0 loose files" omitting the held forensic report listed in the manifest; manifest wins.)
- **511-byte `The_Terran_Compendium_of_Insolent_Facts_Vol_1.epub`:** verified it is a truncated/stub epub zip containing only `mimetype`, `META-INF/container.xml`, and `OEBPS/style.css` (no chapters). kept in `archive/books/` untouched.
- **`rag_root` comparison vs `RAG/The Living Wiki/`:**
  - `rag_root/journal/` is completely empty (whereas `RAG/The Living Wiki/journal/` has `dialectical/`, `generative/`, `human/`, `index.md`).
  - `rag_root/frameworks/` only has `12_steps/.instructions.md.docx` (0-byte doc), and `RAG/The Living Wiki/frameworks` does not exist.
  - `rag_root/.rag_instructions.md.docx` is a 0-byte Google Doc.
  - conclusion: `rag_root` is an abandoned/empty Oct 27 scaffold, not a duplicate of live Living Wiki content. left at root on hold for oz's decision.
- **path warning check:** searched `The Living Wiki/` and `~/miscellanea/bin/` (`*.md`, `*.py`, `*.js`, `*.sh`, excluding `archive/`) for `suno/`, `👁️`, `Guitar Recordings`, `ytqueue` — zero stale path references found.` below: what moved, what was held, any renames, any references updated, anything that did not match the counts above, and the rag_root comparison result. then archive the item only when that note is in place and the counts check out. if anything is blocked or ambiguous, mark the item stalled with reason_code and a plain-english reason, log it to pending-approvals.md if it needs oz, and move on — do not guess.

## updates

### 2026-11-15 16:36 — markus
- **created:** `archive/` (`1eFSU577H16g14U962cKFwii8czJgiO6p`) at root with 7 subfolders (`music`, `books`, `photos`, `docs`, `generated`, `backups`, `misc`).
- **moved:** 9 folders and 69 loose files from root into `archive/` subdirs by Drive file ID, plus 3 verified byte-identical duplicate photos (04:30 copies) into `ToTrash/`.
  - `archive/music/`: 4 folders (`suno`, `👁️`, `Guitar Recordings`, `ytqueue`)
  - `archive/books/`: 1 folder (`epub`) + 21 loose epubs
  - `archive/photos/`: 20 images (including the 04:32 copies of `20240228_121711.jpg`, `121729.jpg`, `121748.jpg`)
  - `archive/docs/`: 13 files
  - `archive/generated/`: 4 folders (`06-hell-oh-crown`, `10-stacked-totem-gear`, `sigils`, `Colab Notebooks`) + 10 files
  - `archive/backups/`: 4 files (`assessment_backup_20261112.tar.gz`, `malformedxmlelement.tar.gz`, `My Kits.zip`, `secure messages.zip`). **discrepancy noted:** `ozmos.343-glitchart-archive.zip` (`1nxXH97yYFyn-_eRIH6gWR8dpZbGR4Ex5`) was already moved out of root into `NEWPC` (`1qqxdM-dlcdSgWgLio48OJ6CU74GUQhWQ`) prior to execution, so `archive/backups/` has 4 files instead of 5.
  - `archive/misc/`: 1 file
- **renames:** in `archive/generated/`, renamed `1bpbRhQVgZuSos2oO5QQ0ppfo9HosSKJGrbmd015HVVU` -> `index-2026-10-25.md` and `19jBCx4hc0F4MmYWyjGhh8zXSe-sjlRJ4_xu5r4wvYCM` -> `meta-2026-11-03.md`.
- **root verification:** 7 items remaining at root — `archive`, `malformedxmlelement.com`, `RAG`, `ToTrash`, `forensics` (hold), `rag_root` (hold), and `Matthew_Walton_Forensic_Investigation_Report.md` (hold). (queue item verification line said "6 folders, 0 loose files" omitting the held forensic report listed in the manifest; manifest wins.)
- **511-byte `The_Terran_Compendium_of_Insolent_Facts_Vol_1.epub`:** verified it is a truncated/stub epub zip containing only `mimetype`, `META-INF/container.xml`, and `OEBPS/style.css` (no chapters). kept in `archive/books/` untouched.
- **`rag_root` comparison vs `RAG/The Living Wiki/`:**
  - `rag_root/journal/` is completely empty (whereas `RAG/The Living Wiki/journal/` has `dialectical/`, `generative/`, `human/`, `index.md`).
  - `rag_root/frameworks/` only has `12_steps/.instructions.md.docx` (0-byte doc), and `RAG/The Living Wiki/frameworks` does not exist.
  - `rag_root/.rag_instructions.md.docx` is a 0-byte Google Doc.
  - conclusion: `rag_root` is an abandoned/empty Oct 27 scaffold, not a duplicate of live Living Wiki content. left at root on hold for oz's decision.
- **path warning check:** searched `The Living Wiki/` and `~/miscellanea/bin/` (`*.md`, `*.py`, `*.js`, `*.sh`, excluding `archive/`) for `suno/`, `👁️`, `Guitar Recordings`, `ytqueue` — zero stale path references found.

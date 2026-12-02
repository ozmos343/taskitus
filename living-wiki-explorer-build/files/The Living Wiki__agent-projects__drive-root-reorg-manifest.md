# drive root reorg — manifest for markus

surveyed 2026-11-15, 15:21 cst, by tacitus. nothing was moved, renamed, trashed, or deleted. this is a plan only — markus executes it, oz approves the holds and the new folder name first if he wants to change them.

## tl;dr

- root right now: 88 items — 14 folders, 74 loose files.
- target root: 4 folders, 0 loose files — `malformedxmlelement.com`, `RAG`, `ToTrash`, and one new consolidated folder, `archive` (name is a proposal, rename it if you want).
- exception: 2 folders stay at root for now as holds — `forensics` and `rag_root` — so the root will actually show 6 folders until oz decides those two. see holds below. everything else moves.
- no permanent deletions anywhere in this manifest. the only trashing is 3 byte-identical duplicate photos, moved to `ToTrash` (restorable), after md5 verification.

## step 0 — create the consolidated folder

create at root, in this order:

1. `archive` (new folder, root)
2. inside `archive`: `music`, `books`, `photos`, `docs`, `generated`, `backups`, `misc`

## step 1 — folders to keep at root (do not move)

| folder | id | why it stays |
|---|---|---|
| malformedxmlelement.com | `1xLa_oGxtn4iYWI6YDwjWsXbpo1g_njPc` | oz named it — keep at root |
| RAG | `1X0W6w6kGTQKPs6-sfOi6SFjHdtkjnzr-` | oz named it — keep at root. contains the living wiki and agent-projects, untouched by this manifest |
| ToTrash | `1KK0BQZtZUdmVb4OTM9ysFsdkeNNy9-Dy` | functional staging for removals, per the living wiki rule (move to drive-root totrash, never permanent-delete). keep at root |

## step 2 — folders to move under `archive/`

| folder | id | destination | contents noted |
|---|---|---|---|
| 06-hell-oh-crown | `1Fno2atucoUz_aoIfXaVgWjulVxSGLylS` | archive/generated/ | 2 items: image.jpg + meta.md (google doc), nov 3 |
| 10-stacked-totem-gear | `1Xos6_QCzLC03VUew0xMYdRvjK9I6JZq0` | archive/generated/ | empty folder |
| Colab Notebooks | `1XXdW_V7XQw9BDdwrYPws8d3CB-o0stoj` | archive/generated/ | 1 item: untitled0.ipynb |
| epub | `1xoSSjZvF_haZKKt4ClJP-vM9rhTS11wi` | archive/books/ | 9 omceu epubs |
| Guitar Recordings | `1VFhAFuNnKlL8ASDU9wf1hKq91aFPprKk` | archive/music/ | 50 items (43 subfolders + 7 files), guitar recording sessions |
| sigils | `1B63qvfvEy5H4SkwfbXsLVHrILcIgGCZa` | archive/generated/ | empty folder |
| suno | `1GSW62vcIQa-FqREUaucrgJfJ4NnEIUY8` | archive/music/ | 4 subfolders (colloib, 🎸🧠, 🤔, 🤫🫥🤫). suno tracks live under suno/🤔 — see path warning below |
| ytqueue | `1SUucjru0KEMT2TUss6n9TrrhyDaQopMm` | archive/music/ | 18 ozmos mp4s |
| 👁️ | `14nJ0Ffk8gSH1q2AUdTbPaCO5988KcDir` | archive/music/ | handmade music, 50 items (46 files + 4 folders). see path warning below |

## step 3 — loose files to move under `archive/`

grouped by destination. every id below was taken from a live drive listing of root, 2026-11-15 15:21 cst.

### archive/books/ — 21 files

| file | id | type | modified | note |
|---|---|---|---|---|
| excursions in ozmosian poetics.epub | `1mAAGB4Z-bVZyHAVYgmPoLqxnz4ON74px` | epub | 2026-10-31 |  |
| excursions in vogon suno analysis.epub | `1GRWCE_23GJWqRYAP5-osi33easNKuLwi` | epub | 2026-10-31 |  |
| excursions_in_ozmos_philology.epub | `193LTzazLTRpK0Z53JhxTQbcag855Sz6t` | epub | 2026-10-31 |  |
| excursions_in_vogon_verse_vol_1.epub | `1uegqdoiwYT6fYbgQkSE69FzcKT7AvYC4` | epub | 2026-10-31 |  |
| excursions_in_vogon_verse_vol_1.epub | `1DYdDUvhKKM0VNVkA5_X68Zgm8dmzE4_d` | epub | 2026-10-31 |  |
| excursions_in_vogon_verse_vol_2.epub | `1aqr4uVYgzKV4zoR3RQCOeoSKg55dyfgL` | epub | 2026-10-31 |  |
| Hitchhikers_Field_Guide_to_Knowledge_Vol_I.epub | `1zDrP-cZn0WHF_FS-f2A_hYYvSlM8vqPV` | epub | 2026-11-01 |  |
| Hitchhikers_Field_Guide_to_Knowledge_Vol_II.epub | `1ZTEgrX7yWDH97RIdtBJi0Hy7_mU3z03k` | epub | 2026-11-01 |  |
| Hitchhikers_Field_Guide_to_Knowledge_Vol_III.epub | `1_T3bDfS-cK2-OBRQgI77OrddZ9IwyNQ_` | epub | 2026-11-01 |  |
| ozmos_log_exhaustive_critical_monograph.epub | `1HAaIaKAaxIu6lKk_1ZLQDYearkZqXFHY` | epub | 2026-10-24 |  |
| panoramic_dialectical_commentary_master_edition.epub | `1_gqXMt8gOCICCpYsbRbmBuIMbhMA-CPu` | epub | 2026-10-28 |  |
| The Hitchhiker's Guide to the Terran Terrains of Human Knowledge (Volume I).epub | `15pKyPo-tPMt_gdmRE6jrsY8tDhYpTEDH` | epub | 2026-11-01 |  |
| The_Exegesis_of_the_Warthog_Every_Country_Has_a_Monster_Treatise.epub | `1A5dsE7xV2Tlu6CUQ2v-uY1a5gQlzOy-D` | epub | 2026-10-28 |  |
| The_Externalized_Mind_Clinical_Field_Guide_Days_30_45.epub | `17fjMp3TN-pjP3BOuXE8I3OIyYSIN9woq` | epub | 2026-10-28 |  |
| The_Hitchhikers_Field_Guide_to_Knowledge_Vol_III.epub | `1510t5b745zTKGwdD8kled_SLErz_TelT` | epub | 2026-11-01 |  |
| The_Nocturnal_Engine_Ozmos_Night_Compendium.epub | `1RRMk0zXSDDB1d1pdEhv9MngNuS3skspg` | epub | 2026-11-01 |  |
| the_steganography_of_the_system_an_ozmos_log_compendium.epub | `15bKwXIfOJpymgWH8dNk3TKOBGEJasqIq` | epub | 2026-10-24 |  |
| The_Terran_Compendium_of_Insolent_Facts_Vol_1.epub | `178wTO3cAXGjaLBxqLAs8awkm5Ac_tDF8` | epub | 2026-11-01 |  |
| The_Terran_Compendium_of_Insolent_Facts_Vol_1.epub | `1Jtj4kFJ6NdUXE-o5yAW1l72sG8pdvGhl` | epub | 2026-11-01 |  |
| the_terran_curriculum_vol_1.epub | `1oYNkj1b92L8ZYKKb_8e802lVt3-3huUX` | epub | 2026-11-01 |  |
| the_terran_curriculum_vol_2.epub | `1G0woFQhFDpk9W-PTBozByHhXTrwIY7dN` | epub | 2026-11-01 |  |

### archive/photos/ — 20 files

| file | id | type | modified | note |
|---|---|---|---|---|
| 20240228_121703.jpg | `1-_i5LVGVGYJXRBX87DpWXjIsYWu4wXMY` | image | 2024-03-29 |  |
| 20240228_121711.jpg | `1-gpoIY22-KHsVNEsUDnXNV_Ntnt5SENP` | image | 2024-03-29 |  |
| 20240228_121729.jpg | `1-nMauTDtPogJYymTJ3R19ZNX6OJ0Lhos` | image | 2024-03-29 |  |
| 20240228_121748.jpg | `1-WdwKSdTmwVKQxiI8y499_V0lHdSBOaG` | image | 2024-03-29 |  |
| 20240228_121752.jpg | `1-sT5rwaT39zuS917Rw3gXWgrYlnWaVcU` | image | 2024-03-29 |  |
| 20240228_121805.jpg | `1-WEDE8WzA4r5xFVvXzpz18zrEsFDMNS0` | image | 2024-03-29 |  |
| 20240228_121810.jpg | `1-FC54oXve4Q4hEDc5D6YJkhRSYwXlE5d` | image | 2024-03-29 |  |
| 2026-10-28-best-at-worst-page-2.png | `1v-KnzJ0lTFqCI8Vgvsgy7z5VZgFjntjc` | image | 2026-10-28 |  |
| 2026-10-28-creativity-page-1.png | `1IoFEl9pjQvCbjimiFTrmfhV4kduzuLbc` | image | 2026-10-28 |  |
| 2026-10-28-creativity-page-2.png | `1vByR1yZdMsec1lPq-wbIlDAKArjP9QkH` | image | 2026-10-28 |  |
| 2026-10-31-dxm-art.png | `1jcl99Vdrf0DZ-jtO8qVe-WRsbB0EQUjL` | image | 2026-11-03 |  |
| 2026-10-31-dxm.png | `1CfIapaxKcvbNUg4YGEQJQEcHwHJKrK8D` | image | 2026-11-03 |  |
| 2026-11-01-cigarette-progress.png | `1JLwxqSCnWG_RhE57miabVHseHTd9jEcT` | image | 2026-11-03 |  |
| 2026-11-02-anon-recovery-critique.png | `1piABO2wAgHR5KFBxYOFfkP33CtgUjU-M` | image | 2026-11-03 |  |
| 2026-11-02-hi-lo-lean.png | `1x3urX7b119LpOKNkYYQ7KdtKDu9RCSVj` | image | 2026-11-03 |  |
| 2026-11-02-higher-power-critique.png | `1Hjppo1ew5YEuBRFhLY2EqYnny2XHOdmo` | image | 2026-11-03 |  |
| 2026-11-02-process-group.png | `1YLKFoF7GjBFrghIeI9rGgY4cz3Dp__Kf` | image | 2026-11-03 |  |
| 2026-11-02-reflection.png | `1_Dp15kqTa_BRODrHLdPQdcDY5HkqvFeq` | image | 2026-11-03 |  |
| 2026-11-14-aa-bouldin-p3.png | `1ZpuHOMWaqLMLVGKK2Ywrf4kbKvW40D4t` | image | 2026-11-15 |  |
| graffiti-orig-white-panel-blue-oz-333.jpg | `1aQuhimFf5u1eA31_5RwOlMzpl4x8jjhi` | image | 2026-10-25 |  |

### archive/docs/ — 13 files

| file | id | type | modified | note |
|---|---|---|---|---|
| 2+1 Capture - 2026-11-09 - Clinical Analgesic Triad | `16Hz9ndYfd85PQworLMb9U40ycLY6ViI0tsJg0hPeOq8` | google doc | 2026-11-10 |  |
| 2026-10-28-pump-up | `1h7zqatYpG7W-yll6NF-AKWCtTIbWl2yIIjdVGXHMdN8` | google doc | 2026-10-28 |  |
| Cognitive Architecture and Epistemic Stress-Testing - Full Transcript & Summary | `1V4BSW9EQDXJco2dzEzci_7qisV7FoEqxmTPcT6kgp5Y` | google doc | 2026-10-22 |  |
| Cognitive Architecture and Epistemic Stress-Testing - Session Summary | `1D3nJ_tK5sNuNyKwv_9_W9BpStIS9fDTVG4nvV76Dg-s` | google doc | 2026-10-25 |  |
| Comprehensive Validation and Expansion of the Esot... | `1LwNwyEoQkn7Fz3r8rv1w6YQ40gFzbebjoWoQn7bPUJU` | google doc | 2026-06-05 |  |
| Dialectical Synthesis: The Architecture of the Local Locus and the Collapse of External Control | `1I9Kk2Hjx-bB88zOlV5TUrebd-o7o5_zaA96JD5v2rPY` | google doc | 2026-11-03 |  |
| lol credz, credz lol (SPECIMEN).csv | `1-6EqpVfTUU7AO7oZCfK4dzRHS6-nrxsu` | csv | 2026-06-01 |  |
| ozmos-master-index-146-superseded.md | `1fdgBw9_VJEu74HmTjuRvtlB0O6MBZpru` | markdown | 2026-10-25 |  |
| Refining Hypotheses and Expanding Content | `1LGedzsb-UZjAPLhp2Pbae7k6htETteFg-B756zFq14w` | google doc | 2026-06-05 |  |
| The History of Our Tribe: Hominini - Notes | `1OX5PI7CmCwPZ41ZY56wghAyntSU3nnHnkiPfkZfkUSM` | google doc | 2026-11-10 |  |
| the_steganography_of_the_system_an_ozmos_log_compendium | `1Gyw_tzMT0Lrr_FBXXZJzppwg-fpJOdxJgq6JjkR3LJs` | google doc | 2026-10-24 |  |
| track-151-entry-thirteen-das-gift.md | `1BIZjWmkxQiUHUk1pAbLhrbgDegQ00Q_ZckuwGU3mM8w` | google doc | 2026-10-28 |  |
| Voice Card | `1OeIR6vIEYlyb64t6w_rFTobGNjuRLwfQr2YCElkaqpc` | google doc | 2026-11-08 |  |

### archive/generated/ — 10 files

| file | id | type | modified | note |
|---|---|---|---|---|
| index.md | `1uCYW0uHoZU8XgNZACKwyXDCl-KwvyvF4bGAmkzSGMHI` | google doc | 2026-10-27 |  |
| index.md | `1bpbRhQVgZuSos2oO5QQ0ppfo9HosSKJGrbmd015HVVU` | google doc | 2026-10-25 |  |
| meta.md | `12NoRSLIKVnyHyPYlHu8eIFhB7hWe5Ofpv0zToeZa0l8` | google doc | 2026-11-04 |  |
| meta.md | `19jBCx4hc0F4MmYWyjGhh8zXSe-sjlRJ4_xu5r4wvYCM` | google doc | 2026-11-03 |  |
| README | `1Xd2m8A68zbvq9KYtnaFlScZFGLtCaXf2N1Nl9QEbyOg` | google doc | 2026-10-26 |  |
| scratch_test_1 | `1xD6boEb4Wj4Ytwbj8IuVy4Yetx_mGRv7j5r4ZhN-Tsw` | google doc | 2026-10-25 |  |
| test2.md | `1zNEF3ehfYJQbSpgTE80MWxPn2aCtg4fQTRGgzCWNyIU` | google doc | 2026-10-25 |  |
| test3 | `1PopsCpKOJx8kSbCYF0MXz5V5_Ad89xaI_q7QAI67POY` | google doc | 2026-10-25 |  |
| test4.md | `1U19bDLAxPMm7hlbWNRViij-2P32Y4lE3` | text | 2026-10-25 |  |
| test5.md | `1kAyRB81Nj0bLD_a1hlxiA1HynVZCL7vYv_9PBlx0Mto` | google doc | 2026-10-25 |  |

### archive/backups/ — 5 files

| file | id | type | modified | note |
|---|---|---|---|---|
| assessment_backup_20261112.tar.gz | `1kLp1sOe8POYfIZeiyPLd-_irRNU_dP9U` | gzip | 2026-11-12 |  |
| malformedxmlelement.tar.gz | `1beTmfDogMbjwBa20oMZC-TkbY8mNyjMX` | gzip | 2026-10-27 |  |
| My Kits.zip | `1Iy_SVC8Iyp02PQQPi_lshY7cHfuwg7PU` | zip | 2026-06-14 |  |
| ozmos.343-glitchart-archive.zip | `1nxXH97yYFyn-_eRIH6gWR8dpZbGR4Ex5` | zip | 2026-11-15 |  |
| secure messages.zip | `1RENULsK3RJX75jLhcM63OBpZWLHqa35g` | zip | 2026-11-13 |  |

### archive/misc/ — 1 file

| file | id | type | modified | note |
|---|---|---|---|---|
| NFBusty.23.12.12.Hailey.Rose.And.Octavia.Red.Christmas.Party.Passion.XXX.1080p.MP4-WRB.mp4 | `1-B0RFqKDdVDV-bn3SzzmjNAFV6gzJVqa` | video | 2024-03-29 |  |

### ToTrash/ (duplicate — see duplicates section) — 3 files

| file | id | type | modified | note |
|---|---|---|---|---|
| 20240228_121711.jpg | `1-DjNrM10bhVmcUaIBYwMKDO0Y_Cn8rNw` | image | 2024-03-29 | byte-identical duplicate, md5-verified |
| 20240228_121729.jpg | `1-CNEczYQIhCUr_zROwR8zLyh17o-En56` | image | 2024-03-29 | byte-identical duplicate, md5-verified |
| 20240228_121748.jpg | `1-CD0CkYg5hGUAH0htWTL5WZG8hAVSasr` | image | 2024-03-29 | byte-identical duplicate, md5-verified |

### HOLD — do not move — 1 file

| file | id | type | modified | note |
|---|---|---|---|---|
| Matthew_Walton_Forensic_Investigation_Report.md | `13NlWQtWnq_HsKl5ede7t8biku-4R-Wai` | markdown | 2026-11-13 | forensics hold, see below |

## duplicates — verified, not assumed

- 20240228_121711.jpg, 121729.jpg, 121748.jpg: each exists twice at root. the pairs are byte-identical — same size, same md5 (121711: de9b7b71b3fb1b44ce5bb5941d375dd8, 3,576,010 bytes; 121729: 40bf320118399ce68bc0a3b677ba30d9, 3,408,187 bytes; 121748: 57083e423696fda8e142118bf451d572, 4,014,257 bytes). the 04:30 copies go to `ToTrash`, the 04:32 copies move to `archive/photos/`. trash, don't delete — restorable.
- excursions_in_vogon_verse_vol_1.epub (x2): NOT duplicates — 124,195 vs 122,437 bytes, different md5s. move both to `archive/books/`, keep both.
- the_terran_compendium_of_insolent_facts_vol_1.epub (x2): NOT duplicates — 18,665 bytes vs 511 bytes, different md5s. the 511-byte copy is probably a stub / failed export. move both to `archive/books/`, then open the 511-byte one and confirm what it is before doing anything else with it.
- index.md (x2, google docs, 2,441 vs 7,186 bytes) and meta.md (x2, google docs, 1,951 vs 2,058 bytes): different sizes, so different content, not duplicates. both move to `archive/generated/`. drive allows same names in one folder, but that's confusing — rename the older one in each pair with its modified date appended (e.g. `index-2026-10-25.md`, `meta-2026-11-03.md`) and record the rename in the verification note.

## holds — do not move until oz decides

1. `forensics` (id `1mVWSzrNnCwKQILQuYZSvvEswfev_FWA0`) + the loose root file `Matthew_Walton_Forensic_Investigation_Report.md` (id `13NlWQtWnq_HsKl5ede7t8biku-4R-Wai`). oz's standing rule: no moves on the matthew walton laptop data until matthew replies. moving the folder in drive is still a move, so leave both exactly where they are. if oz wants the report filed inside forensics anyway, he can say so — that's a separate call.
2. `rag_root` (id `1zjgpiomWh2m6ij3nUZjPBZaA9uqEbt4N`). looks like a stray / alternate rag root: `.rag_instructions.md`, plus `frameworks` and `journal` folders (oct 27). there is already a `frameworks` folder elsewhere (inside the living wiki), with a different id, so this is not obviously the same thing. markus: compare rag_root/frameworks and rag_root/journal against rag / the living wiki / frameworks and journal, report whether they're duplicates, subsets, or different — then oz decides merge vs move under archive vs leave. do not merge blindly.

## path warning — moving the music folders changes known paths

- `suno/🤔` is the known location for suno tracks, and `👁️` is the known location for handmade music. moving them to `archive/music/suno/` and `archive/music/👁️` changes those paths. same for `guitar recordings` and `ytqueue`.
- markus: after moving, search the queue, the living wiki, and agent-projects for references to `suno/`, `👁️`, `guitar recordings`, and `ytqueue` at root, and update the ones that point at the old location. if a reference can't be updated safely, list it in the verification note instead of guessing.
- `agent-projects/` is not at root (it's inside rag / the living wiki) and is untouched by this manifest. `rag/` itself is untouched except that nothing new goes into it here.

## verification — markus, do this before calling it done

1. re-list root. expected: 6 folders, 0 loose files — malformedxmlelement.com, rag, totrash, archive, forensics (hold), rag_root (hold).
2. re-list `archive/` and each subfolder. expected counts: music 4 folders, books 1 folder + 21 loose epubs, photos 20 images (23 image files at root minus 3 duplicates trashed), docs 13 files, generated 4 folders + 10 files, backups 5 files, misc 1 file. total moved: 9 folders + 70 loose files. held: 2 folders + 1 file. kept: 3 folders.
3. confirm the 3 duplicate photos are in totrash and the 04:32 copies are in archive/photos/. confirm the 511-byte terran compendium epub opens / what it contains.
4. write a short verification note (what moved, what was held, any renames, any references updated, anything that didn't match the counts above) and give it to oz. do not delete anything permanently at any point in this job.

## full root inventory (for checking, 88 items)

folders (14): 06-hell-oh-crown, 10-stacked-totem-gear, colab notebooks, epub, forensics, guitar recordings, malformedxmlelement.com, rag, rag_root, sigils, suno, totrash, ytqueue, 👁️.

loose files (74): 21 epubs, 23 images (11 jpg + 12 png), 20 google docs, 5 zip/gzip archives, 2 markdown files, 1 csv, 1 text file, 1 mp4. see the tables above for every name and id.

# naming-consistency manifest — old names still in use across the system

built: 2026-11-15 (sweep of google drive, read-only). for markus, to work from the low-priority queue item `2026-11-15-1334-naming-consistency-logs.md` (drive id `1EoBBjBIEcO03mBzZjzIMsk5vwxGKgE46`).

## rename mapping (old → new)

**scope (oz, 13:51 CST): the new names apply to scripts and to references to the components — in code, docs, configs, and the naming/routing table. the project folders keep their descriptive names and are NOT renamed.** so `agent-projects/queue-watcher/` stays `queue-watcher/`, `agent-projects/innovator/` stays `innovator/`, `agent-projects/signal-relay/` stays `signal-relay/`. what changes is the script inside (`queue-watcher.py` → `seneca.py`) and any reference to the component by name.

| old name | new name | what it is |
| --- | --- | --- |
| chronos | kronos | scheduler (K, not C) |
| queue-watcher / queuewatcher / markus-watcher | seneca | watcher / router (deterministic script) |
| innovator | diogenes | innovator / QA (hourly, read-only) |
| signal-relay / signal relay (worker) | charon | signal worker (owns the signal channel) |
| agy-router / agy_router | janus | antigravity router (the gate all antigravity calls pass through; permissions enforced at the router) |
| (none) | eitri | headless markus worker (new) |
| markus, tacitus | (unchanged) | regular dev, senior dev |

the relay transport itself (the signal pipe, `~/.cache/signal-pipe/`) is not a name in this mapping — it is the pipe charon accesses. see the decision note in section 1 about `signal-relay.py`.

## section 1 — files and folders to RENAME

rename the file, then fix the references to it (section 2). drive ids are given so the right copy gets renamed — there are two copies of several scripts (one in `agent-projects/<component>/`, one in `agent-projects/interop/bin/`).

### folders — DO NOT RENAME

**project folders keep their descriptive names (oz, 13:51 CST).** the folders below are listed only so nobody renames them by mistake:

| drive id | folder | stays as | notes |
| --- | --- | --- | --- |
| `1e6MLAlXUF_WPG6qTtXXPGN78UWvG4TEI` | `agent-projects/innovator/` | `innovator/` | contains 9 files (section 2). the component is diogenes; the folder stays innovator. |
| `1MYwTqiCJiKZuRWhUYFWMaeJBH_Li0vBX` | `agent-projects/queue-watcher/` | `queue-watcher/` | contains queue-watcher.py/.sh/.service/.timer, manifest.md, index.md, test/. the component is seneca; the folder stays queue-watcher. |
| `1LIHFv9ktAGDvmLz7quGC61xiQt76iONc` | `agent-projects/signal-relay/` | `signal-relay/` | contains signal-relay.py/.service/.timer, link-signal.sh, manifest.md, index.md, test/. see decision note below. |
| `1SJnpQ5u36VLcXSRY698mHGbsXVWPqtmg` | `agent-projects/shared/chronos/` | — RETIRE, do not rename | full duplicate of `shared/kronos/` (kronos.py, schedules.md, heartbeat.md, README.md, manifest.md, test/). kronos is already the live copy. retire (move to trash) once kronos is confirmed live. do not delete outright — drive convention is move-to-trash, never permanent delete. this is a retire of a duplicate folder, not a rename. |

### scripts and units — seneca (watcher)

| drive id | current name | new name | notes |
| --- | --- | --- | --- |
| `1eyEpqRY33mfffarpONgLWsBUlj1oF4Ku` | `queue-watcher.py` (in `interop/bin/`) | `seneca.py` | live copy is 452 lines. content refs in section 2 |
| `12Gl2Yk0FzmO6GZTpboK1NNoM5EPnDEGV` | `queue-watcher.py` (in `agent-projects/queue-watcher/`) | `seneca.py` | second copy — confirm which is canonical; both need the same treatment |
| `1YT8lg4TXiCbGW6y65fhyuTV6RuIIeTqU` | `queue-watcher.sh` (in `interop/bin/`) | `seneca.sh` | defines `LOG_FILE=~/.cache/queue-watcher.log` (section 3) |
| `1Xwb0hOB0A1CHVsNwpYnKo9be_yLYdE2h` | `queue-watcher.sh` (in `agent-projects/queue-watcher/`) | `seneca.sh` | second copy |
| `1NBuO7I0S5eWPjQb4hXpCGweXIFb8Dk8j` | `queue-watcher.service` (in `interop/systemd/`) | `seneca.service` | `ExecStart` runs `%h/bin/queue-watcher.py` — update to `seneca.py` |
| `1Mxus5evrbm7OQOdTM_SCNdC2QhTbRKK5` | `queue-watcher.service` (in `agent-projects/queue-watcher/`) | `seneca.service` | second copy |
| `1GXC9SBVshKdNvEuTa8dkV2KYRPTStD91` | `queue-watcher.timer` (in `interop/systemd/`) | `seneca.timer` | description is generic ("poll queue every 5 min") — file rename only |
| `10faSiFCmwMQjgpeYe07_5sa_3iwx-7jc` | `queue-watcher.timer` (in `agent-projects/queue-watcher/`) | `seneca.timer` | second copy |

### scripts — diogenes (innovator)

| drive id | current name | new name | notes |
| --- | --- | --- | --- |
| (macbook only — not in drive) | `~/miscellanea/bin/innovator.py` | `~/miscellanea/bin/diogenes.py` | not verifiable from drive; rename on the macbook. tests reference this path (section 2) |
| (macbook only — not in drive) | `~/miscellanea/bin/innovator-launcher.py` | `~/miscellanea/bin/diogenes-launcher.py` | same |
| (macbook only — not in drive) | `~/.config/systemd/user/innovator.service` / `innovator.timer` | `diogenes.service` / `diogenes.timer` | same; no copies in drive |
| `1iaNqaiKbIyEjXi7PAlpgBkKWoMEcBCfT` | `innovator.md` (in `agent-projects/innovator/`) | `diogenes.md` | the file is the component's doc, so it takes the new name. the folder stays `agent-projects/innovator/`. content in section 2 |

### tests

| drive id | current name | new name | notes |
| --- | --- | --- | --- |
| `1pSl4jUUSPJKMehAlbY2p_K_CxiSkJae6` | `test_queue_watcher.py` | `test_seneca.py` | docstring already says "seneca (queue-watcher)" — path constant still points at `queue-watcher.py` (section 2) |
| `1-X1kQZAbYTHVvFu2lcW755rx3skft-Hc` | `test_innovator.py` | `test_diogenes.py` | paths point at `innovator.py` / `innovator-launcher.py` (section 2) |
| `1yAz5V138i2POwv40we6fxggZQ3ASyN3M` | `test_innovator_core.py` | `test_diogenes_core.py` | path points at `~/miscellanea/bin/innovator.py` (section 2) |
| `1N01iQlqjVKs07pJr1aU4C55t4Xl2tMoy` | `test_innovator_launcher.py` | `test_diogenes_launcher.py` | path points at `innovator-launcher.py` (section 2) |
| — | `*.cpython-314*.pyc` files | — | build artifacts, regenerate via pytest; do not rename by hand. includes `test_queue_watcher.*.pyc`, `test_signal_relay.*.pyc`, `test_innovator_launcher.*.pyc`, `chronos.cpython-314.pyc`, `test_chronos.*.pyc` |

### signal-relay / charon — DECISION NEEDED

`charon.py` already exists as a new, separate worker (id `1cIW0D7F7BJ_p397JaFVEBSRWuj7AYLyl`, 103 lines, clean — no old-name references). it is not a rename of `signal-relay.py` (783 lines). the two are different files. so do not blindly rename `signal-relay.py` to `charon.py` — that would collide.

| drive id | current name | action | notes |
| --- | --- | --- | --- |
| `1wIjutot0B5Mx8UWXEQ-sEzfkfFLVfSuf` | `signal-relay.py` (in `interop/bin/`) | RETIRE once charon + pipe cover it | 783-line relay (transport + routing + commands). per the 1216 item, charon owns the signal channel and accesses the relay (the pipe). retire this file once its duties have moved to charon.py / the pipe / the extracted router — do not rename it onto charon.py |
| `1kqz-Mx9UYf5SyidhFaogMreRl7sAqwFi` | `signal-relay.py` (in `agent-projects/signal-relay/`) | RETIRE, same as above | second copy |
| `1mNx5JlSIxqlfKgbdgB-XaooEGQAF2Opm` | `signal-relay.service` (in `interop/systemd/`) | RETIRE or RENAME to `charon.service` | `ExecStart` runs `%h/bin/signal-relay.py`. if charon gets its own unit, rename; if charon is invoked by kronos (per `kronos/schedules.md`), the unit is retired with the script |
| `1tvf26PDgnfT8fCv9iI4vWMR9INu9TXSQ` | `signal-relay.service` (in `agent-projects/signal-relay/`) | same as above | second copy |
| `1Lk7HehxT_HPKVh1CRPbydJALioUglhwc` | `signal-relay.timer` (in `interop/systemd/`) | RETIRE or RENAME to `charon.timer` | same logic as the service |
| `1GyVc7y9iBC31kVUuPUepb8j4zWy2vb54` | `signal-relay.timer` (in `agent-projects/signal-relay/`) | same as above | second copy |
| `1aG06TUP_7D2UXumrfZUEIXAviMKap5d5` | `test_signal_relay.py` | RETIRE or MERGE into `test_charon.py` | `test_charon.py` already exists (id `1l80c2hzhhuqzRJVtZwZuPIvQeO3_Q6or`). do not rename onto it — merge any coverage worth keeping, then retire |
| `1U94dpN96vpAXV9WG_eP8f1sNQ72-BQHu` | `link-signal.sh` (in `interop/bin/`) | update in place (section 2) | one-time setup helper; references `~/.config/signal-relay`, `signal-relay.py --init-seen`, `signal-relay.timer` |
| `14n7MSYiYzBx8XfzmPGIITjKON_UmDdQj` | `link-signal.sh` (in `agent-projects/signal-relay/`) | update in place, same as above | second copy |

the `kronos/schedules.md` element is still named `signal-relay` (section 2) — that element name should become `charon` with the command pointing at `charon.py`, matching the seneca/diogenes rows which already use the new names.

### scripts — janus (agy-router)

the router's name is janus (oz, 13:51 CST). the project folder stays `agy-router/` (it is the project name, not the component name). the script and its references take the new name.

| drive id | current name | new name | notes |
| --- | --- | --- | --- |
| (in `agent-projects/shared/agy-router/`) | `agy_router.py` | `janus.py` | the router script. update `eitri.py` and any other caller that imports or invokes it. the folder stays `agy-router/` — only the script is renamed. |
| (in `agent-projects/shared/agy-router/test/`) | `test_agy_router.py` | `test_janus.py` | update the import/path to point at `janus.py`. |

note: the `shared/agy-router/` folder itself is covered by the separate queue item `2026-11-15-1349-test-folders-project-folders.md` (move projects out of `shared/` into their own top-level folder). that item is about location, not naming — the folder keeps the name `agy-router` when it moves.

## section 2 — files whose CONTENT references old names (live files, update in place)

### queue readme (drive id `1B6fUHCGgV_BVGzBYjqLg8Pgw0yX20QLc`)

only 3 hits — the readme is otherwise current (it already has the granularity rule).

- line 25: `markus-watcher` — headless 5-min timer (`queue-watcher.py`, …) → `seneca` — headless 5-min timer (`seneca.py`, …)
- line 67: frontmatter example `owner: markus | markus-watcher` → `owner: markus | seneca`
- line 144: "signal relay router & commands: `signal-relay.py` listens to all…" → update to charon / the relay per the section 1 decision

### ARCHITECTURE.md (drive id `1CEVUvbI-HT2JERcbehlVvRbM0eSFYE6i`, in `agent-projects/interop/`)

heavy old-name use throughout — needs a full pass, not a spot fix:

- `signal-relay.py` → charon / relay per the section 1 decision (headings, routing description, outbound section)
- `queue-watcher.py` → `seneca.py` (watcher section, drift table line 43, `queue-watcher.sh` / `.service` / `.timer` rows lines 48–50)
- `innovator.py` + `innovator-launcher.py` → `diogenes.py` + `diogenes-launcher.py` (lines 35–37, 45–46, 53)
- `markus-watcher` → `seneca` (owner/handle references, e.g. line 33)
- `[innovator]` prefix → `[diogenes]` where it names the component (lines 11, 14, 31); note the `[innovator]` *tag* in messages is a separate question — the 2323 redesign defined the tag as `[innovator]`, and renaming the tag itself is a routing change, not just a rename. flag it: if the tag stays `[innovator]`, say so explicitly; if it becomes `[diogenes]`, update the relay exclusion list, the watcher table, and doma's prompt together.
- `~/.cache/innovator-state.json` → `~/.cache/diogenes-state.json` (line 36)
- drift table (lines 43–53): update every row's script/unit names to the new names. folder paths in the table (e.g. `agent-projects/innovator/`) stay as-is — only script names change.

### rearchitecture roadmap (drive id `1YVqsJTXvkR-k3Px5InjvwyvlYshsI8AZ`)

counts: `innovator` 30×, `queue-watcher` 13×, `signal-relay` 12×, `markus-watcher` 5×, `chronos` 0×. this is the live reference for the rearchitecture, so update the component names in the inventory table (lines 22–26), the coupling points (lines 36–43), the phase descriptions (phases 1, 3, 4, 5), the dispatch-table examples (lines 112–134), and the interpreter-pathway section (lines 167–173). nuance: the dated timeline entries (e.g. the 16:29–16:43 nov 14 narrative) describe what happened on nov 14, when the old names were current — those are history. update the forward-looking / structural references; leave the dated narrative as-is, or add a one-line note at the top that the roadmap was written pre-rename (component names now: kronos / seneca / diogenes / charon).

### agents index (drive id `1A804ZpVevulWP6Mv7PkLwCZYRkI7FozV`, `agent-projects/agents/index.md`)

partially updated already — the kronos, agy-router, and charon rows use new names. the remaining old-name rows:

- line 8: `~/.config/signal-relay/config.json` → update per the section 1 decision (charon config path, or keep if the relay config stays)
- line 14: the `agent-projects/queue-watcher/` row stays (folder not renamed); the script/handle refs inside → `seneca`. `innovator/inbox.md` and `innovator/feedback.md` paths stay (folder is still `innovator/`); `[innovator]` routing → `[diogenes]` (same tag question as ARCHITECTURE.md)
- line 15: the `agent-projects/signal-relay/` row stays (folder not renamed); update per section 1 decision. `innovator/inbox.md` path stays.
- line 16: the `agent-projects/innovator/` row stays (folder not renamed); the component name inside → diogenes. paths inside stay (`innovator/config.md`, `instructions.md`, `feedback.md`, `innovator/<project>.md`, `innovator/index.md`).

### innovator folder — all 9 files (folder id `1e6MLAlXUF_WPG6qTtXXPGN78UWvG4TEI`, stays `agent-projects/innovator/`)

update headers/titles and live path references. the dated observation entries inside `queue.md`, `innovator.md`, and `interop.md` are records of what was observed on a given date — leave the observation prose, but update any live path they cite (e.g. `~/miscellanea/bin/innovator.py` → `~/miscellanea/bin/diogenes.py` once renamed).

| file (drive id) | what to change |
| --- | --- |
| `index.md` (`1_w4UJsnGedfcZpbcmWobHWqoCAun--Ju`) | title "# innovator — standing hourly research log" → diogenes; "standalone hourly research loop (`innovator.py` + 1-min launcher)" → diogenes; `[innovator]` feedback link; table row `innovator \| innovator.md` → `diogenes \| diogenes.md` |
| `config.md` (`13cXqAdZ_cICrT0iPrLAsLRG1b58zVsRt`) | title "# innovator config" → diogenes |
| `instructions.md` (`1gl8ruBH9GkgJLisSRQ0-ZdXsfzzrHC1j`) | title "# innovator instructions" → diogenes; "hourly innovator pass" → diogenes pass. the `agent-projects/innovator/<project>.md` path stays (folder not renamed). |
| `inbox.md` (`1_1bLyWcCgAUHgxXHjLdQlLOZerdTjSgh`) | title "# innovator inbox" → diogenes; "interpreted by `markus-watcher`" → `seneca` |
| `feedback.md` (`1cAlqjjcRVGFuftR-0-tajjscrerUbSvA`) | title "# innovator feedback & interpretation log" → diogenes |
| `queue.md` (`1GM5Vk1E66wWjIG-c00Q56T7sqOdfTAYY`) | title "# innovator — queue" → diogenes; log-path refs `queue-watcher.log` → `seneca.log`, `signal-relay.log` → `charon.log` (section 3); `markus-watcher` → `seneca`; `run_innovator_pass()` / `queue-watcher.py` refs in dated entries — update the path, leave the prose |
| `manifest.md` (`1sUWc1vl91Syers-sFjCElbXnNWBA6CHy`) | `agent-projects/innovator/` → `diogenes/`; `innovator.py` + `innovator-launcher.py` → diogenes names; `~/bin/run-tests innovator` → `~/bin/run-tests diogenes` |
| `innovator.md` (`1iaNqaiKbIyEjXi7PAlpgBkKWoMEcBCfT`) | rename file to `diogenes.md`; title and all `innovator.py` / `innovator-launcher.py` / `agent-projects/innovator/` refs → diogenes |
| `interop.md` (`1YHsmsaJeTBbXgf1goROu6LW2_heUtOwE`) | title "# innovator — interop" → diogenes; 2323 redesign refs (`innovator.py`, `innovator-launcher.py`, `innovator.service`, `innovator.timer`, `queue-watcher.py`, `signal-relay.py`) → new names |

### scripts (content)

| file | what to change |
| --- | --- |
| `queue-watcher.py` (both copies) | line 37 `LOCAL_LOG = ~/.cache/queue-watcher.log` → `~/.cache/seneca.log`; `markus-watcher` default handle → `seneca` (lines 211, 241, 343, 430). note: the drive copies are dated nov 13, before the 2323 update (nov 14 23:45) — they may be stale vs the macbook live copy. verify against live before editing. |
| `signal-relay.py` (both copies) | line 32 `LOG_PATH = ~/.cache/signal-relay.log` → `~/.cache/charon.log` (per oz); line 29 `CONFIG_DIR = ~/.config/signal-relay` → per section 1 decision; line 741 lock `~/.cache/signal-relay.lock`; log strings lines 747, 768; docstring line 3. see the section 1 decision — if this file is retired rather than renamed, these edits are moot. |
| `queue-watcher.sh` (both copies) | `LOG_FILE="$HOME/.cache/queue-watcher.log"` → `~/.cache/seneca.log`; comment "5-minute queue watcher" → seneca |
| `link-signal.sh` (both copies) | `CFG_DIR="$HOME/.config/signal-relay"`; `"$HOME/bin/signal-relay.py" --init-seen`; "enabling signal-relay.timer" + `systemctl --user enable --now signal-relay.timer` → per section 1 decision |
| `chronos.py` (id `1MiGCuD3UPN18lr9oXqkznLsGI5G-NMOp`) | no content edit — retire with the `shared/chronos/` folder (section 1). listed here only so nobody tries to "fix" it in place. |
| `kronos/schedules.md` (id `1LnSJkPzW1JiRg0ERvYh6qgBJRnYqFs3W`) | element `signal-relay` → `charon`; command `/home/markus/bin/signal-relay.py` → `/home/markus/bin/charon.py`. the `seneca` and `diogenes` rows are already correct (commands point at `seneca.py` / `diogenes.py`, which do not exist in drive yet — see "could not verify"). |

### tests (content)

| file | what to change |
| --- | --- |
| `test_queue_watcher.py` (`1pSl4jUUSPJKMehAlbY2p_K_CxiSkJae6`) | `WATCHER_PATH` still points at `~/miscellanea/bin/queue-watcher.py` → `seneca.py`. docstring already says seneca. |
| `test_signal_relay.py` (`1aG06TUP_7D2UXumrfZUEIXAviMKap5d5`) | `RELAY_PATH` points at `~/miscellanea/bin/signal-relay.py` → per section 1 decision (retire/merge into `test_charon.py`). |
| `test_innovator.py` (`1-X1kQZAbYTHVvFu2lcW755rx3skft-Hc`) | docstring + `LAUNCHER_PATH` / `INNOVATOR_PATH` (`innovator-launcher.py`, `innovator.py`) → diogenes names. |
| `test_innovator_core.py` (`1yAz5V138i2POwv40we6fxggZQ3ASyN3M`) | docstring + `INNOVATOR_PATH` (`~/miscellanea/bin/innovator.py`) → diogenes. |
| `test_innovator_launcher.py` (`1N01iQlqjVKs07pJr1aU4C55t4Xl2tMoy`) | docstring + `LAUNCHER_PATH` (`innovator-launcher.py`) → diogenes. |
| `test_kronos.py` (`1cpY2_Tv9j_U9rr8-OOTAa7mZ_Q3F14WX`) | test fixtures use the element name `signal-relay` (lines 63, 76: "signal-relay flock-skip") → `charon` once the schedules element is renamed. |
| `test_charon.py`, `test_eitri.py`, `test_kronos.py` (main) | clean — no old-name references. no action. |

### other folders' docs (content to check — not fully read in this sweep)

- `agent-projects/queue-watcher/manifest.md` (`1LxXCzQ8yoKl6dG0UtxOoBYaWrKrqIJEd`) and `index.md` (`1SOnA3A7olfL___CWAT4cJqBITikkWmt2`) — move with the folder rename; check content for `queue-watcher` / `markus-watcher` refs and update.
- `agent-projects/signal-relay/manifest.md` (`1E9xwLi-zrOEp8KkQe8cjVzw6nfOyXBrw`) and `index.md` (`1EzinfMF3HGEdfJe1SowNEhodfihgS3HH`) — `index.md` mentions `signal-relay.log` (section 3); check both for relay refs and update per the section 1 decision.

## section 3 — log file renames

the log files themselves live on the macbook under `~/.cache/` — they are not in drive. the rename happens on the macbook; this section records the mapping and every drive reference to the old path.

| old log path | new log path | where the old path is referenced in drive |
| --- | --- | --- |
| `~/.cache/queue-watcher.log` (oz called it `queuewatcher.log`; the code uses the hyphenated form) | `~/.cache/seneca.log` | `queue-watcher.py` line 37 (`LOCAL_LOG`); `queue-watcher.sh` (`LOG_FILE`); `agent-projects/innovator/queue.md` (dated observations cite `queue-watcher.log`) |
| `~/.cache/signal-relay.log` | `~/.cache/charon.log` | `signal-relay.py` line 32 (`LOG_PATH`); `agent-projects/innovator/queue.md`; `agent-projects/innovator/innovator.md`; `agent-projects/signal-relay/index.md` |
| `innovator.log` (oz named it; exact macbook path not verifiable from drive — likely `~/.cache/innovator.log`) | `~/.cache/diogenes.log` | not found as a literal string in drive (only the 1334 queue item mentions it). the path is defined in `innovator.py` on the macbook — confirm there. the innovator reads "local watcher/relay logs" per its manifest, and its own log path needs confirming on the macbook. |
| `~/.cache/chronos.log` | `~/.cache/kronos.log` | already done in `kronos.py` (line 25). `chronos.py` still defines `chronos.log` — moot once the chronos folder is retired. |
| `~/.cache/chronos-state.json` | `~/.cache/kronos-state.json` | already done in `kronos.py` (line 24). kronos-manifest.md line 4 records the rename as a note. |
| `~/.cache/chronos-locks/` | `~/.cache/kronos-locks/` | already done in `kronos.py` (line 26). |
| `~/.cache/innovator-state.json` | `~/.cache/diogenes-state.json` | ARCHITECTURE.md line 36 cites it; defined in `innovator-launcher.py` on the macbook — confirm there. |
| `~/.cache/signal-relay.lock` | `~/.cache/charon.lock` (if the relay is retired) or keep | `signal-relay.py` line 741. per the section 1 decision. |

## section 4 — historical records: LEAVE ALONE

rule: archived/completed queue items, old dated items, and records of past work are audit history. renaming them would rewrite history. do not touch these, even though they contain old names.

- **completed/done queue items** — e.g. `2026-11-15-0345-chronos-scheduler.md` (status: done; the "chronos" name in it is the name as it was when the work happened), `2026-11-14-2323-innovator-redesign-standalone-hourly-feedback.md` (done/archived), the 1629 self-improvement-loop item and its follow-ups, and all older dated queue items (nov 12–14) that reference `queue-watcher`, `signal-relay`, `innovator`, or `markus-watcher` as they were at the time.
- **the rename items themselves** — `2026-11-15-1216-watcher-worker-split-naming.md` and `2026-11-15-1334-naming-consistency-logs.md` mention old names deliberately (as "was X, now Y"). they are the record of the rename. leave them.
- **dated observation prose** — inside the live innovator/diogenes files (`queue.md`, `innovator.md`, `interop.md`), the dated entries (e.g. "2026-11-14 — …") describe what was observed on that date. leave the prose; only update live paths they cite (section 2).
- **the roadmap's dated timeline** — same principle (section 2).
- **out of scope entirely** — the living wiki, epubs, mp3s (including the `diogenes.exe` music tracks — unrelated), chrono trigger game files, playlists, and the esoteric "signal" content that matched the fulltext searches. those are not system files.
- **the `[innovator]` message tag** — separate from the component rename. the tag is a routing prefix in live messages. if it is renamed to `[diogenes]`, that is a routing change that has to land in the relay exclusion list, the watcher table, and doma's prompt together. do not rename it as a side effect of the file rename; decide it explicitly (see the notes in ARCHITECTURE.md and agents/index.md above).

## already renamed — do not redo

- `kronos.py` (id `1cMQWxkZfhG7FoSVEX6IQUD1C2M4lA0Im`), `test_kronos.py` (`1cpY2_Tv9j_U9rr8-OOTAa7mZ_Q3F14WX`), the `agent-projects/shared/kronos/` folder (with `schedules.md`, `heartbeat.md`, `README.md`, `manifest.md`, `test/`), and all `kronos` paths inside (`shared/kronos/`, `kronos-state.json`, `kronos.log`, `kronos-locks`). clean — zero "chronos" references except the intentional rename note in `kronos-manifest.md` line 4.
- `charon.py` (`1cIW0D7F7BJ_p397JaFVEBSRWuj7AYLyl`), `test_charon.py` (`1l80c2hzhhuqzRJVtZwZuPIvQeO3_Q6or`), the `agent-projects/charon/` folder. clean — zero old-name references.
- `eitri.py` (`1dereXPnN7nTXnIHdhdJOlmwfzNO5CrZN`), `test_eitri.py` (`107Zfm179YYH1VY-f3iODkiJqg8yG5Wrr`), the `agent-projects/eitri/` folder, and `agent-projects/shared/agy-router/`. clean except the router script itself: `agy_router.py` still needs renaming to `janus.py` (janus is the router's name, oz 13:51 CST — see section 1).
- `agents/index.md` rows for kronos, agy-router, and charon — already new names. `kronos/schedules.md` rows for seneca and diogenes — already new names (commands point at `seneca.py` / `diogenes.py`).
- `test_queue_watcher.py` docstring already says "seneca (queue-watcher)" — only the path constant is still old.
- local `~/workspace/assessment/doma-router-instructions.md` — no old-name references found.

## could not verify (macbook-side / stale drive copies)

- **macbook-only files** — `innovator.py`, `innovator-launcher.py`, `innovator.service`, `innovator.timer` are not in drive (roadmap noted the same on nov 14). their renames to `diogenes.*` happen on the macbook, as do the log files themselves (`~/.cache/*.log`) and the `~/bin/` symlinks (`seneca.py`, `diogenes.py`, `charon.py`, `kronos.py` — confirm they exist and point at the renamed scripts).
- **drive copies may be stale** — the drive `queue-watcher.py` copies are dated nov 13, before the 2323 update (nov 14 23:45) that added `process_innovator_inbox()` to the live macbook copy. the drive copy read here has no innovator code at all. verify against the live macbook copy before editing; the live copy is authoritative.
- **`agent-projects/queue-watcher/manifest.md` and `index.md`, `agent-projects/signal-relay/manifest.md`** — listed for a content check (section 2) but not read in this sweep.
- **the exact `innovator.log` path** — oz named the log, but the literal string does not appear in drive. confirm the path in `innovator.py` on the macbook.
- **whether the live scheduler is kronos or chronos** — both `shared/kronos/` and `shared/chronos/` exist in drive, and both scripts were modified today (chronos.py 12:05, kronos.py 12:22). the 0345 item says chronos was built and its timers enabled; the kronos copy came after. confirm kronos is the live one before retiring the chronos folder.

## counts

- **live renames (section 1):** no folder renames — project folders keep their names (oz, 13:51 CST). ~13 script/unit/test files to rename, 2 script files to retire (`signal-relay.py` ×2), 2 test files to retire/merge (`test_signal_relay.py`, plus the chronos folder's whole contents), 2 systemd unit pairs to retire-or-rename, 1 folder to retire (the duplicate `shared/chronos/`) — roughly 25 file actions, plus the macbook-side renames (`innovator.py`, `innovator-launcher.py`, `innovator.service/.timer`) and the janus script renames (`agy_router.py` → `janus.py`, `test_agy_router.py` → `test_janus.py`).
- **live content updates (section 2):** ~15 files (readme, architecture.md, roadmap, agents index, 9 innovator-folder files, 2 scripts, 2 shell scripts, schedules.md, 6 test files, 2 folder docs to check).
- **log renames (section 3):** 3 logs oz named, plus 4 already-done kronos paths and 2 state/lock paths.
- **historical (section 4):** everything else that mentions an old name — left alone by rule, not listed file-by-file. fulltext counts for reference: "innovator" 51 files, "queue-watcher"/"queuewatcher" 51 files, "signal-relay"/"signal relay" 100 files (capped, mostly false positives), "chronos" 24 files, "markus-watcher" 46 files. the bulk of those are history, wiki content, or false positives — only the files in sections 1–3 are live work.

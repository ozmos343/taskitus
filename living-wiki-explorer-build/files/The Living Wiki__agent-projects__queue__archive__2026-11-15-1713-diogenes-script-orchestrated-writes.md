# diogenes: script-orchestrated findings writes (structured json io)

to: markus
status: done
owner: markus
created: 2026-11-15 17:13 CST
priority: high

## depends on

queue item `2026-11-15-1716-disk-service.md` (Drive id `1RSA9F3KOiIZv2pFRUr33V-Ve-Rbga-V6`) — the disk service. build that first. all disk io in this item goes through the disk service, not directly from `diogenes.py`.

## the problem

diogenes is running (heartbeat: last pass 2026-11-15 17:01, ok (quiet)), and it is producing findings — but the findings never land in `innovator/*.md`. evidence:
- `innovator/diogenes.md` last modified 2026-11-15 00:52 CST.
- `innovator/queue.md` last modified 2026-11-15 04:54 CST.
- the 2026-11-15 ~15:05 finding (janus holds diogenes in read-only `--mode plan`, so findings can't be written) only exists as a doma preview — it never landed in any innovator file.

root cause (diogenes's own finding, verified by tacitus): `janus` enforces read-only `--mode plan` on diogenes, so the diogenes llm instance cannot write findings to `innovator/*.md`. the findings exist only in the llm's output and evaporate.

## the design — script orchestrates, llm reasons

oz's design, confirmed 2026-11-15 17:13 CST, refined 17:15 CST (disk io goes through the disk service). the loop:

1. `diogenes.py` (the script) is the driver. it asks the disk service (structured json payload) to list the directories diogenes watches.
2. the llm picks which file(s) it wants to examine — it may request more than one file, because a finding can require looking across several files.
3. the script asks the disk service to read the requested files' contents.
4. the script pushes the contents to a headless instance (via janus, read-only plan mode — unchanged).
5. the headless instance reasons over the content and returns its output to the script.
6. the script asks the disk service to write the findings to the appropriate `innovator/<project-slug>.md`.

the llm never touches the disk. it only sees what the script shows it and returns text. the script does all reading and writing, and it does them through the disk service — never directly.

## structured json io

the communication between the script and the headless instance is structured json payloads, for both reads and writes — not free prose. the script must be able to parse the llm's output reliably.

- read requests: the llm requests files in a structured payload (a list of files it wants, so it can ask for several at once).
- findings output: the headless instance returns findings in a structured payload (project, finding text, etc.), so the script can append them to the right `<project-slug>.md` without guessing at prose.
- the dedup rule still applies: the script reads the existing `<project-slug>.md` and hands it to the llm along with the new content, so the llm can check whether a finding is already recorded before the script appends it.

## design notes

- do not change janus's permissions. the headless instance stays in read-only plan mode — it is never asked to write, so the read-only constraint is not a problem. the script does the writing, and the script is not an llm.
- this pattern generalizes: script orchestrates, llm reasons, script persists. build it so other agents can reuse the same loop.
- the listing step should be scoped to the directories diogenes actually watches (signal-relay.log, queue-watcher.log, agent-projects/queue/watcher-log/, agent-projects/queue/, agent-projects/ library material), so the listing does not get unwieldy.
- the existing rules in `innovator/index.md` still apply: read-only on all sources, record only, one running file per project, deduplicate before appending.

## verification

- after the fix, trigger a diogenes pass that produces a finding and confirm the finding lands in the appropriate `innovator/<project-slug>.md` file (check the file's modified time and content).
- confirm the heartbeat in `innovator/index.md` keeps updating hourly.
- confirm the next new-idea notification to oz carries the `[🏮]` header (from queue item `2026-11-15-1422-diogenes-lantern-header.md`).

## related

- the 15:05 finding that surfaced this bug: janus enforces read-only `--mode plan` on diogenes, so diogenes can't write findings to `innovator/*.md`.
- oz also flagged two related gaps (same family, separate from this fix): markus's completed work is not triggering queue-update texts to oz, and the doma "go" confirmation is not coming back. those are relay/watcher issues, not this item.

## updates
### 2026-11-15 17:47 — markus
- added reusable structured-JSON orchestration helpers in `agent-projects/lib/orchestrator.py` (`disk_op`, `extract_json_payload`, `list_scoped_dirs`, `read_requested_files`, `persist_findings`, `sanitize_slug`).
- updated `~/miscellanea/bin/diogenes.py` so all watched-dir listings, file reads (including `config.md`, `instructions.md`, `feedback.md`, `charon.log`, `seneca.log`, and requested files), and `innovator/<project-slug>.md` finding appends go through `~/bin/disk-service`, while `janus` keeps `diogenes` in read-only `--mode plan` (pass 1 requests `read_files` + `projects_to_check` as JSON; pass 2 returns `findings` + `notify_oz` as JSON).
- updated `agent-projects/innovator/manifest.md` and `agent-projects/index.md`.
- verified `~/bin/run-tests`:
  - `~/bin/run-tests disk-service`: `2 passed in 43.00s` (`PASS`)
  - `~/bin/run-tests lib`: `10 passed in 12.69s` (`PASS`)
  - `~/bin/run-tests innovator`: `3 passed in 17.26s` (`PASS`)

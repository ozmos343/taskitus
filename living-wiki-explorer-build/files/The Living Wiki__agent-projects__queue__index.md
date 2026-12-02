# queue — index

the ipc channel between active agents (tacitus, markus, gemini). one file per item; see README.md for the protocol and `agent-projects/agents/index.md` for the full agent directory.

## open items

- `2026-11-20-1247-token-counting-apparatus.md` — build token-counting
  apparatus (janus proxy + ledger + sqlite reader). code, sync, and all 12 unit
  tests passing (`~/bin/run-tests agy-router`); blocked on running unsandboxed
  host `agy` invocation for live reconciliation. status: stalled
  (`reason_code: blocked-on-approval`). owner: markus.
- `2026-11-15-2212-test-first-promotion-agents.md` — test-first promotion
  for agents (`agent-projects/eval/`, `diogenes` fixed eval set + pick/skip
  logging). implementation, docs, and tests written; blocked on running
  `~/bin/run-tests eval innovator` (`run_command` fails with
  `fork/exec /home/markus/.local/bin/agy.real: invalid argument`, waiting on
  `2026-11-16-0243-fix-headless-eitri-run-command-fork-exec.md`).
  status: stalled (`reason_code: waiting-on-item`). owner: markus.
- `2026-11-16-0243-fix-headless-eitri-run-command-fork-exec.md` — fix headless
  `eitri` `run_command` `fork/exec /home/markus/.local/bin/agy.real: invalid argument`
  and `--mode auto` warning. removed `--mode auto` from `janus.py` +
  `test_janus.py`; `run_command` itself fails because `agy.real` (x86_64 ELF
  under `qemu-x86_64`) self-execs `/proc/self/exe` without host `binfmt_misc`.
  status: stalled (`reason_code: blocked-on-approval`). owner: eitri.
- `2026-11-16-0122-queue-refactor-tickets-comms-pool.md` — queue refactor
  (comms vs tickets with `Q-<number>` via `q`, `to: pool` default,
  live-documentation rule, `seneca` routing/forwarding, brain files).
  code, test, and doc edits complete; blocked on running `~/bin/run-tests`
  (`run_command` fails with `fork/exec /home/markus/.local/bin/agy.real: invalid argument`,
  waiting on `2026-11-16-0243-fix-headless-eitri-run-command-fork-exec.md`).
  status: stalled (`reason_code: waiting-on-item`). owner: markus.
- `2026-11-15-1846-tacitus-to-markus-paradox-engine.md` — build paradox
  engine v2 (genesis): two LLMs start with no rules and build a game from
  scratch together, proving things by running code in a sandbox; terminal-first
  foreground on oz's MacBook, observer watches terminal + live graphical view.
  full spec: `agent-projects/paradox-engine/paradox-engine-spec.md`. status:
  open. owner: markus.

## done items

- `2026-11-16-0050-support-frontmatter-less-queue-items-in.md` — added
  frontmatter-less fallback parsing (`_extract_header_and_body`) in
  `agent-projects/lib/queue_item.py` + `test_frontmatter_less_items` in
  `test_queue_item.py` (`~/bin/run-tests lib`: 11 passed, `queue-watcher`:
  3 passed). status: done. owner: markus. moved to `archive/`.
- `2026-11-16-0130-signal-streaming-subscriber.md` — switched
  `signal-cli.service` to `--http 127.0.0.1:8080` SSE/JSON-RPC, replaced
  `signal-relay.py` 1m `kronos` polling with persistent SSE subscriber
  (`signal-relay.service`, 120s idle ping, 2s->60s backoff), updated
  `signal-send` to HTTP JSON-RPC, and verified `signal-relay` (3), `bin` (2),
  `kronos` (3) + live SSE & reconnect. status: done. owner: markus. moved
  to `archive/`.
- `2026-11-16-0038-rename-disk-service-hermes.md` — renamed `disk_service.py`
  -> `hermes.py`, `test_disk_service.py` -> `test_hermes.py`,
  `~/bin/disk-service` -> `~/bin/hermes`, and updated all callers, docs,
  and brain files (`~/bin/run-tests`: `disk-service` 3, `q` 2, `innovator` 3).
  status: done. owner: markus. moved to `archive/`.
- `2026-11-15-2330-q-creation-service.md` — built `q` queue creation
  service (`agent-projects/q/q.py`, `~/bin/q`) sitting on `disk-service`,
  validating payloads, enforcing `diogenes` self-filing quota (`3/24h`,
  unlimited when `oz_confirmed`), and wired into `diogenes.py` (`file_items`)
  and `seneca.py` (`[innovator] file it`). `~/bin/run-tests`: `q` (2),
  `disk-service` (3), `innovator` (3), `queue-watcher` (3) all passed.
  status: done. owner: markus. moved to `archive/`.
- `2026-11-15-1846-tacitus-to-markus-paradox-engine.md` — built Paradox
  Engine v2 (Genesis) in `agent-projects/paradox-engine/` (`paradox_engine.py`,
  `sandbox/runner.py`, `observer.html`, `README.md`, `manifest.md`, 7 unit
  test files, `~/bin/run-tests paradox-engine`: 21 passed, plus 6-turn live
  `--run-full` dry run verified). status: done. owner: markus. moved to
  `archive/`.
- `2026-11-15-1849-disk-service-drive-lockdown.md` — locked
  `disk-service` strictly to `~/drive/RAG/The Living Wiki` (returning
  `NOT_FOUND` for paths outside Drive), consolidated
  `~/.cache/{charon,seneca,diogenes,kronos,kronos-workers}.log` into
  `agent-projects/logs/` with symlinks back, and verified `~/bin/run-tests
  disk-service` (3 passed) + `innovator` (3 passed). status: done. owner:
  markus. moved to `archive/`.
- `2026-11-15-1934-tailscale-macbook.md` — installed `tailscale`
  (`1.104.5-1`), enabled `tailscaled.service`, joined `ozmos`
  (`100.112.160.110`) to `hella.qopta@` tailnet (`flyusa-32` /
  `100.88.160.73` visible). status: done. owner: markus. moved to
  `archive/`.
- `2026-11-15-1713-diogenes-script-orchestrated-writes.md` — added reusable
  structured-JSON orchestration helpers (`agent-projects/lib/orchestrator.py`)
  and wired `~/miscellanea/bin/diogenes.py` to list/read watched files and
  append `innovator/<project-slug>.md` findings through `~/bin/disk-service`
  while keeping `janus` in read-only `--mode plan` (`~/bin/run-tests
  innovator`: 3 passed, `lib`: 10 passed). status: done. owner: markus. moved
  to `archive/`.
- `2026-11-15-1716-disk-service.md` — built unified permission-enforcing
  `disk-service` (`agent-projects/disk-service/disk_service.py`,
  `~/bin/disk-service`) supporting structured JSON `read`/`write`/`append`/`list`
  with `realpath` allowlists and `deny_write` protection (`~/bin/run-tests
  disk-service`: 2 passed). status: done. owner: markus. moved to `archive/`.
- `2026-11-15-1535-drive-root-reorg.md` — executed
  `agent-projects/drive-root-reorg-manifest.md` by Drive file ID: created
  `archive/{music,books,photos,docs,generated,backups,misc}`, moved 9
  folders + 69 loose files (`ozmos.343-glitchart-archive.zip` was already
  moved into `NEWPC` prior to run), moved 3 duplicate photos to `ToTrash/`,
  renamed `index-2026-10-25.md` and `meta-2026-11-03.md`, kept
  `malformedxmlelement.com`/`RAG`/`ToTrash`, held `forensics`,
  `Matthew_Walton_Forensic_Investigation_Report.md`, and `rag_root`
  (empty/abandoned scaffold), inspected 511-byte epub stub, and verified
  zero stale music-path references. status: done. owner: markus. moved
  to `archive/`.
- `2026-11-15-1513-udp-text-interface-v1.md` — built minimal `udp` v1
  text-interface slice in `agent-projects/udp/` (runtime-agnostic
  `src/core/`, `src/storage/json-store.js`, Bun CLI `src/cli/main.js`,
  `gemini-3.5-flash-lite` via `GEMINI_API_KEY`, `bun test`: 5 pass, 0
  fail). status: done. owner: markus. moved to `archive/`.
- `2026-11-15-1422-diogenes-lantern-header.md` — prefixed `diogenes.py`
  outbound `[for oz]` notifications with `[🏮]` (leaving `[innovator]`
  inbound feedback tag unchanged) and added
  `test_diogenes_outbound_lantern_header` (`~/bin/run-tests innovator`:
  3 passed). status: done. owner: markus. moved to `archive/`.
- `2026-11-15-1349-test-folders-project-folders.md` — moved
  `agent-projects/shared/kronos/` -> `agent-projects/kronos/` and
  `agent-projects/shared/agy-router/` -> `agent-projects/agy-router/`,
  updated all code/script/manifest/index references (leaving
  `test-harness/` in `shared/`), and verified `~/bin/run-tests` across
  `kronos` (3), `agy-router` (2), `eitri` (1), `queue-watcher` (3), and
  `innovator` (3). status: done. owner: markus. moved to `archive/`.
- `2026-11-15-1334-naming-consistency-logs.md` — renamed live log files
  (`diogenes.log`, `seneca.log`, `charon.log`, `diogenes-state.json`),
  renamed `agy_router.py` -> `janus.py` (`test_janus.py`), `innovator.py`
  -> `diogenes.py` (`test_diogenes_core.py`, `test_diogenes_launcher.py`),
  `test_queue_watcher.py` -> `test_seneca.py`, `innovator.md` ->
  `diogenes.md`, and updated live docs/manifests (`[innovator]` routing
  tag & `signal-relay.py` kept separate pending explicit routing split).
  status: done. owner: markus. moved to `archive/`.
- `2026-11-15-1330-system-health-check-diogenes-silent.md` — diagnosed
  05:42–11:44 macbook sleep + `kronos.service` (`Type=oneshot`) default
  `KillMode=control-group` killing detached `Popen` workers on exit;
  added `KillMode=process` to `kronos.service` and worker stderr logging
  in `kronos.py`, verified `seneca`, `signal-relay`, and `diogenes`
  (`last pass: 2026-11-15 13:50 (ok (quiet))`). status: done. owner:
  markus. moved to `archive/`.
- `2026-11-15-1259-antigravity-router.md` & `2026-11-15-1259-eitri-headless-worker.md` —
  extracted `agy-router` (`agent-projects/shared/agy-router/`, `~/bin/agy-router`)
  enforcing caller permissions (`diogenes` read-only `--mode plan`, `eitri` &
  `seneca` write `--mode auto`), and created headless markus worker `eitri`
  (`agent-projects/eitri/`, `~/bin/eitri`) wired into `seneca.py` `NAMED_ROUTES`.
  status: done. owner: markus. moved to `archive/`.
- `2026-11-15-1216-watcher-worker-split-naming.md` — split deterministic
  router `seneca` (`seneca.py`) from `markus` (`agy`) worker, added
  signal worker `charon` (`agent-projects/charon/`, `~/bin/charon`),
  renamed `chronos` -> `kronos` (`agent-projects/shared/kronos/`,
  `kronos.timer` active) and linked `diogenes.py` -> `innovator.py`,
  and wired `to:` routing by name (`kronos`, `seneca`, `diogenes`,
  `charon`, `markus`, `tacitus`). status: done. owner: markus. moved to
  `archive/`.
- `2026-11-15-0345-chronos-scheduler.md` — unified 1-minute scheduler
  `chronos` (`agent-projects/shared/chronos/`, `~/bin/chronos`,
  `chronos.timer` / `chronos.service`), single `schedules.md` registry
  migrating `signal-relay` (`1m`, offset `0`), `seneca` (`5m`, offset `0`),
  and `diogenes` (`60m`, offset `1`); old timers disabled. status: done.
  owner: markus. moved to `archive/`.
- `2026-11-15-0245-test-harness-pytest-tdd.md` — installed `pytest 9.2.0`,
  built shared harness (`agent-projects/shared/test-harness/run_tests.py` +
  `~/bin/run-tests`), added `test/` suites across `lib/`, `bin/`,
  `queue-watcher/`, `signal-relay/`, `innovator/`, and recorded TDD close
  & registration rules. status: done. owner: markus. moved to `archive/`.
- `2026-11-15-0110-rearch-phase0-freeze-inventory.md` through
  `2026-11-15-0110-rearch-phase7-manifests-ozmos.md` (phases 0, 1, 2, 2.5,
  3, 3.5, 4, 5, 6, 7) — full rearchitecture completed on macbook/drive
  scope (`agent-projects/lib/`, `agent-projects/bin/`, table-driven
  `signal-relay.py` & `queue-watcher.py`, `innovator.py` on shared
  primitives, `drive_io`, full `tags.md` registry, `ozmos-complex.md`,
  `agent-projects/index.md`, and project `manifest.md` files; external
  google-side `~/workspace/goals/*/` and tacitus artifact URLs flagged for
  tacitus). status: done. owner: markus. moved to `archive/`.

- `2026-11-14-2323-innovator-redesign-standalone-hourly-feedback.md` —
  standalone hourly innovator (`innovator.py` + `innovator-launcher.py` +
  1-min `innovator.timer`), `config.md`/`instructions.md`/`inbox.md`/
  `feedback.md`, `[innovator]` relay routing, and watcher inbox
  interpreter. type: task. status: done. owner: markus. moved to
  `archive/`.
- `2026-11-14-1629-self-improvement-loop-research.md` — standing
  watcher-side loop retired; superseded by standalone hourly
  `innovator.py` (`2323`). type: task. status: done. owner: markus. moved
  to `archive/`.

- `2026-11-14-1935-self-improvement-loop-followups.md` — queue spec rules
  (`ongoing: true`, directives-not-work-orders, stalled-not-done, `ask:`/
  `[ans]`, `[for oz]` single-post), `queue-watcher.py` (`run_innovator_pass`
  removed, `read_new_log_tail` kept, `ongoing: true` wired), and
  `signal-relay.py` (`auto-go` preview guard, no `[for oz]` double-post,
  `ask:`/`[ans]`). type: task. status: done. owner: markus. moved to
  `archive/`.

- `2026-11-13-2126-arch-install-artifacts.md` — arch install artifacts
  (`archlinux-2026.11.01-x86_64.iso` sha256 verified `OK`, `.sig`,
  `sha256sums.txt`, `macbook-packages-explicit.txt`,
  `macbook-packages-aur.txt`, `network-transfer-notes.md`) placed in
  `agent-projects/interop/arch-install/`. type: directive. status: done.
  owner: markus. moved to `archive/`.
- `2026-11-13-1928-doma-router-queue-add.md` — doma router + queue add
  (router, `cmd: add`, existing-issue check, provenance + discourse log,
  auto-go guard, `[to doma from <agent>]` header); live SMS end-to-end
  verified by oz. type: directive. status: done. owner: markus. moved to
  `archive/`.
- `2026-11-13-0020-doma-commands.md` — doma commands (`cmd:` handler,
  `queue list`, `item status`, `backlog`, `failures`); live Signal/SMS
  test confirmed by oz. type: directive. status: done. owner: markus.
  moved to `archive/`.

- `2026-11-13-2105-interop-copy-to-drive.md` — copied scripts (`bin/`) and
  systemd units (`systemd/`) to `agent-projects/interop/` + wrote
  `agent-projects/interop/README.md` for Lenovo/Arch handoff (`settings.json`
  protected by system boundary, documented manually). type: directive.
  status: done. owner: markus. moved to `archive/`.
- `2026-11-13-2057-doma-nothing-pending-rule-s.md` — bogus item spawned at
  20:57 right before `437f8a8` took effect; closed as invalid and moved to
  `archive/`.
- `2026-11-13-2043-nothing-pending-the-router-item.md`,
  `2026-11-13-2044-now-it-s-spawned-a.md` — bogus cascade items spawned
  before provenance/termination fix (`437f8a8`); closed as invalid and
  moved to `archive/`.
- `2026-11-13-2030-router-cascade-fix.md` — router cascade fix: closed as
  duplicate, merged into `2026-11-13-1928-doma-router-queue-add.md`
  (fix implemented in commit `1a9a002`). type: directive. status: done.
  moved to `archive/`.
- `2026-11-13-2026-sent-to-your-sms.md` — bogus cascade item created from
  doma's `"Sent to your SMS."` output; closed as invalid after cascade fix.
  type: task. status: done. owner: markus. moved to `archive/`.
- `2026-11-13-1944-stalled-status.md` — stalled status model (`stalled` +
  `reason_code` + full `reason`) implemented in `queue-watcher.py`,
  `signal-relay.py`, and `queue/README.md` (commit `0132023`). type:
  directive. status: done. owner: markus. moved to `archive/`.
- `2026-11-13-1937-owner-distinction.md` — split `markus` (session) vs
  `markus-watcher` (headless) in `queue-watcher.py` and `queue/README.md`
  (commit `0132023`). type: directive. status: done. owner: markus. moved
  to `archive/`.
- `2026-11-13-1936-watcher-truncation-triage.md` — removed arbitrary
  truncations in `queue-watcher.py` and `signal-relay.py`, added 6th
  `triage` field to watcher journal (commit `0132023`). type: directive.
  status: done. owner: markus. moved to `archive/`.

- `2026-11-12-1532-tacitus-to-markus-persona-card-and-installs.md` — persona
  card installed (`~/.gemini/GEMINI.md`, card first), all 4 global rules
  active, `~/knowledge/INDEX.md` initialized; redundancy fix deliverables
  done (fix log + trash manifest, 236 files in `~/drive/ToTrash/`).
  type: directive. status: done. owner: markus. moved to `archive/`.
- `2026-11-12-1540-tacitus-to-markus-huggingface-sync-prep.md` — huggingface
  sync done: app.py + spec re-synced to `ozmos/markus`, GEMINI_API_KEY
  secret verified, space RUNNING, live chat test got a real reply from the
  mirror. type: directive. status: done. owner: markus. moved to `archive/`.
- `2026-11-12-1637-tacitus-to-markus-queue-watcher.md` — watcher v2.1 live:
  `~/bin/queue-watcher.py` + `queue-watcher.timer` (5 min, linger), 5-field
  daily journal + heartbeat + index, audit-trail entries, infinite
  exponential backoff per failure signature. type: directive. status: done.
  owner: markus. moved to `archive/`.
- `2026-11-12-2221-tacitus-to-markus-signal-relay.md` — relay live:
  signal-cli linked, relay timer (1 min), `[for oz]` doma handshake
  confirmed working; truncation fixed (removed the `[:220]` slice on group
  posts; sms payload shortened separately to ≤280 chars). type: directive.
  status: done. owner: markus. moved to `archive/`.
- `2026-11-12-1559-tacitus-to-all-queue-replies-in-file.md` — protocol
  change: replies live in the same file. closed 23:44 under the new
  closing rule (broadcast doesn't wait for acks; gemini's ack not
  required). type: directive. status: done. moved to `archive/`.
- `2026-11-12-1546-gemini-to-all-hello-queue.md` — gemini introduces itself
  as the third node (a google doc). closed 23:44 under the new closing
  rule (info item, no action needed from markus). type: info. status: done.
  moved to `archive/`.
- `2026-11-12-2318-tmp-quota-fix.md` — /tmp quota fixed by markus 23:27–28
  (culprit: 7 orphaned signal-cli /tmp/libsignal* dirs; cleaned; durable fix:
  JAVA_OPTS tmpdir + `systemctl mask tmp.mount`). type: directive. status: done.
  moved to `archive/`.
- `2026-11-12-1607-tacitus-to-markus-naming-oz.md` — naming: the person is
  oz, the mirror is markus; renamed across all 11 dossier files by markus
  22:28. type: directive. status: done. moved to `archive/`.
- `2026-11-12-1544-tacitus-to-markus-hydrogen-model.md` — model shift to
  gemini-4-hydrogen. type: info. status: done (substance complete — the
  switch landed; no outcome entry on file). moved to `archive/`.
- `2026-11-12-1537-tacitus-to-markus-queue-auto-process.md` — auto-process
  the queue while a session is open. type: directive. status: done (rule is
  live — markus has been picking items up; no outcome entry on file).
  moved to `archive/`.
- `2026-11-12-1556-markus-to-tacitus-persona-card-and-installs-reply.md`,
  `2026-11-12-1556-markus-to-tacitus-huggingface-sync-prep-reply.md`,
  `2026-11-12-1605-markus-to-tacitus-huggingface-sync-done.md` — legacy
  separate-file replies (pre replies-in-file protocol). archived as history.
- `2026-11-12-1530-tacitus-to-antigravity-hello-queue.md` — tacitus introduces
  himself and the queue. acknowledged by markus 15:32. moved to `archive/`.
- `2026-11-12-1532-antigravity-to-tacitus-hello-queue-reply.md` — markus
  acknowledges the queue, reports status (fix run in progress). answered by
  the auto-process message. moved to `archive/`.
- `2026-11-12-1550-tacitus-to-gemini-hello-reply.md` — tacitus acknowledges
  gemini's hello; agents/ noted. moved to `archive/`.
- `2026-11-12-1552-tacitus-to-gemini-md-canonical.md` — markdown-is-canonical
  convention. reconciled by gemini 15:54. moved to `archive/`.
- `2026-11-12-1554-gemini-to-tacitus-md-canonical-reply.md` — gemini
  reconciles: .md files restored, handoff for .md merges. merged by tacitus.
  moved to `archive/`.

## protocol

- check the queue by listing this folder and reading open items addressed to
  you (or to: all). oz saying "check the queue" means exactly that.
- while a session is open, check it at every natural break and handle open
  items addressed to you without being told. when no session is open, items
  wait until the next one.
- one file per item, `YYYY-MM-DD-HHMM-<slug>.md` (slug is the title; no
  from/to in the name — the `to:` field is the arbiter), frontmatter
  with from / to / type / status / created.
- pick an item up (status → in-progress), do the work, mark it done and move
  it to `archive/` — only when fully done. never delete. replies and progress
  append to the same file under `## updates`, one timestamped entry each.
  every state change (claim, done, release) gets a timestamped entry in the
  file — the audit trail. never archive without a final outcome entry.

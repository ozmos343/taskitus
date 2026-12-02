# innovator — queue

observed problems and improvement ideas for `agent-projects/queue/`, `queue-watcher.py`, and `signal-relay.py`. record-only; no designs or implementations.

## observations

- **2026-11-14 — `run_command` `fork/exec` failure in `markus-watcher` (`agy.real: invalid argument`):**
  - observed in `queue-watcher.log` (`2026-11-14 16:35:52` stalled), `watcher-log/2026-11-14/2026-11-14-1629-self-improvement-loop-research.md` (16:32:55 and 16:37:55), `queue/index.md`, and this innovator pass.
  - `run_command` fails on every shell invocation with `fork/exec /home/markus/.local/bin/agy.real: invalid argument`.
  - effect: unattended `markus-watcher` runs cannot run shell verification (`py_compile`, tests, directory listings) and cannot `mv` completed items into `agent-projects/queue/archive/`, leaving `status: done` items sitting in `agent-projects/queue/`.

- **2026-11-14 — `signal-cli` receive/send timeouts and chat connection failures:**
  - observed in `signal-relay.log`:
    - `2026-11-13 21:09:51`, `21:10:57`: `signal-cli receive` (`--timeout 4`) timed out after 64s.
    - `2026-11-13 21:30:19`: `signal-cli send` timed out after 60s when sending a long `[queue update]` payload for `2026-11-13-2105-interop-copy-to-drive.md`.
    - `2026-11-13 22:44:16`, `22:45:23`, `22:47:38`: `signal-cli receive` (`--timeout 3`) timed out after 63s.
    - `2026-11-14 05:26:57`: `signal-cli receive rc=3: Error while checking account +13439430131: Timed out waiting for chat connection response`.

- **2026-11-14 — `doma` handshake preview expiration, timeouts, and stale-preview friction:**
  - observed in `signal-relay.log`:
    - `2026-11-13 21:12:05`, `21:17:40`, `21:19:50`: `doma` handshake prompts timed out (`line remains in group for pull`).
    - `2026-11-13 21:16:32`: a `markus-watcher` claim preview for `2026-11-13-2057` remained waiting on `go` even after `markus` closed the item as invalid.
    - `2026-11-14 16:37:04` and `16:38:46`: `doma` had to re-prepare `[cmd reply] created 2026-11-14-1629-self-improvement-loop-research.md` twice because earlier previews became unusable before `go` was applied.

- **2026-11-14 — 5-hour unannotated gap in `queue-watcher.log` ticks:**
  - observed in `queue-watcher.log`: 5-minute ticks stopped after `2026-11-14 09:04:28` and resumed at `2026-11-14 14:04:25` with no log entry indicating why ticks paused (e.g. suspend/resume or timer downtime).

- **2026-11-14 — `watcher-log/index.md` outcome column diverges from `queue/index.md`:**
  - observed comparing `watcher-log/index.md` and `queue/index.md`: items claimed by `markus-watcher` (`in-progress`) and later completed/archived by interactive `markus` remain listed as `in-progress` in `watcher-log/index.md` (e.g. `2026-11-13-0020-doma-commands`, `2026-11-13-1928-doma-router-queue-add`, `2026-11-13-2105-interop-copy-to-drive`, `2026-11-13-2126-arch-install-artifacts`).

- **2026-11-14 — `watcher-log/index.md` `runs` count undercounts retries:**
  - observed comparing `watcher-log/index.md` and `watcher-log/2026-11-14/2026-11-14-1629-self-improvement-loop-research.md`: `watcher-log/index.md` lists `runs: 1` for `2026-11-14-1629-self-improvement-loop-research`, whereas the daily log file contains 2 runs (`16:32:55` stalled + `16:37:55` done).

- **2026-11-14 — `signal-relay.py` passes truncated paste to `doma` on long `[for oz]` updates:**
  - observed in `signal-relay.log` (`2026-11-14 16:50:14`, `16:50:47`, and `17:19:42`): `doma` reported `Your paste cut off at ...` and had to fall back to the full line from the group post to prepare the SMS preview.

- **2026-11-14 — standing/ongoing queue items lack ongoing metadata and return-to-open lifecycle:**
  - observed in `signal-relay.log` (`2026-11-14 17:17:44`) and `2026-11-14-1629-self-improvement-loop-research.md`: `1629` was created as a standing loop but was stamped `status: done` ~17 minutes after creation, and `markus-watcher` scaffolded new code (`read_new_log_tail()` / `run_innovator_pass()`) rather than treating the queue entry as a per-pass directive.
  - idea noted (oz, `17:17`): mark ongoing work with item-level metadata (e.g. `ongoing: true`) rather than adding a fifth status (avoiding changes to `is_blocked_on_approval()`), return ongoing items to `open` after a pass completes, and state plainly that ongoing items are directives to follow per pass, not work orders to build tooling for.

- **2026-11-14 — failed tool/exec step marked `status: done` in-place instead of `blocked`:**
  - observed in `signal-relay.log` (`2026-11-14 17:17:44`) and `2026-11-14-1629-self-improvement-loop-research.md`: when `run_command` failed (`agy.real: invalid argument`), `py_compile` and `mv` to `archive/` never ran, yet `1629` was stamped `status: done` in place.
  - idea noted (oz, `17:17`): state in the queue README/spec that a failed tool/exec step sets `status=blocked` with a reason code, never `done`-in-place.

- **2026-11-14 — unverified `queue-watcher.py` innovator code risks silent failure:**
  - observed in `signal-relay.log` (`2026-11-14 17:17:44`): because `py_compile` never ran on `read_new_log_tail()` / `run_innovator_pass()`, a runtime exception in the watcher innovator hook could fail quiet and leave `agent-projects/innovator/` empty, reading as a quiet queue rather than a break.

- **2026-11-14 — no direct plain-prose question/answer path between `doma` and the queue:**
  - observed in `signal-relay.log` (`2026-11-14 17:17:44`): untagged free-form text previously spawned the bogus `2026-11-13-2026-sent-to-your-sms` item.
  - idea noted (oz, `17:17`): a distinct prefix (e.g. `ask:`) with tagged replies (e.g. `[ans]`), both on the relay exclusion list, answering in plain prose instead of a structured queue response.

- **2026-11-14 — headless `read_file` permission denial (`jetski: no output produced`) misclassified as `run succeeded`:**
  - observed in `watcher-log/2026-11-14/2026-11-14-1629-self-improvement-loop-research.md` (`2026-11-14 19:14:30`): `markus-watcher` failed with `jetski: no output produced — a tool required the "read_file" permission that headless mode cannot prompt for, so it was auto-denied` (suggesting `permissions.allow` in `settings.json` or `--dangerously-skip-permissions`).
  - `queue-watcher.py` did not classify this as a failure: it logged `triage: none (run succeeded)` and left `next steps: status=in-progress` instead of stalling/blocking the item.

- **2026-11-14 — `tacitus` `[for oz]` group post truncated at heading before reaching `doma`:**
  - observed in `signal-relay.log` (`2026-11-14 19:14:00`): `doma` reported that the `2026-11-14 19:10 — tacitus` group post for `2026-11-14-1629-self-improvement-loop-research.md` ended at `## proposal: standing loops, blocked-not-done, and the ask: path`, so the proposal body itself never landed in the Signal thread.

- **2026-11-14 — `queue/index.md` out of sync with reopened `1629` item:**
  - observed in `agent-projects/queue/index.md` vs `agent-projects/queue/2026-11-14-1629-self-improvement-loop-research.md` and `queue-watcher.log` (`2026-11-14 19:18:03`): `1629` was reopened (`ongoing: true`, `status: in-progress`) and claimed by `markus-watcher` at `19:14`, yet `queue/index.md` still lists it under `## done items` and shows `(none — queue zero.)` under `## open items`.

- **2026-11-14 — innovator pass heartbeat idea to distinguish quiet from broken:**
  - observed in `2026-11-14-1629-self-improvement-loop-research.md` (`2026-11-14 19:10 — tacitus`): idea noted to write a last-pass timestamp in `agent-projects/innovator/index.md` on every innovator run (whether or not anything new is found), making quiet passes distinguishable from a silent hook failure.

- **2026-11-14 — overlap between `run_innovator_pass()` hook and `1629` as an active queue item:**
  - observed in `queue-watcher.log` (`2026-11-14 19:18:03`) and `2026-11-14-1629-self-improvement-loop-research.md`: `queue-watcher.py` runs `run_innovator_pass()` on every tick (`innovator=ok`) while also picking up `1629` as an eligible `to: markus` queue item (`found=1 attempted=1 -> ['2026-11-14-1629-self-improvement-loop-research:in-progress']`), causing the same standing directive to be dispatched twice per cycle.

- **2026-11-14 — inconsistent `stalled` vs `blocked` terminology in `1629` proposal:**
  - observed in `signal-relay.log` (`2026-11-14 19:20:47`) and `2026-11-14-1629-self-improvement-loop-research.md` (`2. blocked, not done-in-place`): `doma` flagged that the section uses `status stalled` in the first bullet and `blocked with reason_code error` in the second bullet for the same failed-exec case.

- **2026-11-14 — `run_innovator_pass()` scaffold misconceives an agent-discerned pass as a script:**
  - observed in `2026-11-14-1629-self-improvement-loop-research.md` (`2026-11-14 19:22 — tacitus`, recording oz's correction): the innovator pass is meant to be discerned by the agent rather than invoked as a scripted `run_innovator_pass()` function; the existing scaffold in `~/miscellanea/bin/queue-watcher.py` either needs to be removed or reduced to reading helpers, and the file still needs a syntax check so no load-time error breaks the watcher.

- **2026-11-14 — `doma` held-notice repetition on unrelated replies:**
  - observed in `2026-11-14-1629-self-improvement-loop-research.md` (`2026-11-14 19:28 — tacitus`) and `signal-relay.log` (`2026-11-14 19:28:40`): `doma` appends `"Also held, pull-only: ..."` (restating the same unchanged held items, such as the 16:35 stalled `fork/exec` update and `discourse-2026-11-14`) to every reply, including unrelated send confirmations and `nothing pending` responses (6+ times in ~10 minutes).
  - idea noted (oz/tacitus, `19:28`): report held items only when the held set changes or when oz explicitly asks; never append the held list to a reply about something else.

- **2026-11-14 — `in-progress` status vocabulary mismatch and retry behavior:**
  - observed in `2026-11-14-1629-self-improvement-loop-research.md` (`2026-11-14 19:28 — tacitus`) and `queue-watcher.log` (`2026-11-14 19:27:56`): `queue-watcher.py` sets `status: in-progress` on claim (and `queue/index.md` protocol mentions `status → in-progress`), while `tacitus` flagged `in-progress` as outside the `open / done / stalled` spec vocabulary. When a run fails (`jetski: no output produced`) and leaves `status: in-progress`, `queue-watcher.py` re-attempts the `in-progress` item on the next tick (`19:27:56`).

- **2026-11-14 — `signal-relay.py` `auto-go` firing on non-preview messages:**
  - observed in `2026-11-14-1935-self-improvement-loop-followups.md` (`2026-11-14 19:31 — tacitus`): `signal-relay.py` sends `"go"` in response to `doma` messages that are not confirmation prompts (send confirmations, `"nothing pending"` notices), generating spurious `"nothing pending"` replies back.
  - proposed rule noted (oz/tacitus, `19:31`): `"go"` should fire only when `doma` has shown a preview and is waiting for confirmation — never at a confirmation, `"nothing pending"`, or other non-prompt message.

- **2026-11-14 — `signal-relay.py` redundant `"send this to my sms:"` double-posting causes truncation:**
  - observed in `2026-11-14-1935-self-improvement-loop-followups.md` (`2026-11-14 19:31 — tacitus`): the relay posts a `[for oz]` line and then re-posts the same content inside a `"send this to my sms:"` wrapper, where the copied wrapper gets cut off. Since `doma` already relays `[for oz]` lines to SMS on sight, the wrapper re-post is redundant.
  - proposed rule noted (oz/tacitus, `19:31`): for `[for oz]` lines, the relay should do nothing beyond the original post — no wrapper, and no re-posting content already in the group.

- **2026-11-14 — `doma` multi-preview `go` collision and `go` consumed by re-preparation:**
  - observed in `signal-relay.log` (`2026-11-14 19:31:18`, `19:31:46`, `19:34:38`): two previews (`claim` and `"what changes, concretely"`) stacked up simultaneously requiring explicit disambiguation (`"go claim"` / `"go concretely"` / `"go both"`), and an incoming `go` was consumed solely to re-prepare an expired preview rather than send it, requiring an additional `go`.

- **2026-11-14 — `markus-watcher` `in-progress` claim blocks interactive `markus`:**
  - observed in `2026-11-14-1935-self-improvement-loop-followups.md` (`2026-11-14 19:35`): interactive `markus` refused to work on `2026-11-14-1629-self-improvement-loop-research.md` while `markus-watcher` held the `status: in-progress` claim, requiring `tacitus` to split the follow-up work into a separate `owner: markus` item (`2026-11-14-1935-self-improvement-loop-followups.md`).

- **2026-11-14 — `ongoing: true` + unrecognized `jetski: no output produced` causes unbounded 5-min re-claim & SMS spam loop:**
  - observed in `signal-relay.log` (`20:36`–`23:38`, 36 identical claims), `queue-watcher.log` (`20:39:46`–`23:41:36`: `open (ongoing)` every 5 min), and `watcher-log/2026-11-14/2026-11-14-1629-self-improvement-loop-research.md`.
  - because `queue-watcher.py` still classifies `jetski: no output produced` (`read_file` permission auto-denied in headless mode) as `triage: none (run succeeded)`, `ongoing: true` unconditionally reset `1629` back to `open` after every failed pass, bypassing failure backoff and spamming 36 identical `claimed:` updates and `doma` SMS previews over 3+ hours.
  - proposed rules: (1) classify `jetski: no output produced` / headless permission denials as `stalled` with exponential backoff even on `ongoing: true` items; (2) suppress duplicate `claimed:` relay posts when an item is re-claimed with no intervening progress.

- **2026-11-14 — superseded queue items left `open` trigger zombie watcher claims:**
  - observed in `signal-relay.log` (`23:25:52`–`23:41:35`): after `2026-11-14-2323-innovator-redesign-standalone-hourly-feedback.md` was queued and claimed by `markus` (`23:27:38`), the superseded `1629` item remained `open` until `23:45`, causing 3 more futile watcher claim cycles (`23:31`, `23:35`, `23:40`) that `doma` had to flag as superseded.
  - proposed rule: close and archive any superseded item in the same step when queuing or claiming its replacement.

- **2026-11-15 — batch-queuing interdependent phases without `depends_on` gate or WIP limit triggers 10-way claim storm (`01:10`–`01:43`):**
  - observed in `queue-watcher.log` (`01:40:49`: `found=10 attempted=10`), `watcher-log/2026-11-15/` (`01:11:55` entries for `phase0`–`phase7`), and `signal-relay.log` (`01:10:50`–`01:46:38`): all 10 `2026-11-15-0110-rearch-phase*` items were queued as `status: open` simultaneously with dependencies stated only in prose (`depends on phase 0`, etc.).
  - `queue-watcher.py` claimed and ran `agy -p` on all 10 sequentially inside a single ~29-minute tick (`01:11`–`01:40:49`, leaving `queue-watcher.log` silent for 33 min until the tick finished), all 10 hit `jetski: no output produced` (`read_file` permission auto-denied), and `signal-relay.py` flooded `doma` with 20+ overlapping previews across 8 open phases.
  - proposed rule: add a machine-readable `depends_on:` frontmatter field checked by `queue-watcher.py` before claiming, plus a per-tick WIP/claim cap (e.g. 1–2 items per tick).

- **2026-11-15 — `archive/` items left with `status: open` and `queue/index.md` out of sync (`phase0`–`phase7`):**
  - observed in `agent-projects/queue/archive/` and `agent-projects/queue/index.md`: `2026-11-15-0110-rearch-phase0-freeze-inventory.md` and `2026-11-15-0110-rearch-phase25-quick-wins.md` are in `archive/` yet still have `status: open` and no `## updates` outcome entry (despite `signal-relay.log` showing `in-progress` and `markus` updates at `01:21`–`01:31`), and `queue/index.md` still reads `(none — queue zero.)` while 7 `rearch` items sit in `queue/` and 3 in `archive/`.
  - proposed rule: require `status: done` and a final `## updates` entry before moving an item to `archive/`, and update `queue/index.md` whenever items are queued or archived.

- **2026-11-15 — `signal-relay.py` switched to non-executable `signal-receive`, blocking inbound Signal for 20+ minutes (`01:54`–`02:14`):**
  - observed in `signal-relay.log` (`01:54:37`–`02:14:55`, 15 consecutive 1-minute ticks): `signal-receive failed: [Errno 13] Permission denied: '/home/markus/bin/signal-receive'` during `rearch-phase2-signal-pipe` (`01:49`–`02:18`).
  - effect: inbound Signal messages (including `go` confirmations and `ask:`/`cmd:` traffic) could not be received for 20+ minutes until `02:16:37`.
  - proposed rule: verify execute permissions (`+x`) and run a live smoke check on new `bin/` scripts before switching `signal-relay.py` or systemd timers to invoke them.

- **2026-11-15 — Phase 3 replay tests wrote synthetic traffic into live `signal-relay.log` (`02:26:51`):**
  - observed in `signal-relay.log` (`2026-11-15 02:26:51`): `just some untagged chatter`, `go #cccc`, and `go #bbbb` test replay lines were appended to the production `signal-relay.log`.
  - effect: pollutes the live relay audit trail and feeds synthetic test events into downstream log consumers like `innovator.py`.
  - proposed rule: redirect or mock the log path (e.g. `tmp_path`) in replay/pytest suites so tests never append to live `signal-relay.log` or `queue-watcher.log`.

- **2026-11-15 — `test_queue_watcher.py` writes synthetic `ongoing.md` errors to live `queue-watcher.log`:**
  - observed in `queue-watcher.log` (`03:00:48`, `03:07:39`, `03:09:32`, `03:14:55`, `03:23:53`, `03:34:30`: 6 identical `status transition refused on ongoing.md: ongoing item cannot transition to 'done' (must return to 'open' or 'stalled')` lines) and `agent-projects/queue-watcher/test/test_queue_watcher.py`.
  - `test_watcher_dispatch_table_and_enforce_status` calls `mod.enforce_status(str(p), "done")` on `tmp_path / "ongoing.md"` without monkeypatching `mod.LOCAL_LOG`, so `log_local()` appends to `~/.cache/queue-watcher.log` on every `~/bin/run-tests` run.
  - proposed rule: monkeypatch `LOCAL_LOG` (and `LOG_PATH` in `signal-relay` tests) to `tmp_path` in a test fixture so `~/bin/run-tests` never writes to production logs.

- **2026-11-15 — `signal-send` 60s timeouts still deliver, causing `signal-relay.py` to double-send updates (`02:51`–`03:32`):**
  - observed in `signal-relay.log` and `queue/discourse-2026-11-15.md`: `signal-send` timed out at 60s on `2026-11-15-0245` (`02:51:13`) and `rearch-phase6` (`03:27:11`), yet `doma` received both messages and relayed them to SMS. Because `send_signal()` returned `False`, `handle_outbound()` did not record `upd_key` in `outbound_seen` and re-sent both updates on the next tick (`02:53:42`, `03:29:02`), which `doma` flagged as duplicates (`02:54:11`, `03:32:47`).
  - proposed rule: raise the `send_signal()` subprocess timeout (or treat timeout with an idempotency/dedupe guard before retrying) so slow `signal-cli send` calls don't double-post updates already delivered to the group.

- **2026-11-15 — `signal-relay.py` `auto_go_preview` sends bare `go` when `doma` warns of multiple live previews (`03:57`–`04:00`):**
  - observed in `signal-relay.log` (`03:57:32`, `04:00:51`) and `~/bin/signal-relay.py` (`_is_doma_confirmation_prompt`, lines 468–502; `_handle_auto_go`, lines 587–589): when `doma` replied `"Two previews live — say \"go chronos claim\" or \"go chronos\" so a bare go doesn't hit the wrong one"` (and again `"Two previews live — say \"go findings\" or \"go chronos\" ..."`), `_is_doma_confirmation_prompt()` still matched `"ready to send"` + `"[for oz]"` and `_handle_auto_go()` sent a bare `"go"`.
  - effect: bare `"go"` either collides or confirms the wrong preview when multiple previews are stacked.
  - proposed rule: add multi-preview disambiguation phrases (e.g. `"two previews live"`, `"previews live"`, `"bare go"`) to `neg_phrases` in `_is_doma_confirmation_prompt()` so `auto_go_preview` yields when `doma` asks for a named `go <target>`.
## 2026-11-15
- **2026-11-15 — `doma` unsent preview backlog persists 13+ hours without TTL or completion pruning:**
  - observed in `agent-projects/queue/discourse-2026-11-15.md` (`01:39:22` through `18:28:35`): 12+ unsent previews (`phase 0`–`phase 7` statuses/claims, `04:51` innovator finding, `chronos` re-claim) remained stacked in `doma`'s pending queue for 13+ hours after the underlying work had completed or gone stale.
  - proposed rule: expire stale previews after a configurable TTL (e.g. 2–4 hours) or prune them when the referenced queue item transitions to `done` / `archive/`.

## 2026-11-15
- **2026-11-15 — `signal-receive --timeout 3` hits 63s subprocess timeout in `charon` (`20:08:49`):**
  - observed in `charon.log` (`2026-11-15 20:08:49`): `/home/markus/bin/signal-receive --timeout 3` timed out after 63 seconds (and `signal-send` timed out after 60s at `20:03:43` on the same window), stalling the relay tick.
  - because `signal-receive` spawns a fresh `signal-cli` JVM on every poll (`timeout=args.timeout + 60`), cold-start or network/lock contention can exceed 63s even with `--timeout 3`; consider `signal-cli` daemon/socket mode or a tighter `signal-cli` receive timeout so a single hung poll doesn't stall `charon` for a full minute.

## 2026-11-15
- **2026-11-15 — `parse_frontmatter()` silently drops queue items written without `---` delimiters (`2212-test-first-promotion-agents`):**
  - observed in `agent-projects/queue/2026-11-15-2212-test-first-promotion-agents.md`, `agent-projects/queue/watcher-log/2026-11-15/_ticks.md` (`22:15:53`–`22:50:29`), and `agent-projects/lib/queue_item.py` (`parse_frontmatter`, lines 7–20): `2212` has `to: markus` and `status: open` without `---` YAML fences (as does `2026-11-15-1938-markus-to-tacitus-session-url.md`), so `parse_frontmatter()` returns `{}` and `queue-watcher.py` (`classify_queue_item`) skips it on `route_target("") is None`, logging `found=0 | attempted=0 | result=quiet` on every tick.
  - proposed rule: fall back to parsing leading `key: value` header lines (before the first blank line or `##` section) when `---` delimiters are absent, or validate/reject frontmatter-less items on creation.

## 2026-11-16
- **2026-11-16 — `2026-11-16-0038-rename-disk-service-hermes.md` silently skipped by `seneca` (`00:40:42`, `00:45:53`) due to title-before-metadata + missing `---` fences:**
  - observed in `seneca.log` (`00:40:42`, `00:45:53`: `tick: quiet (0 eligible items)`), `watcher-log/2026-11-16/_ticks.md`, and `agent-projects/queue/2026-11-16-0038-rename-disk-service-hermes.md`.
  - `0038` begins with `# rename the disk service to hermes` followed by a blank line and then `to: markus` / `status: open` without `---` YAML delimiters. A fallback in `agent-projects/lib/queue_item.py` (`parse_frontmatter()` / `parse_queue_item()`) that only reads leading `key: value` lines from line 1 would still miss this layout unless it skips a leading `#` heading and blank line before the metadata block.

## 2026-11-16
- **2026-11-16 — `auto_go` (`charon` / `relay-monitor`) greenlights `doma` relays without user approval (`02:17:27`):**
  - observed in `agent-projects/queue/discourse-2026-11-16.md` (`02:19:47`, `02:23:48`): `auto_go` confirmed `"go watcher 4"` at `02:17:27`, which `doma` acted on as if it were oz's approval. After discovering it, `doma` refused blanket approvals and held 6 pending relays (`02:06 stall`, `02:07 stall status`, `23:05 queue-drop`, `19:22 pipeline`, `15:05 janus`, `tailscale 20:06`) pending explicit per-item confirmation.
  - proposed rule: separate `auto_go` automated acks from human-authorized `go` approvals (or disable `auto_go` on `doma` confirmation prompts) so `relay-monitor` cannot unilaterally authorize outbound SMS relays.

## 2026-11-16
- **2026-11-16 — `seneca` (`markus-watcher`) retries `rc=127` (`agy: No such file or directory`) 3 times with `backoff=0m` (`01:55`–`02:15`):**
  - observed in `agent-projects/queue/watcher-log/2026-11-16/_ticks.md` and `2026-11-16-0050-support-frontmatter-less-queue-items-in.md` (`01:55:39`, `02:02:50`, `02:10:36`, `02:15:50`): headless runs failed 4 times with `rc=127` (`timeout: failed to run command ‘agy’: No such file or directory`), retrying on every tick (`backoff=0m`) until `total=4` triggered `backoff=10m`.
  - proposed rule: use an explicit `agy` binary path or ensure `PATH` is set in the `seneca` service environment, and apply immediate backoff on `rc=127` since a missing binary will not resolve across 0m retries.

## 2026-11-16
- **2026-11-16 — headless `eitri` `run_command` fails with `fork/exec /home/markus/.local/bin/agy.real: invalid argument` (`2212`, `0122`):**
  - observed in `agent-projects/queue/2026-11-15-2212-test-first-promotion-agents.md` (`02:38` update) and `agent-projects/queue/2026-11-16-0122-queue-refactor-tickets-comms-pool.md` (`02:41` update): `eitri` can write files in headless runs, but `run_command` fails with `fork/exec /home/markus/.local/bin/agy.real: invalid argument`, blocking `~/bin/run-tests` verification and leaving `2212` stalled.
  - `/home/markus/.local/bin/agy` wraps `agy.real` via `exec qemu-x86_64 -cpu Westmere "$DIR/agy.real" "$@"`; when headless `run_command` invokes `/home/markus/.local/bin/agy.real` directly, `fork/exec` fails with `invalid argument`.
  - also observed in `watcher-log/2026-11-16/2026-11-15-2212-test-first-promotion-agents.md` (`02:30:49`): `seneca` (`markus-watcher`) logged `warning: --mode auto is not available for this account; continuing in the default mode.` as the stall summary instead of the underlying `fork/exec` failure.
  - proposed rule: fix headless `agy` / `eitri` shell execution so `run_command` does not `fork/exec` `agy.real` directly (or invoke `run-tests` outside the `agy.real` sandbox), and drop the unsupported `--mode auto` flag from `seneca`'s `agy` invocation.

## 2026-11-16
- **2026-11-16 — `seneca` retries `agy.real`-blocked items (`2212`, `0122`) before fix `0243` lands, and routes `0243` to `eitri`:**
  - observed in `agent-projects/queue/2026-11-15-2212-test-first-promotion-agents.md` (`02:57`–`02:59`), `agent-projects/queue/2026-11-16-0122-queue-refactor-tickets-comms-pool.md` (`02:59`–`03:01`), and `agent-projects/queue/2026-11-16-0243-fix-headless-eitri-run-command-fork-exec.md` (`03:02`): `seneca` retried stalled `2212` and `0122` within ~10–15m even though both stalled on `fork/exec /home/markus/.local/bin/agy.real: invalid argument` and `0243` (filed at `02:43` to fix that exact fault) was still open; both retries immediately re-stalled on the identical error. `seneca` also routed `0243` itself to `eitri` (`03:02`) despite `0243` requiring `~/bin/run-tests eval innovator` verification.
  - proposed rule: support `blocked_by:` / `depends_on:` frontmatter (or hold retries whose stall signature matches an open fix ticket) so `seneca` does not burn retries on environment-blocked items until the blocker closes.

## 2026-11-16
- **2026-11-16 — `charon` relays both the source `comm` and its converted `Q-001` ticket (`0248` -> `Q-001`):**
  - observed in `charon.log` (`02:51:49`, `02:57:54`) and `seneca.log` (`02:57:51`): `charon` pulled `2026-11-16-0248-update-agentic-queue-card.md` (`to: tacitus`), `seneca` converted it to `Q-001-update-agentic-queue-card-for-tickets-co.md`, and `charon` pulled `Q-001` 3 seconds later — sending two outbound items for the same work (and `q`'s slug builder truncated `comms` mid-word to `-co`).
  - proposed rule: have `charon` skip `outbound item (pull)` for `type: comm` items that carry an `## action` section (or dedupe against `source-comm:`), and trim `q` slugs on word boundaries.

## 2026-11-16
- **2026-11-16 — `charon` relays every `claimed` and `stalled` retry update outbound while `seneca` retries `error`-stalled items every 5–10m without backoff (`03:41`–`03:46`):**
  - observed in `charon.log` (`03:41:53`–`03:46:32`), `seneca.log` (`03:43:48`), and `watcher-log/2026-11-16/_ticks.md` (`02:30:49`–`03:40:29`): while `0243` stopped retrying once set to `reason_code: blocked-on-approval` (`03:17`), `2212` and `0122` (`reason_code: error`) have been retried 7+ times at 5–10m intervals. Each retry appends `claimed` (`seneca`) and `stalled` (`eitri`/`markus`) entries to `## updates`, and `charon` emits `outbound update` for each one (4 outbound relays in 5 minutes at `03:41`–`03:46`) despite zero state change.
  - proposed rule: have `charon` suppress or coalesce repeated `claimed` / `stalled` updates on items already in `status: stalled` (relaying only on status transitions or the initial stall), and apply exponential backoff or a retry cap in `seneca` for repeated identical `error` stalls.

## 2026-11-20
- **2026-11-20 — `markus-watcher` / `seneca` retries `rc=124` (`timeout: interrupted`) with `backoff=0m` on multi-step tasks (`1247`):**
  - observed in `watcher-log/2026-11-20/_ticks.md` and `2026-11-20-1247-token-counting-apparatus.md` (`12:50`–`13:05`, `17:48`–`17:56`): large composite build tasks exceed the headless runner's ~300s subprocess timeout, exiting with rc=124 (`error: interrupted`). `markus-watcher` records `backoff=0m` / `next-retry-at: next-tick`, leading `seneca` to re-dispatch the item immediately on the next tick without backoff or incremental progress checkpoints.
  - proposed rule: apply immediate or progressive backoff on `rc=124` timeouts rather than `backoff=0m` to prevent burning execution cycles on stalled composite jobs, and decompose monolithic implementation tickets into sub-5-minute atomic steps so headless agents do not repeatedly time out.

## 2026-11-20
- **2026-11-20 — `markus-watcher` computes `next-retry-at` backoff from tick start instead of failure completion time (`1247`):**
  - observed in `agent-projects/queue/2026-11-20-1247-token-counting-apparatus.md` and `watcher-log/2026-11-20/_ticks.md` (`18:10`–`18:21`): attempt 4 finished and stalled at 18:21, but recorded `backoff=10m` with `next-retry-at: 2026-11-20 18:20`. Because the 10m backoff was added to the tick dispatch timestamp (18:10:48) rather than process completion (18:21), the retry timestamp was already in the past when written, immediately re-qualifying the item for dispatch and defeating backoff.
  - proposed rule: calculate `next-retry-at` relative to actual process exit time (`time.time()`) when handling failures rather than the tick dispatch start time.


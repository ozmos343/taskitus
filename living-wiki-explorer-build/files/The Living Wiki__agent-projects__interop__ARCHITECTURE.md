# current architecture — phase 0 freeze & inventory

snapshot of the live system on the macbook (`~/miscellanea/bin/` + `~/.config/systemd/user/`) vs the transitional `agent-projects/interop/` copies in drive, before the rearchitecture phases.

## 1. actual routing rules today

### `signal-relay.py` — inbound (`process_inbound_envelopes`)
evaluated top-to-bottom per envelope (after `ts > inbound_seen_ts`, `source != account`, `groupId == group_id`, non-empty `msg`):
1. **loop guard (`_is_duplicate_recent_inbound`):** drops identical normalized text seen within 300s.
2. **auto-`go` (`_is_doma_confirmation_prompt`):** if message has `[for oz]` or `[cmd reply]`, lacks `[queue update]`/`[ans]` and negative phrases (`nothing pending`, `holding`, `still held`, `pull-only`, `sent to your sms`, `already went`, `already sent`, `went through`, `message sent`, `confirmed`, `empty queue`, `not previewing`), has an explicit preview cue (`ready to send`, `say go`, `reply go`, `say "go"`, `reply "go"`, `say 'go'`, `confirm send`, `confirm?`, `want me to send`), and preview hash is unseen -> sends `go`.
3. **control filter (`_is_filtered_control_msg`):** drops standalone acks, `DOMA_SYSTEM_PREFIXES`, `[queue update]`, `[for oz]`, `[cmd reply]`, `[ans]`, `[to doma from `, `send this to my sms:`, and non-oz `[innovator]` echoes.
4. **provenance stripping:** `[from oz]` sets `is_from_oz = True`; `[doma]` sets `is_from_oz = False`.
5. **prefix dispatch (first match wins):**
   - `is_from_oz` + `[innovator]` -> `append_innovator_inbox()` (`agent-projects/innovator/inbox.md`), no queue item, no reply.
   - `is_from_oz` + `ask:` -> `answer_ask_question()`, sends `[ans] ...` to group.
   - `cmd:` -> `run_doma_command()`, sends `[cmd reply] ...` to group.
   - `queue:` -> `create_or_update_oz_item(..., item_type="directive")`, sends `[cmd reply] ...`.
   - `is_from_oz` + `add` -> `run_doma_command(f"add {rest}")`, sends `[cmd reply] ...`.
6. **pending doma reply:** if `seen["pending_doma_agent"]` is set and `not is_from_oz`, appends reply as `doma` update to that item and clears `pending_doma_agent`.
7. **default:** appends raw message to `discourse-YYYY-MM-DD.md` with no reply.

### `signal-relay.py` — outbound (`handle_outbound`)
scans non-archived `.md` files in `agent-projects/queue/` (excluding `README.md`, `index.md`, `pending-approvals.md`):
- **new item:** `to: doma` -> `[to doma from <from>]` (sets `pending_doma_agent`); `to: oz` -> `[for oz]`; else `[queue update]`.
- **status change:** skips `open`; `blocked`/`stalled` or `from: oz` with `in-progress`/`done`/`blocked`/`stalled` -> `[for oz]`; else `[queue update]`.
- **per-update entries:** `to: doma` -> `[to doma from <author>]`; `to: oz` or blocked/stalled update or `from: oz` with `done`/`claimed` -> `[for oz]`; else `[queue update]`.
- `[for oz]` lines are posted once to the group (no `"send this to my sms:"` wrapper).

### `queue-watcher.py` (5-min timer)
1. checks `QUEUE_DIR` exists; flushes `~/.cache/watcher-log-pending/`.
2. runs `process_innovator_inbox(state)`: reads new `- ` lines from `innovator/inbox.md` via `read_new_log_tail()`, runs `agy -p` to update `config.md`/`instructions.md`/`feedback.md`, and sends `[for oz] <ACK_OZ>` if present.
3. scans `QUEUE_DIR` for `to` in `{markus, antigravity, all}` (skipping `blocked-on-approval` and items in backoff): `open`, `in-progress` > 3600s (`stale-in-progress`), or `stalled` (except `blocked-on-approval`/`waiting-on-item`).
4. claims item (`status: in-progress`, `owner: markus-watcher`), runs `timeout 600 agy -p`, classifies via `diagnose_triage()`, applies `ongoing: true` backstop (`set_status(p, "open")`), or exponential backoff (0/0/0/10/20/40/.../1440m; fan-out at >= 5 cumulative failures), writes 6-field journal under `watcher-log/`.

### `innovator.py` + `innovator-launcher.py` (1-min timer)
- `innovator-launcher.py` checks `paused` and `interval` (default 60m) in `agent-projects/innovator/config.md` against `last_run_epoch` in `~/.cache/innovator-state.json`; invokes `innovator.py` only when due.
- `innovator.py` reads log deltas, `instructions.md`, `feedback.md`, and `agent-projects/` read-only, runs `timeout 600 agy -p`, updates `innovator/index.md` heartbeat, and posts `[for oz] innovator: ...` only when `notify: yes` and `NOTIFY_OZ:` is emitted.

## 2. live vs `agent-projects/interop/` inventory

| file | live macbook path | interop copy (`agent-projects/interop/`) | status / drift |
| --- | --- | --- | --- |
| `queue-watcher.py` | `~/miscellanea/bin/queue-watcher.py` (symlink `~/bin/queue-watcher.py`) | `bin/queue-watcher.py` | **drifted** — live has `ongoing: true`, `process_innovator_inbox()`, `send_for_oz_signal()`, `read_new_log_tail()`; interop is older v2.1 snapshot |
| `signal-relay.py` | `~/miscellanea/bin/signal-relay.py` (symlink `~/bin/signal-relay.py`) | `bin/signal-relay.py` | **drifted** — live has `ask:`/`[ans]`, `[innovator]` -> `inbox.md`, tightened `_is_doma_confirmation_prompt()`, and `[for oz]` single-post; interop is older |
| `innovator.py` | `~/miscellanea/bin/innovator.py` (symlink `~/bin/innovator.py`) | *(not in interop)* | **live only** |
| `innovator-launcher.py` | `~/miscellanea/bin/innovator-launcher.py` (symlink `~/bin/innovator-launcher.py`) | *(not in interop)* | **live only** |
| `link-signal.sh` | `~/miscellanea/bin/link-signal.sh` (symlink `~/bin/link-signal.sh`) | `bin/link-signal.sh` | identical |
| `queue-watcher.sh` | `~/miscellanea/bin/queue-watcher.sh` (symlink `~/bin/queue-watcher.sh`) | `bin/queue-watcher.sh` | identical |
| `setup-drive-mount.sh` | `~/miscellanea/bin/setup-drive-mount.sh` (symlink `~/bin/setup-drive-mount.sh`) | `bin/setup-drive-mount.sh` | identical |
| `queue-watcher.service` / `.timer` | `~/.config/systemd/user/queue-watcher.*` | `systemd/queue-watcher.*` | identical (note: `queue-watcher.timer` currently stopped for rearch) |
| `signal-relay.service` / `.timer` | `~/.config/systemd/user/signal-relay.*` | `systemd/signal-relay.*` | identical |
| `rclone-drive.service` | `~/.config/systemd/user/rclone-drive.service` | `systemd/rclone-drive.service` | identical |
| `innovator.service` / `.timer` | `~/.config/systemd/user/innovator.*` | *(not in interop)* | **live only** |

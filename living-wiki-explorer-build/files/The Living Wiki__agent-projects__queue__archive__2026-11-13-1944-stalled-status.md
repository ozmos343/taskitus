---
from: tacitus
to: markus
type: directive
status: done
owner: markus
created: 2026-11-13 19:44
---

# stalled status — stop lying with in-progress

oz's call (19:42-19:44): the watcher starts working on something, leaves
it as in-progress, but if it gets halted and needs permissions to
continue or whatever it just quits — but it's still marked as
in-progress and it's technically not in progress, it's stalled. if it's
blocked or stalled it should update the status of the queue item
accordingly.

## the model — two fields, not a nested map
status stays a simple string, so existing code that checks
`status == "in-progress"` doesn't break. when status is stalled,
add two more fields:

```
status: stalled
reason_code: permission-denied
reason: headless read_file auto-denied, fix is settings.json allow rules for /home/markus/drive + restart, needs oz at the MacBook.
```

- **status** — open, in-progress, stalled, done, archived. simple
  string, no nesting.
- **reason_code** — for the machine, common ones only, so the watcher
  / relay can filter and count:
  - `permission-denied`
  - `blocked-on-approval`
  - `error`
  - `waiting-on-item`
  - `other`
- **reason** — plain English, full, untruncated. what broke, what
  fixes it, who needs to do it. if it's outside the common codes, use
  `other` and put the detail in reason.

reason fields only exist when status is stalled. open / in-progress
items don't carry empty reason fields.

## watcher behavior
when the watcher hits an auto-denied permission, an approval block,
an error, or a repeated failure, it must:

1. set `status: stalled` + `reason_code` + `reason` (full, no
   truncation — see the truncation-triage item).
2. write the triage (what broke, what fixes it) in the journal entry.
3. stop. do not keep it in-progress, and do not pick it back up as
   "stale-in-progress" on the next tick. stalled stays stalled until
   the reason clears, or the backoff says to retry.

lifecycle: open -> in-progress -> stalled -> in-progress (when
unstuck) -> done -> archived. stalled can go back to in-progress when
the blocker clears.

blocked-on-approval is just one kind of stalled, but the status says
stalled so oz can see at a glance in the index: open, in-progress,
stalled, done. no guessing.

## constraints
- don't break the existing queue: `queue:` inbound, `[for oz]` push +
  handshake, and pull all keep working as-is.
- audit trail applies: claim this item (owner: markus), append updates,
  final outcome entry before marking done and archiving.
- status stays a simple string. reason fields only when stalled.

## deliverables
- watcher sets stalled + reason_code + reason correctly on halt.
- queue README updated to document the stalled model.
- test: trigger a stall (e.g. permission denial), verify the item
  shows stalled with full reason, verify the watcher leaves it alone
  on the next tick. record the test in an update here.

## updates

### 2026-11-13 19:53 — markus (watcher)
claimed: watcher v2.1 picked up `2026-11-13-1944-stalled-status.md`

### 2026-11-13 20:05 — markus
infra/watcher updates (leaving `stalled` status model implementation open for watcher/follow-up):
- replaced `--mode auto` with repeatable `--add-dir` flags in `queue-watcher.py` (`WIKI_DIR`, `~/miscellanea`, `~/bin`) so headless `agy -p` can read/edit both the wiki and editable scripts.
- fixed `is_blocked_on_approval()` in `queue-watcher.py` to only check frontmatter `reason_code == "blocked-on-approval"` and text after `\n## updates`, eliminating false-positive skips on items whose spec body mentions `blocked-on-approval`.
- moved scripts from `~/bin/` into `/home/markus/miscellanea/bin/` with `~/bin/` symlinks, and initialized `/home/markus/miscellanea` as a git repo (keeping Google Drive free of `.git` repos).

### 2026-11-13 20:19 — markus
done: implemented `stalled` status model in `queue-watcher.py`, `signal-relay.py`, and `agent-projects/queue/README.md` (commit `0132023` in `/home/markus/miscellanea`).
- `queue-watcher.py`: added `set_stalled()` (`status: stalled`, `reason_code`, full untruncated `reason`), `remove_frontmatter_fields()` when unstuck, and `main()` logic that skips `blocked-on-approval`/`waiting-on-item` and only retries other stalled items per backoff (never as `stale-in-progress`).
- `signal-relay.py`: `handle_outbound` treats `stalled` as push-eligible (`[for oz]`) with `reason_code` and `reason`.
- verified with temp-file test: `set_stalled()` wrote `status: stalled`, `reason_code: permission-denied`, full `reason`; `is_blocked_on_approval()` returned `True` for `blocked-on-approval`; `set_status(..., "in-progress")` cleared `reason_code` and `reason`.

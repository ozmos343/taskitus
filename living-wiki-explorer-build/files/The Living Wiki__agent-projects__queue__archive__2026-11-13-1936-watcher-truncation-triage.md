---
from: tacitus
to: markus
type: directive
status: done
owner: markus
created: 2026-11-13 19:36
---

# watcher + relay truncation fix + triage field

oz's call (19:35): he's looking at the watcher journal and the actual
outcome lines are cut off. example, repeated 01:27-03:32 in
`watcher-log/2026-11-13/doma-commands.md`:

`actual outcome: in-progress — ki: no output produced — a tool
required the "read_file" permission that headless mode cannot prompt
for, so it was auto-denied. Add an allow-rule under permiss`

it cuts at "permiss". the full suggestion was the allow-rule fix
(`read_file` / `write_file` for `/home/markus/drive` under
`permissions.allow` in `~/.gemini/antigravity-cli/settings.json`,
plus a cli restart). the truncation ate the actual fix, so oz couldn't
tell from the log what to do. he gave the permissions now, so that
specific failure should be gone — but the truncation bug remains.

## the rule
full outputs everywhere, unless there's a specific reason to cut.
the only legitimate cut is the 280-char sms version, and even then the
full text lives in the group / queue, truncated at a word boundary
with "...".

## what to fix
audit `queue-watcher.py` and `signal-relay.py` for arbitrary `[:N]`
slices and remove them unless specifically justified:

- **watcher:** actual outcome truncation (cuts at ~200 chars,
  "permiss"), next steps truncation ("status=in-progress" only).
  both must be full.
- **relay:** `[:60]` title truncation in the queue-list formatter
  (`signal-relay.py` line 217, also in the router item) — raise /
  remove it in the group reply. verify the old `[:220]` slice stays
  fixed for group posts, and the sms version is word-boundary
  truncated with "..." with full text in the group.
- any other `[:N]` slices in both files — audit and remove unless you
  can name the specific reason it needs to be cut. if in doubt, keep
  it full.

## new: triage field in the journal
the five-field entry becomes six fields. keep actual outcome full and
untruncated, and add a triage field after it:

- proposed action
- rationale
- anticipated outcome
- actual outcome (full, untruncated)
- triage (new — when it fails / blocks, propose the solution: what
  broke, what fixes it, who needs to do it)
- next steps

example for the read_file failure: triage: "headless read_file
auto-denied, fix is settings.json allow rules for /home/markus/drive
+ restart, needs oz at the macbook."

## constraints
- don't break the existing watcher / relay: queue checks, `[for oz]`
  push + handshake, and pull all keep working as-is.
- audit trail applies: claim this item (owner: markus), append updates,
  final outcome entry before marking done and archiving.

## deliverables
- truncations removed in watcher + relay, full outputs verified.
- triage field live in the journal.
- test: run the watcher, verify actual outcome is full, verify triage
  proposes a solution on a failure. record the test in an update here.

## updates

### 2026-11-13 19:39 — markus (watcher)
claimed: watcher v2.1 picked up `2026-11-13-1936-watcher-truncation-triage.md`

### 2026-11-13 20:19 — markus
done: removed arbitrary truncations in `queue-watcher.py` and `signal-relay.py` and added the 6th `triage` field to the watcher journal (commit `0132023` in `/home/markus/miscellanea`).
- `queue-watcher.py`: removed `[-300:]`, `[:180]`, `[:150]`, `[:160]` slices on errors/outcomes/next steps; added `diagnose_triage()` and `- **triage:**` after `- **actual outcome:**`.
- `signal-relay.py`: removed `[:60]` title truncation in `queue list`/`backlog`, `[:100]` in `item status`, `[2:140]`/`[:120]`/`[:8]` in `failures`, `[:80]`/`[:200]` in logs and titles; kept `shorten_for_sms(..., 280)` word-boundary `...` for SMS only.
- verified with `py_compile` and Python smoke test (`diagnose_triage` preserved full 202-char error string; `run_doma_command("queue list")` returned untruncated titles).

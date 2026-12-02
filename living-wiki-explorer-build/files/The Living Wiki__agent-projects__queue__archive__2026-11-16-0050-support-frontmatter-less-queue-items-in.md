---
to: markus
status: done
created: 2026-11-16 00:50 CST
priority: normal
type: task
filed-by: diogenes
owner: markus
---

# support frontmatter-less queue items in queue_item.py

## problem
`parse_frontmatter()` and `parse_queue_item()` in `agent-projects/lib/queue_item.py` strictly require `---\n` delimiters at byte 0. Queue items written without `---` fences — including `2026-11-15-2212-test-first-promotion-agents.md` and `2026-11-16-0038-rename-disk-service-hermes.md` (which also puts `# <title>` and a blank line before `to:` / `status:`) — return `{}` and are silently skipped by `seneca` (`0 eligible items`).

## work
- update `parse_frontmatter()` and `parse_queue_item()` in `agent-projects/lib/queue_item.py` to fall back when `---\n` fences are absent: skip an optional leading `# <title>` line and blank lines, then parse contiguous `key: value` header lines before the first `##` section or non-`key: value` prose.
- add unit tests covering both `---`-fenced items, leading `key: value` items (`2212` style), and `# title` + blank line + `key: value` items (`0038` style).

## verification
- existing test suite passes.
- `parse_frontmatter()` extracts `to: markus` and `status: open` from both `2212` and `0038`.

## updates

### 2026-11-16 00:55 — seneca
claimed: seneca routed `2026-11-16-0050-support-frontmatter-less-queue-items-in.md` -> `eitri`

### 2026-11-16 02:25 — markus
- updated `parse_frontmatter()` and `parse_queue_item()` in `agent-projects/lib/queue_item.py` via `_extract_header_and_body()` to fall back when `---\n` fences are absent (skipping optional leading `# <title>` and blank lines, then parsing contiguous `key: value` lines).
- added `test_frontmatter_less_items` in `agent-projects/lib/test/test_queue_item.py` covering both `2212` and `0038` styles.
- verified `~/bin/run-tests lib`: `11 passed in 182.04s` (`PASS`) and `~/bin/run-tests queue-watcher`: `3 passed in 52.26s` (`PASS`).

### 2026-11-16 01:55 — seneca
claimed: seneca picked up stale in-progress `2026-11-16-0050-support-frontmatter-less-queue-items-in.md` -> `eitri`

### 2026-11-16 01:55 — markus-watcher
stalled: attempt failed (reason_code=error, rc=127, total=1, sig=635ae473a351). next-retry-at: next-tick. reason: timeout: failed to run command ‘agy’: No such file or directory

### 2026-11-16 02:06 — seneca
claimed: seneca retrying stalled `2026-11-16-0050-support-frontmatter-less-queue-items-in.md` -> `eitri`

### 2026-11-16 02:06 — markus-watcher
stalled: attempt failed (reason_code=error, rc=127, total=2, sig=635ae473a351). next-retry-at: next-tick. reason: timeout: failed to run command ‘agy’: No such file or directory

### 2026-11-16 02:10 — seneca
claimed: seneca retrying stalled `2026-11-16-0050-support-frontmatter-less-queue-items-in.md` -> `eitri`

### 2026-11-16 02:10 — markus-watcher
stalled: attempt failed (reason_code=error, rc=127, total=3, sig=635ae473a351). next-retry-at: next-tick. reason: timeout: failed to run command ‘agy’: No such file or directory

### 2026-11-16 02:15 — seneca
claimed: seneca retrying stalled `2026-11-16-0050-support-frontmatter-less-queue-items-in.md` -> `eitri`

### 2026-11-16 02:15 — markus-watcher
stalled: attempt failed (reason_code=error, rc=127, total=4, sig=635ae473a351). next-retry-at: 2026-11-16 02:25. reason: timeout: failed to run command ‘agy’: No such file or directory

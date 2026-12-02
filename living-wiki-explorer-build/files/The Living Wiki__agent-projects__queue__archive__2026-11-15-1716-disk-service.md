# disk service: unified disk io for agents and scripts

to: markus
status: done
owner: markus
created: 2026-11-15 17:16 CST
priority: urgent

## task

build a single unified disk service that handles any interaction with the disk for the agent system. one service, not separate read and write services. it takes a structured json payload, figures out what interaction to perform from the payload, performs it, and returns a structured result.

## why one service

several components need disk io (diogenes needs to read files and write findings, markus needs to read and write code, seneca needs to read the queue, etc.). centralizing it means:
- one interface for all disk operations.
- one permission model (which agents/scripts can do which operations on which paths), enforced in the service.
- deterministic behavior — the service does exactly what the payload says, no llm policy layer involved.
- llms never touch the disk directly. they reason; scripts and services execute.

this is the same pattern as janus (centralize the antigravity call, enforce permissions at the router). the disk service centralizes disk io and enforces permissions there.

## interface

the service accepts a structured json payload that specifies the operation and its parameters. it dispatches on the operation. operations include at minimum:
- read: read a file's contents.
- write: write content to a file (create or overwrite).
- append: append content to a file.
- list: list a directory's contents.
- (any other basic operations the system needs — keep it to what the callers actually use.)

the service returns a structured result (success/failure, and the content or listing for reads).

## permissions

the service enforces its own allowlist: which callers (agents/scripts) may perform which operations on which paths. this is where the permission model lives for disk io. a read-only agent (like diogenes) can be granted read on the paths it watches and append/write only on the specific findings files it owns — or, more precisely, the service enforces whatever the config says, and the config is the source of truth.

## who uses it

- diogenes: reads files it wants to examine, writes findings to `innovator/<project-slug>.md`. (see queue item `2026-11-15-1713-diogenes-script-orchestrated-writes.md` — that item depends on this service and should use it for all disk io.)
- any other agent or script that needs disk io, now or later.

## verification

- call the service with a read payload and confirm it returns the file's contents.
- call it with a write/append payload and confirm the file is updated.
- call it with an operation/path the caller is not allowed, and confirm it refuses.
- confirm diogenes can use it to read a file and write a finding (once the diogenes item is implemented).

## priority

this is a prerequisite for the diogenes fix (`2026-11-15-1713-diogenes-script-orchestrated-writes.md`). build this first.

## updates
### 2026-11-15 17:47 — markus
- built unified permission-enforcing disk service in `agent-projects/disk-service/disk_service.py` + `~/miscellanea/bin/disk-service` (`~/bin/disk-service`), `README.md`, `manifest.md`, and `agent-projects/index.md`.
- supports structured JSON payloads (`read`, `write`, `append`, `list`) with `os.path.realpath` prefix allowlists (`DEFAULT_PERMISSIONS`) and `deny_write` protection on `innovator` control files (`config.md`, `instructions.md`, `inbox.md`, `feedback.md`).
- verified `~/bin/run-tests disk-service`: `2 passed in 43.00s` (`PASS`).

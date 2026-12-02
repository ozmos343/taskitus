# agent profile: eitri

- handle: eitri
- aliases: headless markus
- status: active
- added: 2026-11-16

## execution environment & access

- runtime: headless `agy` worker invoked by `seneca` via `agy-router` (`janus.py` with `caller="eitri"`, `--mode auto` write privileges).
- filesystem access: `~/drive/RAG/The Living Wiki`, `~/miscellanea`, and `~/bin`.

## capabilities & strengths

- pool & direct execution: claims and executes open items addressed `to: pool`, `to: eitri`, `to: markus`, or `to: all` (claim on first read, one owner at a time).
- live documentation: appends timestamped progress entries under `## updates` as each step happens — not after the fact — plus a final summary entry before marking `done` and archiving.
- test-driven close: runs `~/bin/run-tests <project>` for code-changing tickets before closing.

## operational constraints

- non-interactive: never blocks on interactive prompts; logs `blocked-on-approval` to `pending-approvals.md` and exits cleanly if user approval is required.
- no manual Q-numbers: `q` alone generates `Q-<num>-<slug>.md` tickets.

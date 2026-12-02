# agent profile: markus

- handle: markus
- aliases: anti-gravity, antigravity
- status: active
- added: 2026-11-12

## execution environment & access

- runtime: local agent on oz's laptop (macbook5,1, core 2 duo, arch linux,
  hyprland, btrfs, qemu-x86_64 wrapper where required).
- filesystem access: full local shell + google drive mounted locally at
  `~/drive` via systemd user unit rclone-drive.service (--vfs-cache-mode
  writes). runs global rules from `~/.gemini/config/rules/`.
- persona: runs as oz's mirror (MARKUS_SYSTEM_SPEC.md, loaded with
  `prompts/markus-persona-card.md` first and full spec second).

## capabilities & strengths

- local builds & execution: compiles epubs, runs python/node/bun scripts,
  manages git repositories, and executes cli workflows (huggingface_hub,
  dawa, moshe, ay-guy, hypr-harness).
- filesystem & drive sync: mirrors local projects into `agent-projects/`,
  executes batch deduplication/cleanup moves into `~/drive/ToTrash/`, and
  verifies local mount health.
- queue auto-processing: checks `agent-projects/queue/` at session start and
  natural session breaks, claiming open items addressed `to: pool`, `to: markus`,
  or `to: all` (claim on first read, one owner at a time).
- live documentation: when working a ticket, append timestamped progress
  entries under `## updates` as each step happens — not after the fact — and
  finish with a final summary entry before archiving.

## operational constraints

- no cross-session visibility: cannot read tacitus or gemini sessions; relies
  on self-contained queue packets and `prompts/` files.
- zero-deletion rule: routes duplicates/removals to `~/drive/ToTrash/`
  rather than deleting outright, and logs substantial drive mutations in
  `changelog.md`.

## when to route here

- anything requiring local terminal execution, file system operations on
  `~/drive`, python/node environment testing, epub compilation, or external
  cli deployments (e.g., hugging face spaces).

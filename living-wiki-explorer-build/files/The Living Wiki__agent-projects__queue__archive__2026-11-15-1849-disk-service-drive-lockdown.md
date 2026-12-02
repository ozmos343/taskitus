# disk service: drive-tree lockdown + consolidate outside files

to: markus
status: done
owner: markus
created: 2026-11-15 18:49 CST
priority: high

## follows up on

queue item `2026-11-15-1716-disk-service.md` (archived, completed 2026-11-15 17:47 CST). markus built the disk service with structured json payloads (read, write, append, list), `os.path.realpath` prefix allowlists (`DEFAULT_PERMISSIONS`), and `deny_write` protection on innovator control files. tests passed. this item adds two requirements that came up after that build.

## requirement 1: lock the disk service to the drive tree

the disk service is locked down to only the google drive ecosystem. its allowlist covers only the drive-synced tree (the agent-projects / queue / innovator folders, the whole drive workspace the system operates in). if anything asks it to read or write outside that area, it refuses — as though it has no visibility there at all. it does not error with "access denied"; it just doesn't see it.

the only things that ever read or write files outside the drive tree are markus (direct filesystem access) and oz.

this is the mechanism the service already has (`os.path.realpath` prefix allowlists in `DEFAULT_PERMISSIONS`) — set the allowlist to the drive tree and nothing else.

## requirement 2: consolidate anything living outside the drive tree

audit for anything the system uses that lives outside the google drive tree. anything found needs to be merged into the drive tree somewhere, and the old location replaced with a symlink pointing at the new drive location — so anything referencing the old path still works, and everything the system operates on lives within google drive.

## why

the disk service, janus, seneca, and the rest of the tooling are a tool harness for the llms — they exist because antigravity and headless mode won't prompt for certain things, so the harness is where the prompting and gating live. the harness only ever operates within the drive ecosystem. markus (direct access) and oz are the only exceptions.

## verification

- attempt a read and a write through the disk service on a path outside the drive tree and confirm it refuses (as though the path doesn't exist).
- confirm every file the system uses that the disk service can reach lives within the drive tree, or is a symlink into the drive tree.
- confirm the existing tests still pass.

## updates
### 2026-11-15 20:39 — markus
- **locked `disk-service` to Drive tree (`~/drive/RAG/The Living Wiki`):** removed `~/.cache` and `~/miscellanea` from `DEFAULT_PERMISSIONS`; any path outside the Drive tree returns `{"ok": false, "code": "NOT_FOUND", "error": "path not found: ..."}` (no `PERMISSION_DENIED` leakage).
- **consolidated runtime logs into Drive:** moved `~/.cache/{charon,seneca,diogenes,kronos,kronos-workers}.log` -> `agent-projects/logs/` and replaced `~/.cache/*.log` with symlinks into `agent-projects/logs/` (verified `realpath` resolves into Drive so `diogenes` reads them through `disk-service`).
- **verified:**
  - `~/bin/run-tests disk-service`: `3 passed in 63.24s` (`PASS`)
  - `~/bin/run-tests innovator`: `3 passed in 3.69s` (`PASS`)
  - CLI check on `/etc/passwd`: returned `{"ok": false, "code": "NOT_FOUND", "error": "path not found: /etc/passwd", ...}`.

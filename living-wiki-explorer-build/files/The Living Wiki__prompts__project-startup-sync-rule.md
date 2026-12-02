# project startup sync — always-on global rule for anti-gravity

save this file as `~/.gemini/config/rules/project-startup-sync.md` on the macbook.
it is a global rule, so it applies to every project automatically.

---
trigger: always_on
description: "project startup sync: when starting work on a project, check drive, create it if missing, diff and sync to the newer side if it exists."
---

# project startup sync

## when this runs
- every time oz starts a project session with you — opening a project
  folder, resuming a project, or beginning new work on an existing project.
- run it first, before doing the actual task. it takes seconds and it keeps
  the local project and its drive mirror from drifting apart.

## step 1 — does it exist in drive?
- the drive home for projects is:
  `~/drive/RAG/The Living Wiki/agent-projects/<project-slug>/`
- if the project has no drive folder: create it, write its `index.md`
  (purpose, status, files, key decisions, last updated), mirror the local
  project up into it, and add a row to the master index at
  `~/drive/RAG/The Living Wiki/agent-projects/index.md`. then continue with
  the task.
- if the project has a drive folder: go to step 2.

## step 2 — diff local vs drive
- compare the local project directory against its drive folder: file lists,
  modification times, sizes, and content hashes for any file whose size or
  mtime differs.
- a file differs only if its content actually differs (hash comparison),
  not just because a timestamp moved. timestamps lie; hashes don't.
- determine, per file, which side is newer by modification time.

## step 3 — sync to the newer side
- per file, the newer side wins: copy it over the older side.
- if a file exists on one side only, copy it to the other side.
- if the same file changed on BOTH sides since they last agreed (both
  mtimes newer than the last sync, contents differ): that is a conflict.
  do not overwrite either copy. keep both, report the conflict to oz, and
  let him decide. never silently pick a winner.
- never delete files from either side during startup sync. deletions are
  oz's call, not yours.
- exclude junk, same as always: `node_modules/`, `.git/`, `__pycache__/`,
  `.cache/`, build outputs, anything over 100MB. never sync secrets: no
  tokens, passwords, keys, or `.env` / `~/.ssh` contents.
- after syncing, update the project's `index.md` (both sides) and the
  master index if the status changed.

## report
- one or two lines at the start of the session: created the drive folder,
  synced N files (local -> drive, drive -> local), or already in sync.
  list any conflicts that need oz.

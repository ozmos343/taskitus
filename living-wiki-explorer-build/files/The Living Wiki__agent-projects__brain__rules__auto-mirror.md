# auto-mirror — always-on global rule for anti-gravity

save this file as `~/.gemini/config/rules/auto-mirror.md` on the macbook.
it is a global rule, so it applies to every project automatically.

---
trigger: always_on
description: "auto-mirror: after any substantial change to a project, sync the changed files to google drive, including new artifacts, session log updates, and newly created skills."
---

# auto-mirror

## when to mirror
- after any substantial change or addition to a project. substantial means:
  a new artifact was produced, an existing file was meaningfully updated,
  the session log was updated, or a new skill was created.
- mirror at natural breakpoints: end of a work session, after producing an
  artifact, after updating the session log, after creating a skill.
- do not mirror after every keystroke. batch the changes and sync once per
  breakpoint.

## where things go
- project files go to the project's drive folder:
  `~/drive/RAG/The Living Wiki/agent-projects/<project-slug>/`
- if the project has no drive folder yet, create it and its `index.md` first,
  then mirror. add a row to the master index at
  `~/drive/RAG/The Living Wiki/agent-projects/index.md`.

## how to mirror
- sync up only: copy new and changed files to drive. update the project's
  drive `index.md` to match.
- never delete files from drive during auto-mirror. if a local file was
  deleted, leave its drive copy alone and note it in your report — deletions
  are oz's call, not yours.
- exclude junk, same as always: `node_modules/`, `.git/`, `__pycache__/`,
  `.cache/`, build outputs, anything over 100MB. never mirror secrets:
  no tokens, passwords, keys, or `.env` / `~/.ssh` contents.
- never move or delete the local originals. this is a mirror, not a migration.

## skills get mirrored too — but only the ones you created
- newly created skills are mirrored to a drive project named `skills`:
  `~/drive/RAG/The Living Wiki/agent-projects/skills/`
  with its own `index.md` listing the mirrored skills.
- mirror ONLY skills this system created. a skill counts as created here if
  its `SKILL.md` lists source sessions in its frontmatter (the
  session-learning format) — meaning it was learned from oz's sessions.
- never mirror skills installed from elsewhere. a skill with no source
  sessions recorded, or one that came from a plugin, a download, or another
  system, stays local only.
- keep the `skills/` drive index current: one row per mirrored skill, with
  its name, one-line description, and source session.

## report
- after each mirror, say what you synced in one or two lines: which project,
  which files, and whether any skills were mirrored.

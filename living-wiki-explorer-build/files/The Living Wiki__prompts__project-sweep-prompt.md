# project sweep prompt — for anti-gravity

paste this whole block into anti-gravity as one prompt. it does two things,
in this order: first it retroactively applies the session-learning review to
every anti-gravity project oz has already started, then it mirrors all of
those projects to google drive. the order matters: the session logs and
skills created in step 1 are part of what gets mirrored in step 2.

oz's drive mount point is `~/drive`, so drive's project home is
`~/drive/RAG/The Living Wiki/agent-projects/`.

```
do a full sweep of every anti-gravity project i have started on this machine.
two phases, in this exact order. do not start phase 2 until phase 1 is
complete for every project.

## phase 1 — retroactive learning (first)
for each project, reconstruct what was learned and write it down:
1. discover the projects. find them by checking, in order:
   - your own recent projects / recent workspaces list
   - your session and chat history storage — whatever sessions are still
     retained on this machine
   - home directory folders that look like projects (contain `.agents/`,
     `.git/`, `AGENTS.md`, `GEMINI.md`, or a session log)
   - ask me if a folder is ambiguous — do not guess whether something is a project.
2. for each project, open its retained chat/session history and run the
   `/learn` review process on it: what was done, what worked, what failed,
   what was surprising, what generalizes.
   - if a project's history is gone or incomplete, say so plainly for that
     project and move on. do not invent a history. partial history is fine —
     use what's there and mark the gaps.
3. for each project, create or complete its `SESSION-LOG.md` from the history.
   mark reconstructed entries clearly as reconstructed, with approximate
   timestamps where exact ones aren't available. append-only going forward.
4. extract skills from each review into `~/skills/`, following the
   session-learning rule: earned from actual history only, domain-independent
   form preferred, update an existing skill instead of duplicating, one-offs
   stay in the log only.
5. update `~/skills/INDEX.md` and each project's `index.md` (create it if
   the project has none: purpose, status, files, key decisions, last updated).

## phase 2 — mirror to drive (second)
after phase 1 is done for every project:
1. mirror each project directory to drive, one subfolder per project:
   `~/drive/RAG/The Living Wiki/agent-projects/<project-slug>/`
   - if a project already has a folder there, sync into it (update changed
     files, add new ones) instead of creating a duplicate.
   - exclude junk: `node_modules/`, `.git/`, `__pycache__/`, `.cache/`,
     build outputs, and anything over 100MB. list everything you excluded
     in your report.
   - never move or delete the local originals. this is a mirror, not a migration.
2. for each mirrored project, make sure its `index.md` in drive is current
   and lists what was mirrored.
3. update the master index at
   `~/drive/RAG/The Living Wiki/agent-projects/index.md` with every project,
   its status, and its drive location.

## ground rules for the whole run
- work project by project. finish phase 1 for all projects before starting phase 2.
- never log or copy secrets: no tokens, passwords, keys, or .env / ~/.ssh contents.
- if a project's history is missing, say so and continue with the rest. do not stop the whole sweep for one project.
- report at the end, per project: history found or missing, session log created or updated, skills extracted (or none), mirrored or not, and what was excluded from the mirror.
```

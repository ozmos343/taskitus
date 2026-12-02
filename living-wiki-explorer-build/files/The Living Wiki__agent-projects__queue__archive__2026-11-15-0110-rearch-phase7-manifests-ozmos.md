---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 7 — project manifests, the ozmos project complex, and artifact retention

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 7. can run in parallel with phases 1–6.

**what:**
- **project manifests:** give each goal/project a tiny manifest (a short section in its `GOAL.md`, or a `manifest.md` next to it): what it reads, what it writes, what it provides, and what it needs from other projects. no code — documentation plus a few index files. this is what lets projects find each other's outputs without tacitus as the only hub.
- **the ozmos project complex:** the manifests sit inside an overarching entity — the **ozmos project complex**. there can still be informal projects (a folder with some stuff in it, no registration), but to be an official entity in the complex, a project needs identification and registration: a manifest, a readme, the standard content for the RAG (e.g. semantic indexes that describe how to interact with it), a `test/` folder with at least a smoke test runnable via `~/bin/run-tests` (for any project with code), and probably other things oz hasn't named yet. the complex is the top-level entity; registration is the bar for official membership.
- **artifact retention:** mirror every artifact/card tacitus produced as a sub-project in an agent project, so they are retained and the agents know about them: the queue ticketing web ui (agentic-queue), the suno essay chunks page (suno-essay-chunks), the voice cloning options page (voice-cloning-options), and any others. each artifact gets a home in drive agent-projects with a manifest and a link to the live artifact. oz names the requirement (the artifacts must be retained) and leaves the naming/structure to tacitus.

**files:** `GOAL.md` manifests across `~/workspace/goals/*/`, a single index (e.g. in `agent-projects/index.md`) listing what each project provides, the ozmos complex registration (manifest + readme + RAG indexes per official project), and the artifact sub-projects under the project they serve (or a general deliverables collection where an artifact belongs to no single project).
**unblocks:** the next time a project needs another project's output, the path is in the manifest instead of in a chat message. the next time someone asks "where did that artifact go," the answer is a sub-project with a manifest, not a dead link.

## updates

### 2026-11-15 03:26 — markus
done (macbook / drive `agent-projects/` scope).
- created `agent-projects/ozmos-complex.md` defining the official registration bar (manifest, README, RAG index, and `test/` suite runnable via `~/bin/run-tests` for code projects) plus artifact retention convention.
- created `agent-projects/index.md` provides/needs table + registration status.
- added `manifest.md` to `lib/`, `bin/`, `shared/test-harness/`, `queue-watcher/`, `signal-relay/`, and `innovator/`.
- note on external/google-side items: `~/workspace/goals/*/` and tacitus's live artifact URLs (`agentic-queue`, `suno-essay-chunks`, `voice-cloning-options`) are not present on the macbook filesystem; noted in `agent-projects/index.md` for tacitus to mirror on the google-side pass.

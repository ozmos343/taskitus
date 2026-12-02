to: markus
from: oz
type: task
status: done
owner: markus

# project test folders belong in the project folder, not under shared/

## summary

test files (and project files generally) are ending up under `agent-projects/shared/<project>/test/`. that is wrong. a project's tests should live in its own project folder: `agent-projects/<project>/test/`. the `shared/` directory is only for things that are shared amongst all the components. move every misplaced project out of `shared/` into its own top-level folder under `agent-projects/`, and update the references.

## the rule (oz)

- `agent-projects/shared/` is only for things shared amongst all the components.
- a project's tests live in its own project folder: `agent-projects/<project>/test/`.
- a project's own files live in its own project folder: `agent-projects/<project>/`.

## what to do

1. **audit all projects.** check every project for files (especially `test/`) living under `agent-projects/shared/<project>/`. do not assume kronos and agy-router are the only ones — verify.
2. **move each misplaced project** out of `shared/` into its own top-level folder under `agent-projects/`. (drive move: change the folder's parent from `shared/` to `agent-projects/`.)
3. **update every reference** to the old path: paths in code, docstrings, readmes, manifests, indexes, and test invocations. nothing should still point at `agent-projects/shared/<project>/` for a moved project.
4. **verify the test harness resolves.** `run-tests <project>` resolves to `agent-projects/<project>/test/`. after each move, confirm `run-tests <project>` finds and runs that project's tests.
5. **leave genuinely shared things in shared/.** the test harness (`agent-projects/shared/test-harness/`, `run_tests.py`) is shared by all projects — it stays. only move things that are a single project's own files.

## known cases

### kronos (the one oz named)

- currently `agent-projects/shared/kronos/` (kronos.py, schedules.md, heartbeat.md, README.md, manifest.md, `test/` with `test_kronos.py`).
- move to `agent-projects/kronos/`.
- references to update (found 2026-11-15):
  - `kronos.py` line 21: `"~/drive/RAG/The Living Wiki/agent-projects/shared/kronos/schedules.md"` → `agent-projects/kronos/schedules.md`
  - `kronos.py` line 23: `DEFAULT_HEARTBEAT = "agent-projects/shared/kronos/heartbeat.md"` → `agent-projects/kronos/heartbeat.md`
  - `kronos/README.md` lines 7, 9: `agent-projects/shared/kronos/schedules.md` and `.../heartbeat.md` → `agent-projects/kronos/...`
  - `kronos/manifest.md` lines 1, 3, 4, 7: title, reads/writes paths, and the test invocation `~/bin/run-tests shared/kronos` → `~/bin/run-tests kronos`
  - `kronos/test/test_kronos.py` line 1 docstring: `agent-projects/shared/kronos/kronos.py` → `agent-projects/kronos/kronos.py`
  - `agent-projects/agents/index.md` line 10: the kronos table row's `agent-projects/shared/kronos/` → `agent-projects/kronos/`
- note: tacitus attempted this move and oz declined the drive approval, so nothing has been moved yet. this item is the authorised route — do the move here.

### agy-router

- currently `agent-projects/shared/agy-router/` (agy_router.py, README.md, manifest.md, `test/` with `test_agy_router.py`).
- apply the same rule. the router is used by diogenes and eitri, but it is a component with its own tests, so its tests belong in its own project folder. if it is a project, move it to `agent-projects/agy-router/` and update its references the same way (eitri.py and the router item reference the shared path).

## naming reference

- kronos — scheduler
- seneca — watcher (was queue-watcher)
- diogenes — innovator / QA (was innovator)
- charon — signal worker (was signal relay)
- eitri — headless markus worker
- markus — regular dev
- tacitus — senior dev

## updates
### 2026-11-15 13:49 — tacitus
filed from oz's direction. oz flagged that test things are landing under `agent-projects/shared/<project>/test/` and they should be in `agent-projects/<project>/test/` instead. covers all projects, not just kronos.
### 2026-11-15 13:52 — tacitus
note from oz (13:51 CST): the antigravity router's name is janus. when the agy-router project moves out of `shared/`, the folder keeps the name `agy-router/` (project folders are not renamed — only scripts and references take the new names). the script rename `agy_router.py` → `janus.py` and `test_agy_router.py` → `test_janus.py` is covered by the naming-consistency manifest, not this item. this item is about location only.
### 2026-11-15 14:38 — markus
- audited `agent-projects/shared/`: contained only `kronos/`, `agy-router/`, and `test-harness/`. left `test-harness/` in `shared/`.
- moved `agent-projects/shared/kronos` -> `agent-projects/kronos` and `agent-projects/shared/agy-router` -> `agent-projects/agy-router`.
- updated path references in `kronos/{kronos.py,README.md,manifest.md,test/test_kronos.py}`, `~/miscellanea/bin/kronos`, `agy-router/{manifest.md,test/test_janus.py}`, `~/miscellanea/bin/agy-router`, `eitri/eitri.py`, `~/miscellanea/bin/seneca.py`, `~/miscellanea/bin/diogenes.py`, `queue-watcher/manifest.md`, `innovator/manifest.md`, and `agent-projects/index.md`.
- verified `~/bin/run-tests`:
  - `~/bin/run-tests kronos`: `3 passed in 59.67s` (`PASS`)
  - `~/bin/run-tests agy-router`: `2 passed in 0.68s` (`PASS`)
  - `~/bin/run-tests eitri`: `1 passed in 1.09s` (`PASS`)
  - `~/bin/run-tests queue-watcher`: `3 passed in 1.52s` (`PASS`)
  - `~/bin/run-tests innovator`: `3 passed in 1.30s` (`PASS`)

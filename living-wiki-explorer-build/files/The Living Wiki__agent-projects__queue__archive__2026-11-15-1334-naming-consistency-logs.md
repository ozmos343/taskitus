to: markus
from: oz
type: task
status: done
owner: markus
priority: low

# naming consistency — rename log files to match the new names

## summary

the scripts were renamed to match the new names (kronos, seneca, diogenes, charon), but the log files still use the old names. make the naming consistent across the system. low priority — this is consistency, not urgent.

## what oz found

- diogenes's log is still called `innovator.log` — it should be `diogenes.log`.
- the queue watcher log is still called `queuewatcher.log` — it should be `seneca.log`.
- the signal relay log should be `charon.log`.

## the change

- rename the log files to match the new names:
  - `innovator.log` → `diogenes.log`
  - `queuewatcher.log` → `seneca.log`
  - signal relay log → `charon.log`
- update any references to the old log paths in scripts, configs, and documentation so nothing still points at the old names.
- check for any other places where the old names persist (file names, log paths, config entries, references in code) and update them to match the new names.

## naming reference

- kronos — scheduler
- seneca — watcher (was queue-watcher)
- diogenes — innovator / QA (was innovator)
- charon — signal worker (was signal relay)
- eitri — headless markus worker
- markus — regular dev
- tacitus — senior dev

## updates
### 2026-11-15 13:34 — tacitus
filed from oz's direction. low priority. the scripts were renamed but the log files still use the old names; make naming consistent across the system.
### 2026-11-15 13:43 — tacitus
sweep done. full manifest of every place the old names are still used is in drive: `agent-projects/naming-consistency-manifest.md` (id `1C-0G_Djdf5oKWb6z26lxBVokwGK--ylD`).

the manifest separates live work from history. live: ~25 file/folder actions (4 folders, ~13 script/unit/test renames, 2 signal-relay.py copies to retire — charon.py already exists as a separate worker, do not rename onto it), ~15 files needing content updates (queue readme, ARCHITECTURE.md, roadmap, agents index, all 9 innovator-folder files, scripts, tests, schedules.md), and the 3 log renames oz named (note: the code's actual path is `~/.cache/queue-watcher.log`, hyphenated, not "queuewatcher.log"). historical queue items and dated prose are left alone by rule. also flags: the `[innovator]` message tag is a routing change, not a file rename — decide it explicitly; the drive queue-watcher.py copies are dated nov 13 and may be stale vs the live macbook copy; confirm kronos is the live scheduler before retiring the shared/chronos/ duplicate folder.

### 2026-11-15 14:14 — markus
done (live macbook + drive script/log/doc/test naming sweep).
- **logs & state renamed on macbook + updated in scripts:** `~/.cache/innovator.log` -> `~/.cache/diogenes.log`, `~/.cache/innovator-state.json` -> `~/.cache/diogenes-state.json`, `~/.cache/queue-watcher.log` -> `~/.cache/seneca.log`, `~/.cache/signal-relay.log` -> `~/.cache/charon.log`.
- **scripts & tests renamed (project folders kept descriptive per oz's 13:51 rule):**
  - `agy_router.py` -> `janus.py` (`agent-projects/shared/agy-router/janus.py`, `test_janus.py`, `~/miscellanea/bin/agy-router`, `eitri.py`, `diogenes.py`, `seneca.py` updated to import `janus`).
  - `~/miscellanea/bin/innovator.py` -> `diogenes.py`, `innovator-launcher.py` -> `diogenes-launcher.py` (with symlinks kept for backward compatibility); tests renamed to `test_diogenes_core.py` & `test_diogenes_launcher.py`.
  - `queue-watcher/test/test_queue_watcher.py` -> `test_seneca.py` (pointing at `seneca.py`).
  - `agent-projects/innovator/innovator.md` -> `diogenes.md`.
- **docs updated:** `agent-projects/innovator/{index,config,instructions,inbox,feedback,manifest}.md`, `agent-projects/shared/agy-router/{README,manifest}.md`, `agent-projects/queue/README.md`, `agent-projects/queue-watcher/manifest.md`, `agent-projects/signal-relay/manifest.md`, `agent-projects/index.md`.
- **explicit decisions kept:** `[innovator]` message routing tag left as `[innovator]` (needs explicit routing-table decision if changed); `signal-relay.py` kept separate from `charon.py` worker while logging to `~/.cache/charon.log`.
- **harness runs (`~/bin/run-tests`):** `shared/agy-router` (`2 passed`), `eitri` (`1 passed`), `queue-watcher` (`3 passed`), `innovator` (`2 passed`) — all `PASS`.
### 2026-11-15 13:52 — tacitus
correction from oz (13:51 CST): project folders are NOT renamed. the new names apply to scripts and to references to the components (code, docs, configs, the naming/routing table). the folders keep their descriptive names: `agent-projects/queue-watcher/`, `agent-projects/innovator/`, `agent-projects/signal-relay/`. the manifest (`agent-projects/naming-consistency-manifest.md`) has been corrected to match — folder-rename rows removed, script/reference renames kept. also: the antigravity router's name is janus (oz approved 13:51 CST). `agy_router.py` → `janus.py`, `test_agy_router.py` → `test_janus.py`; the project folder stays `agy-router/`.

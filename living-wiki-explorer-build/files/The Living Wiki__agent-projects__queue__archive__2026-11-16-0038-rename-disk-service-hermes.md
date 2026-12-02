# rename the disk service to hermes

to: markus
status: done
owner: markus
created: 2026-11-16 00:38 CST
priority: normal

## origin

oz, nov 16 2026 00:38 CST. the disk service needs a name. oz proposes **hermes** — hermes was the messenger of the gods, and in this system the "gods" are literally all the interworking pieces. charon is the ferryman who relays people (messages) across the signal boundary; hermes communicates for the gods, carrying data between the components themselves. the disk service is the messenger every component talks through, so hermes fits.

## work

- rename the disk service to hermes (lowercase, per the org-chart convention: kronos, seneca, diogenes, charon, eitri, janus, markus, tacitus).
- rename the script `agent-projects/disk-service/disk_service.py` → `hermes.py`. rename the test file `test_disk_service.py` → `test_hermes.py` to match.
- rename the entry point `~/miscellanea/bin/disk-service` → `hermes` (or make hermes the canonical name with disk-service kept only if something still calls it — prefer a clean rename, flag any caller that can't move).
- per the standing rule (project folders keep their names, new names apply to scripts and references only), the folder `agent-projects/disk-service/` stays as-is.
- update all references from "disk service" to hermes: the disk-service README / manifest / index, the brain files that reference it (eitri.md, diogenes.md, and any others), and queue items that describe it — including the q creation service item (`2026-11-15-2330-q-creation-service.md`, which says q "sits on top of the disk service" and "all writes go through the disk service").
- behavior is unchanged — this is a rename only. same json payload interface, same prefix allowlists, same `deny_write` on innovator control files, same drive-tree lockdown. nothing about how it works changes, only what it's called.

## verification

- `hermes.py` runs and the renamed tests pass.
- all callers (diogenes's script-orchestrated loop, q, the watcher) invoke hermes, not disk-service.
- no stale "disk service" references remain in the brain files, the disk-service docs, or open queue items (archived items stay as-is — they're history).
- the test harness still passes and the drive-tree lockdown is intact.

## updates
### 2026-11-16 01:58 — markus
- renamed `agent-projects/disk-service/disk_service.py` -> `hermes.py`, `test/test_disk_service.py` -> `test/test_hermes.py`, `~/miscellanea/bin/disk-service` -> `~/miscellanea/bin/hermes`, and `~/bin/disk-service` -> `~/bin/hermes`.
- updated all references in `agent-projects/lib/orchestrator.py` (`HERMES_BIN`), `~/miscellanea/bin/diogenes.py`, `agent-projects/q/{q.py,README.md,manifest.md,test/test_q.py}`, `agent-projects/disk-service/{README.md,manifest.md}`, `agent-projects/innovator/{manifest.md,test/test_diogenes_core.py}`, `agent-projects/index.md`, and `agent-projects/brain/{oz.md,markus.md}`.
- verified `~/bin/run-tests`: `disk-service` (`3 passed`), `q` (`2 passed`), `innovator` (`3 passed`).

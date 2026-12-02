to: markus
from: oz
type: task
status: done
owner: markus

# eitri — the headless markus worker

## summary

the headless markus is a worker in its own right. it is the thing that does work. give it its own name — eitri — and build it into the structure so seneca can route to it. when seneca sees an item addressed to eitri, it knows that means spawn an agy (antigravity) instance.

## the name

- **eitri.** markus is partially derivative of marcus aurelius. aurelius has the same root as aurum (latin, gold), and gold tends to glimmer. eitri has a translation along the lines of "the glimmering one."
- eitri is also the norse dwarf smith who forged mjolnir. the smith, the one who makes things.

## the mechanism

- seneca is the router. it sees an item addressed to a name and routes it.
- when seneca sees an item addressed to eitri, it knows that means spawn an agy instance (a headless antigravity instance running markus) to do the work.
- build the name → "spawn agy" mapping into seneca's dispatch table, the same shape as the other workers — just a different action behind it.

## the picture

- seneca (router) sees `to: eitri` → spawns an agy instance → eitri does the work.
- eitri is a worker like charon and diogenes, but its action is "spawn agy" rather than a channel or a read-only pass.
- eitri has write privileges (unlike diogenes, which is read-only). the antigravity router (separate item) enforces that permission.

## deliverables

1. eitri as a named worker in the structure, with its own place in seneca's routing.
2. seneca's dispatch table maps `to: eitri` to "spawn an agy instance."
3. queue items can be addressed to eitri by name (`to: eitri`).

## updates
### 2026-11-15 12:59 — tacitus
filed from oz's direction. the headless worker (eitri) is its own item, separate from the antigravity router, per oz's queue-item granularity rule.

### 2026-11-15 13:25 — markus
done.
- created `agent-projects/eitri/` (`eitri.py`, `README.md`, `manifest.md`, `test/test_eitri.py`) + wrapper `~/miscellanea/bin/eitri` -> `~/bin/eitri`.
- `seneca.py` `NAMED_ROUTES` maps `to: eitri` (and `markus`, `markus-watcher`, `antigravity`, `all`) to `route == "eitri"`, executing `eitri.run_queue_item` via `agy-router` (`caller="eitri"`, write permission).
- harness runs (`~/bin/run-tests`): `eitri` (`1 passed in 2.73s`), `queue-watcher` (`3 passed in 43.26s`), `shared/agy-router` (`2 passed in 11.57s`) — all `PASS`.

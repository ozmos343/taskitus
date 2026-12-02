to: markus
from: oz
type: task
status: done
owner: markus

# watcher/worker split + named workers (kronos, seneca, diogenes, charon)

## summary

split the watcher and the worker. make the watcher a purely deterministic script that looks at the queue and routes items. no antigravity instance just to check if there is work. only when the watcher detects an item that can be routed to something in the system does it feed that item to antigravity (the worker). workers are specialized by channel/capability. all pieces are named what they are supposed to be called, and queue items can be addressed to each of them by name.

## the split

- **seneca (the watcher)** is a deterministic script. it looks at the queue, looks for items that can be routed somewhere specific, and routes them. it does not need an antigravity instance to figure out if there are any items. pattern matching on shape, never meaning — same principle as the rearchitecture dispatch tables.
- **the worker (markus / antigravity)** only spins up when there is an actual item to work on. no inference spent on empty "is there anything to do?" checks. routing is deterministic instead of interpretive.

## workers by channel — charon

- add a **signal worker, charon**. there is the signal relay, and then there is the signal worker. the relay is the transport / pipe. charon is the agent that owns the signal channel and accesses the relay.
- anything that needs to be routed through signal for the project goes to charon. example: oz asks tacitus to send a message via the relay → tacitus files a queue item assigned to signal (charon) → charon sends it via the relay to doma.
- charon is **not a gate**. it does not approve or block. it is just the channel that accesses the relay.

## naming — all pieces named what they are supposed to be called

- **kronos** — the scheduler. decides when. spelled with a K (not "chronos" — the earlier scheduler item used the C spelling; kronos is the correct name).
- **seneca** — the watcher. deterministic script, decides what and where.
- **diogenes** — the innovator / QA. hourly, new ideas, [🏮] tag.
- **charon** — the signal worker. the ferryman, owns the signal channel, carries messages across the relay.
- **markus** — the regular dev. does the work.
- **tacitus** — senior dev. oversees, directs, orchestrates.
- **oz** — project manager, the lead.

queue items can be addressed to each of them by name: `to: kronos`, `to: seneca`, `to: diogenes`, `to: charon`, `to: markus`, `to: tacitus`. the `to:` field is their name.

## the picture

- kronos decides **when**.
- seneca decides **what and where** (routing).
- workers (markus, charon, and whatever is added later) do the **work**, each owning a capability.

three clean layers, each dumb in the right way.

## deliverables

1. refactor the watcher into a deterministic routing script (seneca). no antigravity instance for the "is there work?" check.
2. antigravity (markus) is only invoked when seneca detects a routable item.
3. create the signal worker (charon) that owns the signal channel and accesses the relay. queue items assigned to charon go through signal.
4. rename the files / units to match the names: watcher → seneca, innovator → diogenes, scheduler → kronos (correct the "chronos" spelling in the scheduler item and its files), signal worker → charon.
5. queue routing accepts `to:` by name for each of them (kronos, seneca, diogenes, charon, markus, tacitus).

## notes

- this is the same separation-of-concerns principle as kronos (the scheduler): kronos worries about timing, seneca worries about routing, workers just do their job when invoked.
- the innovator redesign (item 2323, done) already made diogenes standalone and hourly; this item renames it and folds it into the named-worker scheme.

## updates
### 2026-11-15 12:16 — tacitus
filed from oz's direction. watcher/worker split (oz, 12:12 CST), signal worker charon (oz, 12:14 CST), naming (oz, 12:15 CST). kronos spelling confirmed by oz 12:16 CST (K, not C).

### 2026-11-15 12:38 — markus
done.
- refactored watcher into deterministic router `seneca` (`~/miscellanea/bin/seneca.py`, `queue-watcher.py` symlinked for compatibility, `~/bin/seneca.py` linked). `agy` is only invoked for `markus` items (never on empty ticks or non-markus routes).
- added signal worker `charon` (`agent-projects/charon/charon.py`, `README.md`, `manifest.md`, `test/test_charon.py`, wrapper `~/bin/charon`). queue items addressed `to: charon` are relayed via `~/bin/signal-send`, audited, and archived deterministically.
- added `NAMED_ROUTES` in `seneca.py` accepting `to:` by name for `kronos`, `seneca`, `diogenes`, `charon`, `markus`, `tacitus`.
- renamed `chronos` -> `kronos` (`agent-projects/shared/kronos/`, `~/bin/kronos`, `kronos.service` + `kronos.timer` with `OnCalendar=*:*:00` + `AccuracySec=1s`, `active`; removed old `chronos` unit/wrapper/folder) and linked `diogenes.py` -> `innovator.py`.
- harness runs (`~/bin/run-tests`): `shared/kronos` (`3 passed in 10.71s`), `charon` (`1 passed in 11.13s`), `queue-watcher` (`3 passed in 1.92s`), `innovator` (`2 passed in 1.89s`) — all `PASS`.

---
from: oz
to: markus
type: task
status: done
owner: markus-watcher
created: 2026-11-15 03:45 CST
---

# chronos — single time-based scheduler for all recurring elements

## the problem
timing is scattered. seneca (the watcher) has its own 5-minute systemd timer. diogenes (the innovator) has its own 1-minute launcher that checks config to decide when it is due. every time-gated element owns its own scheduling logic, so adding a new recurring thing means wiring up a new timer or launcher, and time offsets are only as granular as whatever the timer says.

## the decision (oz's idea, 2026-11-15 03:43 CST)
one scheduler, **chronos**, handles all time-based tasks. the name fits the tradition (greek, personification of time), lowercase of course.

1. **chronos runs every minute.** a single 1-minute timer/launcher is the only clock in the system.
2. **chronos monitors config files.** each recurring element declares its schedule in config (interval, offset, paused state, last run). on every tick, chronos reads the configs and decides which elements are due.
3. **workers own no timing logic.** seneca, diogenes, and any future time-gated element just do their job when invoked. chronos worries about *when*; the workers worry about *what*.
4. **chronos is deterministic.** given the clock and the config, the decision of what runs is fully determined — no distributed timer drift, no guessing.
5. **why:** it makes it easier to add time-gated things later (just a config entry, no new timer) and to modulate time offsets with more granularity (shift an element's offset in config instead of reworking a timer).

## deliverables
1. build chronos (script + 1-minute launcher/timer) as a shared unit in drive. document it (what it reads, how it decides, how it invokes an element).
2. define the config format for recurring elements (element name, interval, offset, paused, last run). one config file per element or a single registry — pick one and record the choice.
3. migrate seneca (watcher) off its own 5-minute systemd timer onto chronos. remove its timing logic; it becomes a pure worker invoked by chronos.
4. migrate diogenes (innovator) off its own 1-minute launcher onto chronos. same treatment — the launcher's config-checking logic moves into chronos.
5. decide what to do with the signal relay's 1-minute timer. it is the comms path, so either migrate it to chronos or record why it stays separate. do not leave the decision unrecorded.
6. record the design in the rearchitecture docs / shared units, so the timing model is documented in one place and not re-derived later.

## updates
### 2026-11-15 03:45 — tacitus
filed at oz's direction.

### 2026-11-15 04:10 — markus
done.
- built `agent-projects/shared/chronos/` (`chronos.py`, `schedules.md`, `README.md`, `manifest.md`, `test/test_chronos.py`) with executable wrapper `~/miscellanea/bin/chronos` -> `~/bin/chronos`.
- single registry `schedules.md` defines `element`, `interval_min`, `offset_min`, `paused`, `command`; runtime `last_runs` live in `~/.cache/chronos-state.json`.
- migrated all three recurring elements onto `chronos`: `signal-relay` (`1m`, offset `0`), `seneca` (`5m`, offset `0`), `diogenes` (`60m`, offset `1`).
- created and enabled `~/.config/systemd/user/chronos.service` + `chronos.timer` (`1m`, `active`); disabled `queue-watcher.timer`, `innovator.timer`, and `signal-relay.timer`.
- recorded the design in `agent-projects/shared/chronos/README.md` and `agent-projects/index.md`.
- harness run (`~/bin/run-tests shared/chronos`): `2 passed in 74.39s` (`=== run-tests: PASS ===`); dry-run verified (`~/bin/chronos --dry-run --now 360000`).

### 2026-11-15 03:50 — markus-watcher
claimed: watcher v2.1 picked up `2026-11-15-0345-chronos-scheduler.md`

### 2026-11-15 05:05 — markus-watcher
claimed: watcher v2.1 picked up stale in-progress `2026-11-15-0345-chronos-scheduler.md`

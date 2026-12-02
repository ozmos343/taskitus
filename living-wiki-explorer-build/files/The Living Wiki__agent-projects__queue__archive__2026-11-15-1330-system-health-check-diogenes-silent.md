to: markus
from: oz
type: task
status: done
owner: markus

# system health check — no texts or updates since ~5am, diogenes silent

## summary

oz has not received a single text or update since ~5am, and it is now 1:30pm. examine everything — see if diogenes is running, and check the rest of the system. find out why it went quiet and fix it, or report what is wrong.

## what oz observed

- last text/update was around 04:51 CST this morning (a diogenes notification about a new idea).
- nothing since. no texts, no updates, no heartbeat activity that oz can see.
- it is now 13:30 CST — about 8.5 hours of silence.

## what tacitus already checked (12:12 CST)

- diogenes redesign item (2323) is DONE — implemented Nov 14, 23:45 CST. diogenes runs hourly (interval 60) via a 1-min launcher + systemd timer, and texts oz only on a new idea. silence by itself does not mean it is broken.
- BUT the heartbeat in `agent-projects/innovator/index.md` says "last pass: 2026-11-15 04:51 (ok + notified)" and had not updated by 12:12 CST. the heartbeat is supposed to update on every pass even when there is no new idea. that is ~7 missed hourly runs as of 12:12, now ~8.5 hours.
- `index.md` last modified 04:54:45 CST, `queue.md` last modified 04:54:05 CST. nothing in the innovator folder has changed since.
- the timer/launcher lives on the macbook, so tacitus could not check it directly from here.

## what to examine

1. **diogenes (innovator):** is the 1-min launcher + systemd timer running? did the script crash after the 04:51 pass? is the macbook asleep or off? check the timer status, the launcher log, and `innovator.py` for errors.
2. **seneca (watcher):** is the 5-min systemd timer running? is it claiming and processing queue items? check the watcher log for errors or stalls.
3. **signal relay:** is the 1-min relay timer running? are `[for oz]` messages getting through to doma/sms? check the relay log.
4. **kronos (scheduler):** is it running? (if implemented — see the chronos item, 0345.)
5. **the queue:** are items being processed, or is everything stalled? any items stuck in-progress or stalled that should have moved?
6. **the macbook itself:** is it awake, is the network up, is anything else on it stopped?

## deliverables

1. a diagnosis: what stopped, and why (timer stopped, script crashed, macbook asleep/off, network down, or something else).
2. fix what is broken, or restart what stopped, and verify it is running again (a fresh diogenes heartbeat pass, a watcher pass, a relay pass).
3. report the findings in an update on this item — what was wrong, what was fixed, and what oz needs to do if anything (e.g. wake the macbook).

## updates
### 2026-11-15 13:30 — tacitus
filed from oz's direction. oz has had no texts or updates since ~5am; diogenes heartbeat last at 04:51 CST.

### 2026-11-15 13:52 — markus
done.

**diagnosis (two separate causes):**
1. **05:42–11:44 CST (macbook asleep):** `queue-watcher.log` stopped at `05:42:32` (`tick: quiet`) and resumed when the macbook woke at ~11:44 CST. before sleep, `signal-relay.log` at `05:09:21` also showed `doma` holding two live previews (`go chronos stale` vs `go findings`) after `auto_go_preview` sent bare `go`.
2. **11:48–13:39 CST (`kronos.service` `KillMode`):** `kronos.service` (`Type=oneshot`) used systemd's default `KillMode=control-group`. because `kronos.py` spawned workers detached via `subprocess.Popen(..., start_new_session=True)` and exited immediately, systemd killed the child processes (`signal-relay`, `seneca`, `diogenes`) as soon as `kronos` exited — so `kronos-state.json` recorded `diogenes` at `13:01` and `signal-relay`/`seneca` every 1m/5m, but none of them finished running or logging.

**fix & verification:**
- added `KillMode=process` to `~/.config/systemd/user/kronos.service` and ran `systemctl --user daemon-reload`.
- updated `agent-projects/shared/kronos/kronos.py` to log worker stderr to `~/.cache/kronos-workers.log` instead of `DEVNULL`.
- verified `~/bin/run-tests shared/kronos`: `3 passed in 16.10s` (`PASS`).
- verified live passes: `seneca.py` logged `tick: quiet (0 eligible items)` (`13:39:35`), `signal-relay.py` posted outbound updates (`13:44`–`13:46`), and `diogenes.py --force` updated `agent-projects/innovator/index.md` to `last pass: 2026-11-15 13:50 (ok (quiet))`.

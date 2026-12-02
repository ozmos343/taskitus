to: markus
from: oz
type: task
status: done
owner: markus

# antigravity router — extract the antigravity call into its own router

## summary

extract the antigravity invocation logic out to its own router. diogenes and eitri both share a dependency — an antigravity call — but diogenes is read-only and eitri has write privileges. instead of each of them carrying their own copy of the antigravity logic, the router is the single place antigravity is invoked, and it enforces permissions based on who is calling.

## the problem

- every discrete function on the table has a corresponding script.
- diogenes (innovator / QA) and eitri (the headless markus worker) both need to invoke antigravity.
- diogenes is read-only. eitri has write privileges.
- if each carries its own antigravity call logic, that logic is duplicated and permission handling lives in two places.

## the change

- extract the antigravity invocation logic into its own router (its own script).
- the router is the single chokepoint for antigravity. diogenes and eitri both call through it.
- permission is a property of the caller, enforced at the router — not something each worker implements itself. diogenes gets read-only, eitri gets write.
- neither worker has to know how the antigravity call works. they just call the router.

## why

- no duplication of the antigravity call logic.
- permission handling centralized in one place.
- safer: diogenes cannot accidentally get write access, because the router decides based on the caller.

## deliverables

1. a router script that invokes antigravity (spawns an agy instance, passes the task, returns the result).
2. diogenes routes its antigravity calls through the router (read-only).
3. eitri routes its antigravity calls through the router (write).
4. the router enforces the permission level based on the caller.

## updates
### 2026-11-15 12:59 — tacitus
filed from oz's direction. the antigravity router is its own item, separate from the headless worker (eitri) notion, per oz's queue-item granularity rule.

### 2026-11-15 13:25 — markus
done.
- created `agent-projects/shared/agy-router/` (`agy_router.py`, `README.md`, `manifest.md`, `test/test_agy_router.py`) + wrapper `~/miscellanea/bin/agy-router` -> `~/bin/agy-router`.
- `CALLER_PERMISSIONS` enforces caller permissions at the router chokepoint (`diogenes` -> `read-only` / `agy --mode plan` + read-only banner; `eitri` & `seneca` -> `write` / `agy --mode auto`; unknown callers rejected with `PermissionError`).
- wired `innovator.py` (`diogenes`), `eitri.py`, and `seneca.py` through `agy_router.invoke_agy`.
- harness runs (`~/bin/run-tests`): `shared/agy-router` (`2 passed in 11.57s`), `eitri` (`1 passed in 2.73s`), `queue-watcher` (`3 passed in 43.26s`), `innovator` (`2 passed in 2.81s`) — all `PASS`.

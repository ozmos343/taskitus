# hermes

disk service. the messenger of the gods. all disk io goes through hermes.

## identity

- name: hermes, lowercase. named by oz on 2026-11-16 00:38 CST.
- role: unified disk service. the single service that handles all disk io for the system. hermes carries data between all the interworking pieces of the system — the "gods" — the way hermes carried messages for the gods.
- hermes is a service (a script), not an llm agent. it does deterministic io, not reasoning.

## why hermes

- charon is the ferryman who relays messages across the signal boundary (the system to the outside world, via doma/sms). hermes communicates for the gods themselves — it carries data between the components of the system. that is the disk service's job: every component talks through it.
- the name was "disk service" / `disk_service.py` before the rename. the rename to hermes was oz's call (2026-11-16 00:38 CST), and a rename item is filed to markus (`2026-11-16-0038-rename-disk-service-hermes.md`).

## what hermes does

- one unified service, not separate read/write services. it takes a structured json payload, figures out the operation from the payload (read, write, append, list), performs it, and returns a structured result. one interface, one permission model, deterministic.
- all disk io in the system goes through hermes. q writes tickets through hermes. diogenes's script-orchestrated loop reads and writes findings through hermes. eitri does disk io through hermes (headless — the llm never touches the disk directly).
- markus does NOT need hermes. markus has direct filesystem access and writes directly. hermes exists for the workers without direct access — above all eitri (headless) and diogenes (read-only) — and for any service that needs disk io without touching the disk itself.

## permissions

- prefix allowlists: hermes only operates on paths under the allowed prefixes (resolved with `os.path.realpath`).
- `deny_write` on innovator control files: hermes refuses to write to them.
- drive-tree lockdown (oz, 2026-11-15 18:46 CST): hermes is locked to the google drive tree only. paths outside the drive tree are refused as though invisible (not "access denied"). only markus (direct filesystem access) and oz ever read/write outside drive. anything the system uses that lives outside the drive tree gets merged into it and replaced with a symlink at the old location.

## naming

- the service was "disk service", script `disk_service.py`, entry point `~/miscellanea/bin/disk-service`, project folder `agent-projects/disk-service/`.
- renamed to hermes: script `disk_service.py` → `hermes.py`, test `test_disk_service.py` → `test_hermes.py`, entry point → `hermes`.
- the project folder stays `agent-projects/disk-service/` per the standing rule (project folders keep their names; new names apply to scripts and references only).
- the rename is a rename only. same json payload interface, same prefix allowlists, same `deny_write` rules, same drive-tree lockdown. nothing about how it works changes, only what it's called.

## relationship to charon

- charon ferries messages across the signal boundary (system ↔ outside world, via doma/sms). hermes carries data between the components inside the system. they are different channels for different directions. do not confuse them.

## relationship to janus

- janus is the antigravity router (centralizes antigravity calls, enforces read/write at the router). hermes is the disk service (centralizes disk io, enforces permissions at the service). same pattern — centralize a capability, enforce permissions at the center — applied to two different capabilities.

## relationship to q

- q builds tickets and asks hermes to write them. q never touches the disk directly. hermes is q's only write path, so the drive-tree lockdown and permissions are enforced on every ticket q creates.

## status

- built by markus (2026-11-15 17:47 CST): `agent-projects/disk-service/disk_service.py`, README, manifest, index updated; tests 2 passed. the drive-tree lockdown follow-up was completed by markus (archived 2026-11-15 20:42 CST).
- the rename to hermes is filed as a queue item to markus (`2026-11-16-0038-rename-disk-service-hermes.md`, 2026-11-16 00:38 CST), open. the rename has not been applied yet.

## open / unknown

- the exact json payload schema for hermes's operations is defined in its own queue item (`2026-11-15-1716-disk-service.md`), not here.
- whether the `~/miscellanea/bin/disk-service` entry point is renamed cleanly or kept as an alias is for the rename implementation to decide (prefer a clean rename; flag any caller that can't move).

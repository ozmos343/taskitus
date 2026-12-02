---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 6 — drive-io unification + full tag registry

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 6 and §3c. depends on phases 1–5. this touches tacitus and gemini too, so it's last among the plumbing phases.

**what:**
- `drive-io`: a single read/write/list/append-by-path interface with two backends (the google drive api for tacitus/gemini, the `~/drive` mount for markus). the caller passes a path, never an id, never a mount point. this is what lets a script written on the macbook run elsewhere and vice versa, and it's what the project manifests (phase 7) use to read each other's outputs.
- the full tag registry: complete the registry from phase 0 to cover every tag (relay, watcher, doma, readme), with the exclusion list recorded in the registry, not a literal buried in code. the relay's table, the watcher's table, doma's training prompt, and the queue readme are all generated or checked against this file.

**files:** the `drive-io` module; the full tag registry file; the relay and watcher (use `drive-io` instead of their own drive access); doma's training prompt (regenerated/checked against the registry).
**unblocks:** a script written on the macbook can run elsewhere and vice versa; adding a tag becomes a one-line registry change; the projects (phase 7) can read each other's outputs by path.
**test:** a script that reads a drive file by path works identically whether it runs via the api backend or the mount backend; adding a tag to the registry and regenerating the relay's table picks it up without a code edit.

## updates

### 2026-11-15 03:24 — markus
done.
- wired `drive_io` (`read_text`, `write_text`, `append_text`, `exists`) into `~/miscellanea/bin/signal-relay.py` and `~/miscellanea/bin/queue-watcher.py` for Drive file operations.
- updated `agent-projects/tags.md` to include `[teach:<id>]` and `[probe:<id>]`, and updated `agent-projects/lib/tags.py` to strip `<...>]` placeholders cleanly when building `excluded_tags`.
- added `test_tags_registry_dynamic_pickup` and `test_drive_io_backend_parity` to `agent-projects/lib/test/test_lib.py`.
- harness run (`~/bin/run-tests lib queue-watcher signal-relay`): `11 passed in 55.66s` (`=== run-tests: PASS ===`).

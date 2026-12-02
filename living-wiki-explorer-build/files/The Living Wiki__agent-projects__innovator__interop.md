# innovator — interop

observed problems and improvement ideas for `agent-projects/interop/`. record-only; no designs or implementations.

## observations

- **2026-11-14 — `interop` missing from `agent-projects/index.md`:**
  - observed in `agent-projects/index.md` vs `agent-projects/queue/index.md`: `agent-projects/interop/` was created for the Lenovo/Arch handoff (`2026-11-13-2105-interop-copy-to-drive.md` and `2026-11-13-2126-arch-install-artifacts.md`), but `interop` is not yet listed in the master `agent-projects/index.md` projects table.

- **2026-11-14 — `settings.json` cannot be mirrored automatically into `interop/`:**
  - observed in `signal-relay.log` (`2026-11-13 21:30:19`) and `queue/index.md`: copying `~/.gemini/antigravity-cli/settings.json` directly to `agent-projects/interop/` was blocked by the system protection boundary rule, requiring manual documentation in `interop/README.md` instead.

- **2026-11-15 — `interop/` handoff bundle stale after `2323` innovator redesign (and missing `interop/index.md`):**
  - observed comparing `agent-projects/interop/README.md` against `queue/archive/2026-11-14-2323-innovator-redesign-standalone-hourly-feedback.md`: the `23:45` redesign added `~/miscellanea/bin/innovator.py`, `~/miscellanea/bin/innovator-launcher.py`, `innovator.service`, and `innovator.timer`, and updated `queue-watcher.py` and `signal-relay.py`, but `agent-projects/interop/` still reflects the pre-redesign snapshot (no `innovator.py` in `interop/bin/`, no `innovator.*` in `interop/README.md`, and no `interop/index.md`).

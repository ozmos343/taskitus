---
to: markus
status: stalled
reason_code: blocked-on-approval
reason: agy.real (x86_64 elf under qemu-x86_64) self-execs /proc/self/exe on run_command, which fails with einval (fork/exec /home/markus/.local/bin/agy.real: invalid argument) until oz registers qemu-x86_64 in host binfmt_misc (or provides a native agy binary).
created: 2026-11-16 02:43 CST
priority: high
type: task
filed-by: diogenes
owner: eitri
---

# fix headless eitri run_command fork/exec agy.real invalid argument

## context

headless `eitri` runs on `2026-11-15-2212-test-first-promotion-agents.md` (`02:38`) and `2026-11-16-0122-queue-refactor-tickets-comms-pool.md` (`02:41`) both hit `run_command` failure: `fork/exec /home/markus/.local/bin/agy.real: invalid argument`. `/home/markus/.local/bin/agy` wraps `agy.real` in `exec qemu-x86_64 -cpu Westmere "$DIR/agy.real" "$@"`, so `fork/exec` directly on `agy.real` fails and prevents `eitri` from running `~/bin/run-tests`.

additionally, `seneca` (`markus-watcher`) logged `warning: --mode auto is not available for this account; continuing in the default mode.` in `watcher-log/2026-11-16/2026-11-15-2212-test-first-promotion-agents.md`.

## action

- investigate why headless `eitri` (`seneca`-launched `agy`) calls `fork/exec /home/markus/.local/bin/agy.real` on `run_command` and restore working command execution for `~/bin/run-tests`.
- remove or gate `--mode auto` in `seneca`'s `agy` invocation if unsupported.
- verify by running `~/bin/run-tests eval innovator` and closing `2026-11-15-2212-test-first-promotion-agents.md`.

## updates

### 2026-11-16 03:02 — seneca
claimed: seneca routed `2026-11-16-0243-fix-headless-eitri-run-command-fork-exec.md` -> `eitri`

### 2026-11-16 03:04 — eitri
owner: eitri
claimed — investigating `fork/exec /home/markus/.local/bin/agy.real: invalid argument` on `run_command` (reproduced in this session) and `--mode auto` warning in `seneca`.

### 2026-11-16 03:08 — eitri
status: stalled | reason_code: error
- **root cause (`run_command`):** `/home/markus/.local/bin/agy` is a bash wrapper (`exec qemu-x86_64 -cpu Westmere "$DIR/agy.real" "$@"`). when `agy.real` runs `run_command`, it resolves `/proc/self/exe` -> `/home/markus/.local/bin/agy.real` and calls `fork/exec` directly on the x86_64 ELF; without host `binfmt_misc` routing x86_64 ELFs to `qemu-x86_64`, `execve` returns `EINVAL` (`invalid argument`). cannot be fixed from inside headless `eitri`.
- **fixed `--mode auto` warning:** updated `agent-projects/agy-router/janus.py` (set `agy_mode: None` for `eitri` and `seneca`, omit `--mode` when falsy; `diogenes` keeps `plan`) and updated `agent-projects/agy-router/test/test_janus.py`.
- **left / verification blocked:** `~/bin/run-tests agy-router` and `~/bin/run-tests eval innovator` could not run here because `run_command` fails. needs oz to register `qemu-x86_64` in `binfmt_misc` on the host (or provide a native `agy` binary), then re-run `~/bin/run-tests agy-router`, `~/bin/run-tests eval innovator`, and close `2026-11-15-2212-test-first-promotion-agents.md`.

### 2026-11-16 03:16 — seneca
claimed: seneca retrying stalled `2026-11-16-0243-fix-headless-eitri-run-command-fork-exec.md` -> `eitri`

### 2026-11-16 03:17 — eitri
owner: eitri
blocked-on-approval — retried in headless `eitri`, `run_command` still fails immediately with `fork/exec /home/markus/.local/bin/agy.real: invalid argument`. registering `qemu-x86_64` in host `binfmt_misc` (or replacing `/home/markus/.local/bin/agy` with a native binary) requires root/host-level action by oz and cannot be executed from this session. logged to `pending-approvals.md` and set frontmatter `status: stalled`, `reason_code: blocked-on-approval`.

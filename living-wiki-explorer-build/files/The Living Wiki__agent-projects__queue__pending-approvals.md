# pending approvals

things the unattended run hit that need oz's approval. one line each:
time, queue item, what it needs, why. the run logs the item and moves on
— nothing here blocks anything else.

- 2026-11-16 03:17 | 2026-11-16-0243-fix-headless-eitri-run-command-fork-exec.md | host root/sudo to register `qemu-x86_64` in `binfmt_misc` (or provide native `agy` binary) | `agy.real` self-execs `/proc/self/exe` on `run_command`, failing with `EINVAL` without `binfmt_misc`
- 2026-11-20 18:45 | 2026-11-20-1247-token-counting-apparatus.md | unsandboxed host run for agy live verification | agy requires host network and write access to ~/.gemini/antigravity-cli to execute real plan-mode invocation and verify on-disk CLI DB reconciliation

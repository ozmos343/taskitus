# miscellanea — agent project index

general machine bootstrap, environment configuration, and system diagnostic artifacts.

## status
active / foundational

## files
- `SYSTEM-AUDIT.md` — full hardware, kernel, storage (btrfs), software runtime, and thermal profile snapshot of this machine (macbook5,1) generated during the nov 12, 2026 bootstrap.
- `DRIVE-MOUNT.md` — operational guide and systemd configuration for the rclone google drive mount.
- `SESSION-LOG.md` — turn-by-turn operational ledger tracking bootstrap, rules installation, and project sweep.
- `prompts/` — initial bootstrap and rule prompt files downloaded to kickstart the system.

## key decisions
- storage layout recorded as btrfs subvolumes on gpt rather than reiserfs/lvm.
- documented qemu-x86_64 westmere wrapper required for running modern sse4.2+ binaries on the core 2 duo p8600.
- installed permanent session-learning, living-wiki, and auto-mirror global rules in `~/.gemini/config/rules/`.
- installed markus persona spec v3.1 as global `~/.gemini/GEMINI.md`.

## last updated
2026-11-12

---
name: aur-package-compilation
description: Build, patch, and install Arch Linux packages locally using makepkg when standard repositories lack upstream fixes or legacy architecture flags.
source sessions: 2026-05-06 snapd packaging
---
## when to use
Use when a required utility, daemon, or library on Arch Linux is missing from official repos or fails under standard binary distribution flags.

## procedure
1. Create a dedicated package directory containing `PKGBUILD` and installation metadata (`.SRCINFO`, `pkgname.install`).
2. Verify build dependencies and systemd unit paths within the `package()` function.
3. Build the package with `makepkg -s` (resolving dependencies via pacman) or inspect patches prior to compilation.
4. Install generated packages locally via `sudo pacman -U <pkgname>.pkg.tar.zst` to ensure full pacman database tracking.

## gotchas
- On low-memory or older dual-core CPUs, limit parallel compilation threads in `/etc/makepkg.conf` (`MAKEFLAGS="-j2"`) to avoid OOM panics.

## example
From `snapd`: compiled and patched `snapd-2.75.2-1-x86_64.pkg.tar.zst` from source to establish systemd unit links and apparmor integration on Arch.

# SYSTEM AUDIT: ozmos (MacBook5,1)

**Audit Date:** 2026-11-12  
**Auditor:** Antigravity (via qemu-x86_64 Westmere layer)  
**Host:** `ozmos` (Apple MacBook 13-inch Late 2008 / Early 2009 Aluminum Unibody, `MacBook5,1`)

---

## 0. Summary

This machine is an Apple MacBook Unibody (`MacBook5,1`) equipped with a dual-core Intel Core 2 Duo P8600 @ 2.40GHz, 4GB DDR3 RAM (3.6GiB usable), and an upgraded 500GB Samsung 850 EVO SSD. It runs rolling Arch Linux on the 7.2.14-arch1-1 kernel under Hyprland (Wayland compositor) with systemd. Storage is formatted as Btrfs on GPT (subvolumes `@`, `home`, `snapshots`, `var_log`, `var_cache`), backed by a 16GB dedicated swap partition. It runs hot (CPU cores idle/load between 64°C–72°C with fan near max at ~5700 RPM) and lacks modern x86 extensions (most notably AVX, AVX2, and SSE4.2). To run modern Node/Electron/Antigravity binaries requiring newer ISA extensions, Antigravity executes wrapped via user-space QEMU emulation (`qemu-x86_64 -cpu Westmere`). The system functions reliably as a lightweight, custom-tailored workstation for terminal-centric workflows, tracker/audio production, and scripting, but struggles under heavy multi-tab browser workloads and memory-intensive compilation.

---

## 1. Hardware

| Component | Specification | Notes |
|---|---|---|
| **System Model** | Apple Inc. `MacBook5,1` | DMI Product Name: MacBook5,1 |
| **CPU** | Intel Core 2 Duo P8600 @ 2.40GHz | 2 Cores / 2 Threads, 3MB L2 Cache |
| **Instruction Sets** | MMX, SSE, SSE2, SSE3, SSSE3, SSE4.1, VT-x (vmx) | **MISSING:** AVX, AVX2, AVX-512, SSE4.2, FMA, BMI1/2 |
| **RAM** | 3.6 GiB total (4GB physical) | MCP79 memory controller; ~2.3 GiB used during active session |
| **Swap** | 15.0 GiB partition (`/dev/sda2`) | Essential safety buffer given 4GB RAM ceiling |
| **GPU** | NVIDIA Corporation C79 [GeForce 9400M] (rev b1) | Driven via `nouveau` driver, ~68°C |
| **WiFi** | Broadcom Inc. BCM4322 802.11a/b/g/n (rev 01) | Managed via `wlan0` / NetworkManager |
| **Storage Disk** | Samsung SSD 850 EVO 500GB (`S2RANXAH110531Z`) | SATA 3Gb/s controller (NVIDIA MCP79 AHCI) |
| **Optical Drive** | MATSHITA DVD-R UJ-868 (`sr0`) | Integrated SuperDrive present |
| **Battery / Power** | AC adapter connected (`line_power_ADP1`) | Battery device node absent from UPower (running purely on AC or unpolled battery) |
| **SMART Status** | `smartctl`: **MISSING** (package `smartmontools` not installed) | Raw wear unmeasured |

---

## 2. Storage Layout

- **Partition Scheme:** GPT on `/dev/sda`
  - `/dev/sda1` (1.0 GB): FAT32 EFI System Partition (`/boot`, 153MB used, 870MB free)
  - `/dev/sda2` (16.0 GB): Linux Swap (`478f7c2b-7603-4354-952f-1c78759f1d31`)
  - `/dev/sda3` (448.8 GB): Btrfs filesystem (`arch`, UUID: `7868cc0a-b00c-42e4-bdf1-05c5b94be134`)
- **Btrfs Subvolumes & Mounts:**
  - `subvol=@` mounted on `/`
  - `subvol=@home` mounted on `/home`
  - `subvol=@snapshots` mounted on `/.snapshots`
  - `subvol=@var_log` mounted on `/var/log`
  - `subvol=@var_cache_pacman_pkg` mounted on `/var/cache/pacman/pkg`
  - Available space: ~346 GiB free (23% used)
- **LVM / RAID:**
  - LVM (`pvs`, `vgs`, `lvs`): None configured.
  - Software RAID (`/proc/mdstat`): None (no mdstat device).
- **Snap Loops:** Snap squashfs images mounted on `/dev/loop0`–`/dev/loop7` (`core18`, `core22`, `core24`, `mesa-2404`, `snapd`, `localsend`).

---

## 3. Operating System & Boot

- **Distro:** Arch Linux (`rolling`)
- **Kernel:** `Linux ozmos 7.2.14-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64`
- **Init:** `systemd` (PID 1)
- **Bootloader / Kernel Cmdline:**
  - Kernel loaded from `/boot/vmlinuz-linux` with `/boot/intel-ucode.img` and `/boot/initramfs-linux.img`.
  - Cmdline: `initrd=\intel-ucode.img initrd=\initramfs-linux.img root=UUID=7868cc0a-b00c-42e4-bdf1-05c5b94be134 rootflags=subvol=@ rw`
- **Time / Synchronization:**
  - Timezone: `US/Central (CST, -0600)`
  - NTP service active, clock synchronized via `systemd-timesyncd`.

---

## 4. Installed Software

- **Package Quantities:**
  - Total packages installed: `1432`
  - Foreign / AUR packages: `26` (`alda-bin`, `bitwig-studio`, `brave-bin`, `octopi`, `snapd`, `sunvox`, `walker-bin`, `yay`, etc.)
  - Explicitly installed: `167`
- **Language Runtimes:**
  - Python: `3.14.9`
  - Ruby: `3.4.12` (+PRISM)
  - Bun: `1.4.4`
  - Node.js: `v26.13.0`
  - Go: `go1.27.3-X:nodwarf5`
  - Rust: `1.99.1`
- **Agent / Editor Environment:**
  - Antigravity / Agy CLI: Launched via `/home/markus/.local/bin/agy` wrapping `/home/markus/.local/bin/agy.real` through `qemu-x86_64 -cpu Westmere`.
- **Enabled System Services:**
  - `NetworkManager.service`, `seatd.service`, `smb.service`, `systemd-timesyncd.service`, `snapd.socket`, `nix-daemon.socket`.
  - Failed units: `0` (systemd reports clean health).

---

## 5. Desktop Environment

- **Window Manager:** Hyprland `0.57.1` (Wayland, built against aquamarine `0.16.0`, hyprlang `0.6.8`).
- **Configs:** Active configs under `~/.config/hypr/` (`hyprland.conf`, `hyprland.lua`, `harness/`, `screenshot-indexer/`).
- **Terminal & Shell:** `zsh 5.9.2` (configured with oh-my-zsh / p10k).
- **AUR Helper:** `yay v12.5.7`.

---

## 6. Network

- **Interfaces:**
  - `lo`: 127.0.0.1/8
  - `wlan0`: 172.30.0.255/23 (connected to `SouthBridgeGuest`, gateway `172.30.1.1`)
  - `enp0s10`: Ethernet interface (down/unplugged)
- **Listening Services:**
  - `127.0.0.1:41583`, `127.0.0.1:41353` (Antigravity backend via QEMU)
  - Port `139`, `445` (Samba daemon listening across all interfaces)

---

## 7. Current State Snapshot

- **Uptime:** ~20 minutes, load average: `2.33, 2.39, 2.03`
- **Thermals & Cooling:**
  - Core 0: `+71.0°C`
  - Core 1: `+71.0°C`
  - GPU (Nouveau): `+68.0°C`
  - Fan Speed: `5702 RPM` (close to maximum ceiling of 6200 RPM)
- **Memory Consumption:**
  - Used: ~2.4 GiB / 3.6 GiB
  - Swap: ~23 MiB used of 15 GiB
  - Top consumers: QEMU (`agy.real`), Brave Browser renderers & GPU process, Hyprland.

---

## Things Tacitus Should Know

1. **CPU Instruction Set Ceiling (No AVX / No AVX2 / No SSE4.2):** The Intel Core 2 Duo P8600 caps out at SSE4.1. Binaries built with standard modern x86_64-v2 or x86_64-v3 requirements (e.g. AVX/AVX2 or SSE4.2) will crash with `Illegal instruction (core dumped)` unless translated.
2. **QEMU User Emulation Layer for Antigravity:** The Antigravity CLI binary (`agy.real`) requires SSE4.2/AES-NI and is executed via `qemu-x86_64 -cpu Westmere /home/markus/.local/bin/agy.real`. Do not invoke `agy.real` directly. Running with an AVX profile under QEMU pegs the Core 2 Duo CPU, hence the pinned `Westmere` profile.
3. **Storage Architecture is Btrfs Subvolumes (not ReiserFS):** Storage is formatted with Btrfs on `/dev/sda3` with subvolumes for root, home, snapshots, and pacman cache. 346 GiB is free.
4. **Thermals and Fan Saturation:** The cooling subsystem runs near its thermal limit (~71°C at ~5700 RPM under modest load). Long-running background compile jobs or unthrottled worker loops must be avoided or rate-limited.
5. **Memory Pressure:** With 3.6 GiB usable RAM, Brave plus QEMU consumes over 70% of physical memory. Heavy memory operations must rely on the 16GB swap partition.
6. **Missing Diagnostic Tools:** `smartctl` (`smartmontools`) is not currently installed; battery power metrics are not exposed via sysfs power_supply (only AC adapter status is reported).

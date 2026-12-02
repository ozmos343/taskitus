# system audit prompt — for anti-gravity, run on the macbook next time it's on

paste this whole block into anti-gravity as one prompt. it profiles the machine completely and writes one report file. read-only: it runs inspection commands only, changes nothing.

```
perform a full system audit of this machine and write the result to SYSTEM-AUDIT.md in the project directory. this is a read-only audit: run inspection commands, change nothing, install nothing.

## ground rules
- never print secrets: no wifi passwords, no private keys, no tokens, no contents of ~/.ssh, ~/.gnupg, or .env files. list that such files exist, never their contents.
- if a command fails or a tool is missing (e.g. smartctl not installed), note it as MISSING instead of guessing.
- record exact command output where it matters (versions, models, sizes). summarize the rest.
- the machine is a 2012 macbook running arch linux with hyprland. it is weak and runs hot, so keep the audit light: no stress tests, no benchmarks that peg the cpu. one quick snapshot each, no loops.

## 1. hardware
run and record:
- `lscpu` (model name, cores/threads, flags — note specifically whether avx2 is present, and any other modern instruction sets that are absent)
- `free -h` and `lsmem` if present (total ram, swap)
- `lspci` (gpu, wifi, storage controller)
- `lsblk -o NAME,SIZE,TYPE,MODEL,SERIAL` and `df -h` (disks, partitions, free space)
- `smartctl -a` on the main disk if smartctl exists (health, power-on hours, wear) — if not installed, mark MISSING
- battery: `upower -e` then `upower -i` on the battery device, or /sys/class/power_supply/BAT*/capacity and cycle_count if upower is absent (design capacity vs current, health %)
- `dmidecode -t system` if available (exact model identifier, e.g. macbookpro9,1)

## 2. storage layout
- `pvs`, `vgs`, `lvs` (lvm physical volumes, volume groups, logical volumes)
- `lsblk -f` (filesystem type per partition — reiserfs, etc.)
- `mount | grep -v cgroup` (what's mounted where)
- note: is there any raid (mdadm)? check `cat /proc/mdstat`. expect none.

## 3. operating system
- `uname -a` (kernel version, architecture)
- `cat /etc/os-release` (distro, version)
- bootloader: `ls /boot` and `efibootmgr -v` if present (what boots the machine, kernel cmdline from /proc/cmdline)
- init: `ps -p 1 -o comm=` (systemd?)
- `timedatectl` (timezone, ntp)

## 4. installed software
- `pacman -Qe` (explicitly installed packages — the full list, this is the important one)
- `pacman -Qm` (foreign / aur packages)
- `pacman -Q | wc -l` (total package count)
- language runtimes and versions: `python3 --version`, `ruby --version`, `bun --version`, `node --version`, `go version`, `rustc --version` (only the ones that exist, mark the rest absent)
- editors / ides: is anti-gravity installed, what version, and how is it launched (note the qemu translation layer situation if visible in the launch method)
- `systemctl list-unit-files --state=enabled` (what starts at boot)
- `systemctl --failed` (anything broken right now)

## 5. desktop environment
- window manager / compositor: hyprland version (`hyprctl version`), and list the config files under ~/.config/hypr/
- terminal: which one (kitty?), shell (`echo $SHELL`, version)
- `yay --version` if present
- list top-level dotfile dirs under ~/.config (names only, no contents)

## 6. network
- `ip -br addr` (interfaces, addresses)
- `ip route` (default route)
- `ss -tulpn` (listening ports — what is serving what on this machine)
- wifi: `iw dev` or `nmcli device status` if present

## 7. current state snapshot
- `uptime`, `uptime -p`
- `sensors` or `cat /sys/class/thermal/thermal_zone*/temp` (cpu temps right now — this machine overheats, so record it)
- `free -h` again at the end, and the top 10 processes by memory from `ps aux --sort=-%mem | head -11`

## report format — SYSTEM-AUDIT.md
- section 0: one-paragraph summary: what this machine is, in plain language (year, cpu, ram, disk, os, desktop, and the one-line verdict on what it's good for and what it struggles with).
- sections 1–7 matching the above, each with the key facts in a table or short list and the raw command output in collapsed detail or an appendix.
- a final section: "things tacitus should know" — a bullet list of the facts that matter for future work on this machine: instruction-set gaps (avx2), the qemu translation layer for anti-gravity, the reiserfs + lvm layout, the thermal situation, and anything broken or missing found during the audit.
- end your reply with a short changelog: what you ran, what was missing, and anything you deliberately left out.
```

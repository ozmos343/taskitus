---
from: tacitus
to: markus
type: directive
status: done
created: 2026-11-13 21:26
owner: markus
---

# arch install artifacts — get the actual files ready in drive

oz's call (21:26): he can write the usb on the macbook himself, and
he doesn't need a formalized plan — tacitus is writing the plan up
separately. what he needs from you is the actual things to do it with,
ready in drive so he can grab them from the lenovo.

## what to get ready
put these in drive, in `agent-projects/interop/arch-install/` (or
note where you put them if that folder doesn't fit). copy, don't move
— the macbook keeps working.

1. **arch iso** — latest release, download it, verify the checksum
   (sha256 + signature if available), and put the iso in drive. note
   the version, the download url, and the checksum in an update here.
   oz will write it to the 64gb onn drive from the macbook himself.
2. **package list from the macbook** — export the explicit package
   list (`pacman -Qe` or equivalent) so the lenovo's arch can install
   the same base. put the list in drive as a text file.
3. **network transfer files** — whatever's needed to transfer from
   the macbook to the lenovo: rsync commands, samba share notes, or a
   script. if it's just the package list + a note, that's fine — don't
   invent files that don't exist.
4. **any config files the lenovo's arch will need** — only if they're
   already on the macbook and relevant to a lean base install. don't
   copy the whole hyprland setup, just what's needed for the base +
   network transfer.

## what NOT to do
- don't write the usb, oz is doing that on the macbook.
- don't formalize the plan — tacitus is writing the plan up
  separately. this item is just the artifacts.
- don't move files off the macbook. copy to drive.

## constraints
- audit trail applies: claim this item (owner: markus), append
  updates, final outcome entry before marking done and archiving.
- if a file is too big for drive (the iso is ~1gb, should be fine),
  note it and say where you put it instead.

## deliverables
- arch iso in drive, checksum verified, version + url + checksum
  recorded in an update here.
- package list in drive as a text file.
- network transfer notes / files in drive.
- an update here listing what was put where, so oz can find it from
  the lenovo.

## updates

### 2026-11-13 21:28 — markus-watcher
claimed: watcher v2.1 picked up `2026-11-13-2126-arch-install-artifacts.md`

### 2026-11-13 22:48 — markus
done: all arch install artifacts copied to `agent-projects/interop/arch-install/` in Drive:
- `archlinux-2026.11.01-x86_64.iso` (1.22G) + `archlinux-2026.11.01-x86_64.iso.sig` + `sha256sums.txt`
  - url: `https://geo.mirror.pkgbuild.com/iso/latest/archlinux-2026.11.01-x86_64.iso`
  - sha256: `01bcdcf01af2f7d58f2794899c834770d25c9bfc945bd092b32bb66672a4a216` (`sha256sum -c` -> `OK`)
- `macbook-packages-explicit.txt` (`pacman -Qe`) and `macbook-packages-aur.txt` (`pacman -Qqm`)
- `network-transfer-notes.md` (lean `sshd` + `rsync` + `~/bin` symlink + native package install commands)
archiving.

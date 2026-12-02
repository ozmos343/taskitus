# archinstall exhaustive guide — lenovo v15 g4 abp

follow this in order, top to bottom, while you're in archinstall.
for each option: what it is, what the default is, what you should
pick for this lenovo, and what the alternatives are.

lenovo: v15 g4 abp, ryzen 5 5500u, 40gb ram, 1.82tb, 500gb
unallocated for arch (you shrunk 512000 mb), windows 10 dual-boot,
lean base, agent node. no desktop, no audio needed.

## 1. archinstall language

what it is: the language archinstall itself uses for its menus.
default: english.
pick: english. leave default.
alternatives: any other language if you prefer, but english is the
best documented.

## 2. locale

what it is: system language, encoding, and keyboard layout.
options:
- locale language: en_US.UTF-8 (default). pick this.
- locale encoding: utf-8 (default). pick this.
- keyboard layout: us (default). pick this, unless you use a
  different layout on the macbook. if you use us, leave default.
alternatives: en_GB.UTF-8 if you want uk english, or de_DE.UTF-8
if you want german (you studied german, but system in english is
simpler). keyboard: `us` is default, `de` if you have a german
keyboard, but you don't.

## 3. mirrors

what it is: which arch package mirrors to download from.
options:
- mirror region: united states (or your country). pick united
  states. if you're in new york right now, us is still correct.
- sort mirrors: by speed (default) or by country. pick by speed.
alternatives: if a mirror is slow, you can pick a specific mirror
later with reflector, but for install, us + by speed is fine.

## 4. disk configuration

what it is: how to partition the disk.
pick: manual partitioning. do not pick "use a best-effort default
partition layout" — that would wipe windows.

manual partitioning steps:
- select the disk: nvme0n1 (the 1.82tb drive). make sure it's the
  right disk, not the usb.
- you will see:
  - efi system partition, ~100-500mb, fat32, boot flag. this is
    windows' efi. mount at `/boot`, do NOT format it.
  - microsoft reserved partition, ~16mb. leave it alone.
  - windows c: partition, ntfs, ~1.3tb. leave it alone.
  - recovery partition, ~500mb-1gb. leave it alone.
  - unallocated space, 500gb. this is where arch goes.
- create a new partition in the unallocated space:
  - filesystem: btrfs. pick btrfs, not ext4. btrfs is what the
    macbook uses, and it gives you subvolumes and snapshots.
  - mountpoint: `/`. root.
  - size: use all 500gb.
  - subvolumes: archinstall will offer to create subvolumes.
    pick the default subvolume layout (@, @home, @var, etc.) or
    just a single `@` for root. for a lean node, a single root
    subvolume is fine. if you want the macbook-style layout,
    pick the default.
  - do NOT create a separate home partition. lean base, one root.
  - do NOT create a swap partition. see section 5 for swap.
- verify: efi at `/boot` (no format), root btrfs at `/` (format),
  nothing else touched.

alternatives:
- ext4 instead of btrfs: simpler, no subvolumes, but you lose
  snapshots. btrfs is better for this setup.
- luks encryption: you could encrypt the root partition, but then
  you'd need to enter a password on every boot. for an agent node
  that should boot unattended, don't encrypt. leave it unencrypted.
- separate home: not needed for a lean node.

## 5. swap

what it is: disk space used as extra ram when ram fills up.
options in archinstall:
- zram: compressed ram swap. default in newer archinstall, and
  good for 40gb ram — you likely won't swap at all, zram is a
  safety net.
- swap partition: a dedicated partition for swap. not needed,
  you already used the 500gb for root.
- swapfile: a file on the root partition used as swap. also
  possible, but zram is simpler.
- none: no swap at all. with 40gb ram, you could get away with
  this, but zram is safer.
pick: zram, if archinstall offers it. if it doesn't offer zram,
pick none. do NOT create a swap partition — you don't have space
allocated for it, and you don't need it.
alternatives: if you plan to hibernate arch (you don't — you
disabled hibernate on windows, and arch won't hibernate either),
you'd need swap equal to ram. don't hibernate, don't worry about it.

## 6. bootloader

what it is: the program that lets you choose between arch and
windows on boot.
options:
- grub: default, detects windows automatically, shows a menu.
  pick grub.
- systemd-boot: simpler, faster, but requires manual config to
  detect windows. works, but grub is easier for dual-boot.
- efistub: boots the kernel directly from efi, no bootloader menu.
  not recommended for dual-boot, you'd have to use the bios boot
  menu every time.
- limine: modern, lightweight, simple config, bios and uefi.
  good if you want clean and simple, but less documentation than
  grub, and windows detection is via chainloading.
- refind: uefi boot manager, graphical, auto-detects every os.
  good if you want a visual menu and automatic windows detection,
  but uefi-only.
pick: grub. leave default.
alternatives: systemd-boot if you want a cleaner setup and don't
mind editing the config to add windows. limine if you want modern
and simple. refind if you want graphical and automatic. grub is
the safe pick.

### 6a. unified kernel images (uki)

what it is: a single efi executable that contains the kernel,
initramfs, and command line, all in one signed file. it's a modern
way to boot, works with secure boot.
default: disabled.
pick: leave disabled. grub can boot a uki, but you don't need it
for dual-boot. it adds complexity for no benefit on a lean node.
alternatives: enable it if you want secure boot with signed ukis,
or if you're using systemd-boot and want a single signed image.
for grub + dual-boot, leave it off.

### 6b. plymouth

what it is: a boot splash screen, graphical animation while the
system boots, instead of text logs.
default: disabled.
pick: leave disabled. agent node, no desktop, you won't see it
anyway. it adds boot time and complexity, and you don't need a
pretty boot screen on a node you access via terminal or ssh.
alternatives: enable it if you want a graphical boot screen, but
you don't need it here.

### 6c. install to removable location

what it is: install grub to the removable media path
(`efi/boot/bootx64.efi`) instead of (or in addition to) the
standard efi path (`efi/grub/grubx64.efi`).
default: disabled.
pick: leave disabled. this is for usb drives you want to boot on
multiple machines, or for systems where the bios loses the efi
entry. the lenovo is a fixed internal drive, the bios will remember
the efi entry. you don't need it.
alternatives: enable it if you're installing to a usb drive, or
if the bios keeps losing the boot entry. for the internal nvme,
leave it off.

## 7. hostname

what it is: the name of the machine on the network.
default: archlinux.
pick: `flyusa-32`. that's the device name from windows, keep it
consistent. lowercase, no spaces.
alternatives: `lenovo-arch`, `oz-lenovo`, anything you want, but
`flyusa-32` matches the windows device name.

## 8. root password

what it is: password for the root user.
pick: set a root password. use a strong one, different from your
user password. you'll rarely log in as root directly, sudo is
better, but set one anyway.
alternatives: you can leave root locked and only use sudo, but
archinstall wants a root password. set one.

## 9. user account

what it is: your normal user.
- username: `oz`. lowercase.
- password: set one.
- sudo: yes, add oz to the wheel group and enable sudo. archinstall
  asks "should this user be a superuser?" — say yes.
- shell: bash (default). pick bash, unless you want zsh or fish.
  bash is the default, and it's what the macbook uses for scripts.
alternatives: zsh with oh-my-zsh is nicer interactively, but bash
is simpler for an agent node. stick with bash.

## 10. profile

what it is: a preset that installs a set of packages.
options:
- minimal: just the base system, no desktop, no extra tools.
  pick minimal. hyprland gets installed after, from the macbook's
  config (see the arch install plan section 3). minimal now,
  hyprland after.
- server: minimal + sshd and server tools. also reasonable, if
  you want ssh access. minimal + manually installing openssh is
  the same thing.
- desktop: installs a desktop environment (gnome, kde, etc.).
  do NOT pick desktop in archinstall — hyprland is installed
  after from the macbook, not via archinstall's desktop profile.
- xorg: just xorg, no desktop. also not needed.
pick: minimal.
alternatives: server if you want sshd enabled from the start.
minimal is fine, you can install openssh after.

## 11. audio

what it is: audio system.
options:
- no audio: pick this for now. pipewire gets installed with
  hyprland after (see the arch install plan section 3).
- pipewire: modern audio, default on most desktops.
- pulseaudio: older audio system.
pick: no audio for now. hyprland + pipewire come after, from the
macbook's config.
alternatives: pipewire now if you want audio in archinstall, but
you don't need it yet. install it with hyprland after.

## 12. kernel

what it is: the linux kernel.
options:
- linux: default, stable, current. pick linux.
- linux-lts: long-term support, older but more stable. good if
  you want maximum stability, but you lose newer hardware support.
  the ryzen 5500u is not that new, lts would work, but linux is
  fine.
- linux-zen: tuned for desktop responsiveness, not needed for a
  server/node.
- linux-hardened: security-hardened, can break things. not needed.
pick: linux. leave default.
alternatives: linux-lts if you want to be conservative. linux is
the right pick here.

## 13. network configuration

what it is: how the system manages network.
options:
- networkmanager: default, manages wifi and ethernet, has a cli
  (`nmcli`) and a tui (`nmtui`). pick networkmanager.
- systemd-networkd: lower-level, no wifi gui, harder to use.
- manual: you configure it yourself. don't do this.
- copy iso network config: copies the live environment's network
  config. this can work, but networkmanager is cleaner.
pick: networkmanager. leave default.
alternatives: none. networkmanager is the right tool.

## 14. timezone

what it is: system timezone.
pick: america/chicago. that's your home timezone (austin). the
lenovo is in new york right now (est), but home is chicago, and
the system will sync time via ntp anyway. if you want it to match
where you are right now, pick america/new_york, but chicago is
your home base.
alternatives: america/new_york if you want it to match your
current location. either works, ntp keeps the clock correct.

## 15. ntp (network time protocol)

what it is: syncs the clock over the internet.
default: enabled (systemd-timesyncd).
pick: enabled. leave default.
alternatives: disabled, but then your clock will drift. leave it on.

## 16. additional packages

what it is: extra packages to install during the install.
add these, space-separated:
```
base-devel git ntfs-3g rsync openssh gohu-font
```
- base-devel: build tools, needed for aur.
- git: version control, needed for cloning repos.
- ntfs-3g: lets arch mount the windows ntfs partition (for the
  shared ollama models, see the arch install plan section 7).
- rsync: for transferring files from the macbook.
- openssh: for ssh access, if you want it.
- gohu-font: the console font you wanted. this installs gohu for
  the tty console.
alternatives: you can install these after the install with pacman,
but adding them here saves a step. don't add the full hyprland
stack, don't add a desktop.

## 17. optional repositories

what it is: extra pacman repos.
- multilib: 32-bit libraries, needed for some games and wine.
  if you want to run 32-bit windows games via wine on arch, enable
  multilib. for an agent node, you don't need it. leave it disabled
  unless you know you need it.
pick: leave multilib disabled for now. you can enable it later if
you need it.

## 18. custom commands / post-install

archinstall may offer to run custom commands after install. you
don't need to add anything here. the post-install steps (wsl, cmder,
ollama, drive sync) are done in windows and in arch after reboot,
not in archinstall.

## 19. install

when you've gone through all the options, archinstall shows a
summary. check it:
- efi at `/boot`, no format. root btrfs at `/`, format. nothing
  else touched.
- bootloader grub. hostname flyusa-32. user oz, sudo yes.
- profile minimal. audio none. kernel linux. networkmanager.
- timezone america/chicago. ntp on.
- additional packages: base-devel git ntfs-3g rsync openssh
  gohu-font.

if the summary looks right, confirm and let it install. it will
download packages and install them. this takes a few minutes on
wifi.

when it's done, reboot. remove the usb when it says to. you should
get a grub menu with arch and windows. boot into arch first to
verify, then reboot into windows to verify windows still works.

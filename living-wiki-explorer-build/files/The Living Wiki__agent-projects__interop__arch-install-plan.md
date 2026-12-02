# arch install plan — lenovo v15 g4 abp, step by step

lenovo v15 g4 abp (82yy), model 83cr, device flyusa-32.
ryzen 5 5500u (6c/12t), 40gb ram (8 soldered + 32 sodimm), 1.82tb
storage (183gb used), radeon igpu 2gb. windows 10, domain-joined,
signed in as `.\oz`.

goal: keep windows 10 (games + fl studio) + dual-boot arch
500gb + wsl arch + ollama on both + antigravity on windows +
drive sync + cmder. lenovo as a local inference / agent node, light
background tasks, plus hyprland desktop mirrored from the macbook.
markus keeps the heavy / time-sensitive work.

markus is gathering the artifacts in drive (queue item
2026-11-13-2126-arch-install-artifacts.md): arch iso, package list
from the macbook, network transfer notes. oz writes the usb from the
macbook himself.

follow this top to bottom. each section has the steps, not just the
goal.

## 0. prep — get the files

1. on the macbook, grab the arch iso from drive (see the artifacts
   item). it will be in `agent-projects/interop/arch-install/`.
2. verify the checksum on the macbook:
   ```
   sha256sum archlinux-*.iso
   ```
   compare the output to the checksum file markus puts in drive.
   if they don't match, don't write it, tell markus.
3. find the onn drive device name. plug it in, then run:
   ```
   lsblk
   ```
   look for the 64gb drive, usually `/dev/sdb` or `/dev/sdc`. make
   sure it's the onn drive, not your main ssd. if you're not sure,
   unplug it, run `lsblk` again, plug it back in, run `lsblk` again,
   the one that appears is the usb.
4. write the iso to the usb from the macbook:
   ```
   sudo dd if=archlinux-*.iso of=/dev/sdX bs=4M status=progress oflag=sync
   ```
   replace `/dev/sdX` with the device from step 3, no partition
   number (so `/dev/sdb`, not `/dev/sdb1`). this wipes the usb.
   wait for it to finish, then run `sync` and unplug it.
5. on the lenovo, in windows: turn fast startup off.
   settings > system > power & sleep > additional power settings >
   choose what the power buttons do > change settings that are
   currently unavailable > uncheck "turn on fast startup".
6. check bitlocker. in windows, search "manage bitlocker", see if c:
   is encrypted. if it is, suspend it or write down the recovery key
   before you partition. don't partition with bitlocker locked.
7. check svm is enabled in bios. restart the lenovo, press f2 (or
   fn+f2) repeatedly during boot to enter bios. look for
   configuration > amd svm, or security > virtualization. if it's
   disabled, enable it, save and exit. svm is needed for wsl2.
   if you can't find it, boot into windows and run:
   ```
   systeminfo
   ```
   look for "hyper-v requirements: virtualization enabled in
   firmware: yes". if it says no, svm is off.
8. make sure drive sync is working on the lenovo, so you can grab
   the iso and package list from drive. open drive for desktop, check
   that `agent-projects/interop/arch-install/` is visible.

## 1. shrink c: in windows

1. on the lenovo, right-click start > disk management.
2. right-click c: > shrink volume.
3. in "enter the amount of space to shrink in mb", enter 512000 for
   500gb. oz shrunk 500gb, not 200-300gb — that's the arch partition,
   plus room for hyprland and experiments.
4. click shrink. leave the new space unallocated, don't format it.
   archinstall will use it.
5. close disk management. don't create a new partition in the
   unallocated space.

## 2. boot from usb, install arch

1. plug the onn drive into the lenovo, restart, press f12 (or fn+f12)
   repeatedly during boot to get the boot menu. select the usb drive.
2. at the arch live prompt, run:
   ```
   archinstall
   ```
3. in archinstall, choose:
   - language: english
   - mirrors: your region (or leave default)
   - disk configuration: manual partitioning
   - select the unallocated space you made in section 1.
   - create a btrfs partition for root, mount at `/`. no separate
     home partition for now.
   - existing efi partition: select it, mount at `/boot`, do NOT
     format it. this is critical — windows needs it. archinstall
     will ask "format?", say no.
   - bootloader: grub (or systemd-boot, either works, grub is the
     default).
   - hostname: `flyusa-32` (or whatever you want, keep it simple).
   - user: create user `oz`, set a password.
   - root password: set one.
   - profile: minimal. don't pick desktop in archinstall — hyprland
     gets installed after, from the macbook's config (see section 3).
     minimal now, hyprland after.
   - audio: no for now. pipewire gets installed with hyprland after
     (see section 3).
   - kernel: linux (default).
   - network: networkmanager, enable it.
   - timezone: america/chicago.
4. when archinstall asks for additional packages, add:
   `base-devel git ntfs-3g rsync openssh`
   these are the tools you need for the transfer and for mounting
   windows.
5. let archinstall finish, then reboot. remove the usb when it says
   to. you should get a grub menu with arch and windows. boot into
   arch first to verify it works, then reboot into windows to verify
   windows still works.

## 3. network transfer from the macbook

1. on the macbook, the package list is in drive (see the artifacts
   item). on the lenovo's arch, download it from drive, or copy it
   via samba.
2. to mount the macbook's samba share from arch:
   ```
   sudo mkdir -p /mnt/macbook
   sudo mount -t cifs //macbook-ip/music /mnt/macbook -o user=markus
   ```
   replace `macbook-ip` with the macbook's ip on your network, and
   `markus` with the macbook username if it's different. you'll be
   prompted for the password. samba is already on the macbook on
   139/445 for phone-to-laptop music, same share works here.
   if you don't know the macbook's ip, on the macbook run:
   ```
   ip addr
   ```
   look for the wlan0 or eth0 address.
3. install packages from the list. if the list is a text file with
   one package per line:
   ```
   sudo pacman -Syu
   sudo pacman -S --needed - < package-list.txt
   ```
   if it's the output of `pacman -Qe`, extract the package names
   first. this installs the base packages, then install hyprland
   from the macbook's config — hyprland, kitty, wayland tools,
   pipewire for audio, and the dotfiles. don't use archinstall's
   desktop profile for hyprland, install it after from the macbook.
4. copy over any dotfiles or configs you actually need, not the whole
   home directory. for hyprland, copy the hyprland config, kitty
   config, and waybar / wofi configs from the macbook. if you need a
   specific config, copy that file, don't rsync everything.

## 4. wsl arch on windows

1. on the lenovo, in windows, open powershell as admin. run:
   ```
   wsl --set-default-version 2
   ```
2. install archwsl. download it from github (archwsl), run the
   installer, or use the microsoft store version if it's there.
   after install, run:
   ```
   Arch.exe
   ```
   this opens the arch wsl terminal.
3. in the arch wsl terminal, run:
   ```
   pacman -Syu
   useradd -m -G wheel oz
   passwd oz
   pacman -S base-devel git
   ```
   this gives you a user and the build tools.
4. test it: in powershell, run:
   ```
   wsl -d Arch -e whoami
   ```
   it should print `root` or `oz` depending on the default user.

## 5. cmder + quake + arch task

1. download cmder from cmder.app, install it on windows. use the
   full version, not mini, so you get git and the tools.
2. open cmder, press win+alt+p to open settings.
3. go to general > quake style. set the quake hotkey to ctrl+` (or
   whatever you prefer, ctrl+` is the classic). check "quake style"
   and "minimize to tray" if you want it.
4. go to startup > tasks. click the + to add a new task. name it
   `arch`, and set the command to:
   ```
   wsl.exe -d Arch
   ```
5. save settings. press your quake hotkey — cmder should drop down
   from the top with an arch terminal. that's your dropdown arch
   terminal on windows, same as you had before.

## 6. ollama + antigravity + drive sync

1. ollama on windows: download from ollama.com, install it. it will
   run as a service.
2. ollama on arch: in the arch terminal (dual-boot or wsl), run:
   ```
   curl -fsSL https://ollama.com/install.sh | sh
   ```
   or install via pacman if it's in the repos:
   ```
   sudo pacman -S ollama
   ```
3. antigravity on windows: install it from the download you already
   have. it should run natively on the ryzen, no qemu wrapper needed
   like the macbook (core 2 duo, no avx). point it at the
   drive-synced agent-projects folder. set the gemini api key in
   antigravity settings, same key as the macbook.
4. drive sync on windows: open drive for desktop, settings > prefer
   stream (not mirror). stream means files are on-demand, you don't
   fill the 1.82tb with a full local copy. mirror would download
   everything.

## 7. windows-linux bridge — share the ollama models

the point: don't redownload models. arch can mount ntfs, windows
can't mount btrfs. so put the shared data on the windows side, on
ntfs, and have arch mount it.

1. on windows, the ollama models live at:
   ```
   c:\users\oz\.ollama\models
   ```
   leave them there. that's the shared location.
2. on arch (dual-boot), mount the windows c: drive:
   ```
   sudo mkdir -p /mnt/windows
   sudo mount -t ntfs-3g /dev/nvme0n1p3 /mnt/windows
   ```
   the device name `/dev/nvme0n1p3` is an example — your windows
   partition might be different. find it with:
   ```
   lsblk -f
   ```
   look for the ntfs partition that's ~1.5tb, that's c:. use that
   device name.
3. to mount it automatically on boot, add a line to `/etc/fstab`:
   ```
   /dev/nvme0n1p3 /mnt/windows ntfs-3g defaults,uid=1000,gid=1000,umask=022 0 0
   ```
   replace the device name and uid/gid with your oz user id (run
   `id oz` to check, usually 1000). test it with `sudo mount -a`.
4. set ollama to use the shared folder on arch. in your shell profile
   (`~/.bashrc` or `~/.zshrc`), add:
   ```
   export OLLAMA_MODELS=/mnt/windows/users/oz/.ollama/models
   ```
   then restart the shell or run `source ~/.bashrc`. verify with:
   ```
   echo $OLLAMA_MODELS
   ollama list
   ```
   `ollama list` should show the same models as on windows, without
   redownloading.
5. on windows, you don't need to change anything — ollama already
   uses `c:\users\oz\.ollama\models` by default. if you want to be
   explicit, set the env var in windows:
   - search "environment variables", edit system variables, add
     `OLLAMA_MODELS` = `c:\users\oz\.ollama\models`.
   - restart ollama after setting it.
6. for wsl arch, the bridge already exists. windows sees wsl files
   at `\\wsl$\arch\`, wsl sees windows files at `/mnt/c/`. in wsl
   arch, set:
   ```
   export OLLAMA_MODELS=/mnt/c/users/oz/.ollama/models
   ```
   same idea, no redownload. wsl's access to `/mnt/c/` is slower
   than native, but for inference (mostly reads) it's fine.
7. rules for sharing: only pull new models from one side at a time.
   don't have both ollamas writing to the same folder
   simultaneously. reads are fine, writes can collide. and only run
   one ollama server at a time if they're sharing the same models
   dir, or they'll fight over locks.
8. if the models grow big, you can split them to a separate ntfs
   data partition later. for now, use c:. if you do make a d: data
   partition, just change `OLLAMA_MODELS` to point at
   `d:\models` on windows and `/mnt/data/models` on arch.

## 8. what not to do

- don't format the efi partition. windows needs it.
- don't clone the macbook install subvolume by subvolume — base
  install + package list is the plan now, then hyprland from the
  macbook's config.
- don't install hyprland via archinstall's desktop profile — install
  it after from the macbook's config (see section 3).
- don't delete anything from drive. the interop copies are copies,
  the macbook originals stay.
- don't run both ollamas at once on the same models folder.

## status

- artifacts item is open with markus (2026-11-13-2126). iso,
  package list, and transfer notes are his to gather.
- oz writes the usb from the macbook (section 0, steps 3-4), then
  follows this plan on the lenovo, top to bottom.

# google drive local mount prompt — for anti-gravity, run on the macbook

paste this whole block into anti-gravity as one prompt. it sets up google drive as a local mount using rclone. most of it is automated; one step needs oz in the browser.

```
set up google drive as a locally mounted filesystem on this machine, using rclone. do the heavy lifting yourself; ask oz only for the steps that genuinely need him.

## ground rules
- this is a weak 2012 macbook running arch + hyprland. keep everything light: no gnome, no heavy sync daemons, no background indexing. rclone mount only.
- never print, paste, or save any credential, token, or secret to any file outside rclone's own config. the rclone config file (~/.config/rclone/rclone.conf) holds oauth tokens — never show its contents, never commit it anywhere, never paste it into chat.
- if a command fails or a tool is missing, note it and fix it or ask — don't guess.
- work step by step and report what you did at the end. if anything needs oz, say so plainly and stop there instead of working around it.

## 1. check what exists already
- `which rclone; rclone version` — is rclone installed?
- `rclone config show` — is there already a drive remote configured? if yes, use it and skip to step 3. if no, continue to step 2.
- `ls ~/drive ~/gdrive 2>/dev/null` — is there already a mount point?
- check available disk space with `df -h ~` — the vfs cache needs room; note how much is free.

## 2. install and configure rclone (only if not already set up)
- install rclone from the arch repos: `sudo pacman -S rclone` (use yay only if it's not in the repos).
- create a remote named `drive`:
  - run `rclone config` interactively, new remote, type `drive`, choose google drive.
  - when it asks for client id / client secret, leave both blank (use rclone's defaults).
  - choose full access scope (drive scope, option 1).
  - when it opens the oauth flow, it will print a url — give that url to oz and tell him to open it in brave and approve it. this is the one step oz has to do himself: you cannot click through google's consent screen for him. wait for him to paste back the verification code, or for the local redirect to complete.
  - when it asks "is this a team drive", answer no.
- verify the remote works: `rclone lsd drive:` should list his top-level folders (he should see RAG, and anything else at the root). if that fails, stop and report the error — do not proceed to mounting.

## 3. set up the mount
- create the mount point: `mkdir -p ~/drive`
- test the mount manually first:
  `rclone mount drive: ~/drive --vfs-cache-mode writes --daemon --log-file ~/.cache/rclone-mount.log`
- verify it: `ls ~/drive` should show his drive contents, and `df -h ~/drive` should show the mount. check the log file for errors.
- unmount the test with `fusermount -u ~/drive` before setting up the service.

## 4. make it persistent (auto-mount on login)
- write a systemd user service at ~/.config/systemd/user/rclone-drive.service:
  - description: google drive mount via rclone
  - after: network-online.target, want: network-online.target
  - execstart: rclone mount drive: %h/drive --vfs-cache-mode writes --log-file %h/.cache/rclone-mount.log
  - restart on failure, restartsec 10
- enable and start it: `systemctl --enable --user rclone-drive.service` then `systemctl --start --user rclone-drive.service`
- verify: `systemctl --status --user rclone-drive.service` should show active, and `ls ~/drive` should show his folders.
- also add it to hyprland's autostart as a backup? no — systemd user service is enough. do not add a second autostart that would double-mount.

## 5. make it reusable for the new laptop
- write a short setup script, ~/bin/setup-drive-mount.sh, that does steps 1–4 non-interactively except the oauth part (it should detect an existing remote and skip config, install rclone if missing, create the mount point, install the service, enable it). oz is getting a second laptop soon and will clone this install onto it — this script is the portable version of this setup.
- note in the script's comments that the oauth step must be done once per machine.

## 6. document what you did
- write DRIVE-MOUNT.md in the project directory:
  - the remote name, the mount point (~/drive), the cache mode, and the service name
  - how to check it's working (`ls ~/drive`, `systemctl --status --user rclone-drive.service`)
  - how to stop it (`systemctl --stop --user rclone-drive.service`, `fusermount -u ~/drive`)
  - how to read the log (`~/.cache/rclone-mount.log`)
  - the honest limitations: rclone mount is not a local disk — files stream on demand, some apps that need file locking or memory-mapping may behave oddly, and first access to a large file is slow on this machine. writes go through the vfs cache.
  - the path to his main project once mounted: ~/drive/RAG/The Living Wiki/
- end your reply with a short summary: what works now, what oz had to do himself, and anything that didn't work.
```

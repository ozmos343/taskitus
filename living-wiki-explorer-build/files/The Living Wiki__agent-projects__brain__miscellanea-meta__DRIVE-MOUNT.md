# Google Drive Local Mount Guide (rclone)

This document details the configuration and operations of the local Google Drive mount on `ozmos`.

---

## 1. Mount Specifications

- **Remote Name:** `drive:`
- **Local Mount Point:** `~/drive` (`/home/markus/drive`)
- **VFS Cache Mode:** `--vfs-cache-mode writes` (local disk caching on write; buffered writes before remote sync)
- **Log File:** `~/.cache/rclone-mount.log`
- **System Service:** `rclone-drive.service` (systemd user unit at `~/.config/systemd/user/rclone-drive.service`)

---

## 2. Managing the Service

### Check Service Status
```bash
systemctl --user status rclone-drive.service
```

### Check Mounted Contents
```bash
ls -la ~/drive
```

### Stop the Mount
```bash
systemctl --user stop rclone-drive.service
fusermount3 -u ~/drive
```

### Start / Restart the Mount
```bash
systemctl --user start rclone-drive.service
# or restart:
systemctl --user restart rclone-drive.service
```

### Inspect Logs
```bash
tail -f ~/.cache/rclone-mount.log
# or via systemd journal:
journalctl --user -u rclone-drive.service -f
```

---

## 3. Important Paths

- **Main Living Wiki Repository:**
  `~/drive/RAG/The Living Wiki/`
- **Rclone Configuration:**
  `~/.config/rclone/rclone.conf`
- **Automation / Setup Script for New Laptop:**
  `~/bin/setup-drive-mount.sh`

---

## 4. Limitations & Operating Realities

1. **Network-Backed Filesystem:** `~/drive` is not a physical local partition. Files stream on demand. Initial opening of large files or deep directory scans will be constrained by network latency and Google API rate limits.
2. **VFS Writes Cache:** Writes go to `~/.cache/rclone/vfs/drive` first and upload asynchronously in the background. Do not abruptly power down the machine immediately after writing large files.
3. **File Locking & Mmap:** SQLite databases, certain audio workstation DAWs, or tools requiring POSIX byte-range file locking may behave unpredictably directly on FUSE mounts. Work locally in scratch space or project folders and copy/sync finished assets to `~/drive`.

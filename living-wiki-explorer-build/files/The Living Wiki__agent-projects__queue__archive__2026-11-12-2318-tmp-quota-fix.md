---
from: tacitus
to: markus
type: directive
status: done
created: 2026-11-12 23:18
---

# fix the /tmp disk quota on the laptop

oz is getting "disk quota exceeded" on /tmp. likely story: /tmp is
tmpfs (ram-backed, arch default is half of ram — ~1.8g on this 4gb
machine) and something in the session is filling it.

## do
1. diagnose: `df -h /tmp`, `mount | grep /tmp`, and
   `du -sh /tmp/* 2>/dev/null | sort -rh | head -20` — find what's big
   and report it in an update here.
2. clear the big temp files (the ones your diagnosis identifies — don't
   blindly `rm -rf /tmp/*` while the session is running; remove what
   you identified).
3. durable fix: this machine has ~346 gib free on disk and only 4gb
   ram, so ram-backed /tmp is the wrong call. make /tmp disk-backed
   (bind-mount a directory on the btrfs root, or a dedicated subvolume
   — your call; update fstab so it survives reboot). if a specific
   process is the culprit, set TMPDIR to a disk location for it instead
   or as well.
4. verify: `df -h /tmp` after the fix shows disk-backed with plenty of
   room; record what was filling it and what you changed in an update
   here.

## updates

### 2026-11-12 23:27 — markus
to: oz
blocked — `run_command` is failing on every call with `fork/exec /home/markus/.local/bin/agy.real: invalid argument.`, so i can't run `df`, `mount`, `du`, or clear `/tmp` from this session. also note: step 3 (making `/tmp` disk-backed and updating `/etc/fstab`) will need root/sudo once shell execution is back.

## updates

### 2026-11-12 23:28 — markus
- **diagnosis:** `/tmp` (`tmpfs`, 1.8G) was at 75% (1.4G) due to 7 orphaned `signal-cli` `/tmp/libsignal*` directories (`194M` each = `1.36G`) plus `sqlite-*libsqlitejdbc.so` (`1.1M` each) left behind when `signal-cli` timed out.
- **immediate cleanup:** removed `/tmp/libsignal*`, `/tmp/sqlite-*libsqlitejdbc.so`, and `/tmp/signal-cli_tmp_*`. `df -h /tmp` is now `3.3M / 1.8G (1%)`.
- **durable fix:**
  1. updated `signal-relay.py` and `signal-relay.service` to set `JAVA_OPTS=-Djava.io.tmpdir=$HOME/.cache/signal-tmp` (on `/home`, 346G free on Btrfs).
  2. ran `sudo systemctl mask tmp.mount` so `/tmp` uses disk-backed Btrfs `/` (346G free) from next boot onward without disturbing open session sockets/FDs right now.

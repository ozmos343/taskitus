# network transfer notes — macbook to lenovo

lean notes for transferring files from the macbook to the lenovo once arch is booted (and on the same lan).

## 1. enable ssh on macbook (if not already running)
```bash
sudo systemctl enable --now sshd
ip -br addr show   # note the macbook's lan ip (e.g. 192.168.1.x)
```

## 2. pull files from macbook -> lenovo via rsync (run on lenovo)
```bash
# miscellanea (scripts, prompts, logs)
rsync -avP markus@<macbook-ip>:~/miscellanea/ ~/miscellanea/

# recreate ~/bin symlinks to ~/miscellanea/bin/
mkdir -p ~/bin
for f in ~/miscellanea/bin/*; do
  ln -sf "$f" ~/bin/"$(basename "$f")"
done

# systemd user units (if not copying from drive/agent-projects/interop/systemd/)
mkdir -p ~/.config/systemd/user
rsync -avP markus@<macbook-ip>:~/.config/systemd/user/*.{service,timer} ~/.config/systemd/user/
```

## 3. install macbook explicit packages on lenovo (optional)
```bash
# native repo packages (filter out aur packages first)
comm -23 <(awk '{print $1}' macbook-packages-explicit.txt | sort) <(sort macbook-packages-aur.txt) > native-pkgs.txt
sudo pacman -S --needed - < native-pkgs.txt
```

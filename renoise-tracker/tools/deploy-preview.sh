#!/usr/bin/env bash
# trackist dev preview deploy (oz, Dec 11 2026).
# rsyncs the staged site + preview shim to the cloudzy box,
# restarts the preview service, curl-verifies the og card.
# no deploy quota, seconds. see docs/preview-environment.md.
set -euo pipefail
cd "$(dirname "$0")/.."
SSH=(ssh -i /home/hatch/.ssh/id_ed25519 -o IdentitiesOnly=yes
     -o StrictHostKeyChecking=accept-new -o ProxyCommand=none -p 22
     tacitus@cloud.casuconsulto.click)
STAGE="$(mktemp -d)/dist"; mkdir -p "$STAGE"
cp index.html player.html style.css fonts.css themes.css vercel.json \
   chiptunes.json demo.xrns BUILD_VERSION.txt build-info.json \
   manifest.webmanifest manifest-player.webmanifest "$STAGE/"
cp -r assets fonts js chiptunes api "$STAGE/"
"${SSH[@]}" 'mkdir -p /srv/preview/trackist/dist'
rsync -az --delete -e "ssh -i /home/hatch/.ssh/id_ed25519 -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ProxyCommand=none -p 22" \
  "$STAGE/" tacitus@cloud.casuconsulto.click:/srv/preview/trackist/dist/
rsync -az -e "ssh -i /home/hatch/.ssh/id_ed25519 -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ProxyCommand=none -p 22" \
  tools/preview-server.py tacitus@cloud.casuconsulto.click:/srv/preview/trackist/
# unit carries both prefixes: canonical /trackist on
# preview.casuconsulto.click, legacy /preview/trackist on cloud,
# plus the root-shaped per-project vhost
# trackist.preview.casuconsulto.click (wildcard dns, dec 11 2026).
"${SSH[@]}" 'sudo tee /etc/systemd/system/preview-trackist.service >/dev/null <<UNIT
[Unit]
Description=trackist dev preview (cloudzy preview environment)
After=network.target
[Service]
User=tacitus
WorkingDirectory=/srv/preview/trackist
ExecStart=/usr/bin/python3 /srv/preview/trackist/preview-server.py --root /srv/preview/trackist/dist --port 8010 --prefix /trackist --prefix /preview/trackist --host-prefix trackist.preview.casuconsulto.click=
Restart=on-failure
[Install]
WantedBy=multi-user.target
UNIT
sudo systemctl daemon-reload
sudo systemctl enable --now preview-trackist
sudo systemctl restart preview-trackist'
URL=https://preview.casuconsulto.click/trackist
for i in 1 2 3 4 5; do
  curl -sf "$URL/player/carter-dead-feelings" -o /tmp/trackist-preview-check.html && break
  sleep 2
done
grep -q 'dead feelings — carter · trackist player' /tmp/trackist-preview-check.html
curl -sf https://cloud.casuconsulto.click/preview/trackist/player/carter-dead-feelings \
  -o /tmp/trackist-preview-legacy-check.html
grep -q 'dead feelings — carter · trackist player' /tmp/trackist-preview-legacy-check.html
VHOST=https://trackist.preview.casuconsulto.click
for i in 1 2 3 4 5; do
  curl -sf "$VHOST/player/carter-dead-feelings" -o /tmp/trackist-preview-vhost-check.html && break
  sleep 2
done
grep -q 'dead feelings — carter · trackist player' /tmp/trackist-preview-vhost-check.html
grep -q '<base href="/">' /tmp/trackist-preview-vhost-check.html
echo "preview live: $URL/player/carter-dead-feelings"
echo "preview vhost live: $VHOST/player/carter-dead-feelings"

#!/usr/bin/env bash
# Hub deploy guard (Nov 30, 2026, fourth time this bit us): the hub
# deploy set is the contract — any dir the hub serves must be in the
# copy, or the live site silently loses those routes. This script
# aborts instead of deploying a partial set. Use it for EVERY
# projects-hub deploy; do not hand-roll the cp list.
set -euo pipefail
SRC="$HOME/workspace/vercel-apps/projects-hub"
# Dec 11, 2026: /tmp is a 512M tmpfs and filled to 0 free (chrome
# profiles), which killed a hub deploy mid-copy. Stage under
# ~/workspace instead — same contract, no tmpfs ceiling.
TMP="$HOME/workspace/deploy-tmp/projects-hub"
REQUIRED="index.html assets how-i-use-ai infra hardchats api cad-pems bidipoqo socials iop privacy .vercel vercel.json"

missing=()
for item in $REQUIRED; do
  [ -e "$SRC/$item" ] || missing+=("$item")
done
if [ "${#missing[@]}" -gt 0 ]; then
  echo "ABORT: missing from source: ${missing[*]}" >&2
  exit 1
fi
rm -rf "$TMP" && mkdir -p "$TMP"
for item in $REQUIRED; do
  cp -r "$SRC/$item" "$TMP/"
done
echo "deploy set OK: $(ls "$TMP" | tr '\n' ' ')"
cd "$TMP"
"$HOME/workspace/vercel-cli/node_modules/.bin/vercel" deploy --prod --yes --scope ozmos
sleep 5
for path in /hardchats/ /api/bouncer/outbox /cad-pems/ /bidipoqo/ /socials/ /iop/ /privacy/ /api/iop/state /; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://casuconsulto.click$path")
  echo "https://casuconsulto.click$path -> $code"
done

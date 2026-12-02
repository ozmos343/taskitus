# ozmos-343 — local port source (re-materialized 2026-11-25)

Live site: https://343.casuconsulto.click/ (Vercel project `ozmos-343`;
no `.vercel/` linkage exists locally yet — link before any redeploy).

## Provenance

- `engine.js`, `index.html`, `style.css`: downloaded 2026-11-25 from the
  Google Drive original, `agent-projects/NEWPC`
  (folder id `1qqxdM-dlcdSgWgLio48OJ6CU74GUQhWQ`), via `hatch_gws_cli`.
- `manifest.json`: same Drive file, but the Drive CLI re-serializes JSON
  responses and stamps its own `retrieved_at`, so this copy is NOT the
  raw Drive bytes — its image list, stats, and totals are identical to
  both the Drive original and the deployed copy (see below).
- The deployed copies were also fetched from https://343.casuconsulto.click/
  the same day for comparison. The 271 images were NOT downloaded;
  only the manifests/listings were compared.

## Verification (2026-11-25)

- `engine.js` — byte-identical to the Drive original and to the deployed
  copy. md5 `35580acfbbff630c9fb6c229dabbc4fe`, 115,114 bytes.
- `index.html` — byte-identical, all three copies.
  md5 `29f5452058bf39916ddae99723fee0ba`, 24,275 bytes.
- `style.css` — byte-identical, all three copies.
  md5 `38862b43ed09e02dc3d7f381549f5e86`, 21,913 bytes.
- `manifest.json` — 271 images in all copies; image lists identical
  (same order, same per-image bytes/dimensions/orientation), stats
  identical (169 portrait / 74 square / 28 landscape). The Drive file
  on disk is 65,424 bytes vs 51,445 deployed — formatting plus the
  `retrieved_at` timestamp (deployed copy: 2026-11-23T01:24:50-06:00,
  i.e. regenerated at deploy time from the same image set).
- Drive `NEWPC/images/` folder listing: 271 files, filename set exactly
  equals the manifest filenames. Local
  `~/workspace/instagram/glitchart-archive/images/` holds the same
  271 filenames.
- Live spot check: first manifest image
  `images/2016-01-01_17844664561077112.jpg` returns 200, 66,234 bytes
  (matches the manifest `bytes` field). `engine.js` fetches
  `manifest.json` at runtime.

## Note

There is no `images/` directory here on purpose. A redeploy from this
directory would need the image library (271 files) plus a Vercel link.

# Trackist

Browser tracker + player. Live: https://trackist.casuconsulto.click/
(player: https://trackist.casuconsulto.click/player)

## Permanent song URLs

Every library/demo song has a stable id (`chiptunes.json` ids like
`xm-138`, plus `demo-xrns`) that links directly to it in both modes:

- player: `/player/xm-138`
- editor: `/xm-138`

Canonical and share URLs are the pretty paths (like la.playa):
`/player/:id` for the player, root `/:id` for the editor.
`/tracker/xm-138` is alternative inbound and canonicalizes to
`/xm-138`. The root `/:id` rewrite in `vercel.json` is constrained
to library id shapes (`mod-`/`xm-`/`s3m-`/`it-`/`spc-` + digits,
`demo-xrns`) plus the reserved `p-`/`proj-` namespace, so it
cannot swallow assets, `/player`, or manifests. The
`/player/:id` + `/tracker/:id` rewrites were curl-verified live
returning 200 under `rootDirectory=dist`; the root rewrite needs
the same curl check after deploy. Legacy inbound
`?song=xm-138`, `#xm-138` and `#song=xm-138` still resolve and
canonicalize in place to the pretty path. Local/user/new songs are
device-local and have no permanent URL.

Reserved namespace: `p-<id>` / `proj-<id>` are reserved for future
server-side project storage (projects people made, stored beyond
IndexedDB/local — e.g. on EC2). Those will resolve through the same
URLs, so today's links do not break when that lands. No backend yet;
reserved ids currently report "not found" gracefully.

Per-song OpenGraph cards are not possible from the static index;
`document.title` updates with the loaded song instead.

## Shuffle / repeat (player)

Context is the explorer filter pill (DEMO = six demos, ALL = library
+ demo.xrns, format pill = that format, USER = user files), narrowed
by search. Repeat off plays through the context then stops; repeat
all wraps; repeat one loops the song (same as tracker LOOP: SONG,
which repeat replaces in player mode). Shuffle picks random from the
context, never the current song when alternatives exist; shuffle +
repeat off plays each context song once, shuffle + repeat all is
endless. Preferences persist in localStorage.

Editor and player install as two home-screen icons: `index.html`
links `manifest.webmanifest` (Trackist, start `/`, editor icon);
generated `player.html` links `manifest-player.webmanifest`
(Trackist Player, start `/player`, player icon + og card).
Regenerate with `node tools/make-player-html.js` after any
index.html change (body must stay identical; tests assert it) and
`python3 tools/make-player-assets.py` for og/icons. Deploy staging
must include `player.html`, both manifests, and `assets/` — never
hand-copy `index.html` over `player.html`.

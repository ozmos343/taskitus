# Trackist

Browser tracker + player. Live: https://trackist.casuconsulto.click/
(player: https://trackist.casuconsulto.click/player)

## Permanent song URLs

Every library/demo song has a stable id (`chiptunes.json` ids like
`xm-138`, plus `demo-xrns`) that links directly to it in both modes:

- player: `/player?song=xm-138`
- editor: `/?song=xm-138`

Pretty inbound paths `/player/xm-138` and `/tracker/xm-138` are
parsed by the app and rewritten in `vercel.json`, but canonical and
share URLs use the query form: the `/player` rewrite 404'd live
under `rootDirectory=dist` (a static `player.html` copy is what
serves `/player`), so query links are the form guaranteed to work
on static hosting. If a deploy curl-verifies the rewrites, canonical
URLs can flip to pretty paths without breaking query links.

`#xm-138` and `#song=xm-138` also resolve. Local/user/new songs are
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

# Trackist

Browser tracker + player. Live: https://trackist.casuconsulto.click/
(player: https://trackist.casuconsulto.click/player)

## Permanent song URLs

Every library/demo song links directly in both modes. The
canonical id is the la.playa-pattern short id: deterministic
8-character base62 from SHA-256 of the semantic `chiptunes.json`
id (first 6 bytes mod 62^8, zero-padded), precomputed in
`js/short-ids.js` by `tools/gen-short-ids.py` (849 ids incl.
`demo-xrns`, uniqueness asserted):

- player: `/player/AUJwv9Mo` (dead feelings, semantic `xm-138`)
- editor: `/AUJwv9Mo`

Aliases resolve and canonicalize to the short form: semantic
`/player/xm-138`, `/xm-138`, `/tracker/xm-138`; artist-title slug
`/player/carter-dead-feelings`, `/carter-dead-feelings` (slug
collisions and single-word titles get the semantic id as suffix);
legacy `?song=`, `#xm-138`, `#song=xm-138`. Share/clipboard URLs
are always the short canonical. The root `/:id` rewrite in
`vercel.json` is constrained to 8-char short ids and hyphenated
lowercase ids, so it cannot swallow assets, `/player`, or
manifests. Local/user/new songs are device-local and have no
permanent URL.

Reserved namespace: `p-<id>` / `proj-<id>` are reserved for future
server-side project storage (projects people made, stored beyond
IndexedDB/local — e.g. on EC2). Those will resolve through the same
URLs, so today's links do not break when that lands. No backend yet;
reserved ids currently report "not found" gracefully.

Per-song OpenGraph cards are server-rendered by the Vercel
function `api/song.js`: rewrites route `/player/:id`, `/:id`
and `/tracker/:id` (short, slug and semantic aliases) to it,
and it serves the app html with lowercase
`<title> — <artist> · trackist player/editor` plus a
description built from available `chiptunes.json` metadata
(format, channels, patterns, instruments, size, game, sanitized
message excerpt; emails/urls stripped). `og:url` is always the
canonical short; unknown/reserved ids serve the generic card.
Metadata is distilled into `api/song-data.json` by
`tools/gen-song-og-data.py` (regenerate after chiptunes or
short-id changes). Deploy staging: project rootDirectory is
`dist`, so copy the whole `api/` dir into `dist/api/` alongside
the site files, `vercel.json` in both `dist/` and deploy root.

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
links `manifest.webmanifest` (trackist, start `/`, editor icon);
generated `player.html` links `manifest-player.webmanifest`
(trackist player, start `/player`, player icon + og card).
Regenerate with `node tools/make-player-html.js` after any
index.html change (body must stay identical; tests assert it) and
`python3 tools/make-player-assets.py` for og/icons. Deploy staging
must include `player.html`, both manifests, and `assets/` — never
hand-copy `index.html` over `player.html`.

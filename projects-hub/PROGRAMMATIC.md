# the programmatic hub — design

status: design, dec 11, 2026. seed extracted (`registry-seed.json`),
renderer not built. open decisions at the bottom need oz's call.
this file is the draft source for the hub chapter of the operators
manual (docs.casuconsulto.click/projects/hub/); when the manual
chapter lands, it links here rather than forking the text.

## why

the hub page carries its content twice, hand-edited: the `HUB_DATA`
store in the inline script and the pre-rendered html that mirrors
it. every new project or repo means editing both copies, bumping
three hardcoded counts, and redeploying.

evidence, dec 2026: the dec 10 parity fix (14 card repo links, 3 new
cards, 10 github rows) was stale within a day — 7 new repos and the
docs site landed dec 11, none of them on the hub. the hand-edited
model cannot survive the deploy pace, and the two-copy sync is where
the markup bugs breed (dec 11: rows nested inside tcpbot's row,
cards nested inside muse-dash, an empty-state wrapper lost — all
from hand edits to baked html).

standing rule (oz, dec 11, 2026): programmatic-first is the
practice. content is populated programmatically from a registry /
database / api and rendered on demand, presenting as static
endpoints where the no-js rule applies. static redeployment happens
only when absolutely necessary, and even then it is treated with
suspicion: name why the programmatic route doesn't work, and what
would remove the exception. granular commits and proper
documentation are the other two legs of the same rule.

## shape

```
registry ──┐
           ├──> renderer (serverless fn) ──> /            html
github api ┘        │                        /index.json  json twin
                    │                        /index.txt   txt twin
                    └──> last-good snapshot (fallback on error)
```

### registry

one record per project, carrying the editorial fields cards need:

```json
{
  "id": "laplaya",
  "title": "la.playa",
  "categories": ["music"],
  "status": "Live — open it and use it",
  "tone": "green",
  "summary": "...",
  "details": ["...", "..."],
  "tags": ["live app", "1,460 tracks"],
  "link":  { "label": "Open la.playa", "url": "https://tunes.casuconsulto.click" },
  "repo":  { "label": "Source on GitHub", "url": "https://github.com/ozmos343/player" },
  "featured": false,
  "sort": 28,
  "visible": true
}
```

plus `categories`, `stats`, and `now` (the "right now" rows) as
registry records of their own. `registry-seed.json` is the current
page lifted verbatim (31 projects, 21 with repo links) — the seed,
whatever home the registry lands in.

adding a project = adding a record. no git commit, no deploy, no
count bump: counts are computed.

### renderer

a serverless function renders the page per request from registry +
computed data, presenting as a static page: real url, readable with
javascript off (the dec 10 refinement — dynamic content presenting
as static endpoints). json and txt twins like the docs site, so
dumb clients and other projects can consume the same data.

it should consume ssr-kit, the existing ssr core, rather than grow
a second renderer. the docs site already proves the pattern
(server-rendered, dumb-client friendly, twins). coordination, not
forking: route registration, where the registry table lives, and
write auth are ssr-kit's contract to define.

edge cache with a short ttl + stale-while-revalidate: fast for
visitors, registry edits visible within the ttl, database not
hammered.

### github section, computed

not registry data — derived at request time (cached):

```
public repos (github api)
  minus repos linked from cards (registry repo fields)
  minus exclusions (ozmos-343 superseded by 343-engine;
                    ozmos343 is the profile readme, not a project)
  = github section rows
```

private repos never appear — the api listing is public-only, which
dec 11 proved matters (6 of 7 new repos were private). a new public
repo shows up on its own. name, language, and description come from
the api; an optional registry override table covers empty or wrong
descriptions without hand-editing rows.

### counts, stats, meta

computed from the registry and the repo list. the `__PROJECTS__`
placeholder becomes the real number at render time everywhere —
stats row, meta/og/twitter descriptions, count line. the 27→30→31
hand-edits stop existing.

### what stays static

assets (fonts, css, js, og-image) as files; the page shell (hero,
toolbar, filter chips) in the template. `HUB_DATA` and the
pre-rendered html both go away. the flip-card second reading reads
the same data the renderer embedded (or the json twin). the
theme/palette/font selector stays an easter egg behind the
mini-glitch, per the standing rule — the renderer changes nothing
about the hub's face.

### failure mode

server-rendered fails when the data source is down; committed files
don't. that tradeoff was named dec 10 and it's still real.
mitigation: on registry/api error the function serves the last-good
rendered snapshot, refreshed on each successful render. a database
outage degrades to yesterday's page, not a blank one. the snapshot
is generated, never hand-edited — it is a cache with a file's
manners, not a second source of truth.

## migration

1. seed the registry from `registry-seed.json`. (done: extraction
   script + validated seed, dec 11.)
2. renderer behind a preview path, rendering from the seed.
3. diff preview against the live page — structural (cards, rows,
   counts, links) and visual (browser check). the hand-updated
   page is the diff target; parity is the bar.
4. cut over `/` to the renderer; json/txt twins live.
5. delete `HUB_DATA` + pre-rendered html; keep the fallback
   snapshot mechanism.
6. github section switches to computed; verify against the
   hand-maintained rows, then delete those too.

each step is its own granular commit. the renderer ships with its
test suite in the repo (standing rule, dec 11): seed round-trip,
computed-section exclusions, count derivation, fallback-on-error,
twin parity. verification claims cite the suite.

## documentation

this file is the design record. when the renderer lands:
- the operators manual hub chapter (docs.casuconsulto.click/projects/hub/)
  gets the operational version: where the registry lives, how to add
  a project, how the fallback behaves, how to read the twins.
- docstrings on the renderer's public surfaces, in the language's
  convention; non-obvious whys commented (cache ttl, exclusion list,
  snapshot refresh).
- the standing rule itself is recorded in AGENTS.md (dec 11, 2026)
  and belongs in the manual's doctrine chapter when that exists.

## open decisions (oz's call)

1. **registry home**: the shared database (dec 11 direction;
   cads-api/tasks-api suggest the layer exists) vs a json file in a
   repo read at request time. recommendation: database — edits
   without commits is the point; the seed file is the migration
   input either way, and a periodic registry export back to git
   keeps history without making git the write path.
2. **who writes entries**: tacitus, on oz's word, straight into the
   registry — vs a small admin surface oz can poke himself.
   recommendation: tacitus-writes first (zero new ui), admin
   surface only if oz finds himself wanting it.
3. **ssr-kit sequencing**: wait for ssr-kit's contract (route
   registration, registry table, write auth) vs build the hub
   function standalone and converge later. recommendation:
   coordinate first — one renderer is the whole point of ssr-kit —
   but the seed + preview renderer (steps 1–3) don't block on it,
   since the preview can render from the seed file.

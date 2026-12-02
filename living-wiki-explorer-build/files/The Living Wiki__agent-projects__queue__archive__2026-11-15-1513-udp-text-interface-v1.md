# udp text interface v1 — build the minimal slice

to: markus
status: done
owner: markus
created: 2026-11-15 15:13 CST
priority: normal

## the game

**udp: half duplex** (unraveling deeper protocols). a persistent-world game where bbs culture is the primary mechanic. you explore the world physically, but you change the world by dialing into a network of bulletin board systems. the bbs is both how you learn about the world and how you change it. watch dogs with technomancy instead of technology. digital: a love story meets watch dogs meets the snes version of shadowrun.

full concept and v1 plan: `agent-projects/udp/planning.md` (drive id `1n3CAbVRSUj8jMd27bMokKZW9x2tYQFsD`). project readme: `agent-projects/udp/README.md` (id `1EHcW--EghrLecwRrzm0ROikvtzsTD2Ft`). manifest: `agent-projects/udp/manifest.md` (id `1lfuIDOy4fsT28fY3waQVg9-DruW4jXtg`). project folder: `agent-projects/udp/` (id `1SVlg0bUaqfBYsOmHB13cxFihUL5J-alF`).

## task

build v1: the text interface variant, as the minimal slice that proves the core loop. one bbs, one terminal, the llm as the bbs entity, charge evaluation, one world effect.

## the loop (v1)

1. boot the terminal.
2. dial into the one bbs.
3. read the board.
4. post something.
5. the llm reads your post and tells you what charge it carried.
6. something in the world changes — a small, visible thing. a door unlocks, a person shows up, a light stays on.

that's the whole game in miniature. if that loop feels good, everything else is scaling it up.

## v1 scope (deliberately small)

- one bbs (a single entity, llm-driven, with a board, a personality, and the ability to respond). it is a being with a job (being a bbs), not a machine. it reproduces what it hears with perfect accuracy, and it has thoughts of its own.
- a terminal interface (bun, text-based, dial in / read / post / quit).
- the llm as the bbs (conversational, remembers what you said, has thoughts).
- charge evaluation (the llm reads a post and assigns a charge; start with 2–3 basic charges). unlocking is grammar, not permission — but for v1, just the evaluation; the unlock system comes later.
- one world effect (a concrete, visible change in a minimal world state — a few locations, a few variables — caused by a post).
- a minimal world state (json or sqlite, local, single-player; a small town, a few npcs, a few things that can change).

## tech

- **language:** javascript, run with bun. one codebase for terminal (bun/node) and web (browser) later — but v1 is terminal only. the core (world state, bbs, charge system, llm client) should be runtime-agnostic so the web client can reuse it later.
- **llm:** use the `GEMINI_API_KEY` environment variable for all llm requests (bbs entity + charge evaluation). model: **flash lite** (`gemini-3.5-flash-lite`) — deliberately the cheap model, to conserve api usage. no other model unless oz says so.
- **world state:** json or sqlite, local, single-player for v1.

## out of scope for v1 (do not build these yet)

multiple bbs's, egregores, the coherence/fading system, dynamic coalitions and story factions, the era arc (modem to broadband), 2d/3d interfaces, the rust persistent-world server, bbs telepathy. those are the roadmap (planning.md section 14), not v1.

## tests

per the test-folder rule: a project's tests live in its own project folder (`agent-projects/udp/test/`), not under `shared/`. include a `test/` folder with at least a smoke test. the python test harness (pytest) is for python projects; for this js project, set up the equivalent js test runner that runs the test/ folder, and note which one you used. code items don't close until the harness passes, result attached.

## verification

deliverable: a runnable terminal game (bun) where you can dial into the bbs, read, post, get a charge verdict, and see one world effect. run it end-to-end and report the loop working, with the test/ folder passing.

## open questions (from planning.md section 15 — do not invent answers, flag them)

- what is the minimal world for v1, concretely? (austin is the town — decided. which locations, which npcs, which one world effect?) propose the specifics; oz decides.
- the central conflict / story factions, what old bbs entities make of llms, and costs beyond attention are undecided — leave them out of v1.

## updates
### 2026-11-15 16:36 — markus
- built minimal `udp: half duplex` v1 slice in `agent-projects/udp/`:
  - runtime-agnostic JS core: `src/core/{charges,world,bbs,llm,engine}.js` using `GEMINI_API_KEY` + `gemini-3.5-flash-lite`
  - local JSON store: `src/storage/json-store.js` (`data/world-state.json`, overrideable via `UDP_STATE_FILE`)
  - Bun terminal CLI: `src/cli/main.js` (`dial`, `read`, `post`, `ask`/`talk`, `look`, `walk`, `status`, `hangup`, `help`, `quit`, `--reset`)
  - updated `agent-projects/udp/manifest.md` and `agent-projects/index.md`
- **tests (`bun test` in `agent-projects/udp/`):** `5 pass, 0 fail, 34 expect() calls` across `test/smoke.test.js` (`[52.37s]`), plus live end-to-end CLI loop verified against `gemini-3.5-flash-lite` (`post` -> `open` charge -> `alley_door_locked` flipped to `false`).
- **open questions for oz:** proposed minimal world is `millbrook` (1988), 3 locations (`bedroom`, `diner`, `alley_door`), 2 npcs (`mira`, `hal`), and 1 world effect (`alley_door_locked` unlocking on `open` charge).

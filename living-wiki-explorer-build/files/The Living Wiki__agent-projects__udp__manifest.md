# manifest — agent-projects/udp

- **reads:** `agent-projects/udp/planning.md`, `agent-projects/udp/README.md`, `GEMINI_API_KEY` (`gemini-3.5-flash-lite` via Gemini REST API), local world state (`data/world-state.json`)
- **writes:** `agent-projects/udp/` (source, tests, `data/world-state.json`), `[for oz]` via the queue when it has something to report (not a game function — the project itself does not message oz)
- **provides:** the udp game — a persistent-world bbs technomancy game. v1: a text-interface (interactive fiction) terminal game in javascript (`bun run src/cli/main.js`), runtime-agnostic `src/core/`, one bbs (`the switchboard`), llm-driven charge evaluation (`open`, `beacon`, `echo`, `none`), and one world effect (`alley_door_locked`). later: 2d and 3d interfaces, multiple bbs's, egregores, coherence, factions, the modem-to-broadband era arc, bbs telepathy.
- **needs:** `bun` (1.4.4+) runtime, `GEMINI_API_KEY` env var (`gemini-3.5-flash-lite`), a terminal, local JSON world-state store (`data/world-state.json` for v1; a rust server later for the persistent world)
- **tests:** `bun test` in `agent-projects/udp/` (runs `test/smoke.test.js`)

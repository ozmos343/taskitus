# manifest — agent-projects/paradox-engine

- **reads:** `agent-projects/paradox-engine/state.json`, `GEMINI_API_KEY` (`gemini-3.5-flash-lite` via Gemini REST API), `sandbox/` `state_out.json` / `output.html` / `output.txt`
- **writes:** `agent-projects/paradox-engine/state.json`, `state.md`, `transcript.md`, `game-log.jsonl`, `observer.html`, `systems/vNNN_<name>/`, `sandbox/` scratch run files
- **provides:** Paradox Engine v2 (Genesis) — foreground terminal LLM game engine (`paradox_engine.py`), sandboxed Python/HTML runner (`sandbox/runner.py`), versioned system archiving, live auto-refreshing `observer.html`
- **needs:** Python 3.10+ stdlib, `GEMINI_API_KEY` env var (`gemini-3.5-flash-lite`), a terminal
- **tests:** `~/bin/run-tests paradox-engine` (runs `agent-projects/paradox-engine/test/`)

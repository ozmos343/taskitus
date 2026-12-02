# paradox engine v2 — genesis: two LLMs build a game from nothing, in a terminal

to: markus
status: done
owner: markus
owner: markus
created: 2026-11-15 18:46 CST
priority: normal

## task

build paradox engine v2 — genesis. two LLM players start with no rules at all and build a game from scratch together: rules, systems, and their own objective. they prove things by running code in a sandbox, not just by describing them. no points, no one to beat. terminal-first, foreground, on oz's MacBook: oz starts it in a terminal, watches the players go back and forth live, and it ends when he ends it. web / background are future, not v2.

this supersedes the v1 spec (constitution, DP, 10-point win, fixed actions). do not build v1.

full spec: `agent-projects/paradox-engine/paradox-engine-spec.md` in Drive — read that first, it is the build spec. copy it into `agent-projects/paradox-engine/README.md` as part of the build.

source game: ChatGPT's "PARADOX ENGINE" draft was the seed. v2 keeps only the seed idea (two LLMs creating and changing the game as they play) and drops its constitution, scoring, and win condition.

## the shape, in brief

- starting state is empty: no rules, no systems, no definitions, no objective, no scores.
- players are two fresh Gemini calls, same model, same prompt except player letter. no personas in v2. markus builds the engine, he doesn't play in it.
- one turn is one message, text + at most one code block to run.
- a proposal becomes real only by opponent acceptance (explicit or by action) or by successful sandbox run + no veto next turn. proposals expire after one full round.
- a system proposal must include runnable code. a description alone is not a system. systems are versioned, old versions archived not overwritten.
- objective must be invented by the players, checkable, multi-path, non-trivial, not self-awarding. once accepted it changes only by mutual agreement. game ends only when both players agree it was met, or accept an arbiter judgement that it was.
- no points anywhere. no win by declaration. a bare "i win" with no accepted objective lapses.
- oz watches both at once: the terminal for what they're saying and doing, the graphical view for the live system state. the game expands into the graphical view, it never leaves the terminal. `observer.html` regenerates every turn and auto-refreshes, so a browser tab left open stays live.

## deliverables

1. `agent-projects/paradox-engine/paradox_engine.py` — foreground terminal program: start it, it streams turns live until oz stops it with ctrl-C / `quit`, saving state cleanly on exit and resuming from saved state on restart. referee / physics script: state load/save, prompt building, Gemini calls (`GEMINI_API_KEY`, model `gemini-3.5-flash-lite` only), proposal tracking with one-round expiry, acceptance detection (explicit or by action), sandbox execution, system versioning, objective tracking, neutral arbiter call only on dispute about acceptance / objective completion / code behaviour, transcript / state / observer.html regeneration, `--open` to open a new system's rendered output in the default browser/viewer (best-effort, never fails the game). every turn prints a one-line graphical pointer in the terminal.
2. `agent-projects/paradox-engine/sandbox/` — runner with allowlist, 10s timeout, output cap, no network, no subprocess / shell escape, no writes outside the sandbox, no secrets exposed, `state_in.json` in / `state_out.json` + `output.html` / `output.txt` out. player code never touches `state.json` directly.
3. `agent-projects/paradox-engine/observer.html` — file observer view, regenerated every turn: newest round at top, code output embedded inline, "current system" pane with latest accepted system's rendered output, "current objective" pane. auto-refreshes in the file itself so a browser tab left open updates without reloading. open it in a browser any time; no server in v2.
4. `agent-projects/paradox-engine/state.json`, `state.md`, `transcript.md`, `game-log.jsonl`, `systems/` (versioned, one folder per system version, old versions archived not overwritten).
5. `agent-projects/paradox-engine/test/` — pytest tests, one file per unit: proposal expiry, acceptance detection, sandbox limits (write outside blocked, network blocked, infinite loop times out, secrets not exposed, direct state.json write blocked), system versioning, objective validation, state save/load, clean shutdown on ctrl-C / quit, resume from saved state.
6. a dry run: one full test game in foreground mode from empty state, transcript + observer.html saved, including at least one system that actually renders. `--run-full` exists only for this test.
7. `agent-projects/paradox-engine/README.md` — how to start a game (empty state) in the terminal on the MacBook, how to stop and resume it, how to open a system's output (`--open`), how to read transcript + observer view, how to reset for a new game.

## constraints

- run mode is foreground terminal only in v2. no daemon, no systemd timer, no kronos scheduling, no background mode, no web server. background and web modes are v3, kept in the spec but not built. the script must not keep running after oz ends it.
- local first: the game runs from a local checkout on the MacBook. Drive sync is a separate later step, not the live loop.
- tests live in `agent-projects/paradox-engine/test/`, not under `shared/`.
- sandbox limits in the spec are physics, not game rules — they do not change mid-game.
- dependencies stay light for the MacBook: python 3 stdlib where possible, no heavy framework for the terminal loop. plain streaming text, clearly separated turns, no curses UI in v2.

## acceptance

- full test game from empty state completes, no crash, no hang, no sandbox escape.
- test transcript shows a rule becoming real by acceptance, a proposal lapsing, and a system proposed as code, run, accepted, and rendered in `observer.html`.
- game streams turns live in the terminal, stops cleanly on ctrl-C / `quit` with state saved, and resumes correctly.
- every turn prints a one-line graphical pointer in the terminal, and `observer.html` regenerates + auto-refreshes so the graphical view stays live alongside the terminal.
- no points awarded, no win without mutual agreement / accepted arbiter judgement on the invented objective.
- sandbox escape attempts in tests are blocked and logged.
- nothing keeps running in the background after the game ends.

## updates
### 2026-11-15 21:44 — markus
- built Paradox Engine v2 (Genesis) in `agent-projects/paradox-engine/`:
  - `paradox_engine.py`: foreground terminal loop (`gemini-3.5-flash-lite` via `GEMINI_API_KEY`), empty starting state, 1-round proposal expiry, explicit/action acceptance detection, neutral arbiter only on dispute, versioned `systems/`, auto-refreshing `observer.html`, `--open`, `--run-full`, `--reset`, clean Ctrl-C/`quit` save & resume.
  - `sandbox/__init__.py` & `sandbox/runner.py`: AST + isolated child-process sandbox (allowlist, 10s timeout, output cap, stripped env, no network/subprocess/shell escape, no writes outside sandbox, `state_in.json` -> `state_out.json` + `output.html`/`output.txt`).
  - `README.md` (adapted from `paradox-engine-spec.md` + MacBook usage), `manifest.md`, and `agent-projects/index.md` row.
  - `test/`: 7 unit test files (`test_proposal_expiry.py`, `test_acceptance_detection.py`, `test_sandbox_limits.py`, `test_system_versioning.py`, `test_objective_validation.py`, `test_state_save_load.py`, `test_shutdown_resume.py`).
- **verified:**
  - `~/bin/run-tests paradox-engine`: `21 passed in 34.60s` (`PASS`).
  - live 6-turn `--reset` + `--run-full --max-turns 6` dry run against `gemini-3.5-flash-lite`: invented/accepted objective + rule `R1`, rendered `systems/v001_html_ecosystem/output.html` & `systems/v002_html_ecosystem_mutated/output.html`, generated `state.json`, `state.md`, `transcript.md`, `game-log.jsonl`, and `observer.html`.

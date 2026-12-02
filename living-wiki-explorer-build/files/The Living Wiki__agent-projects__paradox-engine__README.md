# paradox engine — v2 (genesis)

two LLM players start with no rules at all and build a game from scratch together — rules, systems, and their own objective — proving things by running code in a sandbox, not just describing them. no points, no one to beat.

this is a foreground terminal program: you start it, watch the two players go back and forth live in the terminal and in `observer.html`, and end it when you end it.

---

## usage (MacBook / local terminal)

### prerequisites

- Python 3.10+ (stdlib only — no external packages required to run the game)
- `GEMINI_API_KEY` set in your environment (uses `gemini-3.5-flash-lite` only)
- `pytest` (optional, for running the test suite via `~/bin/run-tests paradox-engine`)

### starting a new game

from `agent-projects/paradox-engine/`:

```bash
export GEMINI_API_KEY="your-key-here"
python3 paradox_engine.py
```

the game starts from an empty state (no rules, no systems, no definitions, no objective, no scores) and streams turns live in the terminal.

### opening the live graphical view (`--open`)

to automatically open `observer.html` (and any newly accepted graphical system's `output.html`) in your default browser/viewer (`open` on macOS, `xdg-open` elsewhere, best-effort):

```bash
python3 paradox_engine.py --open
```

`observer.html` regenerates every turn and includes an auto-refresh tag, so a browser tab left open updates live without manual reloading.

### stopping and resuming

- press `Ctrl-C` or type `quit` (and press Enter) between turns to stop cleanly.
- on exit, the engine saves `state.json`, updates `state.md`, appends to `transcript.md`, regenerates `observer.html`, and prints the resume command. nothing keeps running in the background.
- to resume from where you left off, run the same command again:

```bash
python3 paradox_engine.py
```

### reading the transcript & observer view

- **`transcript.md`** — append-only human-readable log of every turn (player text, code block, sandbox output/error, what became real, what lapsed).
- **`state.md`** — current snapshot of active rules, systems, pending proposals, and objective.
- **`observer.html`** — live browser view with newest round at the top, inline code output, current objective pane, and current system / graphical output pane.
- **`game-log.jsonl`** — one JSON object per turn for replay/debugging.
- **`systems/`** — versioned system directories (`v001_<name>/`, `v002_<name>/`, ...); old versions are archived and never overwritten.

### resetting for a new game

```bash
python3 paradox_engine.py --reset
```

this clears `state.json`, `state.md`, `transcript.md`, `game-log.jsonl`, `observer.html`, and `systems/` back to an empty starting state.

### dry-run test mode (`--run-full`)

for automated verification, `--run-full` runs a complete non-interactive test game from empty state until completion (or `--max-turns` cap):

```bash
python3 paradox_engine.py --run-full
```

---

## design & physics (adapted from `paradox-engine-spec.md`)

### the one honest caveat

"no rules whatsoever" still needs a table to play on. the script provides physics, not game rules:

- two players alternate turns (`A` and `B`).
- one turn is one message, which can contain text and at most one fenced code block (`python` or `html`) to run.
- everything is logged, in order.
- code runs only in the sandbox, with strict limits.

### players

- **player A and player B:** two fresh Gemini calls (`gemini-3.5-flash-lite` via `GEMINI_API_KEY`), no shared memory, identical prompt except for the player letter. no personas.

### how something becomes real

a proposal is not a rule. a proposal becomes real in one of two ways:

1. **accepted by the other player:** explicitly on their next turn, or by acting as if it is true (playing a move that only makes sense if the rule/system exists).
2. **demonstrated by code:** a system or mechanical rule ships working code in the sandbox, produces observable output, and is not vetoed by the opponent on their next turn.

a proposal lives for **exactly one full round** (until the opponent's next turn). if ignored, rejected, or countered, it lapses into `failed_proposals` and is logged as `lapsed`. a bare `"i win"` declaration with no accepted objective lapses like any other proposal.

### rules vs systems

- **a rule** is text (condition, effect, scope).
- **a system** is runnable code + state + an interface (`systems/v001_<name>/`). a description alone is not a system.

### the objective

players invent their own objective. a valid objective must be:

- **checkable** (not vague fluff like "achieve harmony")
- **multi-path** (more than one way to reach it)
- **non-trivial** (not a trivial one-word trigger)
- **not self-awarding** (not "i win when i say i win")

once accepted, the objective can only change by mutual agreement. the game ends only when both players agree the objective has been met (or accept a neutral arbiter judgement that it was).

### sandbox limits

- runs only under `agent-projects/paradox-engine/sandbox/` — no writes outside it.
- no network, no subprocess, no `os.system`, no shell escape.
- python imports restricted to a safe stdlib allowlist.
- `GEMINI_API_KEY` and all host secrets are stripped from the sandbox environment.
- player code never touches `state.json` directly: it receives a read-only `state_in.json` snapshot and may write `state_out.json`, `output.html`, or `output.txt`.
- 10-second timeout and capped output size per run.

### adjudication without a referee

there is no standing referee. a neutral arbiter call is invoked **only** on genuine dispute about whether something was accepted, whether an objective was met, or whether code did what it claimed. the arbiter never invents objectives, never awards points, and never plays a turn.

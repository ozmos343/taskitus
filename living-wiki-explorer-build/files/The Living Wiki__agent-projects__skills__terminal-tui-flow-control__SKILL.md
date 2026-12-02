---
name: terminal-tui-flow-control
description: Design responsive terminal interfaces that prevent blocking during async network streaming and support ESC interruption.
source sessions: 2026-11-08 ay-guy development
---
## when to use
Use when building terminal CLI tools, TUIs, or command prompts that invoke external network APIs or streaming LLMs while maintaining interactive keystroke responsiveness.

## procedure
1. Separate terminal rendering from network transport: never let synchronous network calls block the readline or raw terminal event loop.
2. Anchor static input and status bars to fixed coordinate rows (e.g. bottom screen) using ANSI cursor save/restore or dedicated alternate screens.
3. Hook `ESC` (ASCII 27) and `SIGINT` (Ctrl+C) as dedicated abort triggers that call `AbortController.abort()` on ongoing streaming requests without crashing the TUI process.
4. Provide immediate visual feedback ("Contacting...", token ticker) to distinguish normal network latency from an unhandled socket hang.

## gotchas
- On weak CPUs, excessive repainting of full terminal screens causes visible flicker; only redraw updated lines.
- Handle terminal resize signals (`SIGWINCH`) to recalculate wrapped line counts.

## example
From `ay-guy`: implemented an anchored bottom input bar with live turn/token counters, and bound ESC key interception to abort inflight Gemini Flash requests.

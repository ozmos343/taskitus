# ay-guy — project index

lightweight terminal-based ai assistant / tui client wrapping the gemini flash api.

## status
active

## files
- `spec.md` — original project specification and architecture outline.
- `package.json` — node.js project definitions and script runners.
- `src/` — typescript sources for tui interface, api streaming, and input handling.
- `dist/` — compiled javascript output.
- `SESSION-LOG.md` — operational log of development turns and decisions.

## key decisions
- targeted node.js over bun due to legacy cpu compatibility.
- anchored input prompt to bottom of terminal with active token/model status.

## last updated
2026-11-12

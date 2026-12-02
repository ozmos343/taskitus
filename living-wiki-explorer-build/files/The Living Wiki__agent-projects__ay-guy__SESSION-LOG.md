# Session Log: ay-guy

*Note: Initial entries reconstructed retroactively from session history `c30a36a9` and `c30f1b25` on 2026-11-12.*

## [RECONSTRUCTED] 2026-11-08T16:26:00-06:00 — Project Scoping & Node/Bun Runtime Decision
- **action:** Reviewed `spec.md` for `ay-guy` (AI CLI assistant / TUI client). Evaluated whether to run under Bun or Node.js on Core 2 Duo.
- **changed:** `package.json`, environment setup.
- **why:** Bun had compilation/glibc or instruction frictions on the vintage machine, prompting fallback to Node.js.
- **result:** Standardized on Node.js / TypeScript.

## [RECONSTRUCTED] 2026-11-08T17:18:00-06:00 — Gemini API Integration & TUI Layout
- **action:** Implemented Gemini API call handling with `gemini-3.8-flash` and `gemini-3.5-flash-lite`, static bottom input bar, and status line.
- **changed:** `src/`, `package.json`.
- **why:** Needed clear display of errors, responsive input loop, and visual indicator of token/context usage.
- **result:** Handled ESC cancellation during API requests and set up prompt anchoring.

## [RECONSTRUCTED] 2026-11-08T21:52:00-06:00 — Packaging and Environment Configuration
- **action:** Extracted config to `.env.example`, configured `.gitignore`, and initialized git repository.
- **changed:** `.env.example`, `.gitignore`, `git init`.
- **why:** Prepared repository for version control and clean deployment without leaking API keys.
- **result:** Clean repo state with build script `npm run build` targeting `dist/`.

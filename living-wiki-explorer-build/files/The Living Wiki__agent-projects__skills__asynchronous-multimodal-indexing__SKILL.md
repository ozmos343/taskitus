---
name: asynchronous-multimodal-indexing
description: Decouple user-triggered screenshot or media capture hotkeys from heavy OCR and semantic embedding pipelines via asynchronous workers.
source sessions: 2026-11-09 hypr-harness screenshot-indexer
---
## when to use
Use when building desktop operating harnesses or productivity tools where instantaneous user interaction (taking a screenshot, capturing a frame) must not stutter or freeze the compositor.

## procedure
1. Split the interaction: keybind executes a minimal non-blocking snapshot capture (e.g. `grim` or `slurp`) writing raw bytes directly to a temporary buffer or file.
2. Return immediately to the user (and write to clipboard) so the desktop UI experiences zero latency.
3. Enqueue the file path into an asynchronous worker daemon or background task queue (or sqlite job table).
4. Have the daemon run OCR, Gemini multimodal summarization, and metadata indexing off the critical path, emitting a desktop notification only on completion or query.

## gotchas
- Purge or prune temporary screenshot buffers to avoid filling `/tmp` or swap on low-storage systems.
- Deduplicate identical image hashes before dispatching multimodal API calls.

## example
From `hypr-harness`: `screenshot-indexer` immediately copies raw captures to clipboard via `wl-copy`, then asynchronously triggers semantic summarization and SQLite indexing in the background.

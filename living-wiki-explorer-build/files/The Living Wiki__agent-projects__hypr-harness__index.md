# hypr-harness — project index

intelligent zero-latency system operator bar, quake-style dropdown console, and voice-controlled ai dispatch for hyprland.

## status
active

## files
- `agent.ts` — core agent logic and gemini api interaction.
- `cli.ts` — command line interface and entry point.
- `quake_console.ts` — dropdown terminal interface with readline navigation.
- `executor.ts` — shell command execution and output streaming.
- `vad_record.ts` & `voice.ts` — voice activity detection and audio capture.
- `install.sh` — installation script to link binaries and set up keybinds.
- `screenshot-indexer/` — companion daemon for zero-latency screenshot ingestion, OCR, and semantic indexing.
- `SESSION-LOG.md` — development history and turn reconstruction log.

## key decisions
- dual interface: floating spotlight launcher (`Super+Space`) and dropdown Quake console (`Super+\``).
- implemented voice activity detection (vad) to stop recording on silence.

## last updated
2026-11-12

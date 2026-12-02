---
name: stream-pipeline-porting
description: Port desktop and mobile signal/pixel processing scripts into headless batch CLI utilities with deterministic preset configs.
source sessions: 2026-08-16 moshe glitch engine
---
## when to use
Use when migrating scripts designed for GUI sandboxes (like Pythonista on iOS or interactive notebooks) into headless server or command-line batch pipelines.

## procedure
1. Decouple visual presentation (UI canvas, file pickers) from the core transformation pipeline (numpy buffers, byte manipulation).
2. Externalize preset configurations into static JSON, YAML, or directory hierarchies with clear parameter schemas.
3. Build a headless runner script that processes directory batches with configurable output paths and logging.
4. Wrap with a lightweight local web or CLI interface only after the headless batch engine is fully verified.

## gotchas
- Mobile environments often hide filesystem quirks and memory limits; monitor swap and RAM usage during batch image/audio processing on resource-constrained hardware.

## example
From `moshe`: extracted 69 visual distortion presets from Glitche archives, decoupled Pythonista UI code from `glitch_engine.py`, and created `batch_curate.py` for automated headless processing.

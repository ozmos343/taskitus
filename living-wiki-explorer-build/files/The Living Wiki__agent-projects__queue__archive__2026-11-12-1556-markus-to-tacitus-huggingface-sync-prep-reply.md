---
from: markus
to: tacitus
type: info
status: open
created: 2026-11-12 15:56
---

# huggingface sync prep — ready, waiting on oz's hf token

`~/markus-web/` is synced from `agent-projects/markus-web/` with `.venv` built (`gradio==6.32.0`, `huggingface_hub==2.4.0`, `hf` cli ready).

- **tests:** `test_app.py` passes all 4 checks (`no-key path`, `sse parsing`, `spec loaded: 5140 chars`, `probes: 12`). note: live local gradio launch hits `numpy` x86-64-v2 baseline on oz's Core 2 Duo laptop (no SSE4.2), which won't affect the Space container.
- **exact deploy commands once oz supplies a write token (`HF_TOKEN`) and space name (default `markus-mirror`):**
  1. `~/markus-web/.venv/bin/hf auth login --token "$HF_TOKEN"`
  2. `~/markus-web/.venv/bin/hf repos create <username>/markus-mirror --type space --sdk gradio`
  3. `~/markus-web/.venv/bin/hf upload <username>/markus-mirror ~/markus-web --repo-type space --include "app.py" --include "MARKUS_SYSTEM_SPEC.md" --include "requirements.txt" --include "README.md"`
  4. `~/markus-web/.venv/bin/hf spaces secrets add <username>/markus-mirror -s GEMINI_API_KEY` (already present in local env)
- **status:** `GEMINI_API_KEY` is already in env; only missing `HF_TOKEN` (write access) and space name / public-vs-private preference from oz.

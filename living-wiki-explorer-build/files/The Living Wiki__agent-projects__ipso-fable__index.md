# ipso-fable — project index

karpathy-style llm-compiled personal wiki ("stop retrieving, start compiling") with notion bidirectional synchronization.

## status
active / foundational corpus

## files
- `GEMINI.md` — operating manual and structural rules for the compiled knowledge layers.
- `pull_from_notion.py` — script to ingest exported notion blocks and databases into `raw/`.
- `sync_hierarchy.py` — recursive tree synchronizer mapping local markdown files to notion.
- `flatten_and_dedupe.py` — sanitization script resolving redundant or duplicated export artifacts.
- `segregate_media.py` — media asset splitter separating images, audio, and documents.
- `raw/` & `wiki/` — source documents and synthesized conceptual knowledge layers.
- `SESSION-LOG.md` — reconstructed development and synchronization history.

## key decisions
- adopted "stop retrieving, start compiling" paradigm for knowledge accumulation.
- segregated raw source artifacts from compiled semantic wiki pages.

## last updated
2026-11-12

# Session Log: ipso-fable

*Note: Initial entries reconstructed retroactively from legacy session chats in `~/.gemini/tmp/ipso-fable/chats/` on 2026-11-12.*

## [RECONSTRUCTED] 2026-06-01T08:00:00-05:00 — LLM Wiki Compiler & Notion Ingestion Architecture
- **action:** Established Karpathy-style compiled LLM wiki ("Stop Retrieving, Start Compiling") bridging local Markdown notes with Notion database.
- **changed:** `GEMINI.md`, `pull_from_notion.py`, `sync_hierarchy.py`, `flatten_and_dedupe.py`, `segregate_media.py`.
- **why:** User needed automated pipeline to ingest Notion raw dumps, segregate images/audio, compile conceptual interlinks, and sync back to Notion.
- **result:** Built Python pipeline with local caching, MD deduplication, and hierarchical syncing via Notion API.

## [RECONSTRUCTED] 2026-06-16T17:30:00-05:00 — PDF Extraction & Media Processing
- **action:** Added PDF download, conversion, and text extraction scripts to ingest external research documents into `raw/`.
- **changed:** `download_pdfs.py`, `convert_pdfs.py`, `sync_manifest.json`.
- **why:** Expand raw source corpus with research literature without manual copy-pasting.
- **result:** Automated ingestion flow supporting research corpus expansion.

---
name: compiled-wiki-pipeline
description: Build a two-stage knowledge pipeline separating immutable raw sources from compiled, synthesized conceptual markdown pages.
source sessions: 2026-06-01 ipso-fable
---
## when to use
Use when managing large personal knowledge bases, multi-document research, or continuous RAG corpora where raw retrieval produces hallucinations or token waste.

## procedure
1. Split storage into two strict layers: `raw/` for immutable source logs/documents and `wiki/` for synthesized conceptual pages.
2. Direct all new external information into `raw/` first; never write raw thoughts directly into compiled conceptual categories.
3. Periodically compile raw records: extract recurring motifs, formalize hypotheses, and link related entities across domain boundaries.
4. Maintain folder-level `index.md` files acting as deterministic semantic routers so agents read indexes first rather than traversing the full corpus.

## gotchas
- Do not let compiled pages become dumping grounds for unstructured notes; enforce one concept/motif per page.
- Ensure external sync scripts (e.g. to Notion or Drive) use manifest tracking to avoid endless overwrites.

## example
From `ipso-fable`: implemented the Karpathy-style "Stop Retrieving, Start Compiling" wiki architecture with dedicated scripts to ingest Notion exports and segregate raw assets from compiled wiki trees.

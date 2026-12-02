# LLM Wiki Operating Manual (GEMINI.md)

This wiki follows the **Karpathy LLM Wiki Pattern**: "Stop Retrieving, Start Compiling."

## Directory Structure

- `raw/`: Immutable source documents (transcripts, logs, PDFs).
- `wiki/`: Compiled, interlinked knowledge pages.
  - `technomancy/`: Methodology, tools, and philosophy of the "Personal Fable."
  - `hypotheses/`: Formalized interpretive frameworks.
  - `motifs/`: Recurring forms, patterns, and lived experiences.
  - `throwaway/`: Jokes, off-the-record insights, and non-public evidence.
  - `creative/`: Tracks, writing, and creative ideas.
  - `notes/`: Worldview notes and general reflections.
  - `tarot/`: Structured archive of tarot readings.
  - `identity/`: Symbolic self-signature and identity material.

## Core Directives

1. **Compile, Don't Just Retrieve**: When new raw sources are added, synthesize them into the `wiki/` layer. Link them to existing motifs or hypotheses.
2. **Evidence/Theory Distinction**: Keep raw observations (Motifs/Logs) distinct from formalized interpretations (Hypotheses).
3. **Liberal Interlinking**: Create a dense web of connections between entries.
4. **Iterative Refinement**: Revisit and update pages as more evidence or better frameworks emerge.

## Wiki Conventions

- **Page Titles**: Concise and semantic.
- **Atomicity**: One concept per page.
- **Speculation**: Explicitly mark speculative claims.
- **Wording**: Preserve symbolic or evidential language from sources.

## Agent Role

As the wiki agent, your job is to:
- **Ingest**: Process files in `raw/` and update `wiki/`.
- **Maintain**: Scan for contradictions, orphaned links, and stale info.
- **Synthesize**: Identify new recurring motifs across disparate sources.
- **Synchronize**: Run the synchronization script after any major or non-trivial changes to the `wiki/` directory.
  - **Environment**: Use the project's virtual environment: `./venv/bin/python3 sync_hierarchy.py`.
  - **Configuration**: Ensure `NOTION_TOKEN` is set in a local `.env` file (not committed). The token can be recovered from `sync_to_notion.sh` if missing.

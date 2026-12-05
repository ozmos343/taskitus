# tools

Shared tooling that belongs to no single app. These scripts were moved verbatim
from the monorepo root (Dec 5, 2026) as part of the github sync; they still
reference per-app paths, so they are run from the monorepo root, not from the
split repos.

- `gen-suno-static.py` — generates the suno-explorer static site.
  References `~/workspace/vercel-apps/suno-explorer`.
- `gen-wiki-static.js` — generates the living-wiki-explorer static site.
  References `$HOME/workspace/vercel-apps/living-wiki-explorer`.

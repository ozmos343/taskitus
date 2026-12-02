# hermes (disk-service)

unified, permission-enforcing disk IO service for agents and scripts.

## interface

accepts a JSON payload (via `--payload` or stdin, or `execute(payload)` in python) and returns a structured JSON result:

- `read`: `{"caller": "diogenes", "op": "read", "path": "..."}` -> `{"ok": true, "op": "read", "path": "...", "content": "..."}`
- `list`: `{"caller": "diogenes", "op": "list", "path": "..."}` -> `{"ok": true, "op": "list", "path": "...", "entries": [...]}`
- `write`: `{"caller": "diogenes", "op": "write", "path": "...", "content": "..."}` -> `{"ok": true, "op": "write", "path": "...", "bytes": 42}`
- `append`: `{"caller": "diogenes", "op": "append", "path": "...", "content": "..."}` -> `{"ok": true, "op": "append", "path": "...", "bytes": 42}`

## permissions

locked strictly to the Google Drive tree (`~/drive/RAG/The Living Wiki/`): anything outside that tree returns `NOT_FOUND` as though it does not exist. inside the Drive tree, enforces caller allowlists in `DEFAULT_PERMISSIONS` with `os.path.realpath` resolution (blocking `..` traversal, while allowing symlinks into the Drive tree) and explicit `deny_write` protection (e.g. `diogenes` can read/list `agent-projects/` and write/append only to `agent-projects/innovator/` findings/index, never control files like `config.md`, `instructions.md`, `inbox.md`, `feedback.md`).

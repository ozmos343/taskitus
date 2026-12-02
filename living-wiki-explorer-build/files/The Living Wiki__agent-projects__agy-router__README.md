# janus (`agy-router`)

single chokepoint (`janus.py`) for invoking `agy` (AntiGravity CLI). callers do not spawn `agy` directly; they call `janus` (`~/bin/agy-router`) with their identity, and the router enforces permissions based on `CALLER_PERMISSIONS`.

## permission table

| caller | permission | `agy --mode` |
| --- | --- | --- |
| `diogenes` | `read-only` | `plan` (+ read-only banner) |
| `eitri` | `write` | `auto` |
| `seneca` | `write` | `auto` |

unknown callers are rejected with exit code `2` (`PermissionError`).

## invocation

```bash
~/bin/agy-router --caller diogenes --add-dir "$HOME/drive/RAG/The Living Wiki" --prompt "..."
~/bin/agy-router --caller eitri --add-dir "$HOME/drive/RAG/The Living Wiki" --prompt "..."
```

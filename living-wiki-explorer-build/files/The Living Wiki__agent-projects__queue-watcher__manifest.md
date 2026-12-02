# manifest — agent-projects/queue-watcher (seneca)

- **reads:** `agent-projects/queue/*.md`, `agent-projects/innovator/inbox.md`, `agent-projects/tags.md`
- **writes:** queue item status/updates, `agent-projects/queue/watcher-log/`, `agent-projects/innovator/feedback.md`, `~/.cache/seneca.log`, `[for oz]` via `~/bin/signal-send`
- **provides:** deterministic queue router (`seneca.py`, `NAMED_ROUTES`, `WATCHER_DISPATCH_TABLE`) & `[innovator]` routing
- **needs:** `agent-projects/lib/`, `agent-projects/bin/`, `agent-projects/charon/`, `agent-projects/eitri/`, `agent-projects/agy-router/` (`janus.py`)
- **tests:** `~/bin/run-tests queue-watcher`

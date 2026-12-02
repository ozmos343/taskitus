# manifest — agent-projects/charon

- **reads:** queue items addressed `to: charon`
- **writes:** signal group via `~/bin/signal-send`, queue item audit updates & `archive/`
- **provides:** signal channel worker (`~/bin/charon`, `handle_queue_item`)
- **needs:** `agent-projects/lib/`, `agent-projects/bin/signal-send`
- **tests:** `~/bin/run-tests charon`

# manifest — agent-projects/signal-relay (relay transport)

- **reads:** `~/bin/signal-receive`, `agent-projects/queue/*.md`, `agent-projects/tags.md`
- **writes:** queue items, `agent-projects/innovator/inbox.md`, `discourse-*.md`, `~/.cache/charon.log`, `~/bin/signal-send`
- **provides:** bidirectional Signal/SMS <-> queue/doma relay (`INBOUND_TABLE`, `CMD_TABLE`)
- **needs:** `agent-projects/lib/`, `agent-projects/bin/`, `agent-projects/tags.md`
- **tests:** `~/bin/run-tests signal-relay`

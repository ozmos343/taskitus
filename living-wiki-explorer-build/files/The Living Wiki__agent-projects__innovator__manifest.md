# manifest — agent-projects/innovator (diogenes)

- **reads:** `agent-projects/innovator/config.md`, `instructions.md`, `feedback.md`, local `~/.cache/seneca.log` & `~/.cache/charon.log`
- **writes:** `agent-projects/innovator/<project>.md`, `agent-projects/innovator/index.md` heartbeat, `[for oz]` via `~/bin/signal-send`
- **provides:** periodic read-only log review & improvement ideas (`diogenes.py` via `janus`)
- **needs:** `agent-projects/lib/`, `agent-projects/bin/`, `agent-projects/agy-router/` (`janus.py`), `agent-projects/disk-service/` (`~/bin/hermes`)
- **tests:** `~/bin/run-tests innovator`

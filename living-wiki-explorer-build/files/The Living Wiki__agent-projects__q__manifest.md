# manifest — agent-projects/q

- **reads:** JSON payload (`--payload`, stdin, or `--from-comm`), `~/.cache/q-quota.json`, `~/.cache/q-counter.json`
- **writes:** `agent-projects/queue/Q-<num>-<slug>.md` (tickets) & `YYYY-MM-DD-HHMM-<slug>.md` (comms) via `hermes`, `~/.cache/q-quota.json`, `~/.cache/q-counter.json`
- **provides:** validated ticket & queue item creation (`q.py`, `~/bin/q`), sequential Q-number counter, comms-to-ticket conversion, provenance (`filed-by`), and `diogenes` self-filing quota
- **needs:** `agent-projects/disk-service/`, `agent-projects/lib/` (`orchestrator.py`, `queue_item.py`)
- **tests:** `~/bin/run-tests q`

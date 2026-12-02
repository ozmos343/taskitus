# manifest — agent-projects/eitri

- **reads:** queue items addressed `to: eitri` / `to: markus`
- **writes:** target files & queue updates via `agy-router` (`write` permission)
- **provides:** headless markus worker (`~/bin/eitri`, `run_queue_item`)
- **needs:** `agent-projects/shared/agy-router/`, `agent-projects/lib/`
- **tests:** `~/bin/run-tests eitri`

# q — queue creation service

deterministic queue item & ticket creation service (`q.py`, `~/bin/q`) sitting on top of `hermes`.

## payload

- **required:** `title` (string), `body` (string) — or `from_comm` (path to a `comm` markdown file with `## action`)
- **optional:** `to` (default `"pool"`), `priority` (`low|normal|high|urgent`, default `"normal"`), `type` (`ticket|comm|task|note|bug|proposal`, default `"ticket"`), `owner`, `from`, `filed_by` (default `"markus"`), `oz_confirmed` (bool, default `false`)

## ticket numbering & comms conversion

- `type: ticket` items get sequential `Q-<number>-<slug>.md` filenames (e.g. `Q-001-fix-signal-timeout.md`) tracked via `~/.cache/q-counter.json`. only `q` assigns Q-numbers.
- `type: comm` (and legacy date-based types) get `YYYY-MM-DD-HHMM-<slug>.md` filenames.
- `--from-comm <path>` (or `payload["from_comm"]`): parses frontmatter, `## context`, and `## action`. if `## action` is present, creates a numbered `ticket` carrying `## context` as background; if `## action` is absent, returns `{"ok": true, "skipped": true}` without creating a ticket.

## quota

`diogenes` self-filing (`filed_by: "diogenes"`, `oz_confirmed: false`) is rate-limited to `5` items per `30m` (`1800s`, `~/.cache/q-quota.json`). `oz_confirmed: true` (oz replied `"file it"`) bypasses the quota and is unlimited.

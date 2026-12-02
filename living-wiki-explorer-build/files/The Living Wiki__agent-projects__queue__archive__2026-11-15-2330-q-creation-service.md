# q creation service

to: markus
status: done
owner: markus
created: 2026-11-15 23:30 CST
priority: normal

## origin

oz, nov 15 2026 evening. diogenes (innovator/qa) finds actionable bugs and issues, but it can only write findings to `innovator/<project>.md` — there is no way for it to file a queue item, and no feedback loop confirming the item landed. oz wants a service for q creation, parallel to the q watcher (seneca): when diogenes finds something that should be worked on, there should be a way to respond back to it — not just "good idea" but "file it" — and it can interact with the q creation logic to create a new q file with the information it found, plus any feedback sent back to it with that request.

## idea

a q creation service. it accepts a structured json payload (title, body, priority, owner/to, type) and creates a proper queue item file (`YYYY-MM-DD-HHMM-<slug>.md`) with correct frontmatter, validates the required fields, writes it to the queue folder, and returns the filename and item id as confirmation. the caller knows it landed and can reference it.

two triggers, same service:
- diogenes self-filing: it finds a bug or issue and files it itself.
- oz-directed filing: oz replies to diogenes with `[innovator]` feedback saying "file it" — the watcher (seneca) routes that to the service instead of just logging it.

## work

- the service sits on top of the disk service (which does the actual write, already locked to the drive tree). the q creation service owns the queue schema: filename format, required frontmatter fields, validation.
- define the payload format (required: title, body; optional: priority, owner/to, type). validate before writing — reject payloads missing required fields with a clear error.
- on success return a structured result: filename, item id, status. on failure return the error. the result goes back to the caller (diogenes via janus, or the watcher) so the loop closes.
- mark items filed by diogenes with provenance (e.g. a `filed-by: diogenes` field) so oz can see where they came from.
- wire the two triggers: diogenes's script-orchestrated loop can call the service when the llm flags something as file-worthy; the watcher routes an oz "file it" (via `[innovator]`) to the service with the finding attached.

## quota (oz, nov 15 23:32 CST)

self-filing is rate-limited so diogenes can't spam the queue with items that don't need to be made. it gets a quota: a maximum number of self-filed items per time period (exact numbers TBD — markus to propose, oz to set). oz-confirmed filing (oz says "file it") is unlimited and does not count against the quota. the quota bounds volume, not quality — quality still rests on diogenes's judgment and oz reviewing the queue. if the quota proves too loose or too tight, oz may revisit it or remove self-filing entirely.

## verification

- diogenes can file a test item through the service and receives the filename/id back as confirmation.
- the created file is a valid queue item (correct filename, frontmatter, parseable by the watcher and relay).
- invalid payloads (missing title/body) are rejected with a clear error and no file is created.
- the quota is enforced: self-filed items beyond the limit in a period are refused (with a clear error back to diogenes); oz-confirmed filings are never refused for quota.
- the existing test harness still passes, and the disk service's drive-tree lockdown is not bypassed (all writes go through the disk service).

## updates
### 2026-11-16 00:52 — markus
- built `q` creation service in `agent-projects/q/q.py` + `~/miscellanea/bin/q` (`~/bin/q`), `README.md`, `manifest.md`, and `agent-projects/index.md` row.
- validates required `title`/`body` and `priority`/`type`, formats `---`-delimited YAML frontmatter (`filed-by`, optional `oz-confirmed`), enforces `diogenes` self-filing quota (`3` items per `24h` in `~/.cache/q-quota.json`, bypassed when `oz_confirmed: true`), and routes all writes through `disk-service` (`caller="q"` added to `DEFAULT_PERMISSIONS`).
- wired `q_create` in `agent-projects/lib/orchestrator.py`, `file_items` in `~/miscellanea/bin/diogenes.py`, and `[innovator] file it` routing in `~/miscellanea/bin/seneca.py`.
- verified `~/bin/run-tests`:
  - `q`: `2 passed in 55.18s` (`PASS`)
  - `disk-service`: `3 passed in 37.59s` (`PASS`)
  - `innovator`: `3 passed in 3.50s` (`PASS`)
  - `queue-watcher`: `3 passed in 2.98s` (`PASS`)

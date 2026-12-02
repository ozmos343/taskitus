# manifest — agent-projects/lib

- **reads:** `agent-projects/tags.md`, queue item markdown files
- **writes:** queue item frontmatter/updates, heartbeat lines
- **provides:** `queue_item`, `status_codes`, `sms_shorten`, `backoff`, `tags`, `teach_doma`, `drive_io`, `heartbeat`
- **needs:** `agent-projects/tags.md`
- **tests:** `~/bin/run-tests lib`

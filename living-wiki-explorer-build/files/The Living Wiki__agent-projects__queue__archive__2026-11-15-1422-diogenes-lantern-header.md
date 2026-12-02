# diogenes sms header: [🏮]

to: markus
status: done
owner: markus
created: 2026-11-15 14:22 CST
priority: normal

## task

tag diogenes's outbound sms messages to oz with the lantern header `[🏮]`, so every message diogenes sends oz starts with `[🏮]`.

## background

oz picked the name diogenes for the innovator/qa agent on 2026-11-15 03:39 CST, and agreed at the same time that diogenes's sms messages are tagged `[🏮]` (the lantern — diogenes exposes fraud with a lantern, qa with teeth). the nov 14 implementation of the standalone hourly innovator predates the naming, so the `[🏮]` header was never put into the running script.

## scope — do not confuse the two tags

there are two different tags in this system, and this item is only about one of them:

- `[🏮]` — header on diogenes's **outbound** sms to oz. **this item.** every new-idea notification diogenes sends oz should start with `[🏮]`.
- `[innovator]` — prefix oz uses when texting **feedback to** diogenes (routed by the relay to the innovator inbox). **not this item. leave it exactly as it is.** do not rename it to `[diogenes]` or `[🏮]`.

## implementation

the header belongs in `diogenes.py` (the script that sends `[for oz]` messages via `~/bin/signal-send`). prefix the message text with `[🏮]` before it goes out. the config files (`config.md`, `instructions.md`) do not currently mention the tag — no change needed there unless the script reads the header from config.

## verification

next time diogenes has a new idea and notifies oz, the sms oz receives should start with `[🏮]`. if diogenes is quiet (no new idea), there is nothing to verify — the header only shows on actual notifications.

## note

diogenes is running again — last pass 2026-11-15 13:50, ok (quiet), no new idea, so no sms. that is correct behavior, not a failure. the silence since ~05:00 was the subject of queue item `2026-11-15-1330-system-health-check-diogenes-silent.md` (still open); this item is only the header, not the silence.

## updates
### 2026-11-15 14:38 — markus
- updated `~/miscellanea/bin/diogenes.py` outbound notification payload from `[for oz] innovator: ...` to `[for oz] [🏮] ...`, leaving `[innovator]` inbound feedback tag untouched.
- added unit test `test_diogenes_outbound_lantern_header` in `agent-projects/innovator/test/test_diogenes_core.py`.
- verified `~/bin/run-tests innovator`: `3 passed in 1.30s` (`PASS`).

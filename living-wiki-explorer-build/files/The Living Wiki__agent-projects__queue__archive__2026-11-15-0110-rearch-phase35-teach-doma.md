---
from: oz
to: markus
type: task
status: done
owner: markus
created: 2026-11-15 01:10
---

# rearchitecture phase 3.5 — teach-doma loop

**roadmap:** `agent-projects/rearchitecture-roadmap-2026-11-14.md`, phase 3.5 and §3e. depends on phase 3.

**what:** implement the teach-doma loop from §3e (the full workflow, as refined through two rounds of doma feedback and oz's decisions):
- queue item (the teaching item id travels with the instruction in both directions, so a reply can be matched when multiple teachings are in flight). if the teaching concerns a tag, the teaching text is generated from the registry entry (§3c), not hand-written.
- the system sends the instruction to doma; doma replies with its understanding.
- a headless agy instance compares the teaching vs doma's understanding (advisory only — the comparison staffs the verification gap but doesn't close it, because it compares text to text).
- the three-part text (the teaching + what doma said back + the agent's judgment) goes to oz via relay-originated `[for oz]` traffic, which skips the preview entirely by explicit rule (doma's option A from the round-2 feedback — the preview is a gate for user-originated sends, and relay-originated traffic to oz is not a send that needs oz's approval).
- oz replies yes, or no plus a free-text correction (a bare no carries no information and the loop would just resend the same teaching).
- on yes: the system confirms doma's original question (tells doma its understanding is correct) AND runs a probe — one synthetic message that exercises the newly taught rule, checking what doma does with it. the item closes on the probe result, not on the paraphrase match. the probe runs after lock-in, not before. oz's example is the ideal test case: teaching is "messages starting with `[for oz]` get relayed to oz," so the probe is one synthetic `[for oz]` message and a check of the response.
- on no + correction: the corrected teaching loops back.
- the item does NOT close on oz's confirmation — it moves to a "claimed" state (doma claimed to understand, oz confirmed the claim is coherent) and stays open until the behavior is observed (the probe result, or doma correctly handling a real instance).

**files:** the relay (the `[for oz]` preview-skip rule, the three-part text send), the queue item handling (the claimed state, the probe), the agy comparison step.
**test:** run the loop end to end with the `[for oz]` example: teaching → doma's reply → agy comparison → three-part text to oz (no preview) → oz's yes → probe (one synthetic `[for oz]` message) → item closes on the probe result. then test the no path: oz replies no + a correction, and the corrected teaching loops back.

## updates

### 2026-11-15 02:29 — markus
claimed — implementing `agent-projects/lib/teach_doma.py` and wiring the `teach-doma` dispatch rows into `signal-relay.py` (`[teach:<id>]` correlation, registry-generated tag teachings, `agy -p` advisory comparison, `[for oz]` 3-part send, `yes` -> probe -> `done`, `no <correction>` -> loop).

### 2026-11-15 02:35 — markus
done — created `agent-projects/lib/teach_doma.py` and wired `teach_doma_reply` (`INBOUND_TABLE`) and `type: teach-doma` (`handle_outbound`) into `signal-relay.py`. `py_compile` and Phase 3.5 E2E tests passed (registry-generated `[for oz]` teaching, concurrent `[teach:<id>]` correlation, `no: <correction>` loop, `yes` -> `claimed` + probe -> `done`). moved to `archive/`.

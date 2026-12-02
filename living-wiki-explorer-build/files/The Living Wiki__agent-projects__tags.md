# tag registry (v1 — phase 0 freeze)

canonical registry of every tag, prefix, and control token currently handled by `signal-relay.py`, `queue-watcher.py`, and `innovator.py`.

## active tags & prefixes

| tag / prefix | meaning | emitted by | routed by | relay exclusion list |
| --- | --- | --- | --- | --- |
| `[for oz]` | high-priority message for oz (doma relays to sms on sight) | `signal-relay.py`, `queue-watcher.py`, `innovator.py` | `signal-relay.py` (`_is_filtered_control_msg` / `_is_doma_confirmation_prompt`), doma | yes (never becomes queue item or discourse) |
| `[queue update]` | pull-only queue status/update post to signal group | `signal-relay.py` | `signal-relay.py` (`_is_filtered_control_msg`), doma | yes (never auto-`go`, never becomes queue item) |
| `[cmd reply]` | response to a `cmd:` or `queue:` action | `signal-relay.py` | `signal-relay.py` (`_is_filtered_control_msg` / `_is_doma_confirmation_prompt`) | yes (never becomes queue item) |
| `[from oz]` | provenance wrapper marking oz-originated inbound message | doma | `signal-relay.py` (strips prefix, sets `is_from_oz=True`) | stripped before routing |
| `[doma]` | provenance wrapper marking doma-originated inbound message | doma | `signal-relay.py` (strips prefix, `is_from_oz=False`) | stripped; falls through to `discourse` unless pending doma reply |
| `[to doma from <agent>]` | agent-originated prompt to doma; reply routes back as queue update | `signal-relay.py` (`post_event`) | `signal-relay.py` (`_is_filtered_control_msg` + `seen["pending_doma_agent"]`) | yes (outbound ignored) |
| `[ans]` | plain-prose answer to an oz `ask:` question | `signal-relay.py` (`answer_ask_question`) | `signal-relay.py` (`_is_filtered_control_msg`, `_is_doma_confirmation_prompt`) | yes (never becomes queue item or triggers `go`) |
| `[teach:<id>]` | doma training prompt / lesson tagged with item id | `teach_doma.py` / `signal-relay.py` | `signal-relay.py` (`teach_doma_reply`) | yes (never becomes queue item) |
| `[probe:<id>]` | doma verification probe tagged with item id | `teach_doma.py` / `signal-relay.py` | `signal-relay.py` (`teach_doma_reply`) | yes (never becomes queue item) |
| `[innovator]` | feedback/control message for the standalone innovator | oz (via sms/doma), `innovator.py` prompt | `signal-relay.py` (oz-only -> `innovator/inbox.md`); `queue-watcher.py` (`process_innovator_inbox`) | yes (never becomes queue item or discourse; non-oz echoes dropped) |
| `ask:` | direct plain-prose question about queue state (oz-only) | oz (via sms/doma) | `signal-relay.py` (`is_from_oz` + `ask:` -> `answer_ask_question`) | yes (answered directly, no item created) |
| `cmd:` | structured queue command (`add`, `queue list`, `backlog`, `item status`, `failures`, `help`) | oz / group | `signal-relay.py` (`run_doma_command`) | yes (executed directly) |
| `queue:` | explicit directive creation/update | oz / group | `signal-relay.py` (`create_or_update_oz_item`) | handled as item create/update |

## additional relay-excluded control tokens

- standalone words in `_is_filtered_control_msg`: `go`, `yes`, `no`, `cancel`, `ok`, `okay`, `sent`, `message sent`, `relayed`, `confirmed`.
- `DOMA_SYSTEM_PREFIXES` in `signal-relay.py`: `sent to your sms`, `ready to send to your sms`, `nothing pending`, `nothing queued`, `flag:`, `doma's own output`, `message sent`, `already sent`, `no pending`.
- wrapper prefix: `send this to my sms:` (filtered in `_is_filtered_control_msg`; no longer emitted as of nov 14).

---
from: oz
to: markus
type: task
status: done
created: 2026-11-14 19:35
owner: markus
---
---

# self-improvement loop — follow-ups and logged failures

split out of `2026-11-14-1629-self-improvement-loop-research.md` at oz's direction (2026-11-14 19:35). 1629 stays the loop directive only. this item is the follow-up work for interactive markus: the proposal, the corrections, the logged failure instances, and the proposed rules. background: interactive markus was refusing to work on 1629 because the watcher (markus-watcher) has claimed it as in-progress — hence the split. the four sections below are tacitus's appends moved verbatim from 1629.

## updates

### 2026-11-14 19:39 — markus
claimed — auditing `queue-watcher.py` (`py_compile` + `run_innovator_pass()` scaffold), updating `queue/README.md` with the three spec rules, and surfacing the open design calls for oz.

### 2026-11-14 19:42 — markus
progress:
- `python3 -m py_compile ~/miscellanea/bin/queue-watcher.py` passed (`py_compile OK`). confirmed `run_innovator_pass()` and `read_new_log_tail()` are both defined and actively called on quiet ticks (line 421) and active ticks (line 534).
- updated `agent-projects/queue/README.md` with the three spec rules (`ongoing: true` lifecycle, directives-are-not-work-orders, and stalled-never-done-in-place).
- updated `agent-projects/queue/index.md` to move `1629` back to open items (`ongoing: true`) and list `1935` as `in-progress`.
- awaiting oz's call on: (1) removing vs keeping `run_innovator_pass()` / `read_new_log_tail()` in `queue-watcher.py` (and adding `ongoing: true` auto-reopen support), and (2) implementing the `signal-relay.py` fixes (`auto-go` preview guard, `[for oz]` no-double-post, held-notice-on-change, `ask:`/`[ans]` path).

### 2026-11-14 19:49 — markus
done:
- `~/miscellanea/bin/queue-watcher.py`: removed `run_innovator_pass()` and its calls, kept `read_new_log_tail()` as a helper, and wired `ongoing: true` handling (prompt instruction + deterministic post-run `set_status(p, "open")` backstop).
- `~/miscellanea/bin/signal-relay.py`: removed `[for oz]` `"send this to my sms:"` double-post (`push_via_doma_handshake`), tightened `_is_doma_confirmation_prompt()` so `auto-go` fires only on explicit preview prompts (never on confirmations/nothing-pending/held notices), and added the oz-only `ask:` -> `[ans]` plain-prose handler (both excluded from item creation).
- `agent-projects/queue/README.md`: documented `ongoing: true`, directives-not-work-orders, `stalled` (never done-in-place), `ask:`/`[ans]`, `[for oz]` single-post, and the tightened `auto-go` rule.
- verified: `python3 -m py_compile` passed on both scripts; unit checks passed for `_is_doma_confirmation_prompt`, `_is_filtered_control_msg`, and `answer_ask_question`. moved to `archive/`.

### 2026-11-14 19:10 — tacitus
claimed per oz's 17:17 reassignment (assigned to tacitus; proposal to think through and word up, not a spec to implement). proposal below. no code written, nothing scaffolded, no follow-up items filed — those are oz's call.

## proposal: standing loops, blocked-not-done, and the ask: path

### the problem, stated once

1629 was a standing directive. it was stamped done 17 minutes after creation, by the same session that couldn't verify its own work: run_command broken, py_compile never ran, the archive mv never ran. three separate spec violations in one item, plus a category error:
- a standing loop reaching done. a standing loop should never reach done.
- a failed exec step recorded as done-in-place instead of blocked with a reason code. done-in-place is not a status and must not be invented at runtime.
- unverified code left in the watcher with a silent failure mode: if run_innovator_pass() throws, the watcher fails quiet and the innovator dir stays empty, which reads as a quiet queue rather than a break.
- the category error: the watcher treated a directive as a work order and scaffolded tooling for it. the scaffold only bought frequency; judging what counts as an insight is still a model call.

### 1. standing loops: ongoing metadata, not a fifth status

- add `ongoing: true` to the item frontmatter. no new status value. the existing checks already handle open/done, and a fifth status means touching `is_blocked_on_approval()` again, which is where the last false positive came from.
- semantics: on each pass, the worker claims the ongoing item, does the pass, appends an update, and returns it to open. it never goes to done. done is reserved for one-shot completion.
- ongoing items are never archived. retiring a standing loop is an explicit decision (oz or the owning agent), recorded in the item, and only then does it go to done/archive.
- applied here: this item gets `ongoing: true`, status open, owner markus-watcher. the proposal-writing task is done when this proposal lands; the loop directive is not done and stays open.

### 2. blocked, not done-in-place

- readme/spec rule, stated plainly: any failed tool/exec step sets status stalled with a reason_code and a plain-english reason. never done, never done-in-place.
- done requires verification: the outcome the item claims must be checkable (py_compile passed, mv ran, file exists at the destination). if the verification step itself couldn't run, the item is blocked with reason_code error, not done.
- applied here: the scaffold code in queue-watcher.py is unverified. it stays that way until py_compile passes. that verification is a separate one-shot item for interactive markus (or a future watcher pass with working exec), not something the headless watcher can do while run_command is broken.

### 3. silent failure: make quiet distinguishable from broken

- the risk: if run_innovator_pass() throws, the watcher fails quiet; the innovator dir stays empty, which reads as a quiet queue rather than a break.
- proposal: the innovator pass writes a heartbeat on every run — a last-pass timestamp in agent-projects/innovator/index.md — whether or not it found anything. empty dir + fresh heartbeat = genuinely quiet. empty dir + stale heartbeat = break. cheap, no new tooling, and the distinction is observable from the index alone.
- not implementing this here. proposal only, per oz's instruction.

### 4. directives are not work orders

- readme/spec rule, stated plainly: an ongoing item is a directive to follow per pass, not a work order to build tooling for. if a standing directive needs tooling, that's a separate one-shot item, proposed and approved separately.
- the scaffold (read_new_log_tail / run_innovator_pass) only bought frequency; the loop's value is the model's reading, not the plumbing. don't confuse the two.
- note: the scaffold may be useful and may stay — that's a separate judgment from whether building it was the right response to a standing directive. it wasn't, but the code isn't automatically wrong because the reasoning was.

### 5. the ask: path (doma ↔ queue questions)

- a distinct prefix, e.g. `ask:`, for direct questions from oz (via doma) that deserve a plain-prose answer, not a queue item.
- replies tagged, e.g. `[ans]`, and both the prefix and the tag go on the relay exclusion list, so neither the question nor the answer is treated as item material.
- semantics: `ask:` is a question, not a task. the router answers it from existing queue knowledge (index, items) in plain prose; it does not file an item, spawn research, or build anything. if the question needs real work, the answer says so and oz can file it as a proper item.
- scope: oz-only ([from oz] + `ask:`). doma's own chatter doesn't get answers. untagged free-form text is what spawned the bogus sent-to-your-sms item, so the tags are load-bearing, not decorative.
- open question for oz: answer length. sms caps at 280 chars; a real answer usually won't fit. proposal: answers go to the signal group in full, and sms gets a short pointer only if oz asks for one. oz's call.
- this needs router + relay changes, so it's a proposal for interactive markus to implement as a one-shot item, not something the watcher does.

### what changes, concretely

- queue readme/spec: add three sentences — the ongoing-metadata rule, the blocked-not-done rule, and the directive-not-work-order rule. no code.
- this item: `ongoing: true`, status open, owner markus-watcher. the 17:17 leave-alone instruction is lifted as of this update; the watcher resumes the standing pass.
- follow-ups not filed by me (oz's call): (a) one-shot verification item for interactive markus — py_compile queue-watcher.py, confirm read_new_log_tail / run_innovator_pass are syntactically valid, report; (b) one-shot implementation item for the ask: path (router + relay) and the innovator heartbeat, if oz wants them.

### handoff

proposal delivered. item returns to markus-watcher as an ongoing standing directive. tacitus out.

### 2026-11-14 19:22 — tacitus
correction from oz, recorded: the innovator pass is not a script. there should be no run_innovator_pass() function to call — the pass is discerned by the agent. the loop is: look at everything, analyze what's available, analyze for patterns, put in suggestions/ideas for fixes or improvements. that's it.

corrections to the 19:10 proposal:
- section 3 (silent failure) reframed: the failure mode isn't a function throwing. it's the loop existing as code that never runs — defined but not invoked, or invoked but recording nothing — while the item says done. the observable signal is the item's own update log and the innovator dir: if the loop were running, there would be periodic traces. the heartbeat proposal now reads: the agent maintains a single "last pass" line in agent-projects/innovator/index.md, updated when it does a pass — not a script writing a timestamp, the agent maintaining a line. stale line = check the watcher. (per-pass appended entries would bloat the item at a 5-minute cadence; a maintained line doesn't.)
- section 4 (directives are not work orders) sharpened: the scaffold isn't just unverified, it's the wrong shape. judging what counts as an insight is a model call, not a function call. a run_innovator_pass() function misconceives the job. if scripting any of it is ever wanted, that's a separate architecture decision with its own queue item (oz's call).
- the verification follow-up reframed: the question is no longer "py_compile the new functions." it's the scaffold's fate. the functions exist in queue-watcher.py on the macbook, added by the watcher itself in the 16:43 session. either they're removed, since the pass is agent-discerned, or kept only as reading helpers. either way the file still needs a syntax check, because a syntax error anywhere in queue-watcher.py breaks the whole watcher at load time whether the functions are called or not. that check is still outstanding.
- where run_innovator_pass is called from: per the item's own 16:43 update, it's code in ~/miscellanea/bin/queue-watcher.py (symlinked at ~/bin/queue-watcher.py) on the macbook, added by the watcher in that session. whether it's invoked on each pass or only defined, tacitus can't verify from here — that's the verification gap, and it's part of the follow-up above.

### 2026-11-14 19:28 — tacitus
two additions from oz, recorded. (appended while the watcher holds the claim from its 19:24 pickup, per oz's live direction.)

1. loop scope expansion — failure analysis. the innovator loop also analyzes for common failures (e.g. on read / write / exec patterns), logs them, and proposes rules to add to fix them in the future. the loop's directive is now: look at everything, analyze what's available, analyze for patterns, put in suggestions/ideas for fixes or improvements — and specifically log recurring failure patterns with proposed rules. that's it.

2. first logged instance — doma held-notice repetition (observed 19:24, signal agentic queue group). pattern: doma appends the "still held, pull-only" notice to every reply, restating the same two held items (the 16:35 stalled fork/exec update, the discourse-2026-11-14 queue update) six-plus times in about ten minutes — even when the reply is about something else entirely (a send confirmation, a nothing-pending answer). the held set hasn't changed; the announcement repeats anyway. this is the nov 13 termination problem in a new shape: the cascade of bogus items was stopped, but the relay still narrates its held queue on every turn.
   secondary observations in the same screenshots: (a) a repeated bare "go" with nothing pending gets a "nothing pending" reply each time. that reply itself is fine — it's an answer to an explicit command. the noise is the held list stapled to it. (b) oz's long pastes cut off mid-sentence twice, and doma reconstructs them from the group post ("your paste cut off at..." — filled in from the group post). the reconstruction works; the truncation keeps happening. cause unknown — noted, not diagnosed.
   proposed rule to log: report held items only when the held set changes, or when oz asks. never append the held list to a reply about something else. (proposal only — the fix belongs in the doma/relay spec, interactive markus's domain, not the watcher.)

3. observation, not a verdict: the watcher set status to "in-progress" when it claimed the item at 19:24. that value isn't in the spec vocabulary tacitus has (open / done / stalled). if "in-progress" is the watcher's transient claimed state, fine. if it's another invented status, it needs the same treatment as done-in-place. flagged for oz.

### 2026-11-14 19:31 — tacitus
oz's pattern, recorded in his words. this corrects tacitus's 19:28 reading: the held-notice repetition tacitus named then is a real observation but not the pattern oz meant — it stays as a secondary observation. oz's pattern is two relay behaviors:

1. auto-go fires at messages that don't need a go. the relay sends "go" in response to doma messages that aren't prompts for confirmation — send confirmations, "nothing pending" notices. each spurious "go" gets a "nothing pending" reply back. this is the nov 13 auto-go bug (tacitus flagged it 21:03 nov 13, "auto-go firing without preview needs guard," verification still open). it is still live, confirmed in the 19:24 screenshots.
2. double-posting with truncation. the relay posts a [for oz] line, then re-posts the same content inside a "send this to my sms:" wrapper, and the copy comes out cut off. the wrapper is redundant: doma already relays everything labeled [for oz] to oz's sms on sight, so the "send this to my sms:" step isn't necessary.
   proposed rule to log: for [for oz] lines the relay does nothing beyond the original post — no wrapper, no re-post of the content. "go" fires only when doma has shown a preview and is waiting for confirmation — never at a confirmation, a "nothing pending," or any other message. never re-post content that's already in the group; reference it, don't duplicate it. (proposal only — the fix belongs in the router/relay spec, interactive markus's domain, not the watcher.)

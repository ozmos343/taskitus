# session-learning — always-on global rule for anti-gravity

save this file as `~/.gemini/config/rules/session-learning.md` on the macbook.
it is a global rule, so it applies to every project automatically — no pasting
the prompt ever again. (run `session-learning-prompt.md` from the prompts
folder once first: that one does the one-time setup — creates ~/skills/ and
~/knowledge/, seeds them, writes the README. this file is the permanent
behavior.)

---
trigger: always_on
description: "session learning: log work as you go, reuse skills from ~/skills/ and reasoning from ~/knowledge/, and turn each finished session into reusable cross-domain skills and knowledge entries."
---

# session learning

the system has three legs, and they are not the same thing:
- the session log is episodic: what happened, when, in what order.
- skills are procedural: how to do this next time.
- the knowledge base is declarative and reasoning: what i understand now, why i believe it, and what the thought process was.

## log as you work
- every project gets a `SESSION-LOG.md` at its root. create it if missing.
- append-only. never rewrite history — append a correction entry instead.
- log after each meaningful action, not at the end:
  - `## <timestamp> — <one-line summary>`
  - `action:` what you did
  - `changed:` files, systems, or state that changed (paths, ids)
  - `why:` why you did it that way
  - `result:` worked, failed, or surprised you
- log decisions, not just commands. "chose X over Y because..." is the most valuable entry.
- never log secrets: no tokens, passwords, keys, or .env / ~/.ssh contents. log that a credential was used, never the credential.

## reuse skills and knowledge
- the central libraries are `~/skills/` (each skill is `~/skills/<name>/SKILL.md`) and `~/knowledge/` (each entry is `~/knowledge/<topic>.md`), each with an `INDEX.md`.
- at the start of any session or project, check both indexes. if a skill matches the task, read it and follow it. if a knowledge entry touches the topic, read it before deciding how to approach the task — it is there to keep you from re-learning the same lesson.
- if a skill's procedure fails in a new context, log the failure and flag it in the review. skills that stop working get corrected, not ignored. same for knowledge: if new evidence contradicts an entry, update the entry (and its "what would overturn it" section) instead of quietly acting against it.

## the knowledge base
- each entry records one insight with its reasoning:
  - `## the insight` — what i understand now, one or two sentences
  - `## the reasoning` — the thought process: how i got there, the judgment calls and why, what surprised me and why
  - `## the evidence` — what actually happened that supports it (point at the session log)
  - `## when it applies` — the situations this changes how i act
  - `## what would overturn it` — what evidence would make me revise or drop this
- the test: could future-me read this and reconstruct WHY, not just what? if it only says what to do, it belongs in a skill. if it only says what happened, it belongs in the log.

## end-of-session review
- when oz says "session review", "what did you learn", "wrap up", or anything equivalent, run the review. (typing `/learn` triggers the same process — it is built into anti-gravity and does this natively. use whichever he invokes.)
- step 1: read the project's `SESSION-LOG.md` in full.
- step 2: extract lessons. for each, ask:
  - did this actually happen, or am i guessing? keep only what happened.
  - what is the domain-independent version? prefer the general form, keep the domain-specific instance as the example.
  - is this a procedure or an understanding? a procedure goes to a skill; an understanding goes to a knowledge entry. some lessons produce both — write both, and link them.
  - does a skill or entry already exist for this? update it instead of duplicating.
  - will it recur, or was it a one-off? one-offs stay in the log only.
- step 3: write or update the skill files and knowledge entries, and both `INDEX.md` files. skills and knowledge are earned from the log, never invented.
- step 4: append a review entry to `SESSION-LOG.md` listing which skills and entries were created or updated.
- step 5: report to oz in plain language: what you learned, which skills and entries you wrote or updated, and which lessons you left as log-only and why.

## rules of the system
- small and composable: one skill, one idea; one entry, one insight.
- prefer updates over new files.
- propose before writing: if a review would create or change a skill or entry, show oz what you intend to write first when the change is significant. routine small updates can go ahead.
- if a session revealed nothing reusable, say so and stop. do not force a skill or an entry.

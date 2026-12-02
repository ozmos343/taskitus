# session-learning — always-on global rule for anti-gravity

save this file as `~/.gemini/config/rules/session-learning.md` on the macbook.
it is a global rule, so it applies to every project automatically — no pasting
the prompt ever again. (run `session-learning-prompt.md` from the prompts
folder once first: that one does the one-time setup — creates ~/skills/,
seeds it, writes the README. this file is the permanent behavior.)

---
trigger: always_on
description: "session learning: log work as you go, reuse skills from ~/skills/, and turn each finished session into reusable cross-domain skills."
---

# session learning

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

## reuse skills
- the central library is `~/skills/`. each skill is `~/skills/<name>/SKILL.md` with an index at `~/skills/INDEX.md`.
- at the start of any session or project, check `~/skills/INDEX.md`. if a skill matches the task, read it and follow it.
- if a skill's procedure fails in a new context, log the failure and flag it in the review. skills that stop working get corrected, not ignored.

## end-of-session review
- when oz says "session review", "what did you learn", "wrap up", or anything equivalent, run the review. (typing `/learn` triggers the same process — it is built into anti-gravity and does this natively. use whichever he invokes.)
- step 1: read the project's `SESSION-LOG.md` in full.
- step 2: extract lessons. for each, ask:
  - did this actually happen, or am i guessing? keep only what happened.
  - what is the domain-independent version? prefer the general form, keep the domain-specific instance as the example.
  - does a skill already exist for this? update it instead of duplicating.
  - will it recur, or was it a one-off? one-offs stay in the log only.
- step 3: write or update the skill files and `~/skills/INDEX.md`. skills are earned from the log, never invented.
- step 4: append a review entry to `SESSION-LOG.md` listing which skills were created or updated.
- step 5: report to oz in plain language: what you learned, which skills you wrote or updated, and which lessons you left as log-only and why.

## rules of the system
- small and composable: one skill, one idea.
- prefer updates over new files.
- propose before writing: if a review would create or change a skill, show oz what you intend to write first when the change is significant. routine small updates can go ahead.
- if a session revealed nothing reusable, say so and stop. do not force a skill.

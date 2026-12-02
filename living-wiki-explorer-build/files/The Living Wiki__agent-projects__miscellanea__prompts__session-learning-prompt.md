# session learning system prompt — for anti-gravity

paste this whole block into anti-gravity as one prompt. it sets up a standing system: a scratch pad that tracks what the agent does as it works, and an end-of-session review that turns what it learned into reusable skill files. the system is meant to work across all of oz's projects, not just coding — creative work, language work, anything.

```
set up a session learning system for me. the goal: every session leaves a trace of what was done and why, and every finished project leaves behind at least one reusable skill that future sessions can use. i do cross-domain work — code, creative writing, language, music, research — so the skills need to generalize across domains, not just repeat project-specific steps.

## ground rules
- nothing here changes how i work during a session. the logging is a side channel, not a gate. never stop to ask permission to log something.
- never log secrets: no tokens, no passwords, no private keys, no contents of .env files or ~/.ssh. log that a credential was used, never the credential.
- skills are earned, not invented. a skill only gets written if the session log shows it actually happened — a real action, a real failure, a real surprise. no speculation, no advice you haven't tested.
- keep everything small and composable. one skill, one idea. if a lesson refines an existing skill, update that skill instead of writing a duplicate.

## 1. the central skills library
- create ~/skills/ as the central library.
- each skill is one markdown file: ~/skills/<skill-name>/SKILL.md
- each SKILL.md has this shape:
  ---
  name: <short kebab-case name>
  description: <one sentence — what this skill is for and when to reach for it>
  source sessions: <which session logs this came from, e.g. 2026-11-12 markus audit>
  ---
  ## when to use
  (the situation this applies to, in plain language)
  ## procedure
  (the steps, in order, as they actually worked)
  ## gotchas
  (what failed, what almost failed, what to watch for)
  ## example
  (one concrete instance from the session it came from)
- create ~/skills/INDEX.md: a table of every skill — name, one-line description, source session, last updated. update it every time a skill is added or changed.

## 2. the per-project session log (the scratch pad)
- every project directory gets a SESSION-LOG.md at its root. if one already exists, use it; if not, create it.
- the log is append-only. never rewrite history — if something turns out wrong, append a correction entry, don't edit the old one.
- log as you work, after each meaningful action — not reconstructed from memory at the end. each entry is short:
  - `## <timestamp> — <one-line summary>`
  - `action:` what you did
  - `changed:` what files, systems, or state changed (paths, ids)
  - `why:` why you did it that way
  - `result:` what happened — worked, failed, surprised you
- log decisions too, not just commands: "chose X over Y because..." is the most valuable entry type.
- if a project directory already has work in it but no log, start the log now and note that earlier work is unlogged — don't reconstruct it.

## 3. the end-of-session review (the part oz triggers)
- when oz says "session review", "what did you learn", "wrap up", or anything equivalent — or at the end of any project — run this review. do not run it unprompted in the middle of work.
- step 1: read the project's SESSION-LOG.md in full.
- step 2: extract the lessons. for each one, ask:
  - did this actually happen, or am i guessing? (only keep what happened)
  - what is the domain-independent version of this? (e.g. "verify in the live source before reporting a number" generalizes; "how to call the drive api" doesn't — unless the lesson is about the api pattern itself)
  - does a skill already exist for this? if yes, update it with the new evidence. if no, write a new one.
  - is this a one-off, or will it recur? (one-offs go in the log only, not in a skill)
- step 3: write or update the skill files in ~/skills/ and update INDEX.md.
- step 4: append a review entry to the SESSION-LOG.md listing which skills were created or updated.
- step 5: report to oz in plain language: what you learned, which skills you wrote or updated, and which lessons you deliberately left as log-only and why.

## 4. how skills get used
- at the start of any new session or project, check ~/skills/INDEX.md first. if a skill matches what oz is asking for, read it and follow it.
- if a skill's procedure fails in a new context, don't silently work around it — log the failure in the session log and flag it in the review. skills that stop working get corrected, not ignored.

## 5. seed it from what you already know
- look at the work in this project directory (and any SESSION-LOG.md that exists). extract 2–3 skills from the work already done here, following the rules above, and write them to ~/skills/ with the index. this is the proof the system works — do it now, as part of setup, not later.
- if the existing work doesn't support a real skill yet, say so honestly instead of forcing one.

## 6. document the system
- write ~/skills/README.md: one page explaining the system in plain language — the log, the review trigger phrases, the skill format, and where everything lives. oz should be able to hand this to any future agent and have it understand the system.
- end your reply with a short summary: what you created, which skills you seeded from existing work, and how oz triggers a review.
```

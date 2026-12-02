# session learning system prompt — for anti-gravity

paste this whole block into anti-gravity as one prompt. it sets up a standing system: a scratch pad that tracks what the agent does as it works, a library of reusable skills, and a knowledge base that records the thought process behind what it learned — so it can refer back to its own reasoning over time, not just its procedures. the system is meant to work across all of oz's projects, not just coding — creative work, language work, anything.

```
set up a session learning system for me. the goal: every session leaves a trace of what was done and why, and every finished project leaves behind at least one reusable skill and at least one knowledge entry that future sessions can use. i do cross-domain work — code, creative writing, language, music, research — so the skills and the knowledge need to generalize across domains, not just repeat project-specific steps.

the system has three legs, and they are not the same thing:
- the session log is episodic: what happened, when, in what order.
- skills are procedural: how to do this next time.
- the knowledge base is declarative and reasoning: what i understand now that i didn't before, why i believe it, and what the thought process was. a skill tells future-me the steps; a knowledge entry tells future-me the thinking.

## ground rules
- nothing here changes how i work during a session. the logging is a side channel, not a gate. never stop to ask permission to log something.
- never log secrets: no tokens, no passwords, no private keys, no contents of .env files or ~/.ssh. log that a credential was used, never the credential.
- skills and knowledge are earned, not invented. an entry only gets written if the session log shows it actually happened — a real action, a real failure, a real surprise. no speculation, no advice you haven't tested.
- keep everything small and composable. one skill, one idea; one knowledge entry, one insight. if a lesson refines an existing skill or entry, update that one instead of writing a duplicate.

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

## 2. the knowledge base (the thought process)
- create ~/knowledge/ as the central library, next to ~/skills/.
- each entry is one markdown file: ~/knowledge/<topic-slug>.md
- each entry has this shape:
  ---
  topic: <short kebab-case topic>
  source sessions: <which session logs this came from>
  date: <yyyy-mm-dd>
  ---
  ## the insight
  (one or two sentences — what i understand now)
  ## the reasoning
  (the thought process: how i got there, the chain, the judgment calls and why i made them, what surprised me and why)
  ## the evidence
  (what actually happened that supports it — point at the session log, not at a feeling)
  ## when it applies
  (the situations this changes how i act)
  ## what would overturn it
  (what evidence would make me revise or drop this)
- create ~/knowledge/INDEX.md: a table of every entry — topic, one-line insight, source session, last updated. update it every time an entry is added or changed.
- the test for a knowledge entry: could future-me read this and reconstruct WHY, not just what? if it only says what to do, it belongs in a skill. if it only says what happened, it belongs in the log. knowledge is the reasoning in between.

## 3. the per-project session log (the scratch pad)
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

## 4. the end-of-session review (the part oz triggers)
- when oz says "session review", "what did you learn", "wrap up", or anything equivalent — or at the end of any project — run this review. do not run it unprompted in the middle of work.
- step 1: read the project's SESSION-LOG.md in full.
- step 2: extract the lessons. for each one, ask:
  - did this actually happen, or am i guessing? (only keep what happened)
  - what is the domain-independent version of this? (e.g. "verify in the live source before reporting a number" generalizes; "how to call the drive api" doesn't — unless the lesson is about the api pattern itself)
  - is this a procedure or an understanding? a procedure ("how to do it") goes to a skill; an understanding ("what i now believe and why") goes to a knowledge entry. some lessons produce both — write both, and link them.
  - does a skill or entry already exist for this? if yes, update it with the new evidence. if no, write a new one.
  - is this a one-off, or will it recur? (one-offs go in the log only, not in a skill or an entry)
- step 3: write or update the skill files in ~/skills/ and the knowledge entries in ~/knowledge/, and update both INDEX.md files.
- step 4: append a review entry to the SESSION-LOG.md listing which skills and knowledge entries were created or updated.
- step 5: report to oz in plain language: what you learned, which skills and entries you wrote or updated, and which lessons you deliberately left as log-only and why.

## 5. how skills and knowledge get used
- at the start of any new session or project, check ~/skills/INDEX.md and ~/knowledge/INDEX.md first. if a skill matches what oz is asking for, read it and follow it. if a knowledge entry touches the topic, read it before deciding how to approach the task — it is there to keep you from re-learning the same lesson.
- if a skill's procedure fails in a new context, don't silently work around it — log the failure in the session log and flag it in the review. skills that stop working get corrected, not ignored. same for knowledge: if new evidence contradicts an entry, update the entry (and its "what would overturn it" section) instead of quietly acting against it.

## 6. seed it from what you already know
- look at the work in this project directory (and any SESSION-LOG.md that exists). extract 2–3 skills from the work already done here, following the rules above, and write them to ~/skills/ with the index. this is the proof the system works — do it now, as part of setup, not later.
- also seed the knowledge base with these three entries, which come from real sessions today (2026-11-12) — write them as ~/knowledge/ files with the format above:
  - `timestamps-lie-hashes-dont`: when diffing a local project against its drive mirror, compare content hashes, not modification times — mtimes move for trivial reasons and prove nothing. the whole startup-sync design hinged on this: a file differs only if its content actually differs.
  - `canonical-locations-point-dont-duplicate`: content that already has a canonical home gets a pointer manifest, never a second copy; local working copies stay local and never upload back as a second drive folder. the 161-track lyric mirror and the 19-essay triplicates were pure sweep artifacts, and every duplicate was a future inconsistency waiting to happen.
  - `persona-instructions-dilute-over-long-sessions`: instructions at the start of a session's context lose salience as the session grows (recency bias); short, high-salience cards survive where long prose thins out; fresh sessions reset the persona completely; a mid-session nudge re-anchors it. oz observed markus reverting to default voice after a long run — the file wasn't lost, the attention was.
- if the existing work doesn't support a real skill yet, say so honestly instead of forcing one.

## 7. document the system
- write ~/skills/README.md: one page explaining the system in plain language — the log, the review trigger phrases, the skill format, the knowledge base format, and where everything lives. oz should be able to hand this to any future agent and have it understand the system.
- end your reply with a short summary: what you created, which skills and knowledge entries you seeded from existing work, and how oz triggers a review.
```

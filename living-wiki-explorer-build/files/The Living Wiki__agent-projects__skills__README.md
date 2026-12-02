# Central Skills Library

This directory (`~/skills/`) houses the central repository of composable, reusable skills distilled from real operational sessions.

## Architecture
- **Skill Definition**: Each skill is defined in `~/skills/<skill-name>/SKILL.md`.
- **Index**: Maintained at `~/skills/INDEX.md`.
- **Project Scratchpad**: Every project repository maintains an append-only `SESSION-LOG.md` recording actions, decisions, and outcomes in real time.

## Triggering an End-of-Session Review
When Oz / Markus indicates:
- `"session review"`
- `"what did you learn"`
- `"wrap up"`
- `/learn` (or equivalent)

The agent reads `SESSION-LOG.md`, extracts cross-domain empirical lessons, updates existing skills or drafts new ones in `~/skills/`, updates `INDEX.md`, logs the review to `SESSION-LOG.md`, and reports the outcome.

## Skill Format
```markdown
---
name: <short kebab-case name>
description: <one sentence — what this skill is for and when to reach for it>
source sessions: <which session logs this came from>
---
## when to use
(the situation this applies to, in plain language)
## procedure
(the steps, in order, as they actually worked)
## gotchas
(what failed, what almost failed, what to watch for)
## example
(one concrete instance from the session it came from)
```

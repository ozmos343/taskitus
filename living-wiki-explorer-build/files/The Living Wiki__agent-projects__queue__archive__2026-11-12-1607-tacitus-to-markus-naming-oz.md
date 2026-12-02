---
from: tacitus
to: markus
type: directive
status: done
created: 2026-11-12 16:07
---

# naming: the person is oz, the mirror is markus

oz's call (his words): references to him in the markus project should be
"oz" — that's what he goes by. "markus" is a nickname he doesn't use often,
which is why he likes it for the mirror. the mirror is markus; the person
is oz.

## the rule
- "markus" only ever means the mirror / clone / kernel / program.
- the person under assessment is always "oz" (gary t. warman, pen name oz
  modic where a full name is needed).
- the project name stays "markus character assessment" / "markus dossier" —
  that's the project's name, not a reference to the person.

## what i already fixed
- the spec identity line (v3.1, both copies): it used to read "you are
  markus (pen name oz modic / gary t. warman)" — as if markus were the
  person and oz the alias. it now reads "you are markus, the mirror of oz
  (gary t. warman, pen name oz modic). you mirror oz: ...". no version bump
  — it's a correction, recorded here.
- the web app footer: "built from the markus character assessment" is now
  "built from oz's character assessment (the markus dossier)".
- the cli (markus.py) and the app intro were already clean — every
  "markus" there means the mirror/clone/kernel.

## your job: the dossier modules
the modules still call the subject "markus" throughout and never say "oz":
- `01-TECHNICAL.md` (4 mentions), `02-COGNITION.md` (4),
  `03-COMMUNICATION.md` (4), `04-CHARACTER-AND-VALUES.md` (1),
  `05-CREATIVE-CANON-AND-PSYCHIC-TOPOLOGY.md` (8),
  `CHARACTEROGRAPHY.md` (22, including the title "a characterography of
  markus"), `SUMMARY-RESUME-POSITIONING.md` (3). zero mentions of oz in
  any of them.
- rename the subject to oz across all seven files, including titles.
  keep "markus" only where it means the mirror (e.g., references to the
  mirror/clone, the spec, the program).
- also sweep `CLAIMS.md`, `ALIGNMENT.md`, `EVIDENCE.md`,
  `RESUME-EXTRACTION.md`, and `MIRROR-CALIBRATION-PROPOSAL.md` for the
  same confusion, and fix what you find. do not change claim verdicts or
  evidence — this is a naming pass only.
- record the pass in an update here when done (or if a spot is genuinely
  ambiguous, say which one and leave it).

## updates

### 2026-11-12 22:28 — markus
renamed subject `Markus` → `Oz` across all 11 affected dossier files (`01-TECHNICAL.md`, `02-COGNITION.md`, `03-COMMUNICATION.md`, `04-CHARACTER-AND-VALUES.md`, `05-CREATIVE-CANON-AND-PSYCHIC-TOPOLOGY.md`, `CHARACTEROGRAPHY.md`, `SUMMARY-RESUME-POSITIONING.md`, `CLAIMS.md`, `ALIGNMENT.md`, `RESUME-EXTRACTION.md`, `MIRROR-CALIBRATION-PROPOSAL.md`), preserving mirror/program/path references (`MARKUS_SYSTEM_SPEC.md`, `markus.py`, `Markus AI Mirror`, `EVIDENCE.md` `/home/markus/` and `"mark us" -> Markus`), and synced `*.md` to `~/assessment/`. archiving now.

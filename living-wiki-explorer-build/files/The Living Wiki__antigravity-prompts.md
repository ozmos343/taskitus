# anti-gravity prompt pack — fleshing out the markus dossier

how to use this: run the prompts in order, one per turn, and check the output file before running the next one. each prompt builds on the previous prompt's output. paths in angle brackets `<like this>` are placeholders — point them at your real folders before pasting.

the core idea behind the whole pack: **the dossier needs three separate layers, not one.** right now the narrative modules mix claims, evidence, and conclusions together, which is why nothing can explain itself. split them:

- `CLAIMS.md` — what you said about yourself. one claim per row, with a source.
- `EVIDENCE.md` — what the artifacts show. one artifact per entry, with what it demonstrates.
- `ALIGNMENT.md` — the join. claim × evidence → verdict, with reasoning. this is the file that explains why the dossier says what it says.
- the narrative modules (01–05, characterography) become the readable layer on top: they state conclusions and cite alignment rows, they don't re-argue them.
- the conversation history becomes a distilled `SESSION-LOG.md` (question → answer → inference → did it hold up), not a raw paste. the raw transcript lives in an archive folder, referenced, never inlined.

---

## prompt 0 — ground rules (paste first, before anything else)

```
you are working on the markus self-assessment dossier. these rules hold for every file you touch in this project:

1. house register: the subject (markus / oz) writes in lowercase. when you quote him or write in his voice, stay lowercase. analysis prose is normal case.
2. never invent evidence. every factual claim about him needs a source id pointing at the conversation log, an artifact file, or a drive path. if there is no source, label the claim UNGROUNDED, don't dress it up.
3. distinguish three categories in every file and never blur them: CLAIM (something he said about himself), EVIDENCE (something an artifact shows), VERDICT (your judgment about whether the evidence supports the claim).
4. do not paste the raw conversation transcript into any dossier file. distill it — see prompt 1.
5. do not use generic blue-collar / car-mechanic analogies. his real reference pool is: street and addiction mechanics, systems / computation / data flows, music / songwriting, language / semiotics, recovery culture.
6. when a file path is wrong, say so and fix it. known wrong path: the dossier cites the lyric catalog at `writings/lyrics/` — the real location is `creative/music/` in the living wiki.
7. after writing any file, end your reply with a short changelog: what you added, what you changed, what you left out and why.
```

---

## prompt 1 — inventory (no analysis yet)

```
inventory everything we have for the markus dossier. read:
- the full conversation history in <assessment/conversation-history/> (the assessment sessions: every question you asked, every answer he gave)
- all artifacts in <assessment/artifacts/>: the 5 domain profiles, the characterography, the summary, the system spec, plus the essays and the 161-track lyric catalog at creative/music/ in the living wiki

produce INVENTORY.md with three sections:
1. sources: every input file, one line each — path, type, size / length, date.
2. conversation map: the assessment sessions in order — session, date if known, topic, how many questions, and a one-line summary of what that session established. no answers pasted in full.
3. gaps: what we reference but don't have (missing files, truncated items, claims whose source is a session we don't have a transcript for).

do not analyze, judge, or rewrite anything yet. inventory only. if something is missing or unreadable, list it under gaps instead of guessing.
```

---

## prompt 2 — extract the claims

```
from the conversation history in <assessment/conversation-history/>, extract every load-bearing claim markus made about himself — traits, abilities, values, failure modes, cognitive style, anything the dossier currently asserts about him.

write CLAIMS.md. one claim per row in a table with these columns:
| id | claim (his words where possible, quoted) | domain (technical / cognition / communication / character / creative) | source (session + turn, e.g. S2-T14) | self-reported confidence (his words: "definitely", "i think", "maybe" — quote the hedge if there is one) |

rules:
- if he said the same thing twice, merge it into one row and list both sources.
- if a claim is stated in the current dossier modules but you cannot find it in the conversation history, add it with source DOSSIER-ONLY and flag it.
- do not add claims from the essays or lyrics here — those are evidence, not claims. they come in prompt 3.
- aim for completeness over elegance. a claim you're unsure about goes in with a "?" flag, it doesn't get dropped.
```

---

## prompt 3 — build the evidence index

```
build EVIDENCE.md: an index of every artifact that can speak to a claim in CLAIMS.md. cover:
- the essays (all 19 in essays & compendiums, plus the friction/traction essay and the ELS_2+1_BDE validation piece — note which model led each, gemini vs claude)
- the 161-track lyric catalog (creative/music/): group by era — chaos phase tracks 1–110, recovery chronicles 127–161, diary entries, remixes — and note the recurring motifs with counts (kayos memorial, phonemic stuttering, DBT skills, dual-vocalist AI duets)
- the deviantart archive (2005–2012, photoshopphreek) and the cito nihil posts (2020–2024) where they bear on character claims
- the conversation history itself, only where he demonstrated something live (e.g. reasoning through a problem in-session) rather than just asserting it

format: one entry per artifact or artifact group:
| artifact | date / era | what it shows (one or two sentences, specific, not flattering) | claims it could bear on (claim ids from CLAIMS.md, or NONE) |

rules:
- "what it shows" must be observable: quote a line, cite a track number, name the behavior. no paraphrase that adds a trait the artifact doesn't show.
- if an artifact is frequently cited by the dossier but actually shows nothing relevant, say so — that's a finding.
- the 12 truncated deviantart items (cut at 650 chars) get flagged TRUNCATED, not summarized as if complete.
```

---

## prompt 4 — run the alignment audit

```
this is the core of the dossier. using CLAIMS.md and EVIDENCE.md, write ALIGNMENT.md: for every claim in CLAIMS.md, a verdict.

format, one section per claim:
### [C-##] <claim, short form>
- **verdict:** SUPPORTED / PARTIALLY SUPPORTED / CONTRADICTED / UNGROUNDED (no artifact evidence either way)
- **evidence:** the specific artifacts and what they show, with file / track / line references. quote, don't summarize, where the wording matters.
- **reasoning:** why this evidence supports or fails to support the claim, in two to four sentences.
- **confidence:** your confidence in the verdict (high / medium / low) and what would change it.

rules:
- a claim is SUPPORTED only if at least one artifact demonstrates the trait in action, not just repeats the claim in different words. an essay asserting "i am X" is not evidence for "i am X" — it's the same claim in a second place.
- a claim the artifacts contradict gets CONTRADICTED, plainly, with the quote. do not soften it.
- UNGROUNDED is not a failure — it's the honest label for "he says this, nothing in the artifacts confirms or denies it." roughly a third of the claims will probably land here, and that's fine.
- end the file with a summary table: claim id, verdict, confidence. and a short section, "strongest claims" (top 5 by evidence) and "weakest claims" (top 5 by lack of evidence or contradiction).
```

---

## prompt 5 — rewrite the narrative layer on top of the audit

```
rewrite the five domain profiles (01-TECHNICAL.md through 05-CREATIVE-CANON-AND-PSYCHIC-TOPOLOGY.md), CHARACTEROGRAPHY.md, and SUMMARY-RESUME-POSITIONING.md so that every substantive assertion cites its alignment row.

rules:
- keep the structure and the voice. you are not dumbing anything down, you are grounding it.
- every paragraph that states a trait or ability ends with a citation like `(→ ALIGNMENT.md#C-07, SUPPORTED)` or `(→ ALIGNMENT.md#C-12, UNGROUNDED)`.
- anything currently asserted that the audit marked CONTRADICTED gets rewritten to state what the evidence actually shows, or cut, with a note in your changelog.
- anything UNGROUNDED stays in the dossier but gets one honest sentence: "he reports this; the artifacts neither confirm nor deny it."
- fix the known defects: lyric catalog path `writings/lyrics/` → `creative/music/`; version drift (program header says kernel v2.7.0, spec says v3.0 — pick one and make them agree); remove `__pycache__/` from the shipped tree.
- do not touch CLAIMS.md, EVIDENCE.md, or ALIGNMENT.md in this step.
```

---

## prompt 6 — resume extraction (downstream only)

```
write RESUME-EXTRACTION.md, derived strictly from ALIGNMENT.md. this is a downstream product, not a new assessment.

rules:
- only SUPPORTED and PARTIALLY SUPPORTED claims may appear, and only the supported part of a partial claim. UNGROUNDED and CONTRADICTED claims are excluded entirely — list them at the bottom under "excluded, and why" so the omission is visible and deliberate.
- format: role-targeted competency bullets (solutions architect / systems architect / architecture auditor / knowledge architect), each bullet followed by its evidence in parentheses — the artifact, not the adjective. e.g. "diagnosed X in Y (track-126, ozmos.log)".
- keep it to one page of bullets plus the exclusion list. this file is allowed to sound like a resume. the rest of the dossier is not.
```

---

## prompt 7 — mirror calibration (after the audit, not before)

```
now update the mirror. read ALIGNMENT.md and MARKUS_SYSTEM_SPEC.md together, and:

1. list every place the spec instructs the mirror to perform a trait the audit marked UNGROUNDED or CONTRADICTED. for each, propose a spec edit: either soften the instruction to match the evidence ("he reports X" instead of "he does X") or add the contradicting evidence as a constraint on the persona.
2. draft a 12-prompt calibration battery for testing the mirror, in four groups of three: technical reasoning (including one code-reading probe in a language he doesn't know), values under pressure, humor / voice, grief and loyalty. each prompt gets: the prompt text, what a faithful answer would demonstrate, and what a caricature answer would look like.
3. do not edit the spec file yet — propose the edits and the battery, and wait for approval.
```

---

## the session log (do this alongside prompt 2, same turn if it fits)

```
also write SESSION-LOG.md from <assessment/conversation-history/>: a distilled record of the assessment, not a transcript.

one entry per question he was asked, in order:
| turn | question (his assessor's words, shortened to one line if long) | answer (his words, shortened to the operative sentence — keep his exact phrasing for the load-bearing part) | inference drawn (what the assessor concluded from this answer) | held up? (yes / no / untested — filled in after prompt 4, leave blank for now) |

the raw transcript stays in <assessment/conversation-history/> as the archive. this file is the map to it, not a copy of it.
```

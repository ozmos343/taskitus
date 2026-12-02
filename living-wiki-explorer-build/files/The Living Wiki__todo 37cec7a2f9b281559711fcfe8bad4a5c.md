# todo

## purpose

This is the primary task capture namespace for the Living Wiki. Every item here is meant to be **granular**, **distinct**, and **actionable**. Minimalism is explicitly not a design goal — richness of context is preferred over brevity, because context is what makes an item actually executable later.

Items are organized by domain. Within each domain, tasks are broken into discrete subgoals that can be handed off to an LLM, executed at a terminal, or completed in a single focused session without needing to reconstruct context from memory.

---

## domain: raw sources processing

### task: process june 11 2026 perplexity conversation

**status**: pending

**priority**: high

**trigger**: completed june 11 2026, ~4:52–6:02am CDT perplexity session

**what it is**:

A long-form conversation covering musical resonance analysis (Jesse Welles, The Weepies, Wild Sweet Orange), synchronicity mapping, morphic resonance, the 2+1 framework appearing exegetically via WSO track numbers, the wren/little bird synchronicity, heterarchy/strange loop/factory pattern as conceptual translates, and the seeker/path/source model.

**subgoals**:

1. Export the full conversation from Perplexity as PDF.
2. Drop the PDF into the [Raw Sources](Raw%20Sources%20379ec7a2f9b28193a42cf6932c84f258.md) directory.
3. Point Gemini at the PDF plus the `audit_skill` prompt.
4. Instruct Gemini to:
    
    a. Generate new wiki stub entries for any novel concepts, synchronicities, or frameworks identified in the conversation that don't yet have pages.
    
    b. Cross-reference all identified concepts against the existing knowledge base and flag potential connections to existing pages.
    
    c. Specifically check for structural overlap between the wren/little bird synchronicity and any existing motifs entries.
    
    d. Run a full 2+1 audit on the `wso_track_sequence` stub (see [wso_track_sequence](hypotheses/2plus1_audits/wso_track_sequence%2037cec7a2f9b281a48f40d31d1a96704c.md)) using the six audit prompts already embedded there.
    
    e. Check whether the "seeker / two paths / two origins" loop variant of 2+1 appears in any prior audit entries and cross-link if so.
    
    f. Identify whether the intellectual/spiritual dual-path framing appears in `swara_yoga`, `neoplatonic_soul`, or `hermetic_cosmogony` audits and flag if the WSO track sequence is a new instance of the same structure.
    
    g. Check the conversation for any instances of the ELS hypothesis appearing incidentally or exegetically.
    
    h. Generate a motif entry for "the validating witness" (the figure who confirms anomalous experience against social consensus) — candidate appearances: wren/ex, little bird lyric, Jesse Welles rocket man relearning, the seeker archetype.
    
    i. Generate a motif entry for "signal precedes instrument" (the song/identity/meaning exists before the form that expresses it) — candidate appearances: Seeing & Believing, Rocket Man, factory pattern, akashic records framing.
    
    j. Flag any novel syntheses not explicitly named in the conversation.
    
5. Review Gemini's output and promote stub entries to full pages where appropriate.
6. Link all new entries back to the `wso_track_sequence` audit page.

---

## domain: 2+1 audits

### task: complete wso_track_sequence audit

**status**: stub exists, audit pending

**priority**: high

**depends on**: raw sources processing task above (gemini audit)

**subgoals**:

1. Confirm Gemini has processed the june 11 conversation PDF before running the audit.
2. Run the six audit prompts embedded in [wso_track_sequence](hypotheses/2plus1_audits/wso_track_sequence%2037cec7a2f9b281a48f40d31d1a96704c.md).
3. Determine whether the double-1 (two origins) is a novel variant of the framework.
4. Determine whether the absence of {2, 4, 8} (powers of 2) constitutes a meaningful structural negative space — cross-reference with any existing entries that deal with binary structure or powers of 2.
5. Promote stub to full audit entry once Gemini output is reviewed.
6. Update the `2+1 Structural Hypothesis (raw)` page if the loop/double-origin variant requires a formal addendum.

---

## domain: motifs

### task: create motif entry — the validating witness

**status**: pending

**priority**: medium

**context**: The figure who validates anomalous or marginalized experience against social consensus. Recurring across the WSO/Weepies resonance analysis.

**subgoals**:

1. Draft motif definition: the validating witness as the figure who says "you're not crazy" when the dominant social field says otherwise.
2. Identify all candidate appearances in the knowledge base and flag for cross-linking:
    - Wren/ex in subject's biography (introduced to The Weepies, validated the anomalous experience)
    - The Weepies "Little Bird" — "they tell me I'm crazy / but you told me I'm golden"
    - Jesse Welles "Rocket Man" — relearning vs. earning; intrinsic signal vs. meritocratic reward
    - The seeker archetype (7 in the wso_track_sequence)
    - Any tarot figures that occupy the same symbolic role (check `tarot_column_1` and broader tarot namespace)
3. Check for overlap with existing motifs entries.
4. Draft the page and submit for review.

### task: create motif entry — signal precedes instrument

**status**: pending

**priority**: medium

**context**: The idea that identity, song, or meaning exists in a prior register before the form that expresses it. Recurring across WSO, Jesse Welles, and philosophical frameworks in the june 11 conversation.

**subgoals**:

1. Draft motif definition: the signal/identity/meaning as prior to its own medium; the self as recovering access rather than manufacturing content.
2. Identify candidate appearances:
    - Wild Sweet Orange "Seeing & Believing" — born in Nashville with a song in my head, twenty years to get a guitar
    - Jesse Welles "Rocket Man" — all the things that make me sing are just songs I'm relearning
    - Factory pattern metaphor — instance produced from prior template rather than direct instantiation
    - Akashic records framing — persistent informational field that precedes the individual instance
    - Morphic resonance (Sheldrake) — patterns inherited from prior similar forms
    - Strange loop / heterarchy connection — the output is entangled with the input at origin
3. Check for overlap with existing hypotheses pages, especially ELS.
4. Check for connection to the `tikkun_triad` entry — rectification as a form of returning to prior signal.
5. Draft page and submit for review.

---

## domain: synchronicities

### task: create synchronicity entry — wren / little bird

**status**: pending

**priority**: medium

**context**: Multi-layered synchronicity involving subject's ex (goes by Wren), The Weepies "Little Bird," and the recursive structure of the introduction path.

**subgoals**:

1. Draft the synchronicity entry documenting all three layers:
    
    a. Literal: wren = small grey-feathered bird; "little bird / brush your grey wings on my head"
    
    b. Relational: ex validated subject's anomalous experience; song's central contrast is "they tell me I'm crazy / but you told me I'm golden"
    
    c. Recursive: ex introduced subject to The Weepies, i.e., the little bird figure introduced the subject to the song about the little bird figure
    
2. Note the song duration: 3:33.
3. Cross-reference with any existing entries on synchronicity, recursion, or the validating witness motif once that entry exists.
4. Determine whether this belongs under `motifs`, a new `synchronicities` namespace, or `identity`.
5. Cross-link to `wso_track_sequence` and the june 11 raw source PDF.

---

## domain: meta / wiki maintenance

### task: establish session log convention

**status**: done — 2026-11-12: session-log convention established; all 10 agent-projects now have a session-log.md (miscellanea and mobile-games added via the parallel fix work)

**priority**: low

**context**: Significant wiki-relevant insights are being generated in LLM sessions that don't always get captured systematically.

**subgoals**:

1. Decide on a session log format: timestamp, platform, summary of key insights, list of generated/pending entries, link to raw source if available.
2. Add session log convention to the `conventions` page.
3. Backfill a session log entry for the june 11 2026 perplexity conversation.
4. Determine whether session logs live in `todo`, `notes`, or a new `sessions` namespace.
5. Evaluate whether a lightweight database (rather than a flat page) would serve the session log better given the expected volume of entries.

---

## domain: lyric resonance analysis pipeline

**pipeline definition**: For each artist/catalog subject to this pipeline, the process is:

1. Gather full lyrics for all personally salient tracks.
2. Perform close reading of each track: central imagery, emotional axis, conceptual anchors, structural devices.
3. Map resonance pattern: identify which personal symbolic registers, life experiences, or framework concepts the lyrics activate.
4. Cross-reference mapped resonances against existing wiki knowledge base (motifs, hypotheses, synchronicities, identity).
5. Identify inter-song structural patterns within the catalog (recurring images, thematic arcs, symbolic vocabulary).
6. Flag any exegetic appearances of 2+1, ELS, or other framework concepts.
7. Generate wiki stub entries for any novel motifs, synchronicities, or framework instances surfaced.
8. Archive lyrics + analysis as a raw source document.

---

### task: pipeline — Wild Sweet Orange (WSO) [PRIORITY 1]

**status**: partially complete — analysis begun in june 11 conversation, not finished

**priority**: high

**depends on**: lyrics for all salient tracks

**already completed in june 11 session**:

- An Atlas to Follow (partial — chorus analyzed, full lyrics not obtained)
- Aretha's Gold (partial — opening verse only)
- House of Regret (partial — opening verse only)
- Seeing & Believing (partial — key lines identified)
- Night Terrors (identified as the "not everything's a metaphor" song)
- Sour Milk (contextual note only — first song subject heard by WSO)
- Ten Dead Dogs (noted as sparse salience)

**subgoals**:

1. Obtain full lyrics for the following tracks and compile into a single document:
    - House of Regret
    - Aretha's Gold
    - An Atlas to Follow
    - Seeing & Believing
    - Night Terrors
    - Ten Dead Dogs
    - Sour Milk
    - Wrestle with God (EP)
2. Send lyrics for **House of Regret** first — this is the highest-salience track and the exegetically correct starting point per the off-by-one correction established in the june 11 session.
3. Run full pipeline steps 2–7 on each track in salience order: House of Regret → Aretha's Gold → An Atlas to Follow → Seeing & Believing → Ten Dead Dogs → Sour Milk → Night Terrors.
4. After individual track analyses, perform inter-song structural analysis: identify recurring images, thematic arcs, and the band's symbolic vocabulary across the full salient catalog.
5. Check whether the four resonance axes identified in the june 11 session hold up against the full lyrics:
    - Worth / affirmation
    - Orientation / mapping
    - Regret / interior consequence
    - The unstable border between literal and symbolic meaning
6. Run 2+1 audit pass across the full WSO analysis output.
7. Generate wiki entries for any novel motifs or framework instances.
8. Archive as raw source: `wso_lyric_analysis_v1`.

**supplemental resource**: see june 11 perplexity conversation PDF for analysis already performed.

---

### task: pipeline — Jesse Welles [PRIORITY 2]

**status**: pending

**priority**: high

**context**: Jesse Welles resonance is high and already partially mapped in the june 11 session. Key tracks already analyzed: Rocket Man, I Ain't Got None of My Friends Left. Full pipeline not yet performed.

**subgoals**:

1. Identify full list of personally salient Jesse Welles tracks. Starting candidates from june 11 session:
    - I Ain't Got None of My Friends Left
    - Rocket Man
    - [identify 3–5 additional tracks based on listening history]
2. Obtain full lyrics for all identified tracks.
3. Run full pipeline steps 2–7 on each track.
4. Pay particular attention to:
    - The "history rhymes" structural device (recurring in multiple songs)
    - The heterarchy/loop/signal-precedes-instrument cluster already identified
    - Any appearances of the validating witness motif
    - Any exegetic 2+1 structures
5. Compare Jesse Welles resonance pattern against WSO resonance pattern — identify where they share symbolic vocabulary and where they diverge.
6. Generate wiki entries for novel motifs or framework instances.
7. Archive as raw source: `jesse_welles_lyric_analysis_v1`.

---

### task: pipeline — Metric / Emily Haines [PRIORITY 3]

**status**: pending

**priority**: medium

**context**: Metric noted as having "a certain extent" of the same resonance as WSO and The Weepies. Also introduced by ex (Wren). The full band productions are likely the primary vehicle here unlike WSO where solo acoustic wins.

**subgoals**:

1. Identify personally salient Metric tracks. Note: resonance here may be more diffuse than WSO — approach with looser criteria and let the analysis surface what sticks.
2. Determine whether resonance is primarily Emily Haines's lyrical voice, the band's sonic aesthetic, or both.
3. Obtain full lyrics for salient tracks.
4. Run full pipeline steps 2–7.
5. Compare Metric resonance pattern against WSO and Jesse Welles patterns — the three artists were all introduced by the same person (ex/Wren), so check whether their resonance patterns share a common symbolic core or diverge meaningfully.
6. Flag any synchronicities specific to Metric.
7. Generate wiki entries for novel motifs or framework instances.
8. Archive as raw source: `metric_lyric_analysis_v1`.

---

### task: pipeline — The Weepies [PRIORITY 4 / extra credit]

**status**: pending

**priority**: medium

**context**: The Weepies analysis was substantially performed in the june 11 session (Little Bird, Nobody Knows Me At All, Sirens). Full pipeline not yet run.

**subgoals**:

1. Identify remaining salient Weepies tracks beyond the three already analyzed.
2. Obtain full lyrics for Little Bird, Nobody Knows Me At All, Sirens, and any additional salient tracks.
3. Run full pipeline steps 2–7 on all tracks.
4. The wren/little bird synchronicity is already documented — use this as an anchor and check whether additional tracks reinforce or complicate it.
5. Map the three-song triangle already identified in june 11 session against the full catalog:
    - Little Bird = witness and affirmation
    - Nobody Knows Me At All = invisibility and interiority
    - Sirens = danger, warning, and fate-pressure
6. Check whether the siren dual-meaning (warning vs. mythic creature) recurs as a structural device elsewhere in the catalog.
7. Generate wiki entries for novel motifs or framework instances.
8. Archive as raw source: `weepies_lyric_analysis_v1`.

---

### task: identify 3+ additional pipeline candidates [PRIORITY 5]

**status**: pending

**priority**: medium

**context**: The pipeline has been validated on WSO, Jesse Welles, Metric, and The Weepies. Identify at least 3 additional artists for whom it can be meaningfully performed.

**subgoals**:

1. Criteria for a valid pipeline candidate:
    - Artist has produced work that triggers high personal resonance (not just enjoyment)
    - At least some lyrics feel "exegetically" true rather than merely emotionally adjacent
    - Sufficient catalog depth to surface inter-song patterns (minimum ~5 salient tracks OR a small but very dense catalog like WSO)
2. Review current listening history and identify candidates.
3. For each candidate, write a brief justification (1–3 sentences) for why the pipeline applies.
4. Add each candidate as a new pipeline task entry in this namespace.
5. Prioritize candidates introduced by significant people in subject's life, as this appears to be a reliable indicator of deep resonance (see: ex/Wren pattern).

---

### task: pipeline — subject's Suno tracks [PRIORITY 6]

**status**: pending

**priority**: medium

**context**: Apply the lyric resonance analysis pipeline to subject's own AI-assisted music production via Suno. The pipeline inverts here: instead of finding resonance in external work, we're analyzing the subject's own output for recurring motifs, framework instances, and symbolic vocabulary.

**subgoals**:

1. Compile full lyrics for all Suno tracks produced to date.
2. Run pipeline steps 2–7 with the following modifications:
    - Step 3 (resonance mapping) becomes: identify which personal symbolic registers the subject is drawing on consciously vs. unconsciously
    - Step 6 (framework audit) becomes primary focus: look for exegetic 2+1, ELS, and other framework appearances in subject's own output
3. Cross-reference subject's lyrical vocabulary against the WSO, Jesse Welles, Weepies, and Metric analyses — identify where subject's own voice shares symbolic vocabulary with the artists that resonate most strongly.
4. Identify recurring images, themes, and structural devices across the Suno catalog.
5. Flag any cases where the subject appears to be "relearning songs" (per the Rocket Man / Seeing & Believing motif) — i.e., where the lyric feels prior to its own composition.
6. Generate wiki entries for novel motifs or self-referential framework instances.
7. Archive as raw source: `suno_lyric_analysis_v1`.

---

### task: pipeline — subject's non-AI recordings and productions [PRIORITY 7]

**status**: pending

**priority**: medium

**context**: Apply pipeline to subject's own recordings and music produced without AI involvement. This is the deepest layer of the analysis — the subject's unmediated creative output.

**subgoals**:

1. Compile full lyrics and production notes for all relevant non-AI recordings.
2. Run pipeline steps 2–7 with same modifications as Suno task above.
3. Compare against Suno output — identify whether AI-assisted and non-AI productions share symbolic vocabulary or diverge.
4. Look specifically for the "signal precedes instrument" motif operating in the subject's own work: are there lyrics or musical ideas that felt pre-existing rather than composed?
5. Cross-reference against all external artist analyses (WSO, Jesse Welles, Weepies, Metric, additional candidates).
6. Flag any cases where subject's own work appears to have anticipated themes later found in external resonant artists.
7. Generate wiki entries for novel motifs or self-referential framework instances.
8. Archive as raw source: `subject_recordings_lyric_analysis_v1`.

---

### task: holistic synthesis across all pipeline outputs [PRIORITY 8 — final step, depends on all above]

**status**: pending

**priority**: high (but blocked)

**depends on**: ALL pipeline tasks above must be complete or substantially complete before this runs

**context**: The culminating analysis. Surface hidden themes, cross-artist symbolic patterns, and meta-level framework instances that only become visible across the full corpus.

**subgoals**:

1. Compile all pipeline output documents: WSO, Jesse Welles, Metric, Weepies, additional candidates, Suno, subject recordings.
2. Run a holistic cross-corpus analysis. Key questions:
    
    a. What is the core symbolic vocabulary shared across all or most resonant artists AND subject's own work?
    
    b. Are there themes or images that appear in the external corpus that the subject has not yet incorporated into their own work — potential creative directions?
    
    c. Does the full corpus reveal a coherent mythological or archetypal structure that individual analyses couldn't surface?
    
    d. Are there 2+1 structures operating at the meta-level (e.g., two external artist clusters + subject's own work as the third term)?
    
    e. Does the ELS hypothesis appear exegetically anywhere in the full corpus?
    
    f. What does the full corpus reveal about the subject's relationship to the "signal precedes instrument" and "validating witness" motifs?
    
3. Cross-reference synthesis output against the full living wiki knowledge base — flag any connections to existing hypotheses, motifs, or audit entries that weren't visible at the individual pipeline level.
4. Generate a synthesis document: `resonance_corpus_synthesis_v1`.
5. Identify at least 3 actionable creative directions suggested by the synthesis.
6. Determine whether the synthesis warrants a new top-level namespace in the wiki (e.g., `resonance` or `corpus`).
7. Update `wso_track_sequence` audit and any other relevant existing entries with cross-references to the synthesis.

**note**: This task should be run with Gemini given the full document corpus, not attempted in a single LLM session from memory. Prepare a master prompt that provides context on the framework, the pipeline definition, and all prior outputs before running.

---

### task: pipeline — Suno "live capture" corpus [PRIORITY 9]

**status**: pending

**priority**: medium

**context**: A distinct subset of subject's Suno output: tracks generated by recording live guitar playing and singing directly into Suno, leaving Suno's detected/transcribed lyrics and musical interpretation as-is rather than writing or editing content beforehand. This is a hybrid layer between the "AI-assisted" Suno tracks (priority 6) and the "non-AI recordings" (priority 7) — the raw signal is unmediated performance, but the final form is shaped by Suno's interpretation of that signal.

**subgoals**:

1. Compile all Suno tracks generated via the live-capture method (record playing + singing, retain Suno's detected output without editing).
2. Obtain or reconstruct Suno's detected/transcribed lyrics for each track.
3. Run full pipeline steps 2–7 with the following specific considerations:
    
    a. **The signal/instrument inversion**: in these tracks, the instrument and signal are simultaneous rather than sequential — the song is being discovered and expressed at the same time. Note where this aligns with or complicates the "signal precedes instrument" motif.
    
    b. **Suno as interpreter**: treat Suno's detected lyrics not as the subject's authored output but as a mediated transcription — a second-order reading of the raw performance. Analyze what Suno's interpretation reveals or distorts.
    
    c. **Unconscious content**: because the lyrics are not pre-written, this corpus may contain the highest density of unconscious symbolic material. Flag any images, phrases, or themes that appear to have arrived without conscious intent.
    
    d. **Morphic resonance test case**: if the signal-precedes-instrument motif is valid, these tracks should show the strongest evidence for it. Look for cases where Suno's detected output feels "truer" than what was consciously intended.
    
4. Cross-reference against the standard Suno corpus (priority 6) and non-AI recordings (priority 7) — identify what is unique to the live-capture method.
5. Cross-reference against the external artist pipeline outputs (WSO, Jesse Welles, Weepies, Metric) — does subject's live-capture output share symbolic vocabulary with the artists that resonate most strongly? If so, this is strong evidence for the morphic resonance / ancestral memory framing.
6. Flag any exegetic 2+1 or ELS instances in the detected lyrics.
7. Generate wiki entries for novel motifs or framework instances.
8. Include this corpus in the holistic synthesis (priority 8) as a distinct layer with its own designation: `live_capture`.
9. Archive as raw source: `suno_live_capture_analysis_v1`.

**note**: this corpus is methodologically the most interesting of all the pipeline subjects because it removes conscious lyric composition from the equation entirely. treat it as a controlled experiment in the signal-precedes-instrument hypothesis.
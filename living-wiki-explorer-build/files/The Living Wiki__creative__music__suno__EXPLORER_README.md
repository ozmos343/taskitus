# suno database — explorer source

- sqlite db: `suno-database.db` (built 2026-11-17 16:55, snapshot of songs created 2026-02-24 to 2026-11-16)
- lean export for the explorer space: `explorer-export.json` — same data, song lyrics text excluded, drive lyric text included in full, match links attached to each song (`match_count`, `matched_drive_titles`).
- tables: `suno_songs` (2,881), `drive_lyrics` (252: 161 ozmos + 91 cito-nihil-old), `matches` (1,020 rows).
- 248/252 drive lyrics matched; 4 unmatched (ozmos tracks 100, 146, 156, 157 — drafts/fragments).
- 1,020 suno clips linked to a drive lyric; 1,861 unlinked (experiments, alternate takes, covers).
- 4 clips failed audio-retrieve with 401s (the blank-type rows): life long life hack x2, Concrete Hymn, 10,000 Dollar Bike.
- origin (added Nov 17 evening, from a library-list origin-filter probe): 1,274 cover, 59 remaster, 216 extension, 429 upload, 903 plain. stored as an `origin` column in the db and as `origin` per song in `explorer-export.json`. oz approved adding an origin filter to the explorer space.
- audio_influence (oz, Nov 17 evening): the slider governs both custom-voice resemblance and source-audio influence — it only appears once a source audio track is added. Suno's API schema describes it as voice-only; that description is incomplete.

# suno database — drive mirror

mirror of the local suno database, built nov 17, 2026. the local copy at
`~/workspace/suno-database/` is canonical; this folder is the mirror.
on a re-pull, these same files are replaced in place, so links stay stable.

## snapshot

- database built: nov 17, 2026, 16:55 CST
- songs covered: feb 24 – nov 16, 2026 (nothing made after nov 16 is in here)
- 2,881 songs: 2,448 generated, 429 uploads, 4 with no type (audio-retrieve 401s)
- 2,291 private, 590 public, 19 liked
- models: v5.5 1,515; v6 541; v6-wild 204; v4.5-all 144; v5 21; v6-mini 9; v4.5+ 4; v4.5 2; none recorded 441
- origin (library-list probe, nov 17): 1,274 cover; 59 remaster; 216 extension; 429 upload; 903 plain generation
- drive lyrics: 252 (161 ozmos + 91 cito-nihil old lyrics); 248 matched to suno songs, 4 unmatched drafts (ozmos tracks 100, 146, 156, 157)
- matches: 1,020 rows linking 1,020 distinct suno clips; 1,861 clips unlinked

## files

- `suno-database.db` — the full database (sqlite). tables: `suno_songs`, `drive_lyrics`, `matches`. `suno_songs` also carries an `origin` column from the nov 17 probe.
- `explorer-export.json` — lean export the explorer space runs on. same data, song lyric text excluded, drive lyric text included in full.
- `suno-library-full.json` / `suno-library-full.jsonl` — raw per-clip metadata from suno's MCP audio-retrieve (2,877 clips; 4 failed with 401s, listed in `suno-retrieve-failures.json`).
- `suno-library.json` — the paged library list the pull started from (2,881 items).
- `drive-lyrics.json` / `drive-lyrics-notes.json` — the 252 drive lyrics and the notes on how they were reconciled.
- `suno-matches.json` — the 1,020 lyric-to-song matches.
- `pull_library.py`, `match_and_build.py`, `fetch-drive-lyrics.py` — the scripts that built the database.
- `EXPLORER_README.md` — short notes on the export and the explorer space.
- `pull_library.log` — the pull log.

## known limits

- no source-audio linkage in the retrieved metadata: nothing names which clip a cover or remix was made from. suno knows it at creation time (reference_audio_ids) and shows a "remix of" list on the song page, but the read api never returns it.
- `audio_influence` governs both custom-voice resemblance and source-audio influence; the slider only appears once a source audio track is added.
- the explorer space groups takes by title only (case-insensitive): 1,202 entries from 2,881 clips.

## media

not mirrored yet. 194.2 hours of audio: mp3s run about 11 GB at 128k or 28 GB at 320k, plus mp4 lyric videos and cover art. planned as a later step, into RAG as well.

## youtube

- channel: ozmos — https://www.youtube.com/channel/UC5rVk0CB0HRYA-XxUP-FAYw
- `youtube-videos.tsv` — all 142 videos on the channel (id, title, duration).
- `youtube-match.json` — title match against the database: 96 videos matched to 91 published tracks (durations confirm most, under 1s apart); 46 videos unmatched, mostly songs with no db title match plus 6 essay readings.
- the database also carries a `youtube_links` table with the same associations, and `explorer-export.json` has a `youtube` list on each song.

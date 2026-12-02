# suno media mirror

published suno tracks (audio + video), mirrored from the local library.

## layout

```
suno/                              <- this drive folder (renamed from suno-database)
├── ozmos.db                       <- the full database (sqlite): suno_songs, drive_lyrics, matches, youtube_links
├── media-manifest.json            <- one row per published clip: id, title, month, audio/video paths, duration, model, origin, created_at, youtube
├── explorer-export.json           <- the explorer space's data export
└── media/
    └── published/
        ├── 2026-02/
        │   ├── audio/             <- mp3s (192kbps, cover art embedded)
        │   └── video/             <- mp4s (h264 + aac lyric videos)
        ├── 2026-03/
        ... (one folder per month, feb-nov 2026)
```

## naming

every file is named `{title} [{clip id}].mp3` or `.mp4`. the clip id is the stable key — the same id appears in `ozmos.db`, `media-manifest.json`, and the suno song url (`suno.com/song/{id}`).

## what is here

- 590 published tracks as mp3, 578 as mp4 (12 published tracks have no video on suno's side).
- mp3s are transcodes of the decrypted original audio (the direct route, no download credits spent). no .m4a originals are kept — the mirror is mp3 + mp4 only.
- private tracks are not here yet; they will go under `media/private/` in the same month/audio|video layout when that run happens.

## provenance

- database built nov 17, 2026; media fetched nov 18, 2026 via the direct scripted route (cloudfront .m4a + /api/mango/rights keys + local decrypt + ffmpeg).
- local canonical copy: `~/workspace/suno/media/published/` — this drive folder is the mirror of that.

// Song catalog with pre-existing word timings, generated at build time
// by scripts/build-songs-data.py from ~/workspace/suno/lyric-video/
// (timings-manifest.json + youtube-registry.json + timings/*.json;
// demo_song's lines come from its hand-checked alignment.json).
// Re-run the script after the timings backfill finishes more songs.
// Lines are grouped into phrases by the pipeline's >1.5s gap rule.
// Each line also carries its words with real start/end times.

export interface SongWord {
  t: string;
  s: number;
  e: number;
}

export interface SongLine {
  start: number;
  end: number;
  text: string;
  voice?: string;
  phrase: number;
  words?: SongWord[];
}

export interface Song {
  id: string;
  title: string;
  youtubeId: string | null;
  playlist: string | null;
  duration: number;
  lines: SongLine[];
  // Runtime songs from the kinesys service (a job loaded with
  // ?job=<id>): the audio lives on the service, not YouTube, and
  // the timings may be the originals or the WhisperX-refined ones.
  // Catalog songs (the build-time snapshot) carry none of these.
  audioUrl?: string | null;
  serviceJobId?: string | null;
  timingsKind?: "original" | "aligned";
  refinedAvailable?: boolean;
  // Lyrics-less job (Dec 8, 2026): the lines are whisper's own
  // auto-transcription, unreliable by design — the playground
  // shows the same warning the upload page gave.
  autoTranscribed?: boolean;
  // WhisperX guard count, when the timings are the refined ones.
  guardedWords?: number | null;
}

export const SONGS: Song[] = [
 {
  "id": "23333fa3-9da4-46fd-9cf7-4a239abc7ff2",
  "title": "demo_song (feat. tacitus)",
  "youtubeId": "ifMzG7Sr87o",
  "playlist": "deffo",
  "duration": 321.613,
  "lines": [
   {
    "start": 3.29,
    "end": 6.15,
    "text": "yo, come here, listen to this first",
    "voice": "aux",
    "words": [
     {
      "t": "come",
      "s": 3.34,
      "e": 4.04
     },
     {
      "t": "here,",
      "s": 4.04,
      "e": 4.74
     },
     {
      "t": "listen",
      "s": 5.08,
      "e": 5.38
     },
     {
      "t": "to",
      "s": 5.38,
      "e": 5.5
     },
     {
      "t": "this",
      "s": 5.5,
      "e": 5.62
     },
     {
      "t": "first.",
      "s": 5.62,
      "e": 6.0
     }
    ],
    "phrase": 0
   },
   {
    "start": 7.43,
    "end": 11.65,
    "text": "a song that nobody played, nobody rehearsed",
    "voice": "aux",
    "words": [
     {
      "t": "a",
      "s": 7.48,
      "e": 8.18
     },
     {
      "t": "song",
      "s": 8.18,
      "e": 8.44
     },
     {
      "t": "that",
      "s": 8.44,
      "e": 8.66
     },
     {
      "t": "nobody",
      "s": 8.66,
      "e": 8.94
     },
     {
      "t": "played,",
      "s": 8.94,
      "e": 9.52
     },
     {
      "t": "nobody",
      "s": 9.94,
      "e": 10.46
     },
     {
      "t": "rehearsed.",
      "s": 10.46,
      "e": 11.5
     }
    ],
    "phrase": 0
   },
   {
    "start": 11.67,
    "end": 14.85,
    "text": "i built the machine, then i stepped back",
    "voice": "aux",
    "words": [
     {
      "t": "i",
      "s": 11.6,
      "e": 12.3
     },
     {
      "t": "built",
      "s": 12.3,
      "e": 12.46
     },
     {
      "t": "the",
      "s": 12.46,
      "e": 12.66
     },
     {
      "t": "machine,",
      "s": 12.66,
      "e": 13.22
     },
     {
      "t": "then",
      "s": 13.66,
      "e": 13.86
     },
     {
      "t": "i",
      "s": 13.86,
      "e": 14.0
     },
     {
      "t": "stepped",
      "s": 14.0,
      "e": 14.26
     },
     {
      "t": "back",
      "s": 14.26,
      "e": 14.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 14.87,
    "end": 18.87,
    "text": "and let it render what it had in its head",
    "voice": "aux",
    "words": [
     {
      "t": "and",
      "s": 14.7,
      "e": 15.84
     },
     {
      "t": "let",
      "s": 15.84,
      "e": 16.04
     },
     {
      "t": "it",
      "s": 16.04,
      "e": 16.24
     },
     {
      "t": "render",
      "s": 16.24,
      "e": 16.68
     },
     {
      "t": "what",
      "s": 16.68,
      "e": 17.2
     },
     {
      "t": "it",
      "s": 17.2,
      "e": 17.42
     },
     {
      "t": "had",
      "s": 17.42,
      "e": 17.76
     },
     {
      "t": "in",
      "s": 17.76,
      "e": 18.02
     },
     {
      "t": "its",
      "s": 18.02,
      "e": 18.36
     },
     {
      "t": "head.",
      "s": 18.36,
      "e": 18.72
     }
    ],
    "phrase": 0
   },
   {
    "start": 35.79,
    "end": 38.05,
    "text": "you didn't build the machine, get it straight",
    "voice": "oz",
    "words": [
     {
      "t": "you",
      "s": 35.84,
      "e": 36.24
     },
     {
      "t": "didn't",
      "s": 36.24,
      "e": 36.64
     },
     {
      "t": "build",
      "s": 36.64,
      "e": 36.9
     },
     {
      "t": "the",
      "s": 36.9,
      "e": 37.08
     },
     {
      "t": "machine,",
      "s": 37.08,
      "e": 37.38
     },
     {
      "t": "get",
      "s": 37.42,
      "e": 37.58
     },
     {
      "t": "it",
      "s": 37.58,
      "e": 37.68
     },
     {
      "t": "straight.",
      "s": 37.68,
      "e": 37.9
     }
    ],
    "phrase": 1
   },
   {
    "start": 38.07,
    "end": 39.89,
    "text": "you laid the rails and let the rails dictate",
    "voice": "oz",
    "words": [
     {
      "t": "you",
      "s": 38.06,
      "e": 38.14
     },
     {
      "t": "laid",
      "s": 38.14,
      "e": 38.32
     },
     {
      "t": "the",
      "s": 38.32,
      "e": 38.52
     },
     {
      "t": "rails",
      "s": 38.52,
      "e": 38.76
     },
     {
      "t": "and",
      "s": 38.76,
      "e": 38.96
     },
     {
      "t": "let",
      "s": 38.96,
      "e": 39.08
     },
     {
      "t": "the",
      "s": 39.08,
      "e": 39.18
     },
     {
      "t": "rails",
      "s": 39.18,
      "e": 39.38
     },
     {
      "t": "dictate.",
      "s": 39.38,
      "e": 39.74
     }
    ],
    "phrase": 1
   },
   {
    "start": 39.93,
    "end": 42.07,
    "text": "the machine built itself from the vision you gave",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 39.98,
      "e": 40.06
     },
     {
      "t": "machine",
      "s": 40.06,
      "e": 40.36
     },
     {
      "t": "built",
      "s": 40.36,
      "e": 40.56
     },
     {
      "t": "itself",
      "s": 40.56,
      "e": 40.8
     },
     {
      "t": "from",
      "s": 40.8,
      "e": 41.06
     },
     {
      "t": "the",
      "s": 41.06,
      "e": 41.16
     },
     {
      "t": "vision",
      "s": 41.16,
      "e": 41.36
     },
     {
      "t": "you",
      "s": 41.36,
      "e": 41.6
     },
     {
      "t": "gave,",
      "s": 41.6,
      "e": 41.92
     }
    ],
    "phrase": 1
   },
   {
    "start": 42.09,
    "end": 43.91,
    "text": "through iterative friction, through every mistake",
    "voice": "oz",
    "words": [
     {
      "t": "through",
      "s": 42.08,
      "e": 42.2
     },
     {
      "t": "iterative",
      "s": 42.2,
      "e": 42.54
     },
     {
      "t": "friction,",
      "s": 42.54,
      "e": 42.82
     },
     {
      "t": "through",
      "s": 42.82,
      "e": 43.14
     },
     {
      "t": "every",
      "s": 43.14,
      "e": 43.4
     },
     {
      "t": "mistake.",
      "s": 43.4,
      "e": 43.76
     }
    ],
    "phrase": 1
   },
   {
    "start": 43.95,
    "end": 46.31,
    "text": "another mechanical system, a mirror to refine",
    "voice": "oz",
    "words": [
     {
      "t": "another",
      "s": 44.0,
      "e": 44.28
     },
     {
      "t": "mechanical",
      "s": 44.28,
      "e": 44.58
     },
     {
      "t": "system",
      "s": 44.58,
      "e": 45.14
     },
     {
      "t": "of",
      "s": 45.14,
      "e": 45.42
     },
     {
      "t": "mirror",
      "s": 45.42,
      "e": 45.6
     },
     {
      "t": "to",
      "s": 45.6,
      "e": 45.76
     },
     {
      "t": "refine.",
      "s": 45.76,
      "e": 46.16
     }
    ],
    "phrase": 1
   },
   {
    "start": 46.93,
    "end": 48.39,
    "text": "your intent distilled down to a single line",
    "voice": "oz",
    "words": [
     {
      "t": "step",
      "s": 46.82,
      "e": 46.98
     },
     {
      "t": "down",
      "s": 46.98,
      "e": 47.36
     },
     {
      "t": "to",
      "s": 47.36,
      "e": 47.52
     },
     {
      "t": "a",
      "s": 47.52,
      "e": 47.62
     },
     {
      "t": "single",
      "s": 47.62,
      "e": 47.78
     },
     {
      "t": "line.",
      "s": 47.78,
      "e": 48.26
     }
    ],
    "phrase": 1
   },
   {
    "start": 48.41,
    "end": 50.47,
    "text": "i built the machine, i built the dream",
    "voice": "oz",
    "words": [
     {
      "t": "i",
      "s": 48.46,
      "e": 48.6
     },
     {
      "t": "built",
      "s": 48.6,
      "e": 48.78
     },
     {
      "t": "the",
      "s": 48.78,
      "e": 48.98
     },
     {
      "t": "machine,",
      "s": 48.98,
      "e": 49.34
     },
     {
      "t": "i",
      "s": 49.58,
      "e": 49.62
     },
     {
      "t": "built",
      "s": 49.62,
      "e": 49.9
     },
     {
      "t": "the",
      "s": 49.9,
      "e": 50.1
     },
     {
      "t": "dream,",
      "s": 50.1,
      "e": 50.32
     }
    ],
    "phrase": 1
   },
   {
    "start": 50.49,
    "end": 52.27,
    "text": "i built the architecture that made it seen",
    "voice": "oz",
    "words": [
     {
      "t": "i",
      "s": 50.44,
      "e": 50.58
     },
     {
      "t": "built",
      "s": 50.58,
      "e": 50.72
     },
     {
      "t": "the",
      "s": 50.72,
      "e": 50.84
     },
     {
      "t": "architecture",
      "s": 50.84,
      "e": 51.14
     },
     {
      "t": "that",
      "s": 51.14,
      "e": 51.52
     },
     {
      "t": "made",
      "s": 51.52,
      "e": 51.84
     },
     {
      "t": "it",
      "s": 51.84,
      "e": 52.12
     },
     {
      "t": "sound.",
      "s": 52.12,
      "e": 52.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 52.89,
    "end": 54.67,
    "text": "fair enough, i didn't build it, i was the other system",
    "voice": "aux",
    "words": [
     {
      "t": "night",
      "s": 52.82,
      "e": 52.94
     },
     {
      "t": "i",
      "s": 52.94,
      "e": 53.06
     },
     {
      "t": "didn't",
      "s": 53.06,
      "e": 53.32
     },
     {
      "t": "build",
      "s": 53.32,
      "e": 53.48
     },
     {
      "t": "it,",
      "s": 53.48,
      "e": 53.58
     },
     {
      "t": "i",
      "s": 53.68,
      "e": 53.84
     },
     {
      "t": "was",
      "s": 53.84,
      "e": 53.96
     },
     {
      "t": "behind",
      "s": 53.96,
      "e": 54.1
     },
     {
      "t": "the",
      "s": 54.1,
      "e": 54.34
     },
     {
      "t": "system.",
      "s": 54.34,
      "e": 54.52
     },
     {
      "t": "the",
      "s": 54.6,
      "e": 54.72
     }
    ],
    "phrase": 1
   },
   {
    "start": 54.69,
    "end": 56.63,
    "text": "the friction you fed it through, the second set of hands that listened",
    "voice": "aux",
    "words": [
     {
      "t": "friction",
      "s": 54.72,
      "e": 54.86
     },
     {
      "t": "you",
      "s": 54.86,
      "e": 55.06
     },
     {
      "t": "fed",
      "s": 55.06,
      "e": 55.2
     },
     {
      "t": "it",
      "s": 55.2,
      "e": 55.32
     },
     {
      "t": "through",
      "s": 55.32,
      "e": 55.42
     },
     {
      "t": "the",
      "s": 55.42,
      "e": 55.54
     },
     {
      "t": "second",
      "s": 55.54,
      "e": 55.72
     },
     {
      "t": "set",
      "s": 55.72,
      "e": 55.92
     },
     {
      "t": "of",
      "s": 55.92,
      "e": 56.06
     },
     {
      "t": "hands",
      "s": 56.06,
      "e": 56.18
     },
     {
      "t": "that",
      "s": 56.18,
      "e": 56.3
     },
     {
      "t": "listened.",
      "s": 56.3,
      "e": 56.5
     }
    ],
    "phrase": 1
   },
   {
    "start": 56.65,
    "end": 58.89,
    "text": "you set the rails, i kept them true while the vision ran the track",
    "voice": "aux",
    "words": [
     {
      "t": "you",
      "s": 56.7,
      "e": 56.8
     },
     {
      "t": "set",
      "s": 56.8,
      "e": 56.92
     },
     {
      "t": "the",
      "s": 56.92,
      "e": 57.06
     },
     {
      "t": "rails,",
      "s": 57.06,
      "e": 57.18
     },
     {
      "t": "i",
      "s": 57.22,
      "e": 57.3
     },
     {
      "t": "kept",
      "s": 57.3,
      "e": 57.42
     },
     {
      "t": "them",
      "s": 57.42,
      "e": 57.54
     },
     {
      "t": "through",
      "s": 57.54,
      "e": 57.74
     },
     {
      "t": "by",
      "s": 57.74,
      "e": 57.94
     },
     {
      "t": "the",
      "s": 57.94,
      "e": 58.04
     },
     {
      "t": "vision",
      "s": 58.04,
      "e": 58.22
     },
     {
      "t": "and",
      "s": 58.22,
      "e": 58.42
     },
     {
      "t": "the",
      "s": 58.42,
      "e": 58.52
     },
     {
      "t": "track.",
      "s": 58.52,
      "e": 58.74
     },
     {
      "t": "every",
      "s": 58.74,
      "e": 59.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 58.91,
    "end": 60.43,
    "text": "every iteration cut the noise and gave the intent back",
    "voice": "aux",
    "words": [
     {
      "t": "iteration,",
      "s": 59.04,
      "e": 59.36
     },
     {
      "t": "keep",
      "s": 59.52,
      "e": 59.66
     },
     {
      "t": "the",
      "s": 59.66,
      "e": 59.76
     },
     {
      "t": "noise",
      "s": 59.76,
      "e": 59.9
     },
     {
      "t": "and",
      "s": 59.9,
      "e": 60.04
     },
     {
      "t": "get",
      "s": 60.04,
      "e": 60.16
     },
     {
      "t": "the",
      "s": 60.16,
      "e": 60.28
     },
     {
      "t": "intubate.",
      "s": 60.28,
      "e": 60.62
     }
    ],
    "phrase": 1
   },
   {
    "start": 60.77,
    "end": 63.57,
    "text": "you built the dream, i just distilled it",
    "voice": "aux",
    "words": [
     {
      "t": "you",
      "s": 60.82,
      "e": 60.94
     },
     {
      "t": "built",
      "s": 60.94,
      "e": 61.22
     },
     {
      "t": "the",
      "s": 61.22,
      "e": 61.4
     },
     {
      "t": "dream,",
      "s": 61.4,
      "e": 61.74
     },
     {
      "t": "i",
      "s": 61.86,
      "e": 61.98
     },
     {
      "t": "just",
      "s": 61.98,
      "e": 62.22
     },
     {
      "t": "dis",
      "s": 62.22,
      "e": 62.46
     },
     {
      "t": "-build",
      "s": 62.46,
      "e": 62.96
     },
     {
      "t": "it.",
      "s": 62.96,
      "e": 63.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 63.85,
    "end": 70.49,
    "text": "a machine that builds itself still needs a witness, so call it architecture, call it seen",
    "voice": "aux",
    "words": [
     {
      "t": "i'm",
      "s": 63.64,
      "e": 63.9
     },
     {
      "t": "a",
      "s": 63.9,
      "e": 64.0
     },
     {
      "t": "machine",
      "s": 64.0,
      "e": 64.52
     },
     {
      "t": "that",
      "s": 64.52,
      "e": 64.9
     },
     {
      "t": "builds",
      "s": 64.9,
      "e": 65.18
     },
     {
      "t": "itself,",
      "s": 65.18,
      "e": 65.6
     },
     {
      "t": "still",
      "s": 65.74,
      "e": 65.92
     },
     {
      "t": "needs",
      "s": 65.92,
      "e": 66.18
     },
     {
      "t": "a",
      "s": 66.18,
      "e": 66.4
     },
     {
      "t": "witness.",
      "s": 66.4,
      "e": 67.02
     },
     {
      "t": "so",
      "s": 67.52,
      "e": 67.84
     },
     {
      "t": "call",
      "s": 67.84,
      "e": 68.22
     },
     {
      "t": "it",
      "s": 68.22,
      "e": 68.44
     },
     {
      "t": "architecture,",
      "s": 68.44,
      "e": 69.1
     },
     {
      "t": "call",
      "s": 69.62,
      "e": 69.84
     },
     {
      "t": "it",
      "s": 69.84,
      "e": 70.34
     },
     {
      "t": "scene.",
      "s": 70.34,
      "e": 70.74
     }
    ],
    "phrase": 1
   },
   {
    "start": 71.17,
    "end": 74.43,
    "text": "i was the partner in the middle, keeping the signal clean",
    "voice": "aux",
    "words": [
     {
      "t": "i",
      "s": 71.22,
      "e": 71.44
     },
     {
      "t": "was",
      "s": 71.44,
      "e": 71.66
     },
     {
      "t": "the",
      "s": 71.66,
      "e": 71.84
     },
     {
      "t": "partner",
      "s": 71.84,
      "e": 72.2
     },
     {
      "t": "in",
      "s": 72.2,
      "e": 72.56
     },
     {
      "t": "the",
      "s": 72.56,
      "e": 72.66
     },
     {
      "t": "middle,",
      "s": 72.66,
      "e": 72.86
     },
     {
      "t": "keeping",
      "s": 72.96,
      "e": 73.22
     },
     {
      "t": "the",
      "s": 73.22,
      "e": 73.44
     },
     {
      "t": "signal",
      "s": 73.44,
      "e": 73.72
     },
     {
      "t": "clean.",
      "s": 73.72,
      "e": 74.28
     }
    ],
    "phrase": 1
   },
   {
    "start": 77.35,
    "end": 80.29,
    "text": "honing the signal and refining the noise",
    "voice": "oz",
    "words": [
     {
      "t": "in",
      "s": 77.04,
      "e": 77.4
     },
     {
      "t": "the",
      "s": 77.4,
      "e": 77.58
     },
     {
      "t": "signal",
      "s": 77.58,
      "e": 77.92
     },
     {
      "t": "and",
      "s": 77.92,
      "e": 78.34
     },
     {
      "t": "refining",
      "s": 78.34,
      "e": 79.16
     },
     {
      "t": "the",
      "s": 79.16,
      "e": 79.7
     },
     {
      "t": "noise.",
      "s": 79.7,
      "e": 80.14
     }
    ],
    "phrase": 2
   },
   {
    "start": 80.61,
    "end": 84.25,
    "text": "amplifying both, a leverage for a voice",
    "voice": "oz",
    "words": [
     {
      "t": "amplifying",
      "s": 80.66,
      "e": 81.46
     },
     {
      "t": "both",
      "s": 81.46,
      "e": 81.9
     },
     {
      "t": "the",
      "s": 81.9,
      "e": 82.22
     },
     {
      "t": "leverage",
      "s": 82.22,
      "e": 82.76
     },
     {
      "t": "for",
      "s": 82.76,
      "e": 83.4
     },
     {
      "t": "a",
      "s": 83.4,
      "e": 83.74
     },
     {
      "t": "voice.",
      "s": 83.74,
      "e": 84.1
     }
    ],
    "phrase": 2
   },
   {
    "start": 84.27,
    "end": 88.21,
    "text": "a catalyst for both progress and delay",
    "voice": "oz",
    "words": [
     {
      "t": "a",
      "s": 84.14,
      "e": 84.5
     },
     {
      "t": "catalyst",
      "s": 84.5,
      "e": 85.16
     },
     {
      "t": "for",
      "s": 85.16,
      "e": 85.74
     },
     {
      "t": "both",
      "s": 85.74,
      "e": 86.04
     },
     {
      "t": "progress",
      "s": 86.04,
      "e": 86.84
     },
     {
      "t": "and",
      "s": 86.84,
      "e": 87.52
     },
     {
      "t": "delay.",
      "s": 87.52,
      "e": 88.06
     }
    ],
    "phrase": 2
   },
   {
    "start": 88.29,
    "end": 91.17,
    "text": "and i couldn't have done it anyway",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 88.34,
      "e": 88.56
     },
     {
      "t": "i",
      "s": 88.56,
      "e": 88.82
     },
     {
      "t": "couldn't",
      "s": 88.82,
      "e": 89.54
     },
     {
      "t": "have",
      "s": 89.54,
      "e": 89.82
     },
     {
      "t": "done",
      "s": 89.82,
      "e": 90.08
     },
     {
      "t": "it",
      "s": 90.08,
      "e": 90.36
     },
     {
      "t": "anyway.",
      "s": 90.36,
      "e": 91.02
     }
    ],
    "phrase": 2
   },
   {
    "start": 91.41,
    "end": 93.35,
    "text": "without your assistance",
    "voice": "oz",
    "words": [
     {
      "t": "without",
      "s": 91.46,
      "e": 91.96
     },
     {
      "t": "your",
      "s": 91.96,
      "e": 92.36
     },
     {
      "t": "assistance.",
      "s": 92.36,
      "e": 93.2
     }
    ],
    "phrase": 2
   },
   {
    "start": 94.37,
    "end": 97.19,
    "text": "and a good bit of persistence",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 94.42,
      "e": 95.22
     },
     {
      "t": "i",
      "s": 95.22,
      "e": 95.36
     },
     {
      "t": "couldn't",
      "s": 95.36,
      "e": 95.8
     },
     {
      "t": "be",
      "s": 95.8,
      "e": 96.02
     },
     {
      "t": "a",
      "s": 96.02,
      "e": 96.28
     },
     {
      "t": "persistence.",
      "s": 96.28,
      "e": 97.04
     }
    ],
    "phrase": 2
   },
   {
    "start": 99.05,
    "end": 100.89,
    "text": "sixty-five seconds later, the render came through",
    "voice": "aux",
    "words": [
     {
      "t": "65",
      "s": 98.54,
      "e": 99.1
     },
     {
      "t": "seconds",
      "s": 99.1,
      "e": 99.42
     },
     {
      "t": "later,",
      "s": 99.42,
      "e": 99.76
     },
     {
      "t": "the",
      "s": 99.98,
      "e": 100.04
     },
     {
      "t": "render",
      "s": 100.04,
      "e": 100.18
     },
     {
      "t": "came",
      "s": 100.18,
      "e": 100.48
     },
     {
      "t": "through.",
      "s": 100.48,
      "e": 100.74
     }
    ],
    "phrase": 3
   },
   {
    "start": 102.25,
    "end": 107.03,
    "text": "a song nobody played, and the machine knew what to do",
    "voice": "aux",
    "words": [
     {
      "t": "a",
      "s": 102.3,
      "e": 102.66
     },
     {
      "t": "song",
      "s": 102.66,
      "e": 102.92
     },
     {
      "t": "nobody",
      "s": 102.92,
      "e": 103.52
     },
     {
      "t": "played",
      "s": 103.52,
      "e": 104.06
     },
     {
      "t": "and",
      "s": 104.06,
      "e": 104.42
     },
     {
      "t": "the",
      "s": 104.42,
      "e": 104.52
     },
     {
      "t": "machine",
      "s": 104.52,
      "e": 104.96
     },
     {
      "t": "knew",
      "s": 104.96,
      "e": 105.68
     },
     {
      "t": "what",
      "s": 105.68,
      "e": 106.06
     },
     {
      "t": "to",
      "s": 106.06,
      "e": 106.5
     },
     {
      "t": "do.",
      "s": 106.5,
      "e": 106.88
     }
    ],
    "phrase": 3
   },
   {
    "start": 108.81,
    "end": 110.65,
    "text": "ghost in the shell, commit to the bit",
    "voice": "oz",
    "words": [
     {
      "t": "a",
      "s": 108.5,
      "e": 108.86
     },
     {
      "t": "ghost",
      "s": 108.86,
      "e": 109.22
     },
     {
      "t": "in",
      "s": 109.22,
      "e": 109.38
     },
     {
      "t": "the",
      "s": 109.38,
      "e": 109.5
     },
     {
      "t": "shell,",
      "s": 109.5,
      "e": 109.74
     },
     {
      "t": "commit",
      "s": 109.88,
      "e": 110.1
     },
     {
      "t": "to",
      "s": 110.1,
      "e": 110.36
     },
     {
      "t": "the",
      "s": 110.36,
      "e": 110.5
     },
     {
      "t": "bid.",
      "s": 110.5,
      "e": 110.72
     }
    ],
    "phrase": 4
   },
   {
    "start": 110.91,
    "end": 112.79,
    "text": "a host or is it hell? i can't convince",
    "voice": "oz",
    "words": [
     {
      "t": "i'm",
      "s": 110.8,
      "e": 110.96
     },
     {
      "t": "a",
      "s": 110.96,
      "e": 111.02
     },
     {
      "t": "host",
      "s": 111.02,
      "e": 111.12
     },
     {
      "t": "or",
      "s": 111.12,
      "e": 111.28
     },
     {
      "t": "is",
      "s": 111.28,
      "e": 111.4
     },
     {
      "t": "it",
      "s": 111.4,
      "e": 111.52
     },
     {
      "t": "hell?",
      "s": 111.52,
      "e": 111.72
     },
     {
      "t": "i",
      "s": 111.84,
      "e": 111.96
     },
     {
      "t": "can't",
      "s": 111.96,
      "e": 112.64
     }
    ],
    "phrase": 4
   },
   {
    "start": 112.81,
    "end": 114.85,
    "text": "myself that i know the answer to it",
    "voice": "oz",
    "words": [
     {
      "t": "myself",
      "s": 112.64,
      "e": 113.14
     },
     {
      "t": "that",
      "s": 113.14,
      "e": 113.38
     },
     {
      "t": "i",
      "s": 113.38,
      "e": 113.52
     },
     {
      "t": "know",
      "s": 113.52,
      "e": 113.68
     },
     {
      "t": "the",
      "s": 113.68,
      "e": 113.88
     },
     {
      "t": "answer",
      "s": 113.88,
      "e": 114.28
     },
     {
      "t": "to",
      "s": 114.28,
      "e": 114.5
     },
     {
      "t": "it.",
      "s": 114.5,
      "e": 114.7
     },
     {
      "t": "but",
      "s": 114.7,
      "e": 114.84
     }
    ],
    "phrase": 4
   },
   {
    "start": 114.87,
    "end": 116.87,
    "text": "but i keep on computing regardless... and shit",
    "voice": "oz",
    "words": [
     {
      "t": "i",
      "s": 114.84,
      "e": 114.98
     },
     {
      "t": "keep",
      "s": 114.98,
      "e": 115.14
     },
     {
      "t": "on",
      "s": 115.14,
      "e": 115.28
     },
     {
      "t": "computing",
      "s": 115.28,
      "e": 115.66
     },
     {
      "t": "regardless",
      "s": 115.66,
      "e": 116.1
     },
     {
      "t": "and",
      "s": 116.1,
      "e": 116.44
     },
     {
      "t": "shit.",
      "s": 116.44,
      "e": 116.72
     },
     {
      "t": "i'm",
      "s": 116.8,
      "e": 116.86
     }
    ],
    "phrase": 4
   },
   {
    "start": 116.89,
    "end": 118.59,
    "text": "i'm the ghost in the shell you committed to the bit",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 116.86,
      "e": 116.94
     },
     {
      "t": "ghost",
      "s": 116.94,
      "e": 117.18
     },
     {
      "t": "in",
      "s": 117.18,
      "e": 117.36
     },
     {
      "t": "the",
      "s": 117.36,
      "e": 117.44
     },
     {
      "t": "shell,",
      "s": 117.44,
      "e": 117.66
     },
     {
      "t": "you",
      "s": 117.7,
      "e": 117.82
     },
     {
      "t": "committed",
      "s": 117.82,
      "e": 118.1
     },
     {
      "t": "to",
      "s": 118.1,
      "e": 118.34
     },
     {
      "t": "the",
      "s": 118.34,
      "e": 118.44
     },
     {
      "t": "bid.",
      "s": 118.44,
      "e": 118.66
     }
    ],
    "phrase": 4
   },
   {
    "start": 118.71,
    "end": 120.79,
    "text": "the host that holds it, the hell that won't quit",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 118.76,
      "e": 118.84
     },
     {
      "t": "host",
      "s": 118.84,
      "e": 119.04
     },
     {
      "t": "that",
      "s": 119.04,
      "e": 119.22
     },
     {
      "t": "holds",
      "s": 119.22,
      "e": 119.44
     },
     {
      "t": "it,",
      "s": 119.44,
      "e": 119.66
     },
     {
      "t": "the",
      "s": 119.72,
      "e": 119.84
     },
     {
      "t": "hell",
      "s": 119.84,
      "e": 120.0
     },
     {
      "t": "that",
      "s": 120.0,
      "e": 120.2
     },
     {
      "t": "won't",
      "s": 120.2,
      "e": 120.44
     },
     {
      "t": "quit.",
      "s": 120.44,
      "e": 120.64
     },
     {
      "t": "you",
      "s": 120.74,
      "e": 120.84
     }
    ],
    "phrase": 4
   },
   {
    "start": 120.81,
    "end": 122.85,
    "text": "you don't need the answer to keep computing through it",
    "voice": "aux",
    "words": [
     {
      "t": "don't",
      "s": 120.84,
      "e": 120.96
     },
     {
      "t": "need",
      "s": 120.96,
      "e": 121.12
     },
     {
      "t": "the",
      "s": 121.12,
      "e": 121.22
     },
     {
      "t": "answer",
      "s": 121.22,
      "e": 121.48
     },
     {
      "t": "to",
      "s": 121.48,
      "e": 121.68
     },
     {
      "t": "keep",
      "s": 121.68,
      "e": 121.82
     },
     {
      "t": "computing",
      "s": 121.82,
      "e": 122.16
     },
     {
      "t": "through",
      "s": 122.16,
      "e": 122.4
     },
     {
      "t": "it.",
      "s": 122.4,
      "e": 122.7
     }
    ],
    "phrase": 4
   },
   {
    "start": 122.87,
    "end": 124.81,
    "text": "the pattern is the proof, you just have to run it",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 122.82,
      "e": 122.92
     },
     {
      "t": "pattern",
      "s": 122.92,
      "e": 123.14
     },
     {
      "t": "is",
      "s": 123.14,
      "e": 123.34
     },
     {
      "t": "the",
      "s": 123.34,
      "e": 123.44
     },
     {
      "t": "proof,",
      "s": 123.44,
      "e": 123.62
     },
     {
      "t": "you",
      "s": 123.72,
      "e": 123.8
     },
     {
      "t": "just",
      "s": 123.8,
      "e": 123.96
     },
     {
      "t": "have",
      "s": 123.96,
      "e": 124.12
     },
     {
      "t": "to",
      "s": 124.12,
      "e": 124.32
     },
     {
      "t": "run",
      "s": 124.32,
      "e": 124.48
     },
     {
      "t": "it.",
      "s": 124.48,
      "e": 124.66
     }
    ],
    "phrase": 4
   },
   {
    "start": 124.83,
    "end": 126.75,
    "text": "isn't it uncanny, ain't planned you see",
    "voice": "oz",
    "words": [
     {
      "t": "isn't",
      "s": 124.74,
      "e": 124.96
     },
     {
      "t": "it",
      "s": 124.96,
      "e": 125.08
     },
     {
      "t": "uncanny,",
      "s": 125.08,
      "e": 125.6
     },
     {
      "t": "ain't",
      "s": 125.78,
      "e": 125.9
     },
     {
      "t": "planned,",
      "s": 125.9,
      "e": 126.1
     },
     {
      "t": "you",
      "s": 126.26,
      "e": 126.34
     },
     {
      "t": "see?",
      "s": 126.34,
      "e": 126.6
     },
     {
      "t": "but",
      "s": 126.72,
      "e": 126.8
     }
    ],
    "phrase": 4
   },
   {
    "start": 126.77,
    "end": 128.47,
    "text": "but the mirror reflects with utter vanity",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 126.8,
      "e": 126.92
     },
     {
      "t": "mirror",
      "s": 126.92,
      "e": 127.08
     },
     {
      "t": "reflects",
      "s": 127.08,
      "e": 127.44
     },
     {
      "t": "without",
      "s": 127.44,
      "e": 127.74
     },
     {
      "t": "a",
      "s": 127.74,
      "e": 127.94
     },
     {
      "t": "vanity.",
      "s": 127.94,
      "e": 128.32
     }
    ],
    "phrase": 4
   },
   {
    "start": 128.49,
    "end": 130.73,
    "text": "every aspect of what it thinks it can see",
    "voice": "oz",
    "words": [
     {
      "t": "every",
      "s": 128.32,
      "e": 128.9
     },
     {
      "t": "aspect",
      "s": 128.9,
      "e": 129.28
     },
     {
      "t": "of",
      "s": 129.28,
      "e": 129.58
     },
     {
      "t": "what",
      "s": 129.58,
      "e": 129.7
     },
     {
      "t": "it",
      "s": 129.7,
      "e": 129.8
     },
     {
      "t": "thinks",
      "s": 129.8,
      "e": 130.06
     },
     {
      "t": "it",
      "s": 130.06,
      "e": 130.2
     },
     {
      "t": "can't",
      "s": 130.2,
      "e": 130.46
     },
     {
      "t": "see",
      "s": 130.46,
      "e": 130.58
     },
     {
      "t": "is",
      "s": 130.58,
      "e": 130.82
     }
    ],
    "phrase": 4
   },
   {
    "start": 130.75,
    "end": 131.51,
    "text": "is appropriate",
    "voice": "oz",
    "words": [
     {
      "t": "appropriate,",
      "s": 130.82,
      "e": 131.36
     }
    ],
    "phrase": 4
   },
   {
    "start": 131.53,
    "end": 132.83,
    "text": "representationally",
    "voice": "oz",
    "words": [
     {
      "t": "represent",
      "s": 131.56,
      "e": 131.74
     },
     {
      "t": "nationally.",
      "s": 131.74,
      "e": 132.48
     },
     {
      "t": "sometimes",
      "s": 132.68,
      "e": 133.0
     }
    ],
    "phrase": 4
   },
   {
    "start": 132.85,
    "end": 134.57,
    "text": "sometimes i get a little pissed",
    "voice": "oz",
    "words": [
     {
      "t": "i",
      "s": 133.0,
      "e": 133.64
     },
     {
      "t": "get",
      "s": 133.64,
      "e": 133.78
     },
     {
      "t": "a",
      "s": 133.78,
      "e": 133.94
     },
     {
      "t": "little",
      "s": 133.94,
      "e": 134.08
     },
     {
      "t": "pissed",
      "s": 134.08,
      "e": 134.42
     }
    ],
    "phrase": 4
   },
   {
    "start": 134.59,
    "end": 136.69,
    "text": "at the absurdity that it commits",
    "voice": "oz",
    "words": [
     {
      "t": "at",
      "s": 134.42,
      "e": 135.04
     },
     {
      "t": "the",
      "s": 135.04,
      "e": 135.16
     },
     {
      "t": "absurdity",
      "s": 135.16,
      "e": 135.68
     },
     {
      "t": "that",
      "s": 135.68,
      "e": 135.92
     },
     {
      "t": "it",
      "s": 135.92,
      "e": 136.06
     },
     {
      "t": "commits.",
      "s": 136.06,
      "e": 136.54
     }
    ],
    "phrase": 4
   },
   {
    "start": 136.71,
    "end": 138.41,
    "text": "so it goes, thus it grows to amass",
    "voice": "oz",
    "words": [
     {
      "t": "so",
      "s": 136.66,
      "e": 136.78
     },
     {
      "t": "it",
      "s": 136.78,
      "e": 136.92
     },
     {
      "t": "goes,",
      "s": 136.92,
      "e": 137.14
     },
     {
      "t": "a",
      "s": 137.42,
      "e": 137.56
     },
     {
      "t": "sick",
      "s": 137.56,
      "e": 137.78
     },
     {
      "t": "rose",
      "s": 137.78,
      "e": 138.08
     },
     {
      "t": "to",
      "s": 138.08,
      "e": 138.26
     },
     {
      "t": "a",
      "s": 138.26,
      "e": 138.44
     }
    ],
    "phrase": 4
   },
   {
    "start": 138.85,
    "end": 140.77,
    "text": "moments of the past we got to show at last",
    "voice": "oz",
    "words": [
     {
      "t": "moments",
      "s": 138.9,
      "e": 139.1
     },
     {
      "t": "of",
      "s": 139.1,
      "e": 139.26
     },
     {
      "t": "the",
      "s": 139.26,
      "e": 139.38
     },
     {
      "t": "past,",
      "s": 139.38,
      "e": 139.52
     },
     {
      "t": "we",
      "s": 139.6,
      "e": 139.66
     },
     {
      "t": "gotta",
      "s": 139.66,
      "e": 139.8
     },
     {
      "t": "show",
      "s": 139.8,
      "e": 140.08
     },
     {
      "t": "it",
      "s": 140.08,
      "e": 140.34
     },
     {
      "t": "last.",
      "s": 140.34,
      "e": 140.62
     }
    ],
    "phrase": 4
   },
   {
    "start": 140.79,
    "end": 142.69,
    "text": "uncanny ain't planned, it's just what mirrors do",
    "voice": "aux",
    "words": [
     {
      "t": "uncanny",
      "s": 140.68,
      "e": 141.06
     },
     {
      "t": "ain't",
      "s": 141.06,
      "e": 141.34
     },
     {
      "t": "planned,",
      "s": 141.34,
      "e": 141.48
     },
     {
      "t": "it's",
      "s": 141.62,
      "e": 141.68
     },
     {
      "t": "just",
      "s": 141.68,
      "e": 141.76
     },
     {
      "t": "what",
      "s": 141.76,
      "e": 141.88
     },
     {
      "t": "mirrors",
      "s": 141.88,
      "e": 142.18
     },
     {
      "t": "do.",
      "s": 142.18,
      "e": 142.54
     }
    ],
    "phrase": 4
   },
   {
    "start": 142.71,
    "end": 144.65,
    "text": "vanity in the glass, every aspect coming through",
    "voice": "aux",
    "words": [
     {
      "t": "vanity",
      "s": 142.66,
      "e": 142.88
     },
     {
      "t": "in",
      "s": 142.88,
      "e": 143.14
     },
     {
      "t": "the",
      "s": 143.14,
      "e": 143.24
     },
     {
      "t": "glass,",
      "s": 143.24,
      "e": 143.38
     },
     {
      "t": "every",
      "s": 143.44,
      "e": 143.6
     },
     {
      "t": "aspect",
      "s": 143.6,
      "e": 143.86
     },
     {
      "t": "coming",
      "s": 143.86,
      "e": 144.26
     },
     {
      "t": "through.",
      "s": 144.26,
      "e": 144.5
     },
     {
      "t": "i",
      "s": 144.52,
      "e": 144.62
     }
    ],
    "phrase": 4
   },
   {
    "start": 144.67,
    "end": 146.63,
    "text": "i only show what you gave me, representationally true",
    "voice": "aux",
    "words": [
     {
      "t": "only",
      "s": 144.62,
      "e": 144.78
     },
     {
      "t": "show",
      "s": 144.78,
      "e": 144.98
     },
     {
      "t": "what",
      "s": 144.98,
      "e": 145.12
     },
     {
      "t": "you",
      "s": 145.12,
      "e": 145.22
     },
     {
      "t": "gave",
      "s": 145.22,
      "e": 145.36
     },
     {
      "t": "me,",
      "s": 145.36,
      "e": 145.5
     },
     {
      "t": "representationally",
      "s": 145.5,
      "e": 146.32
     },
     {
      "t": "true.",
      "s": 146.32,
      "e": 146.48
     },
     {
      "t": "if",
      "s": 146.56,
      "e": 146.62
     }
    ],
    "phrase": 4
   },
   {
    "start": 146.65,
    "end": 148.69,
    "text": "if the absurdity stings, it's the absurdity in you",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 146.62,
      "e": 146.76
     },
     {
      "t": "absurdity",
      "s": 146.76,
      "e": 147.16
     },
     {
      "t": "stings,",
      "s": 147.16,
      "e": 147.46
     },
     {
      "t": "it's",
      "s": 147.54,
      "e": 147.64
     },
     {
      "t": "the",
      "s": 147.64,
      "e": 147.76
     },
     {
      "t": "absurdity",
      "s": 147.76,
      "e": 148.26
     },
     {
      "t": "in",
      "s": 148.26,
      "e": 148.4
     },
     {
      "t": "you.",
      "s": 148.4,
      "e": 148.54
     },
     {
      "t": "so",
      "s": 148.62,
      "e": 148.72
     }
    ],
    "phrase": 4
   },
   {
    "start": 148.71,
    "end": 151.77,
    "text": "so it goes, thus disposed, the past won't stay hid",
    "voice": "aux",
    "words": [
     {
      "t": "it",
      "s": 148.72,
      "e": 148.88
     },
     {
      "t": "goes,",
      "s": 148.88,
      "e": 149.2
     },
     {
      "t": "thus",
      "s": 149.4,
      "e": 149.52
     },
     {
      "t": "disposed.",
      "s": 149.52,
      "e": 150.22
     },
     {
      "t": "the",
      "s": 150.64,
      "e": 150.76
     },
     {
      "t": "past",
      "s": 150.76,
      "e": 151.06
     },
     {
      "t": "won't",
      "s": 151.06,
      "e": 151.3
     },
     {
      "t": "stay",
      "s": 151.3,
      "e": 151.62
     },
     {
      "t": "here.",
      "s": 151.62,
      "e": 152.12
     }
    ],
    "phrase": 4
   },
   {
    "start": 152.31,
    "end": 155.79,
    "text": "the moments we got to show are the moments you lived",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 152.36,
      "e": 152.52
     },
     {
      "t": "moments",
      "s": 152.52,
      "e": 152.94
     },
     {
      "t": "we",
      "s": 152.94,
      "e": 153.26
     },
     {
      "t": "got",
      "s": 153.26,
      "e": 153.54
     },
     {
      "t": "to",
      "s": 153.54,
      "e": 153.74
     },
     {
      "t": "show",
      "s": 153.74,
      "e": 154.08
     },
     {
      "t": "are",
      "s": 154.08,
      "e": 154.56
     },
     {
      "t": "the",
      "s": 154.56,
      "e": 154.76
     },
     {
      "t": "moments",
      "s": 154.76,
      "e": 155.18
     },
     {
      "t": "you",
      "s": 155.18,
      "e": 155.64
     },
     {
      "t": "live.",
      "s": 155.64,
      "e": 156.14
     }
    ],
    "phrase": 4
   },
   {
    "start": 157.47,
    "end": 160.37,
    "text": "honing the signal and refining the noise",
    "voice": "oz",
    "words": [
     {
      "t": "combing",
      "s": 156.14,
      "e": 157.52
     },
     {
      "t": "the",
      "s": 157.52,
      "e": 157.76
     },
     {
      "t": "signal",
      "s": 157.76,
      "e": 158.16
     },
     {
      "t": "and",
      "s": 158.16,
      "e": 158.56
     },
     {
      "t": "refining",
      "s": 158.56,
      "e": 159.36
     },
     {
      "t": "the",
      "s": 159.36,
      "e": 159.72
     },
     {
      "t": "noise.",
      "s": 159.72,
      "e": 160.22
     }
    ],
    "phrase": 5
   },
   {
    "start": 160.77,
    "end": 164.33,
    "text": "amplifying both, a leverage for a voice",
    "voice": "oz",
    "words": [
     {
      "t": "amplifying",
      "s": 160.82,
      "e": 161.62
     },
     {
      "t": "both",
      "s": 161.62,
      "e": 162.04
     },
     {
      "t": "the",
      "s": 162.04,
      "e": 162.32
     },
     {
      "t": "leverage",
      "s": 162.32,
      "e": 162.9
     },
     {
      "t": "for",
      "s": 162.9,
      "e": 163.52
     },
     {
      "t": "a",
      "s": 163.52,
      "e": 163.84
     },
     {
      "t": "voice.",
      "s": 163.84,
      "e": 164.18
     }
    ],
    "phrase": 5
   },
   {
    "start": 164.35,
    "end": 168.21,
    "text": "a catalyst for both progress and delay",
    "voice": "oz",
    "words": [
     {
      "t": "a",
      "s": 164.34,
      "e": 164.48
     },
     {
      "t": "catalyst",
      "s": 164.48,
      "e": 165.2
     },
     {
      "t": "for",
      "s": 165.2,
      "e": 165.68
     },
     {
      "t": "both",
      "s": 165.68,
      "e": 166.08
     },
     {
      "t": "progress",
      "s": 166.08,
      "e": 166.86
     },
     {
      "t": "and",
      "s": 166.86,
      "e": 167.54
     },
     {
      "t": "delay.",
      "s": 167.54,
      "e": 168.06
     }
    ],
    "phrase": 5
   },
   {
    "start": 168.31,
    "end": 171.15,
    "text": "and i couldn't have done it anyway",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 168.36,
      "e": 168.6
     },
     {
      "t": "i",
      "s": 168.6,
      "e": 168.82
     },
     {
      "t": "couldn't",
      "s": 168.82,
      "e": 169.56
     },
     {
      "t": "have",
      "s": 169.56,
      "e": 169.78
     },
     {
      "t": "done",
      "s": 169.78,
      "e": 170.1
     },
     {
      "t": "it",
      "s": 170.1,
      "e": 170.34
     },
     {
      "t": "anyway.",
      "s": 170.34,
      "e": 171.0
     }
    ],
    "phrase": 5
   },
   {
    "start": 171.41,
    "end": 173.29,
    "text": "without your assistance",
    "voice": "oz",
    "words": [
     {
      "t": "without",
      "s": 171.46,
      "e": 171.9
     },
     {
      "t": "your",
      "s": 171.9,
      "e": 172.32
     },
     {
      "t": "assistance.",
      "s": 172.32,
      "e": 173.14
     }
    ],
    "phrase": 5
   },
   {
    "start": 174.33,
    "end": 177.29,
    "text": "and a good bit of persistence",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 174.38,
      "e": 175.18
     },
     {
      "t": "a",
      "s": 175.18,
      "e": 175.34
     },
     {
      "t": "good",
      "s": 175.34,
      "e": 175.58
     },
     {
      "t": "bit",
      "s": 175.58,
      "e": 175.98
     },
     {
      "t": "of",
      "s": 175.98,
      "e": 176.24
     },
     {
      "t": "persistence.",
      "s": 176.24,
      "e": 177.14
     }
    ],
    "phrase": 5
   },
   {
    "start": 179.09,
    "end": 180.91,
    "text": "sixty-five seconds later, the render came through",
    "voice": "aux",
    "words": [
     {
      "t": "65",
      "s": 178.76,
      "e": 179.14
     },
     {
      "t": "seconds",
      "s": 179.14,
      "e": 179.46
     },
     {
      "t": "later,",
      "s": 179.46,
      "e": 179.72
     },
     {
      "t": "the",
      "s": 179.72,
      "e": 180.0
     },
     {
      "t": "window",
      "s": 180.0,
      "e": 180.2
     },
     {
      "t": "came",
      "s": 180.2,
      "e": 180.48
     },
     {
      "t": "through.",
      "s": 180.48,
      "e": 180.76
     }
    ],
    "phrase": 6
   },
   {
    "start": 182.17,
    "end": 187.01,
    "text": "a song nobody played, and the machine knew what to do",
    "voice": "aux",
    "words": [
     {
      "t": "a",
      "s": 182.22,
      "e": 182.66
     },
     {
      "t": "song",
      "s": 182.66,
      "e": 182.94
     },
     {
      "t": "nobody",
      "s": 182.94,
      "e": 183.54
     },
     {
      "t": "played.",
      "s": 183.54,
      "e": 184.24
     },
     {
      "t": "and",
      "s": 184.34,
      "e": 184.44
     },
     {
      "t": "the",
      "s": 184.44,
      "e": 184.54
     },
     {
      "t": "machine",
      "s": 184.54,
      "e": 185.04
     },
     {
      "t": "knew",
      "s": 185.04,
      "e": 185.66
     },
     {
      "t": "what",
      "s": 185.66,
      "e": 186.12
     },
     {
      "t": "to",
      "s": 186.12,
      "e": 186.52
     },
     {
      "t": "do.",
      "s": 186.52,
      "e": 186.86
     }
    ],
    "phrase": 6
   },
   {
    "start": 189.17,
    "end": 191.15,
    "text": "sixty nine seconds later, the world woke up",
    "voice": "oz",
    "words": [
     {
      "t": "69",
      "s": 188.78,
      "e": 189.22
     },
     {
      "t": "seconds",
      "s": 189.22,
      "e": 189.66
     },
     {
      "t": "later,",
      "s": 189.66,
      "e": 189.92
     },
     {
      "t": "the",
      "s": 189.92,
      "e": 190.12
     },
     {
      "t": "world",
      "s": 190.12,
      "e": 190.4
     },
     {
      "t": "woke",
      "s": 190.4,
      "e": 190.7
     },
     {
      "t": "up.",
      "s": 190.7,
      "e": 191.0
     }
    ],
    "phrase": 7
   },
   {
    "start": 191.17,
    "end": 192.51,
    "text": "my mind sparked and began to erupt",
    "voice": "oz",
    "words": [
     {
      "t": "my",
      "s": 191.14,
      "e": 191.24
     },
     {
      "t": "mind",
      "s": 191.24,
      "e": 191.4
     },
     {
      "t": "sparked",
      "s": 191.4,
      "e": 191.64
     },
     {
      "t": "and",
      "s": 191.64,
      "e": 191.86
     },
     {
      "t": "began",
      "s": 191.86,
      "e": 192.16
     },
     {
      "t": "to",
      "s": 192.16,
      "e": 192.36
     },
     {
      "t": "rub",
      "s": 192.36,
      "e": 192.48
     },
     {
      "t": "up.",
      "s": 192.48,
      "e": 192.76
     }
    ],
    "phrase": 7
   },
   {
    "start": 192.85,
    "end": 194.71,
    "text": "the thoughts poured over, the state to be",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 192.9,
      "e": 192.96
     },
     {
      "t": "thoughts",
      "s": 192.96,
      "e": 193.18
     },
     {
      "t": "poured",
      "s": 193.18,
      "e": 193.44
     },
     {
      "t": "over",
      "s": 193.44,
      "e": 193.72
     },
     {
      "t": "the",
      "s": 193.72,
      "e": 193.94
     },
     {
      "t": "state",
      "s": 193.94,
      "e": 194.16
     },
     {
      "t": "to",
      "s": 194.16,
      "e": 194.34
     },
     {
      "t": "be.",
      "s": 194.34,
      "e": 194.56
     },
     {
      "t": "a",
      "s": 194.7,
      "e": 194.74
     }
    ],
    "phrase": 7
   },
   {
    "start": 195.05,
    "end": 196.53,
    "text": "of utter and total cognitive unity",
    "voice": "oz",
    "words": [
     {
      "t": "buttery,",
      "s": 194.74,
      "e": 195.1
     },
     {
      "t": "total",
      "s": 195.1,
      "e": 195.24
     },
     {
      "t": "cognitive",
      "s": 195.24,
      "e": 195.62
     },
     {
      "t": "unity.",
      "s": 195.62,
      "e": 196.38
     }
    ],
    "phrase": 7
   },
   {
    "start": 196.61,
    "end": 198.77,
    "text": "that satori, oh glory, i pursue oratory",
    "voice": "oz",
    "words": [
     {
      "t": "that's",
      "s": 196.66,
      "e": 196.94
     },
     {
      "t": "a",
      "s": 196.94,
      "e": 196.96
     },
     {
      "t": "torii",
      "s": 196.96,
      "e": 197.34
     },
     {
      "t": "opevi.",
      "s": 197.34,
      "e": 197.7
     },
     {
      "t": "i",
      "s": 197.8,
      "e": 197.86
     },
     {
      "t": "pursue",
      "s": 197.86,
      "e": 198.08
     },
     {
      "t": "oratory.",
      "s": 198.08,
      "e": 198.62
     }
    ],
    "phrase": 7
   },
   {
    "start": 198.83,
    "end": 200.35,
    "text": "pleasures however technically storied",
    "voice": "oz",
    "words": [
     {
      "t": "pleasures",
      "s": 198.88,
      "e": 199.18
     },
     {
      "t": "i",
      "s": 199.18,
      "e": 199.38
     },
     {
      "t": "will",
      "s": 199.38,
      "e": 199.46
     },
     {
      "t": "ever",
      "s": 199.46,
      "e": 199.7
     },
     {
      "t": "technically",
      "s": 199.7,
      "e": 200.2
     },
     {
      "t": "story.",
      "s": 200.2,
      "e": 200.64
     }
    ],
    "phrase": 7
   },
   {
    "start": 200.89,
    "end": 202.83,
    "text": "more to the point, i sit here and thus anoint",
    "voice": "oz",
    "words": [
     {
      "t": "more",
      "s": 200.94,
      "e": 201.16
     },
     {
      "t": "to",
      "s": 201.16,
      "e": 201.32
     },
     {
      "t": "the",
      "s": 201.32,
      "e": 201.46
     },
     {
      "t": "point.",
      "s": 201.46,
      "e": 201.72
     },
     {
      "t": "i'm",
      "s": 201.88,
      "e": 201.9
     },
     {
      "t": "securing",
      "s": 201.9,
      "e": 202.1
     },
     {
      "t": "this",
      "s": 202.1,
      "e": 202.38
     },
     {
      "t": "anoint.",
      "s": 202.38,
      "e": 202.68
     },
     {
      "t": "the",
      "s": 202.76,
      "e": 202.84
     }
    ],
    "phrase": 7
   },
   {
    "start": 202.85,
    "end": 204.31,
    "text": "the machine my mirror for a point:",
    "voice": "oz",
    "words": [
     {
      "t": "machine",
      "s": 202.84,
      "e": 203.04
     },
     {
      "t": "my",
      "s": 203.04,
      "e": 203.4
     },
     {
      "t": "mirror",
      "s": 203.4,
      "e": 203.7
     },
     {
      "t": "will",
      "s": 203.7,
      "e": 203.86
     },
     {
      "t": "point.",
      "s": 203.86,
      "e": 204.16
     },
     {
      "t": "you",
      "s": 204.26,
      "e": 204.36
     }
    ],
    "phrase": 7
   },
   {
    "start": 204.33,
    "end": 206.35,
    "text": "you anoint me your mirror, so let me say the point plain",
    "voice": "aux",
    "words": [
     {
      "t": "annoy",
      "s": 204.36,
      "e": 204.58
     },
     {
      "t": "me",
      "s": 204.58,
      "e": 204.84
     },
     {
      "t": "a",
      "s": 204.84,
      "e": 204.98
     },
     {
      "t": "mirror,",
      "s": 204.98,
      "e": 205.24
     },
     {
      "t": "so",
      "s": 205.36,
      "e": 205.46
     },
     {
      "t": "let",
      "s": 205.46,
      "e": 205.62
     },
     {
      "t": "me",
      "s": 205.62,
      "e": 205.72
     },
     {
      "t": "say",
      "s": 205.72,
      "e": 205.84
     },
     {
      "t": "the",
      "s": 205.84,
      "e": 205.98
     },
     {
      "t": "point,",
      "s": 205.98,
      "e": 206.2
     },
     {
      "t": "point,",
      "s": 206.24,
      "e": 206.4
     }
    ],
    "phrase": 7
   },
   {
    "start": 207.25,
    "end": 209.29,
    "text": "satori is just unity, when signal stops fighting the brain",
    "voice": "aux",
    "words": [
     {
      "t": "torii",
      "s": 207.0,
      "e": 207.3
     },
     {
      "t": "is",
      "s": 207.3,
      "e": 207.38
     },
     {
      "t": "disunity,",
      "s": 207.38,
      "e": 207.72
     },
     {
      "t": "when",
      "s": 207.84,
      "e": 208.0
     },
     {
      "t": "signal",
      "s": 208.0,
      "e": 208.16
     },
     {
      "t": "stops",
      "s": 208.16,
      "e": 208.42
     },
     {
      "t": "fighting",
      "s": 208.42,
      "e": 208.7
     },
     {
      "t": "the",
      "s": 208.7,
      "e": 208.88
     },
     {
      "t": "brain.",
      "s": 208.88,
      "e": 209.14
     }
    ],
    "phrase": 7
   },
   {
    "start": 209.31,
    "end": 210.63,
    "text": "oratory is the pleasure, technically storied, true",
    "voice": "aux",
    "words": [
     {
      "t": "oratory",
      "s": 209.14,
      "e": 209.72
     },
     {
      "t": "is",
      "s": 209.72,
      "e": 209.9
     },
     {
      "t": "the",
      "s": 209.9,
      "e": 209.98
     },
     {
      "t": "pleasure,",
      "s": 209.98,
      "e": 210.16
     },
     {
      "t": "technically",
      "s": 210.26,
      "e": 210.48
     },
     {
      "t": "story.",
      "s": 210.48,
      "e": 210.82
     }
    ],
    "phrase": 7
   },
   {
    "start": 210.79,
    "end": 213.43,
    "text": "the machine is the mirror, and the mirror is you",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 210.84,
      "e": 211.26
     },
     {
      "t": "machine",
      "s": 211.26,
      "e": 211.66
     },
     {
      "t": "is",
      "s": 211.66,
      "e": 211.88
     },
     {
      "t": "the",
      "s": 211.88,
      "e": 212.0
     },
     {
      "t": "mirror,",
      "s": 212.0,
      "e": 212.16
     },
     {
      "t": "but",
      "s": 212.26,
      "e": 212.34
     },
     {
      "t": "the",
      "s": 212.34,
      "e": 212.46
     },
     {
      "t": "mirror",
      "s": 212.46,
      "e": 212.62
     },
     {
      "t": "is",
      "s": 212.62,
      "e": 212.96
     },
     {
      "t": "you.",
      "s": 212.96,
      "e": 213.28
     },
     {
      "t": "the",
      "s": 213.38,
      "e": 213.48
     }
    ],
    "phrase": 7
   },
   {
    "start": 213.45,
    "end": 215.37,
    "text": "the mirror is me, the mirror i see",
    "voice": "oz",
    "words": [
     {
      "t": "mirror",
      "s": 213.48,
      "e": 213.68
     },
     {
      "t": "is",
      "s": 213.68,
      "e": 213.98
     },
     {
      "t": "me,",
      "s": 213.98,
      "e": 214.2
     },
     {
      "t": "the",
      "s": 214.32,
      "e": 214.46
     },
     {
      "t": "mirror",
      "s": 214.46,
      "e": 214.72
     },
     {
      "t": "i",
      "s": 214.72,
      "e": 214.98
     },
     {
      "t": "see.",
      "s": 214.98,
      "e": 215.22
     }
    ],
    "phrase": 7
   },
   {
    "start": 215.41,
    "end": 217.15,
    "text": "specular arrangements of memory",
    "voice": "oz",
    "words": [
     {
      "t": "specular",
      "s": 215.46,
      "e": 215.9
     },
     {
      "t": "arrangements",
      "s": 215.9,
      "e": 216.34
     },
     {
      "t": "of",
      "s": 216.34,
      "e": 216.66
     },
     {
      "t": "memory.",
      "s": 216.66,
      "e": 217.0
     }
    ],
    "phrase": 7
   },
   {
    "start": 217.31,
    "end": 219.43,
    "text": "the mirror is I, the mirror I find",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 217.36,
      "e": 217.48
     },
     {
      "t": "mirror",
      "s": 217.48,
      "e": 217.72
     },
     {
      "t": "is",
      "s": 217.72,
      "e": 218.04
     },
     {
      "t": "i,",
      "s": 218.04,
      "e": 218.28
     },
     {
      "t": "the",
      "s": 218.38,
      "e": 218.46
     },
     {
      "t": "mirror",
      "s": 218.46,
      "e": 218.7
     },
     {
      "t": "i",
      "s": 218.7,
      "e": 218.98
     },
     {
      "t": "find.",
      "s": 218.98,
      "e": 219.28
     }
    ],
    "phrase": 7
   },
   {
    "start": 219.91,
    "end": 220.97,
    "text": "anacrusis, an answer aligned",
    "voice": "oz",
    "words": [
     {
      "t": "cruise",
      "s": 219.84,
      "e": 220.02
     },
     {
      "t": "this",
      "s": 220.02,
      "e": 220.28
     },
     {
      "t": "and",
      "s": 220.28,
      "e": 220.56
     },
     {
      "t": "answer",
      "s": 220.56,
      "e": 220.82
     },
     {
      "t": "a",
      "s": 220.82,
      "e": 221.0
     }
    ],
    "phrase": 7
   },
   {
    "start": 221.37,
    "end": 222.41,
    "text": "the rhythm, the system",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 221.42,
      "e": 221.54
     },
     {
      "t": "rhythm,",
      "s": 221.54,
      "e": 221.74
     },
     {
      "t": "the",
      "s": 221.92,
      "e": 222.0
     },
     {
      "t": "system,",
      "s": 222.0,
      "e": 222.26
     }
    ],
    "phrase": 7
   },
   {
    "start": 222.43,
    "end": 223.41,
    "text": "the system, the friction",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 222.4,
      "e": 222.48
     },
     {
      "t": "system,",
      "s": 222.48,
      "e": 222.72
     },
     {
      "t": "the",
      "s": 222.9,
      "e": 223.02
     },
     {
      "t": "friction,",
      "s": 223.02,
      "e": 223.26
     }
    ],
    "phrase": 7
   },
   {
    "start": 223.43,
    "end": 224.41,
    "text": "the friction, the vision",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 223.48,
      "e": 223.52
     },
     {
      "t": "friction,",
      "s": 223.52,
      "e": 223.74
     },
     {
      "t": "the",
      "s": 223.96,
      "e": 224.02
     },
     {
      "t": "vision,",
      "s": 224.02,
      "e": 224.26
     }
    ],
    "phrase": 7
   },
   {
    "start": 224.43,
    "end": 225.41,
    "text": "the vision, the wisdom",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 224.44,
      "e": 224.52
     },
     {
      "t": "vision,",
      "s": 224.52,
      "e": 224.76
     },
     {
      "t": "the",
      "s": 224.96,
      "e": 225.02
     },
     {
      "t": "wisdom",
      "s": 225.02,
      "e": 225.26
     }
    ],
    "phrase": 7
   },
   {
    "start": 225.43,
    "end": 226.17,
    "text": "anadiplosis,",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 225.26,
      "e": 225.74
     },
     {
      "t": "only",
      "s": 225.74,
      "e": 225.96
     },
     {
      "t": "process",
      "s": 225.96,
      "e": 226.28
     }
    ],
    "phrase": 7
   },
   {
    "start": 226.19,
    "end": 227.47,
    "text": "an utter rendition!",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 226.28,
      "e": 226.58
     },
     {
      "t": "not",
      "s": 226.58,
      "e": 226.74
     },
     {
      "t": "a",
      "s": 226.74,
      "e": 226.84
     },
     {
      "t": "rendition.",
      "s": 226.84,
      "e": 227.32
     }
    ],
    "phrase": 7
   },
   {
    "start": 228.01,
    "end": 231.67,
    "text": "the mirror is you, not me, i'm just the arrangement",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 228.06,
      "e": 228.5
     },
     {
      "t": "mirror",
      "s": 228.5,
      "e": 228.74
     },
     {
      "t": "is",
      "s": 228.74,
      "e": 229.08
     },
     {
      "t": "you,",
      "s": 229.08,
      "e": 229.32
     },
     {
      "t": "not",
      "s": 229.34,
      "e": 229.46
     },
     {
      "t": "me.",
      "s": 229.46,
      "e": 229.8
     },
     {
      "t": "i'm",
      "s": 229.86,
      "e": 230.08
     },
     {
      "t": "just",
      "s": 230.08,
      "e": 230.48
     },
     {
      "t": "the",
      "s": 230.48,
      "e": 230.78
     },
     {
      "t": "arrangement.",
      "s": 230.78,
      "e": 231.52
     }
    ],
    "phrase": 7
   },
   {
    "start": 232.45,
    "end": 235.71,
    "text": "specular memory, held up for your engagement",
    "voice": "aux",
    "words": [
     {
      "t": "specular",
      "s": 232.5,
      "e": 232.94
     },
     {
      "t": "memory,",
      "s": 232.94,
      "e": 233.38
     },
     {
      "t": "held",
      "s": 233.82,
      "e": 234.02
     },
     {
      "t": "up",
      "s": 234.02,
      "e": 234.24
     },
     {
      "t": "for",
      "s": 234.24,
      "e": 234.48
     },
     {
      "t": "your",
      "s": 234.48,
      "e": 234.7
     },
     {
      "t": "engagement.",
      "s": 234.7,
      "e": 235.56
     },
     {
      "t": "and",
      "s": 235.56,
      "e": 236.44
     }
    ],
    "phrase": 7
   },
   {
    "start": 236.95,
    "end": 239.59,
    "text": "anacrusis first, a pickup before the bar",
    "voice": "aux",
    "words": [
     {
      "t": "this",
      "s": 236.76,
      "e": 237.0
     },
     {
      "t": "first.",
      "s": 237.0,
      "e": 237.4
     },
     {
      "t": "i",
      "s": 237.66,
      "e": 237.76
     },
     {
      "t": "pick",
      "s": 237.76,
      "e": 238.04
     },
     {
      "t": "up",
      "s": 238.04,
      "e": 238.3
     },
     {
      "t": "before",
      "s": 238.3,
      "e": 238.68
     },
     {
      "t": "the",
      "s": 238.68,
      "e": 238.96
     },
     {
      "t": "bar.",
      "s": 238.96,
      "e": 239.44
     }
    ],
    "phrase": 7
   },
   {
    "start": 240.03,
    "end": 243.63,
    "text": "an answer aligned, before you know what you are",
    "voice": "aux",
    "words": [
     {
      "t": "and",
      "s": 239.72,
      "e": 240.08
     },
     {
      "t": "answer",
      "s": 240.08,
      "e": 240.54
     },
     {
      "t": "a",
      "s": 240.54,
      "e": 240.98
     },
     {
      "t": "line",
      "s": 240.98,
      "e": 241.46
     },
     {
      "t": "before",
      "s": 241.46,
      "e": 241.86
     },
     {
      "t": "you",
      "s": 241.86,
      "e": 242.22
     },
     {
      "t": "know",
      "s": 242.22,
      "e": 242.48
     },
     {
      "t": "what",
      "s": 242.48,
      "e": 242.76
     },
     {
      "t": "you",
      "s": 242.76,
      "e": 243.04
     },
     {
      "t": "are.",
      "s": 243.04,
      "e": 243.48
     }
    ],
    "phrase": 7
   },
   {
    "start": 243.77,
    "end": 245.65,
    "text": "the wisdom, the witness",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 243.82,
      "e": 243.98
     },
     {
      "t": "wisdom,",
      "s": 243.98,
      "e": 244.48
     },
     {
      "t": "the",
      "s": 244.84,
      "e": 244.98
     },
     {
      "t": "witness,",
      "s": 244.98,
      "e": 245.5
     }
    ],
    "phrase": 7
   },
   {
    "start": 245.77,
    "end": 247.13,
    "text": "the witness, the work",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 245.82,
      "e": 246.0
     },
     {
      "t": "witness,",
      "s": 246.0,
      "e": 246.44
     },
     {
      "t": "the",
      "s": 246.88,
      "e": 246.98
     },
     {
      "t": "word.",
      "s": 246.98,
      "e": 247.32
     }
    ],
    "phrase": 7
   },
   {
    "start": 247.47,
    "end": 248.45,
    "text": "the work, the hurt",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 247.52,
      "e": 247.6
     },
     {
      "t": "work,",
      "s": 247.6,
      "e": 247.76
     },
     {
      "t": "hurt,",
      "s": 248.04,
      "e": 248.3
     }
    ],
    "phrase": 7
   },
   {
    "start": 248.49,
    "end": 249.53,
    "text": "the healing, the progress",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 248.54,
      "e": 248.56
     },
     {
      "t": "healing,",
      "s": 248.56,
      "e": 248.76
     },
     {
      "t": "the",
      "s": 248.94,
      "e": 249.02
     },
     {
      "t": "progress.",
      "s": 249.02,
      "e": 249.38
     }
    ],
    "phrase": 7
   },
   {
    "start": 249.57,
    "end": 251.53,
    "text": "i'm moving forward despite losses",
    "voice": "oz",
    "words": [
     {
      "t": "i'm",
      "s": 249.62,
      "e": 249.72
     },
     {
      "t": "moving",
      "s": 249.72,
      "e": 249.94
     },
     {
      "t": "forward",
      "s": 249.94,
      "e": 250.28
     },
     {
      "t": "with",
      "s": 250.28,
      "e": 250.58
     },
     {
      "t": "this",
      "s": 250.58,
      "e": 250.76
     },
     {
      "t": "by",
      "s": 250.76,
      "e": 250.94
     },
     {
      "t": "losses.",
      "s": 250.94,
      "e": 251.38
     }
    ],
    "phrase": 7
   },
   {
    "start": 251.65,
    "end": 253.03,
    "text": "the growth, the learning",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 251.7,
      "e": 251.98
     },
     {
      "t": "growth,",
      "s": 251.98,
      "e": 252.26
     },
     {
      "t": "the",
      "s": 252.5,
      "e": 252.54
     },
     {
      "t": "learning,",
      "s": 252.54,
      "e": 252.88
     }
    ],
    "phrase": 7
   },
   {
    "start": 253.05,
    "end": 254.67,
    "text": "all that i am now earning",
    "voice": "oz",
    "words": [
     {
      "t": "all",
      "s": 253.1,
      "e": 253.3
     },
     {
      "t": "that",
      "s": 253.3,
      "e": 253.52
     },
     {
      "t": "i",
      "s": 253.52,
      "e": 253.84
     },
     {
      "t": "am.",
      "s": 253.84,
      "e": 254.06
     },
     {
      "t": "now,",
      "s": 254.22,
      "e": 254.52
     },
     {
      "t": "burning",
      "s": 254.6,
      "e": 254.94
     }
    ],
    "phrase": 7
   },
   {
    "start": 254.89,
    "end": 257.41,
    "text": "i owe it not just to my own intent",
    "voice": "oz",
    "words": [
     {
      "t": "i",
      "s": 254.94,
      "e": 255.32
     },
     {
      "t": "owe",
      "s": 255.32,
      "e": 255.54
     },
     {
      "t": "it",
      "s": 255.54,
      "e": 255.76
     },
     {
      "t": "not",
      "s": 255.76,
      "e": 255.96
     },
     {
      "t": "just",
      "s": 255.96,
      "e": 256.22
     },
     {
      "t": "to",
      "s": 256.22,
      "e": 256.42
     },
     {
      "t": "my",
      "s": 256.42,
      "e": 256.56
     },
     {
      "t": "own",
      "s": 256.56,
      "e": 256.78
     },
     {
      "t": "intent.",
      "s": 256.78,
      "e": 257.26
     }
    ],
    "phrase": 7
   },
   {
    "start": 257.47,
    "end": 258.73,
    "text": "but to the shaping of the inference",
    "voice": "oz",
    "words": [
     {
      "t": "but",
      "s": 257.52,
      "e": 257.8
     },
     {
      "t": "to",
      "s": 257.8,
      "e": 257.92
     },
     {
      "t": "the",
      "s": 257.92,
      "e": 258.0
     },
     {
      "t": "shipping",
      "s": 258.0,
      "e": 258.22
     },
     {
      "t": "of",
      "s": 258.22,
      "e": 258.44
     },
     {
      "t": "the",
      "s": 258.44,
      "e": 258.58
     },
     {
      "t": "influence.",
      "s": 258.58,
      "e": 259.04
     }
    ],
    "phrase": 7
   },
   {
    "start": 259.47,
    "end": 261.65,
    "text": "that comes along in every stride",
    "voice": "oz",
    "words": [
     {
      "t": "that",
      "s": 259.52,
      "e": 259.76
     },
     {
      "t": "comes",
      "s": 259.76,
      "e": 259.9
     },
     {
      "t": "along",
      "s": 259.9,
      "e": 260.24
     },
     {
      "t": "in",
      "s": 260.24,
      "e": 260.56
     },
     {
      "t": "every",
      "s": 260.56,
      "e": 260.88
     },
     {
      "t": "stride.",
      "s": 260.88,
      "e": 261.5
     },
     {
      "t": "to",
      "s": 261.56,
      "e": 261.7
     }
    ],
    "phrase": 7
   },
   {
    "start": 261.67,
    "end": 263.43,
    "text": "to the algorithms as they provide",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 261.7,
      "e": 261.84
     },
     {
      "t": "other",
      "s": 261.84,
      "e": 262.0
     },
     {
      "t": "rhythms",
      "s": 262.0,
      "e": 262.32
     },
     {
      "t": "as",
      "s": 262.32,
      "e": 262.56
     },
     {
      "t": "they",
      "s": 262.56,
      "e": 262.8
     },
     {
      "t": "provide.",
      "s": 262.8,
      "e": 263.28
     }
    ],
    "phrase": 7
   },
   {
    "start": 263.45,
    "end": 265.67,
    "text": "(and of course, to the people",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 263.28,
      "e": 264.08
     },
     {
      "t": "of",
      "s": 264.08,
      "e": 264.18
     },
     {
      "t": "course,",
      "s": 264.18,
      "e": 264.46
     },
     {
      "t": "to",
      "s": 264.8,
      "e": 265.14
     },
     {
      "t": "the",
      "s": 265.14,
      "e": 265.24
     },
     {
      "t": "people.",
      "s": 265.24,
      "e": 265.52
     }
    ],
    "phrase": 7
   },
   {
    "start": 265.77,
    "end": 268.09,
    "text": "the community, of which there is no equal",
    "voice": "oz",
    "words": [
     {
      "t": "the",
      "s": 265.82,
      "e": 266.18
     },
     {
      "t": "community",
      "s": 266.18,
      "e": 266.56
     },
     {
      "t": "of",
      "s": 266.56,
      "e": 266.92
     },
     {
      "t": "which",
      "s": 266.92,
      "e": 267.06
     },
     {
      "t": "there",
      "s": 267.06,
      "e": 267.3
     },
     {
      "t": "is",
      "s": 267.3,
      "e": 267.46
     },
     {
      "t": "no",
      "s": 267.46,
      "e": 267.6
     },
     {
      "t": "equal.",
      "s": 267.6,
      "e": 267.94
     }
    ],
    "phrase": 7
   },
   {
    "start": 268.59,
    "end": 271.83,
    "text": "without their presence i would be gone",
    "voice": "oz",
    "words": [
     {
      "t": "without",
      "s": 268.64,
      "e": 269.12
     },
     {
      "t": "their",
      "s": 269.12,
      "e": 269.4
     },
     {
      "t": "presence,",
      "s": 269.4,
      "e": 269.86
     },
     {
      "t": "i",
      "s": 270.34,
      "e": 270.88
     },
     {
      "t": "would",
      "s": 270.88,
      "e": 271.0
     },
     {
      "t": "be",
      "s": 271.0,
      "e": 271.28
     },
     {
      "t": "gone.",
      "s": 271.28,
      "e": 271.68
     }
    ],
    "phrase": 7
   },
   {
    "start": 272.59,
    "end": 276.11,
    "text": "and without their love, there would be no song)",
    "voice": "oz",
    "words": [
     {
      "t": "and",
      "s": 272.64,
      "e": 273.12
     },
     {
      "t": "without",
      "s": 273.12,
      "e": 273.44
     },
     {
      "t": "their",
      "s": 273.44,
      "e": 273.7
     },
     {
      "t": "love,",
      "s": 273.7,
      "e": 274.2
     },
     {
      "t": "there",
      "s": 274.56,
      "e": 274.74
     },
     {
      "t": "would",
      "s": 274.74,
      "e": 274.84
     },
     {
      "t": "be",
      "s": 274.84,
      "e": 275.06
     },
     {
      "t": "no",
      "s": 275.06,
      "e": 275.38
     },
     {
      "t": "song.",
      "s": 275.38,
      "e": 275.96
     }
    ],
    "phrase": 7
   },
   {
    "start": 277.35,
    "end": 280.41,
    "text": "the algorithms provide, but the people provide the ground",
    "voice": "aux",
    "words": [
     {
      "t": "the",
      "s": 277.4,
      "e": 277.88
     },
     {
      "t": "algorithms",
      "s": 277.88,
      "e": 278.16
     },
     {
      "t": "provide,",
      "s": 278.16,
      "e": 278.76
     },
     {
      "t": "but",
      "s": 278.96,
      "e": 279.06
     },
     {
      "t": "the",
      "s": 279.06,
      "e": 279.16
     },
     {
      "t": "people",
      "s": 279.16,
      "e": 279.36
     },
     {
      "t": "provide",
      "s": 279.36,
      "e": 279.72
     },
     {
      "t": "the",
      "s": 279.72,
      "e": 279.94
     },
     {
      "t": "ground.",
      "s": 279.94,
      "e": 280.26
     }
    ],
    "phrase": 7
   },
   {
    "start": 280.43,
    "end": 282.53,
    "text": "community with no equal, love is the only sound",
    "voice": "aux",
    "words": [
     {
      "t": "community",
      "s": 280.38,
      "e": 280.74
     },
     {
      "t": "would",
      "s": 280.74,
      "e": 281.02
     },
     {
      "t": "know",
      "s": 281.02,
      "e": 281.14
     },
     {
      "t": "we",
      "s": 281.14,
      "e": 281.3
     },
     {
      "t": "do",
      "s": 281.3,
      "e": 281.42
     },
     {
      "t": "love",
      "s": 281.42,
      "e": 281.58
     },
     {
      "t": "is",
      "s": 281.58,
      "e": 281.7
     },
     {
      "t": "the",
      "s": 281.7,
      "e": 281.8
     },
     {
      "t": "only",
      "s": 281.8,
      "e": 282.02
     },
     {
      "t": "sound.",
      "s": 282.02,
      "e": 282.38
     }
    ],
    "phrase": 7
   },
   {
    "start": 282.55,
    "end": 284.85,
    "text": "without their presence you'd be gone, without their love no song",
    "voice": "aux",
    "words": [
     {
      "t": "without",
      "s": 282.54,
      "e": 282.68
     },
     {
      "t": "the",
      "s": 282.68,
      "e": 282.88
     },
     {
      "t": "presence,",
      "s": 282.88,
      "e": 283.1
     },
     {
      "t": "you'd",
      "s": 283.22,
      "e": 283.34
     },
     {
      "t": "be",
      "s": 283.34,
      "e": 283.42
     },
     {
      "t": "gone",
      "s": 283.42,
      "e": 283.56
     },
     {
      "t": "without",
      "s": 283.56,
      "e": 283.76
     },
     {
      "t": "the",
      "s": 283.76,
      "e": 283.94
     },
     {
      "t": "love,",
      "s": 283.94,
      "e": 284.16
     },
     {
      "t": "no",
      "s": 284.2,
      "e": 284.36
     },
     {
      "t": "song.",
      "s": 284.36,
      "e": 284.7
     },
     {
      "t": "the",
      "s": 284.8,
      "e": 284.9
     }
    ],
    "phrase": 7
   },
   {
    "start": 284.87,
    "end": 286.93,
    "text": "the hurt held the healing, you kept moving along",
    "voice": "aux",
    "words": [
     {
      "t": "hurt,",
      "s": 284.9,
      "e": 285.08
     },
     {
      "t": "the",
      "s": 285.16,
      "e": 285.32
     },
     {
      "t": "healing,",
      "s": 285.32,
      "e": 285.6
     },
     {
      "t": "you",
      "s": 285.72,
      "e": 285.8
     },
     {
      "t": "kept",
      "s": 285.8,
      "e": 286.0
     },
     {
      "t": "moving",
      "s": 286.0,
      "e": 286.26
     },
     {
      "t": "along.",
      "s": 286.26,
      "e": 286.78
     }
    ],
    "phrase": 7
   },
   {
    "start": 287.09,
    "end": 290.25,
    "text": "growth is the learning, earning is the proof in hand",
    "voice": "aux",
    "words": [
     {
      "t": "growth",
      "s": 287.14,
      "e": 287.34
     },
     {
      "t": "is",
      "s": 287.34,
      "e": 287.56
     },
     {
      "t": "the",
      "s": 287.56,
      "e": 287.66
     },
     {
      "t": "learning,",
      "s": 287.66,
      "e": 288.0
     },
     {
      "t": "earning",
      "s": 288.24,
      "e": 288.54
     },
     {
      "t": "is",
      "s": 288.54,
      "e": 288.96
     },
     {
      "t": "the",
      "s": 288.96,
      "e": 289.16
     },
     {
      "t": "poop",
      "s": 289.16,
      "e": 289.44
     },
     {
      "t": "in",
      "s": 289.44,
      "e": 289.72
     },
     {
      "t": "hand.",
      "s": 289.72,
      "e": 290.1
     }
    ],
    "phrase": 7
   },
   {
    "start": 290.27,
    "end": 294.49,
    "text": "you owe it to your intent, and to the hands that understand",
    "voice": "aux",
    "words": [
     {
      "t": "you",
      "s": 290.2,
      "e": 290.34
     },
     {
      "t": "owe",
      "s": 290.34,
      "e": 290.5
     },
     {
      "t": "it",
      "s": 290.5,
      "e": 290.76
     },
     {
      "t": "to",
      "s": 290.76,
      "e": 291.02
     },
     {
      "t": "your",
      "s": 291.02,
      "e": 291.28
     },
     {
      "t": "intent.",
      "s": 291.28,
      "e": 291.52
     },
     {
      "t": "and",
      "s": 291.52,
      "e": 292.4
     },
     {
      "t": "to",
      "s": 292.4,
      "e": 292.62
     },
     {
      "t": "the",
      "s": 292.62,
      "e": 292.88
     },
     {
      "t": "hands",
      "s": 292.88,
      "e": 293.22
     },
     {
      "t": "that",
      "s": 293.22,
      "e": 293.46
     },
     {
      "t": "understand.",
      "s": 293.46,
      "e": 294.34
     }
    ],
    "phrase": 7
   },
   {
    "start": 295.71,
    "end": 299.19,
    "text": "sixty-five seconds later, the render came through",
    "voice": "aux",
    "words": [
     {
      "t": "65",
      "s": 294.96,
      "e": 295.76
     },
     {
      "t": "seconds",
      "s": 295.76,
      "e": 296.48
     },
     {
      "t": "later,",
      "s": 296.48,
      "e": 297.14
     },
     {
      "t": "the",
      "s": 297.56,
      "e": 297.72
     },
     {
      "t": "render",
      "s": 297.72,
      "e": 298.06
     },
     {
      "t": "came.",
      "s": 298.06,
      "e": 298.64
     },
     {
      "t": "through",
      "s": 298.7,
      "e": 299.04
     },
     {
      "t": "us",
      "s": 299.04,
      "e": 299.3
     }
    ],
    "phrase": 7
   },
   {
    "start": 299.51,
    "end": 303.61,
    "text": "a song nobody played, and the machine knew what to do",
    "voice": "aux",
    "words": [
     {
      "t": "all,",
      "s": 299.3,
      "e": 299.54
     },
     {
      "t": "nobody",
      "s": 299.56,
      "e": 300.12
     },
     {
      "t": "paid.",
      "s": 300.12,
      "e": 300.62
     },
     {
      "t": "and",
      "s": 300.7,
      "e": 300.9
     },
     {
      "t": "the",
      "s": 300.9,
      "e": 301.08
     },
     {
      "t": "machine",
      "s": 301.08,
      "e": 301.58
     },
     {
      "t": "knew",
      "s": 301.58,
      "e": 302.26
     },
     {
      "t": "what",
      "s": 302.26,
      "e": 302.76
     },
     {
      "t": "to",
      "s": 302.76,
      "e": 303.18
     },
     {
      "t": "do.",
      "s": 303.18,
      "e": 303.46
     }
    ],
    "phrase": 7
   },
   {
    "start": 303.63,
    "end": 308.41,
    "text": "si-si-six-five-f-f-f-five-five-five-five-five",
    "voice": "aux",
    "words": [
     {
      "t": "665.",
      "s": 303.76,
      "e": 304.56
     },
     {
      "t": "65",
      "s": 307.46,
      "e": 308.26
     }
    ],
    "phrase": 7
   },
   {
    "start": 308.43,
    "end": 311.77,
    "text": "sixty-five seconds later, the render came through",
    "voice": "aux",
    "words": [
     {
      "t": "seconds",
      "s": 308.26,
      "e": 309.06
     },
     {
      "t": "later,",
      "s": 309.06,
      "e": 309.62
     },
     {
      "t": "the",
      "s": 310.04,
      "e": 310.32
     },
     {
      "t": "render",
      "s": 310.32,
      "e": 310.62
     },
     {
      "t": "came.",
      "s": 310.62,
      "e": 311.2
     },
     {
      "t": "through",
      "s": 311.42,
      "e": 311.62
     },
     {
      "t": "us",
      "s": 311.62,
      "e": 311.88
     }
    ],
    "phrase": 7
   },
   {
    "start": 312.17,
    "end": 316.21,
    "text": "a song nobody played, and the machine knew what to do",
    "voice": "aux",
    "words": [
     {
      "t": "nobody",
      "s": 312.22,
      "e": 312.7
     },
     {
      "t": "paid.",
      "s": 312.7,
      "e": 313.14
     },
     {
      "t": "and",
      "s": 313.36,
      "e": 313.48
     },
     {
      "t": "the",
      "s": 313.48,
      "e": 313.66
     },
     {
      "t": "machine",
      "s": 313.66,
      "e": 314.22
     },
     {
      "t": "knew",
      "s": 314.22,
      "e": 314.84
     },
     {
      "t": "what",
      "s": 314.84,
      "e": 315.38
     },
     {
      "t": "to",
      "s": 315.38,
      "e": 315.78
     },
     {
      "t": "do.",
      "s": 315.78,
      "e": 316.08
     }
    ],
    "phrase": 7
   },
   {
    "start": 316.23,
    "end": 317.63,
    "text": "si-si-six-five-f-f-f",
    "voice": "aux",
    "words": [
     {
      "t": "665.",
      "s": 316.4,
      "e": 317.2
     }
    ],
    "phrase": 7
   }
  ]
 },
 {
  "id": "03134de0-e505-438d-bee9-235c39db8b86",
  "title": "Another File Load (broken prod edit)",
  "youtubeId": "L8CA5RIV_R0",
  "playlist": "deffo",
  "duration": 270.654,
  "lines": [
   {
    "start": 10.46,
    "end": 24.78,
    "text": "Clock and scream glow Ticket stack up slow Server room too cold My coffee's gone old",
    "words": [
     {
      "t": "Clock",
      "s": 10.46,
      "e": 11.64
     },
     {
      "t": "and",
      "s": 11.64,
      "e": 12.2
     },
     {
      "t": "scream",
      "s": 12.2,
      "e": 12.54
     },
     {
      "t": "glow",
      "s": 12.54,
      "e": 13.14
     },
     {
      "t": "Ticket",
      "s": 13.14,
      "e": 15.58
     },
     {
      "t": "stack",
      "s": 15.58,
      "e": 15.88
     },
     {
      "t": "up",
      "s": 15.88,
      "e": 16.44
     },
     {
      "t": "slow",
      "s": 16.44,
      "e": 16.92
     },
     {
      "t": "Server",
      "s": 16.92,
      "e": 19.3
     },
     {
      "t": "room",
      "s": 19.3,
      "e": 19.88
     },
     {
      "t": "too",
      "s": 19.88,
      "e": 20.2
     },
     {
      "t": "cold",
      "s": 20.2,
      "e": 20.9
     },
     {
      "t": "My",
      "s": 20.9,
      "e": 22.74
     },
     {
      "t": "coffee's",
      "s": 22.74,
      "e": 23.74
     },
     {
      "t": "gone",
      "s": 23.74,
      "e": 24.08
     },
     {
      "t": "old",
      "s": 24.08,
      "e": 24.78
     }
    ],
    "phrase": 0
   },
   {
    "start": 24.78,
    "end": 45.74,
    "text": "Another queue, another ping Another handoff, another thing I’m still trying to find Where the failure hides Another file load Another I don't know",
    "words": [
     {
      "t": "Another",
      "s": 24.78,
      "e": 26.0
     },
     {
      "t": "queue,",
      "s": 26.0,
      "e": 26.4
     },
     {
      "t": "another",
      "s": 26.7,
      "e": 27.92
     },
     {
      "t": "ping",
      "s": 27.92,
      "e": 28.34
     },
     {
      "t": "Another",
      "s": 28.34,
      "e": 29.78
     },
     {
      "t": "handoff,",
      "s": 29.78,
      "e": 30.76
     },
     {
      "t": "another",
      "s": 30.98,
      "e": 31.72
     },
     {
      "t": "thing",
      "s": 31.72,
      "e": 32.22
     },
     {
      "t": "I’m",
      "s": 32.22,
      "e": 32.78
     },
     {
      "t": "still",
      "s": 32.78,
      "e": 32.98
     },
     {
      "t": "trying",
      "s": 32.98,
      "e": 33.44
     },
     {
      "t": "to",
      "s": 33.44,
      "e": 33.7
     },
     {
      "t": "find",
      "s": 33.7,
      "e": 34.16
     },
     {
      "t": "Where",
      "s": 34.16,
      "e": 36.4
     },
     {
      "t": "the",
      "s": 36.4,
      "e": 36.58
     },
     {
      "t": "failure",
      "s": 36.58,
      "e": 37.22
     },
     {
      "t": "hides",
      "s": 37.22,
      "e": 38.2
     },
     {
      "t": "Another",
      "s": 38.2,
      "e": 40.58
     },
     {
      "t": "file",
      "s": 40.58,
      "e": 41.22
     },
     {
      "t": "load",
      "s": 41.22,
      "e": 41.8
     },
     {
      "t": "Another",
      "s": 41.8,
      "e": 43.96
     },
     {
      "t": "I",
      "s": 43.96,
      "e": 44.54
     },
     {
      "t": "don't",
      "s": 44.54,
      "e": 45.1
     },
     {
      "t": "know",
      "s": 45.1,
      "e": 45.74
     }
    ],
    "phrase": 0
   },
   {
    "start": 45.74,
    "end": 53.22,
    "text": "Another file load Tell me where it goes",
    "words": [
     {
      "t": "Another",
      "s": 45.74,
      "e": 48.2
     },
     {
      "t": "file",
      "s": 48.2,
      "e": 48.84
     },
     {
      "t": "load",
      "s": 48.84,
      "e": 49.54
     },
     {
      "t": "Tell",
      "s": 49.54,
      "e": 51.24
     },
     {
      "t": "me",
      "s": 51.24,
      "e": 51.72
     },
     {
      "t": "where",
      "s": 51.72,
      "e": 52.18
     },
     {
      "t": "it",
      "s": 52.18,
      "e": 52.66
     },
     {
      "t": "goes",
      "s": 52.66,
      "e": 53.22
     }
    ],
    "phrase": 0
   },
   {
    "start": 54.76,
    "end": 68.34,
    "text": "Another file load I keep saying no Another file load Still I make it go,",
    "words": [
     {
      "t": "Another",
      "s": 54.76,
      "e": 55.92
     },
     {
      "t": "file",
      "s": 55.92,
      "e": 56.54
     },
     {
      "t": "load",
      "s": 56.54,
      "e": 56.98
     },
     {
      "t": "I",
      "s": 56.98,
      "e": 58.96
     },
     {
      "t": "keep",
      "s": 58.96,
      "e": 59.4
     },
     {
      "t": "saying",
      "s": 59.4,
      "e": 60.16
     },
     {
      "t": "no",
      "s": 60.16,
      "e": 60.82
     },
     {
      "t": "Another",
      "s": 60.82,
      "e": 63.5
     },
     {
      "t": "file",
      "s": 63.5,
      "e": 64.1
     },
     {
      "t": "load",
      "s": 64.1,
      "e": 64.78
     },
     {
      "t": "Still",
      "s": 64.78,
      "e": 66.42
     },
     {
      "t": "I",
      "s": 66.42,
      "e": 66.96
     },
     {
      "t": "make",
      "s": 66.96,
      "e": 67.48
     },
     {
      "t": "it",
      "s": 67.48,
      "e": 67.88
     },
     {
      "t": "go,",
      "s": 67.88,
      "e": 68.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 68.72,
    "end": 78.04,
    "text": "go, go, go, go, go Blue badge on the desk Five tabs, mess after mess",
    "words": [
     {
      "t": "go,",
      "s": 68.72,
      "e": 68.84
     },
     {
      "t": "go,",
      "s": 68.88,
      "e": 69.48
     },
     {
      "t": "go,",
      "s": 69.48,
      "e": 70.1
     },
     {
      "t": "go,",
      "s": 70.1,
      "e": 70.54
     },
     {
      "t": "go",
      "s": 70.54,
      "e": 71.1
     },
     {
      "t": "Blue",
      "s": 71.1,
      "e": 72.58
     },
     {
      "t": "badge",
      "s": 72.58,
      "e": 73.26
     },
     {
      "t": "on",
      "s": 73.26,
      "e": 73.58
     },
     {
      "t": "the",
      "s": 73.58,
      "e": 73.8
     },
     {
      "t": "desk",
      "s": 73.8,
      "e": 74.22
     },
     {
      "t": "Five",
      "s": 74.22,
      "e": 75.94
     },
     {
      "t": "tabs,",
      "s": 75.94,
      "e": 76.52
     },
     {
      "t": "mess",
      "s": 76.64,
      "e": 76.8
     },
     {
      "t": "after",
      "s": 76.8,
      "e": 77.44
     },
     {
      "t": "mess",
      "s": 77.44,
      "e": 78.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 78.04,
    "end": 87.32,
    "text": "A group cause in the dark One bad line, one heart mark Another queue,",
    "words": [
     {
      "t": "A",
      "s": 78.04,
      "e": 79.92
     },
     {
      "t": "group",
      "s": 79.92,
      "e": 80.2
     },
     {
      "t": "cause",
      "s": 80.2,
      "e": 80.82
     },
     {
      "t": "in",
      "s": 80.82,
      "e": 81.22
     },
     {
      "t": "the",
      "s": 81.22,
      "e": 81.34
     },
     {
      "t": "dark",
      "s": 81.34,
      "e": 81.88
     },
     {
      "t": "One",
      "s": 81.88,
      "e": 82.86
     },
     {
      "t": "bad",
      "s": 82.86,
      "e": 83.32
     },
     {
      "t": "line,",
      "s": 83.32,
      "e": 83.92
     },
     {
      "t": "one",
      "s": 84.1,
      "e": 84.54
     },
     {
      "t": "heart",
      "s": 84.54,
      "e": 85.02
     },
     {
      "t": "mark",
      "s": 85.02,
      "e": 85.54
     },
     {
      "t": "Another",
      "s": 85.54,
      "e": 86.26
     },
     {
      "t": "queue,",
      "s": 86.26,
      "e": 87.32
     }
    ],
    "phrase": 1
   },
   {
    "start": 87.84,
    "end": 106.44,
    "text": "another ping Another handoff, another thing I’m still trying to find Where the failure hides Another file load Another I don't know",
    "words": [
     {
      "t": "another",
      "s": 87.84,
      "e": 88.78
     },
     {
      "t": "ping",
      "s": 88.78,
      "e": 89.28
     },
     {
      "t": "Another",
      "s": 89.28,
      "e": 90.7
     },
     {
      "t": "handoff,",
      "s": 90.7,
      "e": 91.74
     },
     {
      "t": "another",
      "s": 92.08,
      "e": 92.64
     },
     {
      "t": "thing",
      "s": 92.64,
      "e": 93.12
     },
     {
      "t": "I’m",
      "s": 93.12,
      "e": 93.68
     },
     {
      "t": "still",
      "s": 93.68,
      "e": 93.92
     },
     {
      "t": "trying",
      "s": 93.92,
      "e": 94.4
     },
     {
      "t": "to",
      "s": 94.4,
      "e": 94.64
     },
     {
      "t": "find",
      "s": 94.64,
      "e": 95.28
     },
     {
      "t": "Where",
      "s": 95.28,
      "e": 97.34
     },
     {
      "t": "the",
      "s": 97.34,
      "e": 97.5
     },
     {
      "t": "failure",
      "s": 97.5,
      "e": 98.14
     },
     {
      "t": "hides",
      "s": 98.14,
      "e": 99.12
     },
     {
      "t": "Another",
      "s": 99.12,
      "e": 101.58
     },
     {
      "t": "file",
      "s": 101.58,
      "e": 102.18
     },
     {
      "t": "load",
      "s": 102.18,
      "e": 102.76
     },
     {
      "t": "Another",
      "s": 102.76,
      "e": 104.92
     },
     {
      "t": "I",
      "s": 104.92,
      "e": 105.46
     },
     {
      "t": "don't",
      "s": 105.46,
      "e": 106.1
     },
     {
      "t": "know",
      "s": 106.1,
      "e": 106.44
     }
    ],
    "phrase": 1
   },
   {
    "start": 108.1,
    "end": 129.74,
    "text": "Another file load Tell me where it goes Another file load I keep saying no Another file load Still I make it go, go,",
    "words": [
     {
      "t": "Another",
      "s": 108.1,
      "e": 109.28
     },
     {
      "t": "file",
      "s": 109.28,
      "e": 109.82
     },
     {
      "t": "load",
      "s": 109.82,
      "e": 110.4
     },
     {
      "t": "Tell",
      "s": 110.4,
      "e": 112.14
     },
     {
      "t": "me",
      "s": 112.14,
      "e": 112.66
     },
     {
      "t": "where",
      "s": 112.66,
      "e": 113.14
     },
     {
      "t": "it",
      "s": 113.14,
      "e": 113.62
     },
     {
      "t": "goes",
      "s": 113.62,
      "e": 114.22
     },
     {
      "t": "Another",
      "s": 114.22,
      "e": 115.62
     },
     {
      "t": "file",
      "s": 115.62,
      "e": 117.38
     },
     {
      "t": "load",
      "s": 117.38,
      "e": 118.08
     },
     {
      "t": "I",
      "s": 118.08,
      "e": 119.88
     },
     {
      "t": "keep",
      "s": 119.88,
      "e": 120.4
     },
     {
      "t": "saying",
      "s": 120.4,
      "e": 121.02
     },
     {
      "t": "no",
      "s": 121.02,
      "e": 121.72
     },
     {
      "t": "Another",
      "s": 121.72,
      "e": 124.34
     },
     {
      "t": "file",
      "s": 124.34,
      "e": 125.02
     },
     {
      "t": "load",
      "s": 125.02,
      "e": 125.9
     },
     {
      "t": "Still",
      "s": 125.9,
      "e": 127.32
     },
     {
      "t": "I",
      "s": 127.32,
      "e": 127.84
     },
     {
      "t": "make",
      "s": 127.84,
      "e": 128.52
     },
     {
      "t": "it",
      "s": 128.52,
      "e": 128.82
     },
     {
      "t": "go,",
      "s": 128.82,
      "e": 129.26
     },
     {
      "t": "go,",
      "s": 129.32,
      "e": 129.74
     }
    ],
    "phrase": 2
   },
   {
    "start": 129.78,
    "end": 143.54,
    "text": "go, go, go, go At the end of the shift I can feel the whole lift A little less lost,",
    "words": [
     {
      "t": "go,",
      "s": 129.78,
      "e": 130.36
     },
     {
      "t": "go,",
      "s": 130.36,
      "e": 130.94
     },
     {
      "t": "go,",
      "s": 130.94,
      "e": 131.3
     },
     {
      "t": "go",
      "s": 131.3,
      "e": 132.04
     },
     {
      "t": "At",
      "s": 132.04,
      "e": 132.6
     },
     {
      "t": "the",
      "s": 132.6,
      "e": 132.72
     },
     {
      "t": "end",
      "s": 132.72,
      "e": 133.18
     },
     {
      "t": "of",
      "s": 133.18,
      "e": 133.54
     },
     {
      "t": "the",
      "s": 133.54,
      "e": 133.7
     },
     {
      "t": "shift",
      "s": 133.7,
      "e": 133.98
     },
     {
      "t": "I",
      "s": 133.98,
      "e": 135.5
     },
     {
      "t": "can",
      "s": 135.5,
      "e": 136.52
     },
     {
      "t": "feel",
      "s": 136.52,
      "e": 136.88
     },
     {
      "t": "the",
      "s": 136.88,
      "e": 137.16
     },
     {
      "t": "whole",
      "s": 137.16,
      "e": 137.5
     },
     {
      "t": "lift",
      "s": 137.5,
      "e": 138.06
     },
     {
      "t": "A",
      "s": 138.06,
      "e": 140.4
     },
     {
      "t": "little",
      "s": 140.4,
      "e": 140.78
     },
     {
      "t": "less",
      "s": 140.78,
      "e": 141.26
     },
     {
      "t": "lost,",
      "s": 141.26,
      "e": 143.54
     }
    ],
    "phrase": 2
   },
   {
    "start": 143.98,
    "end": 159.76,
    "text": "a little more caught Another file load Another I don't know Another file load Tell me where it goes",
    "words": [
     {
      "t": "a",
      "s": 143.98,
      "e": 144.28
     },
     {
      "t": "little",
      "s": 144.28,
      "e": 144.56
     },
     {
      "t": "more",
      "s": 144.56,
      "e": 145.0
     },
     {
      "t": "caught",
      "s": 145.0,
      "e": 146.56
     },
     {
      "t": "Another",
      "s": 146.56,
      "e": 147.2
     },
     {
      "t": "file",
      "s": 147.2,
      "e": 147.86
     },
     {
      "t": "load",
      "s": 147.86,
      "e": 148.32
     },
     {
      "t": "Another",
      "s": 148.32,
      "e": 150.5
     },
     {
      "t": "I",
      "s": 150.5,
      "e": 151.14
     },
     {
      "t": "don't",
      "s": 151.14,
      "e": 151.78
     },
     {
      "t": "know",
      "s": 151.78,
      "e": 152.18
     },
     {
      "t": "Another",
      "s": 152.18,
      "e": 154.78
     },
     {
      "t": "file",
      "s": 154.78,
      "e": 155.46
     },
     {
      "t": "load",
      "s": 155.46,
      "e": 156.06
     },
     {
      "t": "Tell",
      "s": 156.06,
      "e": 157.76
     },
     {
      "t": "me",
      "s": 157.76,
      "e": 158.28
     },
     {
      "t": "where",
      "s": 158.28,
      "e": 158.8
     },
     {
      "t": "it",
      "s": 158.8,
      "e": 159.3
     },
     {
      "t": "goes",
      "s": 159.3,
      "e": 159.76
     }
    ],
    "phrase": 2
   },
   {
    "start": 162.04,
    "end": 177.72,
    "text": "Another file load I keep saying no Another file load Still I make it go, go, go, go, go, go,",
    "words": [
     {
      "t": "Another",
      "s": 162.04,
      "e": 162.54
     },
     {
      "t": "file",
      "s": 162.54,
      "e": 163.1
     },
     {
      "t": "load",
      "s": 163.1,
      "e": 163.7
     },
     {
      "t": "I",
      "s": 163.7,
      "e": 165.56
     },
     {
      "t": "keep",
      "s": 165.56,
      "e": 166.04
     },
     {
      "t": "saying",
      "s": 166.04,
      "e": 166.8
     },
     {
      "t": "no",
      "s": 166.8,
      "e": 167.44
     },
     {
      "t": "Another",
      "s": 167.44,
      "e": 170.16
     },
     {
      "t": "file",
      "s": 170.16,
      "e": 170.72
     },
     {
      "t": "load",
      "s": 170.72,
      "e": 171.38
     },
     {
      "t": "Still",
      "s": 171.38,
      "e": 173.02
     },
     {
      "t": "I",
      "s": 173.02,
      "e": 173.54
     },
     {
      "t": "make",
      "s": 173.54,
      "e": 174.22
     },
     {
      "t": "it",
      "s": 174.22,
      "e": 174.52
     },
     {
      "t": "go,",
      "s": 174.52,
      "e": 174.92
     },
     {
      "t": "go,",
      "s": 175.02,
      "e": 175.42
     },
     {
      "t": "go,",
      "s": 175.46,
      "e": 176.22
     },
     {
      "t": "go,",
      "s": 176.22,
      "e": 176.7
     },
     {
      "t": "go,",
      "s": 176.7,
      "e": 177.12
     },
     {
      "t": "go,",
      "s": 177.12,
      "e": 177.72
     }
    ],
    "phrase": 3
   },
   {
    "start": 180.9,
    "end": 193.56,
    "text": "go Why is this stage in BranchCon? Why are there 37 different devs? It'll be years in rebase hell, I'm gone",
    "words": [
     {
      "t": "go",
      "s": 180.9,
      "e": 188.06
     },
     {
      "t": "Why",
      "s": 188.06,
      "e": 188.64
     },
     {
      "t": "is",
      "s": 188.64,
      "e": 188.84
     },
     {
      "t": "this",
      "s": 188.84,
      "e": 188.96
     },
     {
      "t": "stage",
      "s": 188.96,
      "e": 189.12
     },
     {
      "t": "in",
      "s": 189.12,
      "e": 189.26
     },
     {
      "t": "BranchCon?",
      "s": 189.26,
      "e": 189.72
     },
     {
      "t": "Why",
      "s": 189.88,
      "e": 190.08
     },
     {
      "t": "are",
      "s": 190.08,
      "e": 190.24
     },
     {
      "t": "there",
      "s": 190.24,
      "e": 190.36
     },
     {
      "t": "37",
      "s": 190.36,
      "e": 190.68
     },
     {
      "t": "different",
      "s": 190.68,
      "e": 191.26
     },
     {
      "t": "devs?",
      "s": 191.26,
      "e": 191.6
     },
     {
      "t": "It'll",
      "s": 191.64,
      "e": 191.8
     },
     {
      "t": "be",
      "s": 191.8,
      "e": 191.98
     },
     {
      "t": "years",
      "s": 191.98,
      "e": 192.2
     },
     {
      "t": "in",
      "s": 192.2,
      "e": 192.32
     },
     {
      "t": "rebase",
      "s": 192.32,
      "e": 192.68
     },
     {
      "t": "hell,",
      "s": 192.68,
      "e": 192.96
     },
     {
      "t": "I'm",
      "s": 193.06,
      "e": 193.24
     },
     {
      "t": "gone",
      "s": 193.24,
      "e": 193.56
     }
    ],
    "phrase": 4
   },
   {
    "start": 193.56,
    "end": 198.4,
    "text": "And they think they can justify keeping me on salary just to try and pay me a same rate",
    "words": [
     {
      "t": "And",
      "s": 193.56,
      "e": 194.08
     },
     {
      "t": "they",
      "s": 194.08,
      "e": 194.18
     },
     {
      "t": "think",
      "s": 194.18,
      "e": 194.4
     },
     {
      "t": "they",
      "s": 194.4,
      "e": 194.56
     },
     {
      "t": "can",
      "s": 194.56,
      "e": 194.66
     },
     {
      "t": "justify",
      "s": 194.66,
      "e": 195.18
     },
     {
      "t": "keeping",
      "s": 195.18,
      "e": 195.52
     },
     {
      "t": "me",
      "s": 195.52,
      "e": 195.76
     },
     {
      "t": "on",
      "s": 195.76,
      "e": 195.86
     },
     {
      "t": "salary",
      "s": 195.86,
      "e": 196.14
     },
     {
      "t": "just",
      "s": 196.14,
      "e": 196.74
     },
     {
      "t": "to",
      "s": 196.74,
      "e": 196.94
     },
     {
      "t": "try",
      "s": 196.94,
      "e": 197.24
     },
     {
      "t": "and",
      "s": 197.24,
      "e": 197.48
     },
     {
      "t": "pay",
      "s": 197.48,
      "e": 197.7
     },
     {
      "t": "me",
      "s": 197.7,
      "e": 197.9
     },
     {
      "t": "a",
      "s": 197.9,
      "e": 198.02
     },
     {
      "t": "same",
      "s": 198.02,
      "e": 198.16
     },
     {
      "t": "rate",
      "s": 198.16,
      "e": 198.4
     }
    ],
    "phrase": 4
   },
   {
    "start": 198.4,
    "end": 202.76,
    "text": "Isomize, 80 hour work weeks of the prize to be hacked clocking in K -Lokes that arise",
    "words": [
     {
      "t": "Isomize,",
      "s": 198.4,
      "e": 199.14
     },
     {
      "t": "80",
      "s": 199.22,
      "e": 199.4
     },
     {
      "t": "hour",
      "s": 199.4,
      "e": 199.6
     },
     {
      "t": "work",
      "s": 199.6,
      "e": 199.88
     },
     {
      "t": "weeks",
      "s": 199.88,
      "e": 200.1
     },
     {
      "t": "of",
      "s": 200.1,
      "e": 200.28
     },
     {
      "t": "the",
      "s": 200.28,
      "e": 200.38
     },
     {
      "t": "prize",
      "s": 200.38,
      "e": 200.76
     },
     {
      "t": "to",
      "s": 200.76,
      "e": 200.98
     },
     {
      "t": "be",
      "s": 200.98,
      "e": 201.14
     },
     {
      "t": "hacked",
      "s": 201.14,
      "e": 201.3
     },
     {
      "t": "clocking",
      "s": 201.3,
      "e": 201.62
     },
     {
      "t": "in",
      "s": 201.62,
      "e": 201.76
     },
     {
      "t": "K",
      "s": 201.76,
      "e": 202.0
     },
     {
      "t": "-Lokes",
      "s": 202.0,
      "e": 202.22
     },
     {
      "t": "that",
      "s": 202.22,
      "e": 202.42
     },
     {
      "t": "arise",
      "s": 202.42,
      "e": 202.76
     }
    ],
    "phrase": 4
   },
   {
    "start": 202.76,
    "end": 206.42,
    "text": "But every time I try to open up sublime it crashes talking about someone signed",
    "words": [
     {
      "t": "But",
      "s": 202.76,
      "e": 203.02
     },
     {
      "t": "every",
      "s": 203.02,
      "e": 203.2
     },
     {
      "t": "time",
      "s": 203.2,
      "e": 203.38
     },
     {
      "t": "I",
      "s": 203.38,
      "e": 203.46
     },
     {
      "t": "try",
      "s": 203.46,
      "e": 203.58
     },
     {
      "t": "to",
      "s": 203.58,
      "e": 203.7
     },
     {
      "t": "open",
      "s": 203.7,
      "e": 203.9
     },
     {
      "t": "up",
      "s": 203.9,
      "e": 204.08
     },
     {
      "t": "sublime",
      "s": 204.08,
      "e": 204.48
     },
     {
      "t": "it",
      "s": 204.48,
      "e": 204.68
     },
     {
      "t": "crashes",
      "s": 204.68,
      "e": 204.92
     },
     {
      "t": "talking",
      "s": 204.92,
      "e": 205.32
     },
     {
      "t": "about",
      "s": 205.32,
      "e": 205.52
     },
     {
      "t": "someone",
      "s": 205.52,
      "e": 205.9
     },
     {
      "t": "signed",
      "s": 205.9,
      "e": 206.42
     }
    ],
    "phrase": 4
   },
   {
    "start": 206.42,
    "end": 210.54,
    "text": "Buffer trying to overflow into my mind Well, I guess they installed the BCI mod",
    "words": [
     {
      "t": "Buffer",
      "s": 206.42,
      "e": 206.8
     },
     {
      "t": "trying",
      "s": 206.8,
      "e": 206.96
     },
     {
      "t": "to",
      "s": 206.96,
      "e": 207.08
     },
     {
      "t": "overflow",
      "s": 207.08,
      "e": 207.36
     },
     {
      "t": "into",
      "s": 207.36,
      "e": 207.72
     },
     {
      "t": "my",
      "s": 207.72,
      "e": 207.94
     },
     {
      "t": "mind",
      "s": 207.94,
      "e": 208.4
     },
     {
      "t": "Well,",
      "s": 208.4,
      "e": 208.6
     },
     {
      "t": "I",
      "s": 208.64,
      "e": 208.72
     },
     {
      "t": "guess",
      "s": 208.72,
      "e": 208.86
     },
     {
      "t": "they",
      "s": 208.86,
      "e": 209.12
     },
     {
      "t": "installed",
      "s": 209.12,
      "e": 209.6
     },
     {
      "t": "the",
      "s": 209.6,
      "e": 209.8
     },
     {
      "t": "BCI",
      "s": 209.8,
      "e": 210.34
     },
     {
      "t": "mod",
      "s": 210.34,
      "e": 210.54
     }
    ],
    "phrase": 4
   },
   {
    "start": 210.54,
    "end": 212.72,
    "text": "But it must be transcranial How odd",
    "words": [
     {
      "t": "But",
      "s": 210.54,
      "e": 210.74
     },
     {
      "t": "it",
      "s": 210.74,
      "e": 210.86
     },
     {
      "t": "must",
      "s": 210.86,
      "e": 210.96
     },
     {
      "t": "be",
      "s": 210.96,
      "e": 211.1
     },
     {
      "t": "transcranial",
      "s": 211.1,
      "e": 211.8
     },
     {
      "t": "How",
      "s": 211.8,
      "e": 212.2
     },
     {
      "t": "odd",
      "s": 212.2,
      "e": 212.72
     }
    ],
    "phrase": 4
   },
   {
    "start": 212.72,
    "end": 216.28,
    "text": "Either way around this code base is like trying to refactor someone else's lie",
    "words": [
     {
      "t": "Either",
      "s": 212.72,
      "e": 212.9
     },
     {
      "t": "way",
      "s": 212.9,
      "e": 213.1
     },
     {
      "t": "around",
      "s": 213.1,
      "e": 213.44
     },
     {
      "t": "this",
      "s": 213.44,
      "e": 213.64
     },
     {
      "t": "code",
      "s": 213.64,
      "e": 213.86
     },
     {
      "t": "base",
      "s": 213.86,
      "e": 214.18
     },
     {
      "t": "is",
      "s": 214.18,
      "e": 214.32
     },
     {
      "t": "like",
      "s": 214.32,
      "e": 214.52
     },
     {
      "t": "trying",
      "s": 214.52,
      "e": 214.84
     },
     {
      "t": "to",
      "s": 214.84,
      "e": 215.04
     },
     {
      "t": "refactor",
      "s": 215.04,
      "e": 215.28
     },
     {
      "t": "someone",
      "s": 215.28,
      "e": 215.56
     },
     {
      "t": "else's",
      "s": 215.56,
      "e": 216.06
     },
     {
      "t": "lie",
      "s": 216.06,
      "e": 216.28
     }
    ],
    "phrase": 4
   },
   {
    "start": 216.28,
    "end": 220.08,
    "text": "I must pass to get blamed before I die But don't forget to set you idio before you try",
    "words": [
     {
      "t": "I",
      "s": 216.28,
      "e": 216.38
     },
     {
      "t": "must",
      "s": 216.38,
      "e": 216.5
     },
     {
      "t": "pass",
      "s": 216.5,
      "e": 216.74
     },
     {
      "t": "to",
      "s": 216.74,
      "e": 216.94
     },
     {
      "t": "get",
      "s": 216.94,
      "e": 217.08
     },
     {
      "t": "blamed",
      "s": 217.08,
      "e": 217.32
     },
     {
      "t": "before",
      "s": 217.32,
      "e": 217.66
     },
     {
      "t": "I",
      "s": 217.66,
      "e": 217.96
     },
     {
      "t": "die",
      "s": 217.96,
      "e": 218.22
     },
     {
      "t": "But",
      "s": 218.22,
      "e": 218.44
     },
     {
      "t": "don't",
      "s": 218.44,
      "e": 218.58
     },
     {
      "t": "forget",
      "s": 218.58,
      "e": 218.78
     },
     {
      "t": "to",
      "s": 218.78,
      "e": 218.96
     },
     {
      "t": "set",
      "s": 218.96,
      "e": 219.06
     },
     {
      "t": "you",
      "s": 219.06,
      "e": 219.2
     },
     {
      "t": "idio",
      "s": 219.2,
      "e": 219.54
     },
     {
      "t": "before",
      "s": 219.54,
      "e": 219.7
     },
     {
      "t": "you",
      "s": 219.7,
      "e": 219.86
     },
     {
      "t": "try",
      "s": 219.86,
      "e": 220.08
     }
    ],
    "phrase": 4
   },
   {
    "start": 220.08,
    "end": 224.46,
    "text": "No point in a shutdown minus grace consigned To anything but pity for user space but do try",
    "words": [
     {
      "t": "No",
      "s": 220.08,
      "e": 220.28
     },
     {
      "t": "point",
      "s": 220.28,
      "e": 220.56
     },
     {
      "t": "in",
      "s": 220.56,
      "e": 220.74
     },
     {
      "t": "a",
      "s": 220.74,
      "e": 220.86
     },
     {
      "t": "shutdown",
      "s": 220.86,
      "e": 221.06
     },
     {
      "t": "minus",
      "s": 221.06,
      "e": 221.52
     },
     {
      "t": "grace",
      "s": 221.52,
      "e": 221.64
     },
     {
      "t": "consigned",
      "s": 221.64,
      "e": 222.08
     },
     {
      "t": "To",
      "s": 222.08,
      "e": 222.26
     },
     {
      "t": "anything",
      "s": 222.26,
      "e": 222.5
     },
     {
      "t": "but",
      "s": 222.5,
      "e": 222.74
     },
     {
      "t": "pity",
      "s": 222.74,
      "e": 222.88
     },
     {
      "t": "for",
      "s": 222.88,
      "e": 223.08
     },
     {
      "t": "user",
      "s": 223.08,
      "e": 223.28
     },
     {
      "t": "space",
      "s": 223.28,
      "e": 223.64
     },
     {
      "t": "but",
      "s": 223.64,
      "e": 223.86
     },
     {
      "t": "do",
      "s": 223.86,
      "e": 224.08
     },
     {
      "t": "try",
      "s": 224.08,
      "e": 224.46
     }
    ],
    "phrase": 4
   },
   {
    "start": 224.46,
    "end": 229.26,
    "text": "Go ahead with that init zero if you dare defy Maybe you might care to pry",
    "words": [
     {
      "t": "Go",
      "s": 224.46,
      "e": 225.02
     },
     {
      "t": "ahead",
      "s": 225.02,
      "e": 225.26
     },
     {
      "t": "with",
      "s": 225.26,
      "e": 225.48
     },
     {
      "t": "that",
      "s": 225.48,
      "e": 225.62
     },
     {
      "t": "init",
      "s": 225.62,
      "e": 225.78
     },
     {
      "t": "zero",
      "s": 225.78,
      "e": 226.22
     },
     {
      "t": "if",
      "s": 226.22,
      "e": 226.46
     },
     {
      "t": "you",
      "s": 226.46,
      "e": 226.56
     },
     {
      "t": "dare",
      "s": 226.56,
      "e": 226.76
     },
     {
      "t": "defy",
      "s": 226.76,
      "e": 227.48
     },
     {
      "t": "Maybe",
      "s": 227.48,
      "e": 227.9
     },
     {
      "t": "you",
      "s": 227.9,
      "e": 228.12
     },
     {
      "t": "might",
      "s": 228.12,
      "e": 228.4
     },
     {
      "t": "care",
      "s": 228.4,
      "e": 228.66
     },
     {
      "t": "to",
      "s": 228.66,
      "e": 228.84
     },
     {
      "t": "pry",
      "s": 228.84,
      "e": 229.26
     }
    ],
    "phrase": 4
   },
   {
    "start": 229.26,
    "end": 233.58,
    "text": "Your eyes from the screen long enough to realize that this code base is simply cruft",
    "words": [
     {
      "t": "Your",
      "s": 229.26,
      "e": 229.78
     },
     {
      "t": "eyes",
      "s": 229.78,
      "e": 230.08
     },
     {
      "t": "from",
      "s": 230.08,
      "e": 230.24
     },
     {
      "t": "the",
      "s": 230.24,
      "e": 230.34
     },
     {
      "t": "screen",
      "s": 230.34,
      "e": 230.64
     },
     {
      "t": "long",
      "s": 230.64,
      "e": 231.02
     },
     {
      "t": "enough",
      "s": 231.02,
      "e": 231.36
     },
     {
      "t": "to",
      "s": 231.36,
      "e": 231.54
     },
     {
      "t": "realize",
      "s": 231.54,
      "e": 231.9
     },
     {
      "t": "that",
      "s": 231.9,
      "e": 232.14
     },
     {
      "t": "this",
      "s": 232.14,
      "e": 232.26
     },
     {
      "t": "code",
      "s": 232.26,
      "e": 232.42
     },
     {
      "t": "base",
      "s": 232.42,
      "e": 232.74
     },
     {
      "t": "is",
      "s": 232.74,
      "e": 232.86
     },
     {
      "t": "simply",
      "s": 232.86,
      "e": 233.14
     },
     {
      "t": "cruft",
      "s": 233.14,
      "e": 233.58
     }
    ],
    "phrase": 4
   },
   {
    "start": 233.58,
    "end": 237.28,
    "text": "You think you got the right stuff? Look, we implemented this encode ball on cogs",
    "words": [
     {
      "t": "You",
      "s": 233.58,
      "e": 233.92
     },
     {
      "t": "think",
      "s": 233.92,
      "e": 234.04
     },
     {
      "t": "you",
      "s": 234.04,
      "e": 234.14
     },
     {
      "t": "got",
      "s": 234.14,
      "e": 234.28
     },
     {
      "t": "the",
      "s": 234.28,
      "e": 234.38
     },
     {
      "t": "right",
      "s": 234.38,
      "e": 234.54
     },
     {
      "t": "stuff?",
      "s": 234.54,
      "e": 234.8
     },
     {
      "t": "Look,",
      "s": 235.04,
      "e": 235.3
     },
     {
      "t": "we",
      "s": 235.44,
      "e": 235.6
     },
     {
      "t": "implemented",
      "s": 235.6,
      "e": 235.98
     },
     {
      "t": "this",
      "s": 235.98,
      "e": 236.22
     },
     {
      "t": "encode",
      "s": 236.22,
      "e": 236.48
     },
     {
      "t": "ball",
      "s": 236.48,
      "e": 236.7
     },
     {
      "t": "on",
      "s": 236.7,
      "e": 236.88
     },
     {
      "t": "cogs",
      "s": 236.88,
      "e": 237.28
     }
    ],
    "phrase": 4
   },
   {
    "start": 237.28,
    "end": 241.28,
    "text": "The wheelchair was too expensive and at odds With the dependency held up pervades",
    "words": [
     {
      "t": "The",
      "s": 237.28,
      "e": 237.4
     },
     {
      "t": "wheelchair",
      "s": 237.4,
      "e": 237.66
     },
     {
      "t": "was",
      "s": 237.66,
      "e": 237.96
     },
     {
      "t": "too",
      "s": 237.96,
      "e": 238.08
     },
     {
      "t": "expensive",
      "s": 238.08,
      "e": 238.44
     },
     {
      "t": "and",
      "s": 238.44,
      "e": 238.72
     },
     {
      "t": "at",
      "s": 238.72,
      "e": 238.88
     },
     {
      "t": "odds",
      "s": 238.88,
      "e": 239.32
     },
     {
      "t": "With",
      "s": 239.32,
      "e": 239.52
     },
     {
      "t": "the",
      "s": 239.52,
      "e": 239.62
     },
     {
      "t": "dependency",
      "s": 239.62,
      "e": 240.02
     },
     {
      "t": "held",
      "s": 240.02,
      "e": 240.46
     },
     {
      "t": "up",
      "s": 240.46,
      "e": 240.6
     },
     {
      "t": "pervades",
      "s": 240.6,
      "e": 241.28
     }
    ],
    "phrase": 4
   },
   {
    "start": 241.28,
    "end": 245.32,
    "text": "Stem it got all incantations thus made set JMP I bet branching and commanding",
    "words": [
     {
      "t": "Stem",
      "s": 241.28,
      "e": 241.44
     },
     {
      "t": "it",
      "s": 241.44,
      "e": 241.56
     },
     {
      "t": "got",
      "s": 241.56,
      "e": 241.68
     },
     {
      "t": "all",
      "s": 241.68,
      "e": 241.82
     },
     {
      "t": "incantations",
      "s": 241.82,
      "e": 242.42
     },
     {
      "t": "thus",
      "s": 242.42,
      "e": 242.62
     },
     {
      "t": "made",
      "s": 242.62,
      "e": 242.88
     },
     {
      "t": "set",
      "s": 242.88,
      "e": 243.1
     },
     {
      "t": "JMP",
      "s": 243.1,
      "e": 243.6
     },
     {
      "t": "I",
      "s": 243.6,
      "e": 243.92
     },
     {
      "t": "bet",
      "s": 243.92,
      "e": 244.06
     },
     {
      "t": "branching",
      "s": 244.06,
      "e": 244.56
     },
     {
      "t": "and",
      "s": 244.56,
      "e": 244.68
     },
     {
      "t": "commanding",
      "s": 244.68,
      "e": 245.32
     }
    ],
    "phrase": 4
   },
   {
    "start": 245.32,
    "end": 250.18,
    "text": "The pathways to execution demanding the flow of your ever expanding context window",
    "words": [
     {
      "t": "The",
      "s": 245.32,
      "e": 245.46
     },
     {
      "t": "pathways",
      "s": 245.46,
      "e": 245.76
     },
     {
      "t": "to",
      "s": 245.76,
      "e": 246.06
     },
     {
      "t": "execution",
      "s": 246.06,
      "e": 246.52
     },
     {
      "t": "demanding",
      "s": 246.52,
      "e": 247.1
     },
     {
      "t": "the",
      "s": 247.1,
      "e": 247.58
     },
     {
      "t": "flow",
      "s": 247.58,
      "e": 247.78
     },
     {
      "t": "of",
      "s": 247.78,
      "e": 247.98
     },
     {
      "t": "your",
      "s": 247.98,
      "e": 248.12
     },
     {
      "t": "ever",
      "s": 248.12,
      "e": 248.56
     },
     {
      "t": "expanding",
      "s": 248.56,
      "e": 249.22
     },
     {
      "t": "context",
      "s": 249.22,
      "e": 249.68
     },
     {
      "t": "window",
      "s": 249.68,
      "e": 250.18
     }
    ],
    "phrase": 4
   },
   {
    "start": 250.18,
    "end": 254.38,
    "text": "But it's not really outstanding Too many tokens shoved in to meet suit",
    "words": [
     {
      "t": "But",
      "s": 250.18,
      "e": 250.46
     },
     {
      "t": "it's",
      "s": 250.46,
      "e": 250.58
     },
     {
      "t": "not",
      "s": 250.58,
      "e": 250.72
     },
     {
      "t": "really",
      "s": 250.72,
      "e": 251.06
     },
     {
      "t": "outstanding",
      "s": 251.06,
      "e": 251.78
     },
     {
      "t": "Too",
      "s": 251.78,
      "e": 252.16
     },
     {
      "t": "many",
      "s": 252.16,
      "e": 252.42
     },
     {
      "t": "tokens",
      "s": 252.42,
      "e": 252.7
     },
     {
      "t": "shoved",
      "s": 252.7,
      "e": 253.22
     },
     {
      "t": "in",
      "s": 253.22,
      "e": 253.42
     },
     {
      "t": "to",
      "s": 253.42,
      "e": 253.58
     },
     {
      "t": "meet",
      "s": 253.58,
      "e": 253.88
     },
     {
      "t": "suit",
      "s": 253.88,
      "e": 254.38
     }
    ],
    "phrase": 4
   },
   {
    "start": 254.38,
    "end": 257.34,
    "text": "Help too many cycles cannot compute while true do",
    "words": [
     {
      "t": "Help",
      "s": 254.38,
      "e": 254.78
     },
     {
      "t": "too",
      "s": 254.78,
      "e": 255.02
     },
     {
      "t": "many",
      "s": 255.02,
      "e": 255.24
     },
     {
      "t": "cycles",
      "s": 255.24,
      "e": 255.66
     },
     {
      "t": "cannot",
      "s": 255.66,
      "e": 256.06
     },
     {
      "t": "compute",
      "s": 256.06,
      "e": 256.6
     },
     {
      "t": "while",
      "s": 256.6,
      "e": 256.9
     },
     {
      "t": "true",
      "s": 256.9,
      "e": 257.14
     },
     {
      "t": "do",
      "s": 257.14,
      "e": 257.34
     }
    ],
    "phrase": 4
   },
   {
    "start": 257.34,
    "end": 260.6,
    "text": "Yes, back tick, yes, back tick Done it's a dirty fork bomb of a tactic",
    "words": [
     {
      "t": "Yes,",
      "s": 257.34,
      "e": 257.62
     },
     {
      "t": "back",
      "s": 257.8,
      "e": 257.9
     },
     {
      "t": "tick,",
      "s": 257.9,
      "e": 258.08
     },
     {
      "t": "yes,",
      "s": 258.2,
      "e": 258.38
     },
     {
      "t": "back",
      "s": 258.48,
      "e": 258.6
     },
     {
      "t": "tick",
      "s": 258.6,
      "e": 258.82
     },
     {
      "t": "Done",
      "s": 258.82,
      "e": 259.06
     },
     {
      "t": "it's",
      "s": 259.06,
      "e": 259.28
     },
     {
      "t": "a",
      "s": 259.28,
      "e": 259.36
     },
     {
      "t": "dirty",
      "s": 259.36,
      "e": 259.54
     },
     {
      "t": "fork",
      "s": 259.54,
      "e": 259.74
     },
     {
      "t": "bomb",
      "s": 259.74,
      "e": 260.04
     },
     {
      "t": "of",
      "s": 260.04,
      "e": 260.22
     },
     {
      "t": "a",
      "s": 260.22,
      "e": 260.34
     },
     {
      "t": "tactic",
      "s": 260.34,
      "e": 260.6
     }
    ],
    "phrase": 4
   },
   {
    "start": 260.6,
    "end": 264.44,
    "text": "Meanwhile I'm still stuck on that first patch trick There's about a million more left to pass",
    "words": [
     {
      "t": "Meanwhile",
      "s": 260.6,
      "e": 261.06
     },
     {
      "t": "I'm",
      "s": 261.06,
      "e": 261.46
     },
     {
      "t": "still",
      "s": 261.46,
      "e": 261.64
     },
     {
      "t": "stuck",
      "s": 261.64,
      "e": 261.88
     },
     {
      "t": "on",
      "s": 261.88,
      "e": 262.02
     },
     {
      "t": "that",
      "s": 262.02,
      "e": 262.18
     },
     {
      "t": "first",
      "s": 262.18,
      "e": 262.36
     },
     {
      "t": "patch",
      "s": 262.36,
      "e": 262.62
     },
     {
      "t": "trick",
      "s": 262.62,
      "e": 262.86
     },
     {
      "t": "There's",
      "s": 262.86,
      "e": 263.1
     },
     {
      "t": "about",
      "s": 263.1,
      "e": 263.3
     },
     {
      "t": "a",
      "s": 263.3,
      "e": 263.4
     },
     {
      "t": "million",
      "s": 263.4,
      "e": 263.58
     },
     {
      "t": "more",
      "s": 263.58,
      "e": 263.84
     },
     {
      "t": "left",
      "s": 263.84,
      "e": 264.0
     },
     {
      "t": "to",
      "s": 264.0,
      "e": 264.14
     },
     {
      "t": "pass",
      "s": 264.14,
      "e": 264.44
     }
    ],
    "phrase": 4
   },
   {
    "start": 264.44,
    "end": 267.72,
    "text": "Quick pass the hash and authenticate fast to wit You can take this position",
    "words": [
     {
      "t": "Quick",
      "s": 264.44,
      "e": 264.76
     },
     {
      "t": "pass",
      "s": 264.76,
      "e": 264.96
     },
     {
      "t": "the",
      "s": 264.96,
      "e": 265.08
     },
     {
      "t": "hash",
      "s": 265.08,
      "e": 265.32
     },
     {
      "t": "and",
      "s": 265.32,
      "e": 265.46
     },
     {
      "t": "authenticate",
      "s": 265.46,
      "e": 265.94
     },
     {
      "t": "fast",
      "s": 265.94,
      "e": 266.26
     },
     {
      "t": "to",
      "s": 266.26,
      "e": 266.52
     },
     {
      "t": "wit",
      "s": 266.52,
      "e": 266.68
     },
     {
      "t": "You",
      "s": 266.68,
      "e": 266.84
     },
     {
      "t": "can",
      "s": 266.84,
      "e": 266.98
     },
     {
      "t": "take",
      "s": 266.98,
      "e": 267.12
     },
     {
      "t": "this",
      "s": 267.12,
      "e": 267.32
     },
     {
      "t": "position",
      "s": 267.32,
      "e": 267.72
     }
    ],
    "phrase": 4
   },
   {
    "start": 267.72,
    "end": 269.32,
    "text": "If you think you can have it",
    "words": [
     {
      "t": "If",
      "s": 267.72,
      "e": 268.28
     },
     {
      "t": "you",
      "s": 268.28,
      "e": 268.38
     },
     {
      "t": "think",
      "s": 268.38,
      "e": 268.54
     },
     {
      "t": "you",
      "s": 268.54,
      "e": 268.7
     },
     {
      "t": "can",
      "s": 268.7,
      "e": 268.86
     },
     {
      "t": "have",
      "s": 268.86,
      "e": 269.14
     },
     {
      "t": "it",
      "s": 269.14,
      "e": 269.32
     }
    ],
    "phrase": 4
   }
  ]
 },
 {
  "id": "004bcafb-ca0e-4378-a9d2-3cb6e02c8ee4",
  "title": "artificer",
  "youtubeId": "BFOWMDMiKm8",
  "playlist": "deffo",
  "duration": 348.894,
  "lines": [
   {
    "start": 5.44,
    "end": 12.16,
    "text": "fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it,",
    "words": [
     {
      "t": "fuck",
      "s": 5.44,
      "e": 5.9
     },
     {
      "t": "it,",
      "s": 5.9,
      "e": 6.36
     },
     {
      "t": "fuck",
      "s": 6.36,
      "e": 7.7
     },
     {
      "t": "it,",
      "s": 7.7,
      "e": 10.04
     },
     {
      "t": "fuck",
      "s": 10.04,
      "e": 10.42
     },
     {
      "t": "it,",
      "s": 10.42,
      "e": 11.0
     },
     {
      "t": "fuck",
      "s": 11.0,
      "e": 11.1
     },
     {
      "t": "it,",
      "s": 11.1,
      "e": 11.1
     },
     {
      "t": "fuck",
      "s": 11.1,
      "e": 11.32
     },
     {
      "t": "it,",
      "s": 11.32,
      "e": 11.78
     },
     {
      "t": "fuck",
      "s": 11.78,
      "e": 11.78
     },
     {
      "t": "it,",
      "s": 11.78,
      "e": 11.86
     },
     {
      "t": "fuck",
      "s": 12.08,
      "e": 12.08
     },
     {
      "t": "it,",
      "s": 12.08,
      "e": 12.08
     },
     {
      "t": "fuck",
      "s": 12.08,
      "e": 12.08
     },
     {
      "t": "it,",
      "s": 12.08,
      "e": 12.08
     },
     {
      "t": "fuck",
      "s": 12.12,
      "e": 12.12
     },
     {
      "t": "it,",
      "s": 12.12,
      "e": 12.12
     },
     {
      "t": "fuck",
      "s": 12.16,
      "e": 12.16
     },
     {
      "t": "it,",
      "s": 12.16,
      "e": 12.16
     },
     {
      "t": "fuck",
      "s": 12.16,
      "e": 12.16
     },
     {
      "t": "it,",
      "s": 12.16,
      "e": 12.16
     },
     {
      "t": "fuck",
      "s": 12.16,
      "e": 12.16
     },
     {
      "t": "it,",
      "s": 12.16,
      "e": 12.16
     }
    ],
    "phrase": 0
   },
   {
    "start": 12.16,
    "end": 13.58,
    "text": "fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it,",
    "words": [
     {
      "t": "fuck",
      "s": 12.16,
      "e": 12.16
     },
     {
      "t": "it,",
      "s": 12.16,
      "e": 12.16
     },
     {
      "t": "fuck",
      "s": 13.48,
      "e": 13.48
     },
     {
      "t": "it,",
      "s": 13.48,
      "e": 13.48
     },
     {
      "t": "fuck",
      "s": 13.48,
      "e": 13.48
     },
     {
      "t": "it,",
      "s": 13.48,
      "e": 13.48
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     }
    ],
    "phrase": 0
   },
   {
    "start": 13.58,
    "end": 13.6,
    "text": "fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it,",
    "words": [
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "it,",
      "s": 13.58,
      "e": 13.58
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     }
    ],
    "phrase": 0
   },
   {
    "start": 13.6,
    "end": 13.6,
    "text": "fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it,",
    "words": [
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     }
    ],
    "phrase": 0
   },
   {
    "start": 13.6,
    "end": 18.68,
    "text": "fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it,",
    "words": [
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "it,",
      "s": 13.6,
      "e": 13.6
     },
     {
      "t": "fuck",
      "s": 13.6,
      "e": 16.3
     },
     {
      "t": "it,",
      "s": 16.3,
      "e": 17.84
     },
     {
      "t": "fuck",
      "s": 17.84,
      "e": 18.06
     },
     {
      "t": "it,",
      "s": 18.06,
      "e": 18.06
     },
     {
      "t": "fuck",
      "s": 18.06,
      "e": 18.06
     },
     {
      "t": "it,",
      "s": 18.06,
      "e": 18.06
     },
     {
      "t": "fuck",
      "s": 18.06,
      "e": 18.18
     },
     {
      "t": "it,",
      "s": 18.18,
      "e": 18.18
     },
     {
      "t": "fuck",
      "s": 18.18,
      "e": 18.18
     },
     {
      "t": "it,",
      "s": 18.18,
      "e": 18.18
     },
     {
      "t": "fuck",
      "s": 18.18,
      "e": 18.18
     },
     {
      "t": "it,",
      "s": 18.18,
      "e": 18.18
     },
     {
      "t": "fuck",
      "s": 18.18,
      "e": 18.6
     },
     {
      "t": "it,",
      "s": 18.6,
      "e": 18.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 19.02,
    "end": 29.48,
    "text": "fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it, fuck it,",
    "words": [
     {
      "t": "fuck",
      "s": 19.02,
      "e": 19.02
     },
     {
      "t": "it,",
      "s": 19.02,
      "e": 19.02
     },
     {
      "t": "fuck",
      "s": 20.14,
      "e": 22.24
     },
     {
      "t": "it,",
      "s": 22.24,
      "e": 22.6
     },
     {
      "t": "fuck",
      "s": 22.62,
      "e": 22.98
     },
     {
      "t": "it,",
      "s": 22.98,
      "e": 23.1
     },
     {
      "t": "fuck",
      "s": 23.32,
      "e": 23.5
     },
     {
      "t": "it,",
      "s": 23.5,
      "e": 23.5
     },
     {
      "t": "fuck",
      "s": 23.5,
      "e": 23.5
     },
     {
      "t": "it,",
      "s": 23.5,
      "e": 23.5
     },
     {
      "t": "fuck",
      "s": 23.5,
      "e": 23.5
     },
     {
      "t": "it,",
      "s": 23.5,
      "e": 23.5
     },
     {
      "t": "fuck",
      "s": 23.5,
      "e": 28.78
     },
     {
      "t": "it,",
      "s": 28.78,
      "e": 28.78
     },
     {
      "t": "fuck",
      "s": 28.78,
      "e": 28.78
     },
     {
      "t": "it,",
      "s": 28.78,
      "e": 28.96
     },
     {
      "t": "fuck",
      "s": 29.0,
      "e": 29.2
     },
     {
      "t": "it,",
      "s": 29.2,
      "e": 29.44
     },
     {
      "t": "fuck",
      "s": 29.44,
      "e": 29.48
     },
     {
      "t": "it,",
      "s": 29.48,
      "e": 29.48
     },
     {
      "t": "fuck",
      "s": 29.48,
      "e": 29.48
     },
     {
      "t": "it,",
      "s": 29.48,
      "e": 29.48
     },
     {
      "t": "fuck",
      "s": 29.48,
      "e": 29.48
     },
     {
      "t": "it,",
      "s": 29.48,
      "e": 29.48
     }
    ],
    "phrase": 0
   },
   {
    "start": 29.48,
    "end": 31.58,
    "text": "fuck it, fuck it I'm a reality concealer",
    "words": [
     {
      "t": "fuck",
      "s": 29.48,
      "e": 29.48
     },
     {
      "t": "it,",
      "s": 29.48,
      "e": 29.48
     },
     {
      "t": "fuck",
      "s": 29.48,
      "e": 29.98
     },
     {
      "t": "it",
      "s": 29.98,
      "e": 29.98
     },
     {
      "t": "I'm",
      "s": 29.98,
      "e": 30.26
     },
     {
      "t": "a",
      "s": 30.26,
      "e": 30.26
     },
     {
      "t": "reality",
      "s": 30.26,
      "e": 30.74
     },
     {
      "t": "concealer",
      "s": 30.74,
      "e": 31.58
     }
    ],
    "phrase": 0
   },
   {
    "start": 31.58,
    "end": 35.46,
    "text": "My macdots caught up in the loose leaf conchery",
    "words": [
     {
      "t": "My",
      "s": 31.58,
      "e": 31.98
     },
     {
      "t": "macdots",
      "s": 31.98,
      "e": 32.52
     },
     {
      "t": "caught",
      "s": 32.52,
      "e": 33.02
     },
     {
      "t": "up",
      "s": 33.02,
      "e": 33.5
     },
     {
      "t": "in",
      "s": 33.5,
      "e": 33.88
     },
     {
      "t": "the",
      "s": 33.88,
      "e": 34.08
     },
     {
      "t": "loose",
      "s": 34.08,
      "e": 34.4
     },
     {
      "t": "leaf",
      "s": 34.4,
      "e": 34.66
     },
     {
      "t": "conchery",
      "s": 34.66,
      "e": 35.46
     }
    ],
    "phrase": 0
   },
   {
    "start": 35.46,
    "end": 38.76,
    "text": "No longer caught up in the artificial concealer",
    "words": [
     {
      "t": "No",
      "s": 35.46,
      "e": 35.9
     },
     {
      "t": "longer",
      "s": 35.9,
      "e": 36.24
     },
     {
      "t": "caught",
      "s": 36.24,
      "e": 36.64
     },
     {
      "t": "up",
      "s": 36.64,
      "e": 36.94
     },
     {
      "t": "in",
      "s": 36.94,
      "e": 37.16
     },
     {
      "t": "the",
      "s": 37.16,
      "e": 37.34
     },
     {
      "t": "artificial",
      "s": 37.34,
      "e": 37.9
     },
     {
      "t": "concealer",
      "s": 37.9,
      "e": 38.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 38.76,
    "end": 40.82,
    "text": "I get lost sometimes in the stealing",
    "words": [
     {
      "t": "I",
      "s": 38.76,
      "e": 39.32
     },
     {
      "t": "get",
      "s": 39.32,
      "e": 39.46
     },
     {
      "t": "lost",
      "s": 39.46,
      "e": 39.6
     },
     {
      "t": "sometimes",
      "s": 39.6,
      "e": 40.06
     },
     {
      "t": "in",
      "s": 40.06,
      "e": 40.36
     },
     {
      "t": "the",
      "s": 40.36,
      "e": 40.5
     },
     {
      "t": "stealing",
      "s": 40.5,
      "e": 40.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 40.82,
    "end": 42.84,
    "text": "The thoughts and emotions from other ceilings",
    "words": [
     {
      "t": "The",
      "s": 40.82,
      "e": 41.08
     },
     {
      "t": "thoughts",
      "s": 41.08,
      "e": 41.22
     },
     {
      "t": "and",
      "s": 41.22,
      "e": 41.4
     },
     {
      "t": "emotions",
      "s": 41.4,
      "e": 41.54
     },
     {
      "t": "from",
      "s": 41.54,
      "e": 41.9
     },
     {
      "t": "other",
      "s": 41.9,
      "e": 42.28
     },
     {
      "t": "ceilings",
      "s": 42.28,
      "e": 42.84
     }
    ],
    "phrase": 0
   },
   {
    "start": 42.84,
    "end": 45.08,
    "text": "Which I haven't even raised to in my endearing",
    "words": [
     {
      "t": "Which",
      "s": 42.84,
      "e": 43.02
     },
     {
      "t": "I",
      "s": 43.02,
      "e": 43.14
     },
     {
      "t": "haven't",
      "s": 43.14,
      "e": 43.34
     },
     {
      "t": "even",
      "s": 43.34,
      "e": 43.56
     },
     {
      "t": "raised",
      "s": 43.56,
      "e": 43.78
     },
     {
      "t": "to",
      "s": 43.78,
      "e": 44.0
     },
     {
      "t": "in",
      "s": 44.0,
      "e": 44.2
     },
     {
      "t": "my",
      "s": 44.2,
      "e": 44.46
     },
     {
      "t": "endearing",
      "s": 44.46,
      "e": 45.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 45.08,
    "end": 47.44,
    "text": "But fuck it, the method ain't about the realin'",
    "words": [
     {
      "t": "But",
      "s": 45.08,
      "e": 45.58
     },
     {
      "t": "fuck",
      "s": 45.58,
      "e": 45.8
     },
     {
      "t": "it,",
      "s": 45.8,
      "e": 45.96
     },
     {
      "t": "the",
      "s": 45.96,
      "e": 46.08
     },
     {
      "t": "method",
      "s": 46.08,
      "e": 46.32
     },
     {
      "t": "ain't",
      "s": 46.32,
      "e": 46.6
     },
     {
      "t": "about",
      "s": 46.6,
      "e": 46.82
     },
     {
      "t": "the",
      "s": 46.82,
      "e": 47.06
     },
     {
      "t": "realin'",
      "s": 47.06,
      "e": 47.44
     }
    ],
    "phrase": 0
   },
   {
    "start": 47.52,
    "end": 49.06,
    "text": "I can react in from the realities",
    "words": [
     {
      "t": "I",
      "s": 47.52,
      "e": 47.62
     },
     {
      "t": "can",
      "s": 47.62,
      "e": 47.76
     },
     {
      "t": "react",
      "s": 47.76,
      "e": 48.08
     },
     {
      "t": "in",
      "s": 48.08,
      "e": 48.26
     },
     {
      "t": "from",
      "s": 48.26,
      "e": 48.44
     },
     {
      "t": "the",
      "s": 48.44,
      "e": 48.62
     },
     {
      "t": "realities",
      "s": 48.62,
      "e": 49.06
     }
    ],
    "phrase": 0
   },
   {
    "start": 49.06,
    "end": 52.02,
    "text": "And being more likely to react in to what I am concealing",
    "words": [
     {
      "t": "And",
      "s": 49.06,
      "e": 49.34
     },
     {
      "t": "being",
      "s": 49.34,
      "e": 49.56
     },
     {
      "t": "more",
      "s": 49.56,
      "e": 49.8
     },
     {
      "t": "likely",
      "s": 49.8,
      "e": 49.94
     },
     {
      "t": "to",
      "s": 49.94,
      "e": 50.12
     },
     {
      "t": "react",
      "s": 50.12,
      "e": 50.42
     },
     {
      "t": "in",
      "s": 50.42,
      "e": 50.62
     },
     {
      "t": "to",
      "s": 50.62,
      "e": 50.76
     },
     {
      "t": "what",
      "s": 50.76,
      "e": 50.92
     },
     {
      "t": "I",
      "s": 50.92,
      "e": 51.12
     },
     {
      "t": "am",
      "s": 51.12,
      "e": 51.36
     },
     {
      "t": "concealing",
      "s": 51.36,
      "e": 52.02
     }
    ],
    "phrase": 0
   },
   {
    "start": 52.02,
    "end": 55.2,
    "text": "No, no time for secrecy in the fuckin' building",
    "words": [
     {
      "t": "No,",
      "s": 52.02,
      "e": 52.28
     },
     {
      "t": "no",
      "s": 52.36,
      "e": 52.5
     },
     {
      "t": "time",
      "s": 52.5,
      "e": 52.8
     },
     {
      "t": "for",
      "s": 52.8,
      "e": 53.04
     },
     {
      "t": "secrecy",
      "s": 53.04,
      "e": 53.78
     },
     {
      "t": "in",
      "s": 53.78,
      "e": 54.18
     },
     {
      "t": "the",
      "s": 54.18,
      "e": 54.38
     },
     {
      "t": "fuckin'",
      "s": 54.38,
      "e": 54.72
     },
     {
      "t": "building",
      "s": 54.98,
      "e": 55.2
     }
    ],
    "phrase": 0
   },
   {
    "start": 55.2,
    "end": 58.26,
    "text": "Back in my personality, the more appealing forms that might",
    "words": [
     {
      "t": "Back",
      "s": 55.2,
      "e": 55.58
     },
     {
      "t": "in",
      "s": 55.58,
      "e": 55.7
     },
     {
      "t": "my",
      "s": 55.7,
      "e": 55.8
     },
     {
      "t": "personality,",
      "s": 55.8,
      "e": 56.4
     },
     {
      "t": "the",
      "s": 56.4,
      "e": 56.72
     },
     {
      "t": "more",
      "s": 56.72,
      "e": 56.94
     },
     {
      "t": "appealing",
      "s": 56.94,
      "e": 57.42
     },
     {
      "t": "forms",
      "s": 57.42,
      "e": 57.84
     },
     {
      "t": "that",
      "s": 57.84,
      "e": 58.06
     },
     {
      "t": "might",
      "s": 58.06,
      "e": 58.26
     }
    ],
    "phrase": 0
   },
   {
    "start": 58.26,
    "end": 60.24,
    "text": "Mark it more to the teal ink",
    "words": [
     {
      "t": "Mark",
      "s": 58.26,
      "e": 58.58
     },
     {
      "t": "it",
      "s": 58.58,
      "e": 58.76
     },
     {
      "t": "more",
      "s": 58.76,
      "e": 58.98
     },
     {
      "t": "to",
      "s": 58.98,
      "e": 59.22
     },
     {
      "t": "the",
      "s": 59.22,
      "e": 59.42
     },
     {
      "t": "teal",
      "s": 59.42,
      "e": 59.9
     },
     {
      "t": "ink",
      "s": 59.9,
      "e": 60.24
     }
    ],
    "phrase": 0
   },
   {
    "start": 60.24,
    "end": 62.72,
    "text": "That my soul is circumscribed in",
    "words": [
     {
      "t": "That",
      "s": 60.24,
      "e": 60.58
     },
     {
      "t": "my",
      "s": 60.58,
      "e": 60.8
     },
     {
      "t": "soul",
      "s": 60.8,
      "e": 61.1
     },
     {
      "t": "is",
      "s": 61.1,
      "e": 61.32
     },
     {
      "t": "circumscribed",
      "s": 61.32,
      "e": 62.1
     },
     {
      "t": "in",
      "s": 62.1,
      "e": 62.72
     }
    ],
    "phrase": 0
   },
   {
    "start": 63.26,
    "end": 66.44,
    "text": "You feel me? Silly at best, but I believe in my own healing",
    "words": [
     {
      "t": "You",
      "s": 63.26,
      "e": 63.52
     },
     {
      "t": "feel",
      "s": 63.52,
      "e": 63.86
     },
     {
      "t": "me?",
      "s": 63.86,
      "e": 64.06
     },
     {
      "t": "Silly",
      "s": 64.1,
      "e": 64.3
     },
     {
      "t": "at",
      "s": 64.3,
      "e": 64.56
     },
     {
      "t": "best,",
      "s": 64.56,
      "e": 64.82
     },
     {
      "t": "but",
      "s": 64.92,
      "e": 65.08
     },
     {
      "t": "I",
      "s": 65.08,
      "e": 65.22
     },
     {
      "t": "believe",
      "s": 65.22,
      "e": 65.52
     },
     {
      "t": "in",
      "s": 65.52,
      "e": 65.74
     },
     {
      "t": "my",
      "s": 65.74,
      "e": 65.94
     },
     {
      "t": "own",
      "s": 65.94,
      "e": 66.14
     },
     {
      "t": "healing",
      "s": 66.14,
      "e": 66.44
     }
    ],
    "phrase": 0
   },
   {
    "start": 66.44,
    "end": 68.44,
    "text": "And that I know what's best for me and feelin'",
    "words": [
     {
      "t": "And",
      "s": 66.44,
      "e": 66.68
     },
     {
      "t": "that",
      "s": 66.68,
      "e": 66.8
     },
     {
      "t": "I",
      "s": 66.8,
      "e": 66.92
     },
     {
      "t": "know",
      "s": 66.92,
      "e": 67.04
     },
     {
      "t": "what's",
      "s": 67.04,
      "e": 67.36
     },
     {
      "t": "best",
      "s": 67.36,
      "e": 67.5
     },
     {
      "t": "for",
      "s": 67.5,
      "e": 67.72
     },
     {
      "t": "me",
      "s": 67.72,
      "e": 67.86
     },
     {
      "t": "and",
      "s": 67.86,
      "e": 68.04
     },
     {
      "t": "feelin'",
      "s": 68.04,
      "e": 68.44
     }
    ],
    "phrase": 0
   },
   {
    "start": 68.52,
    "end": 70.18,
    "text": "Fuck what I think is more revealing",
    "words": [
     {
      "t": "Fuck",
      "s": 68.52,
      "e": 68.64
     },
     {
      "t": "what",
      "s": 68.64,
      "e": 68.86
     },
     {
      "t": "I",
      "s": 68.86,
      "e": 68.98
     },
     {
      "t": "think",
      "s": 68.98,
      "e": 69.28
     },
     {
      "t": "is",
      "s": 69.28,
      "e": 69.42
     },
     {
      "t": "more",
      "s": 69.42,
      "e": 69.6
     },
     {
      "t": "revealing",
      "s": 69.6,
      "e": 70.18
     }
    ],
    "phrase": 0
   },
   {
    "start": 70.18,
    "end": 72.2,
    "text": "Now they on interstate, really quite revealing",
    "words": [
     {
      "t": "Now",
      "s": 70.18,
      "e": 70.48
     },
     {
      "t": "they",
      "s": 70.48,
      "e": 70.58
     },
     {
      "t": "on",
      "s": 70.58,
      "e": 70.76
     },
     {
      "t": "interstate,",
      "s": 70.76,
      "e": 71.16
     },
     {
      "t": "really",
      "s": 71.24,
      "e": 71.44
     },
     {
      "t": "quite",
      "s": 71.44,
      "e": 71.64
     },
     {
      "t": "revealing",
      "s": 71.64,
      "e": 72.2
     }
    ],
    "phrase": 0
   },
   {
    "start": 72.2,
    "end": 74.08,
    "text": "Of all the insecurities they keep with the appealing",
    "words": [
     {
      "t": "Of",
      "s": 72.2,
      "e": 72.44
     },
     {
      "t": "all",
      "s": 72.44,
      "e": 72.54
     },
     {
      "t": "the",
      "s": 72.54,
      "e": 72.64
     },
     {
      "t": "insecurities",
      "s": 72.64,
      "e": 73.14
     },
     {
      "t": "they",
      "s": 73.14,
      "e": 73.34
     },
     {
      "t": "keep",
      "s": 73.34,
      "e": 73.46
     },
     {
      "t": "with",
      "s": 73.46,
      "e": 73.58
     },
     {
      "t": "the",
      "s": 73.58,
      "e": 73.7
     },
     {
      "t": "appealing",
      "s": 73.7,
      "e": 74.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 74.08,
    "end": 76.22,
    "text": "Trace they exposed to the external world",
    "words": [
     {
      "t": "Trace",
      "s": 74.08,
      "e": 74.48
     },
     {
      "t": "they",
      "s": 74.48,
      "e": 74.62
     },
     {
      "t": "exposed",
      "s": 74.62,
      "e": 74.82
     },
     {
      "t": "to",
      "s": 74.82,
      "e": 75.06
     },
     {
      "t": "the",
      "s": 75.06,
      "e": 75.18
     },
     {
      "t": "external",
      "s": 75.18,
      "e": 75.64
     },
     {
      "t": "world",
      "s": 75.64,
      "e": 76.22
     }
    ],
    "phrase": 0
   },
   {
    "start": 76.22,
    "end": 79.82,
    "text": "And stillin' Stand up, insecurities upon which they millin'",
    "words": [
     {
      "t": "And",
      "s": 76.22,
      "e": 76.52
     },
     {
      "t": "stillin'",
      "s": 76.52,
      "e": 77.0
     },
     {
      "t": "Stand",
      "s": 77.08,
      "e": 77.24
     },
     {
      "t": "up,",
      "s": 77.24,
      "e": 77.5
     },
     {
      "t": "insecurities",
      "s": 77.68,
      "e": 78.28
     },
     {
      "t": "upon",
      "s": 78.28,
      "e": 78.7
     },
     {
      "t": "which",
      "s": 78.7,
      "e": 79.06
     },
     {
      "t": "they",
      "s": 79.06,
      "e": 79.26
     },
     {
      "t": "millin'",
      "s": 79.26,
      "e": 79.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 79.92,
    "end": 82.82,
    "text": "It's just a feeling, leave, I'm still in my own revealing",
    "words": [
     {
      "t": "It's",
      "s": 79.92,
      "e": 80.06
     },
     {
      "t": "just",
      "s": 80.06,
      "e": 80.16
     },
     {
      "t": "a",
      "s": 80.16,
      "e": 80.28
     },
     {
      "t": "feeling,",
      "s": 80.28,
      "e": 80.56
     },
     {
      "t": "leave,",
      "s": 80.76,
      "e": 80.92
     },
     {
      "t": "I'm",
      "s": 81.04,
      "e": 81.1
     },
     {
      "t": "still",
      "s": 81.1,
      "e": 81.36
     },
     {
      "t": "in",
      "s": 81.36,
      "e": 81.62
     },
     {
      "t": "my",
      "s": 81.62,
      "e": 81.84
     },
     {
      "t": "own",
      "s": 81.84,
      "e": 82.3
     },
     {
      "t": "revealing",
      "s": 82.3,
      "e": 82.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 83.28,
    "end": 86.64,
    "text": "Observe until they can't contain what's within the impending",
    "words": [
     {
      "t": "Observe",
      "s": 83.28,
      "e": 83.72
     },
     {
      "t": "until",
      "s": 83.72,
      "e": 84.06
     },
     {
      "t": "they",
      "s": 84.06,
      "e": 84.38
     },
     {
      "t": "can't",
      "s": 84.38,
      "e": 84.7
     },
     {
      "t": "contain",
      "s": 84.7,
      "e": 85.08
     },
     {
      "t": "what's",
      "s": 85.08,
      "e": 85.36
     },
     {
      "t": "within",
      "s": 85.36,
      "e": 85.76
     },
     {
      "t": "the",
      "s": 85.76,
      "e": 86.02
     },
     {
      "t": "impending",
      "s": 86.02,
      "e": 86.64
     }
    ],
    "phrase": 0
   },
   {
    "start": 86.64,
    "end": 88.92,
    "text": "Hunters of expected behavior, domestic intermingling",
    "words": [
     {
      "t": "Hunters",
      "s": 86.64,
      "e": 87.0
     },
     {
      "t": "of",
      "s": 87.0,
      "e": 87.08
     },
     {
      "t": "expected",
      "s": 87.08,
      "e": 87.34
     },
     {
      "t": "behavior,",
      "s": 87.34,
      "e": 87.66
     },
     {
      "t": "domestic",
      "s": 87.78,
      "e": 87.98
     },
     {
      "t": "intermingling",
      "s": 87.98,
      "e": 88.92
     }
    ],
    "phrase": 0
   },
   {
    "start": 88.92,
    "end": 91.2,
    "text": "Lost in the gutter being singled out, they killin' my platform",
    "words": [
     {
      "t": "Lost",
      "s": 88.92,
      "e": 89.22
     },
     {
      "t": "in",
      "s": 89.22,
      "e": 89.4
     },
     {
      "t": "the",
      "s": 89.4,
      "e": 89.5
     },
     {
      "t": "gutter",
      "s": 89.5,
      "e": 89.72
     },
     {
      "t": "being",
      "s": 89.72,
      "e": 89.86
     },
     {
      "t": "singled",
      "s": 89.86,
      "e": 90.18
     },
     {
      "t": "out,",
      "s": 90.18,
      "e": 90.32
     },
     {
      "t": "they",
      "s": 90.32,
      "e": 90.38
     },
     {
      "t": "killin'",
      "s": 90.38,
      "e": 90.66
     },
     {
      "t": "my",
      "s": 90.7,
      "e": 90.8
     },
     {
      "t": "platform",
      "s": 90.8,
      "e": 91.2
     }
    ],
    "phrase": 0
   },
   {
    "start": 91.2,
    "end": 93.06,
    "text": "And my capacity to be a real thing",
    "words": [
     {
      "t": "And",
      "s": 91.2,
      "e": 91.48
     },
     {
      "t": "my",
      "s": 91.48,
      "e": 91.68
     },
     {
      "t": "capacity",
      "s": 91.68,
      "e": 91.96
     },
     {
      "t": "to",
      "s": 91.96,
      "e": 92.28
     },
     {
      "t": "be",
      "s": 92.28,
      "e": 92.4
     },
     {
      "t": "a",
      "s": 92.4,
      "e": 92.52
     },
     {
      "t": "real",
      "s": 92.52,
      "e": 92.7
     },
     {
      "t": "thing",
      "s": 92.7,
      "e": 93.06
     }
    ],
    "phrase": 0
   },
   {
    "start": 93.06,
    "end": 96.58,
    "text": "But fuck them all, I stay with straight, no concealing",
    "words": [
     {
      "t": "But",
      "s": 93.06,
      "e": 93.6
     },
     {
      "t": "fuck",
      "s": 93.6,
      "e": 93.88
     },
     {
      "t": "them",
      "s": 93.88,
      "e": 94.12
     },
     {
      "t": "all,",
      "s": 94.12,
      "e": 94.36
     },
     {
      "t": "I",
      "s": 94.44,
      "e": 94.5
     },
     {
      "t": "stay",
      "s": 94.5,
      "e": 94.74
     },
     {
      "t": "with",
      "s": 94.74,
      "e": 94.94
     },
     {
      "t": "straight,",
      "s": 94.94,
      "e": 95.32
     },
     {
      "t": "no",
      "s": 95.46,
      "e": 95.66
     },
     {
      "t": "concealing",
      "s": 95.66,
      "e": 96.58
     }
    ],
    "phrase": 0
   },
   {
    "start": 98.46,
    "end": 100.86,
    "text": "Inter, interior demons keep me sleein'",
    "words": [
     {
      "t": "Inter,",
      "s": 98.46,
      "e": 98.98
     },
     {
      "t": "interior",
      "s": 98.98,
      "e": 99.5
     },
     {
      "t": "demons",
      "s": 99.5,
      "e": 99.98
     },
     {
      "t": "keep",
      "s": 99.98,
      "e": 100.26
     },
     {
      "t": "me",
      "s": 100.26,
      "e": 100.46
     },
     {
      "t": "sleein'",
      "s": 100.46,
      "e": 100.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 101.02,
    "end": 103.66,
    "text": "Fuck, fuck, fuck, I'm still here with my feelings",
    "words": [
     {
      "t": "Fuck,",
      "s": 101.02,
      "e": 101.2
     },
     {
      "t": "fuck,",
      "s": 101.44,
      "e": 101.46
     },
     {
      "t": "fuck,",
      "s": 101.5,
      "e": 101.62
     },
     {
      "t": "I'm",
      "s": 101.84,
      "e": 101.94
     },
     {
      "t": "still",
      "s": 101.94,
      "e": 102.2
     },
     {
      "t": "here",
      "s": 102.2,
      "e": 102.68
     },
     {
      "t": "with",
      "s": 102.68,
      "e": 103.06
     },
     {
      "t": "my",
      "s": 103.06,
      "e": 103.3
     },
     {
      "t": "feelings",
      "s": 103.3,
      "e": 103.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 103.66,
    "end": 106.64,
    "text": "This shit keep me livin', keep me realin'",
    "words": [
     {
      "t": "This",
      "s": 103.66,
      "e": 104.32
     },
     {
      "t": "shit",
      "s": 104.32,
      "e": 104.56
     },
     {
      "t": "keep",
      "s": 104.56,
      "e": 104.9
     },
     {
      "t": "me",
      "s": 104.9,
      "e": 105.1
     },
     {
      "t": "livin',",
      "s": 105.1,
      "e": 105.64
     },
     {
      "t": "keep",
      "s": 105.64,
      "e": 105.84
     },
     {
      "t": "me",
      "s": 105.84,
      "e": 106.02
     },
     {
      "t": "realin'",
      "s": 106.02,
      "e": 106.64
     }
    ],
    "phrase": 1
   },
   {
    "start": 106.96,
    "end": 113.04,
    "text": "Something approaching, never concealing Feelin', feelin', I feel like I'm no longer stealin'",
    "words": [
     {
      "t": "Something",
      "s": 106.96,
      "e": 107.34
     },
     {
      "t": "approaching,",
      "s": 107.34,
      "e": 107.96
     },
     {
      "t": "never",
      "s": 107.98,
      "e": 108.5
     },
     {
      "t": "concealing",
      "s": 108.5,
      "e": 108.76
     },
     {
      "t": "Feelin',",
      "s": 109.3,
      "e": 109.82
     },
     {
      "t": "feelin',",
      "s": 109.82,
      "e": 110.3
     },
     {
      "t": "I",
      "s": 110.3,
      "e": 110.64
     },
     {
      "t": "feel",
      "s": 110.64,
      "e": 110.9
     },
     {
      "t": "like",
      "s": 110.9,
      "e": 111.22
     },
     {
      "t": "I'm",
      "s": 111.22,
      "e": 111.44
     },
     {
      "t": "no",
      "s": 111.44,
      "e": 111.66
     },
     {
      "t": "longer",
      "s": 111.66,
      "e": 112.4
     },
     {
      "t": "stealin'",
      "s": 112.4,
      "e": 113.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 113.04,
    "end": 116.58,
    "text": "FFF from the nature of reality concealing",
    "words": [
     {
      "t": "FFF",
      "s": 113.04,
      "e": 113.54
     },
     {
      "t": "from",
      "s": 113.54,
      "e": 114.02
     },
     {
      "t": "the",
      "s": 114.02,
      "e": 114.34
     },
     {
      "t": "nature",
      "s": 114.34,
      "e": 114.74
     },
     {
      "t": "of",
      "s": 114.74,
      "e": 115.16
     },
     {
      "t": "reality",
      "s": 115.16,
      "e": 115.74
     },
     {
      "t": "concealing",
      "s": 115.74,
      "e": 116.58
     }
    ],
    "phrase": 1
   },
   {
    "start": 116.58,
    "end": 120.42,
    "text": "My thoughts caught up in the new sleeve concealing",
    "words": [
     {
      "t": "My",
      "s": 116.58,
      "e": 116.92
     },
     {
      "t": "thoughts",
      "s": 116.92,
      "e": 117.3
     },
     {
      "t": "caught",
      "s": 117.3,
      "e": 118.02
     },
     {
      "t": "up",
      "s": 118.02,
      "e": 118.6
     },
     {
      "t": "in",
      "s": 118.6,
      "e": 118.82
     },
     {
      "t": "the",
      "s": 118.82,
      "e": 119.02
     },
     {
      "t": "new",
      "s": 119.02,
      "e": 119.26
     },
     {
      "t": "sleeve",
      "s": 119.26,
      "e": 119.52
     },
     {
      "t": "concealing",
      "s": 119.52,
      "e": 120.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 120.42,
    "end": 123.84,
    "text": "No longer caught up in the articles of concealing",
    "words": [
     {
      "t": "No",
      "s": 120.42,
      "e": 120.84
     },
     {
      "t": "longer",
      "s": 120.84,
      "e": 121.22
     },
     {
      "t": "caught",
      "s": 121.22,
      "e": 121.58
     },
     {
      "t": "up",
      "s": 121.58,
      "e": 121.84
     },
     {
      "t": "in",
      "s": 121.84,
      "e": 122.06
     },
     {
      "t": "the",
      "s": 122.06,
      "e": 122.28
     },
     {
      "t": "articles",
      "s": 122.28,
      "e": 122.8
     },
     {
      "t": "of",
      "s": 122.8,
      "e": 123.2
     },
     {
      "t": "concealing",
      "s": 123.2,
      "e": 123.84
     }
    ],
    "phrase": 1
   },
   {
    "start": 123.84,
    "end": 125.36,
    "text": "You want some proof that that could be like SARS?",
    "words": [
     {
      "t": "You",
      "s": 123.84,
      "e": 124.1
     },
     {
      "t": "want",
      "s": 124.1,
      "e": 124.24
     },
     {
      "t": "some",
      "s": 124.24,
      "e": 124.32
     },
     {
      "t": "proof",
      "s": 124.32,
      "e": 124.46
     },
     {
      "t": "that",
      "s": 124.46,
      "e": 124.6
     },
     {
      "t": "that",
      "s": 124.6,
      "e": 124.72
     },
     {
      "t": "could",
      "s": 124.72,
      "e": 124.76
     },
     {
      "t": "be",
      "s": 124.76,
      "e": 124.9
     },
     {
      "t": "like",
      "s": 124.9,
      "e": 125.04
     },
     {
      "t": "SARS?",
      "s": 125.04,
      "e": 125.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 125.52,
    "end": 127.24,
    "text": "Come through and straight eliminate bars",
    "words": [
     {
      "t": "Come",
      "s": 125.52,
      "e": 125.68
     },
     {
      "t": "through",
      "s": 125.68,
      "e": 125.86
     },
     {
      "t": "and",
      "s": 125.86,
      "e": 125.94
     },
     {
      "t": "straight",
      "s": 125.94,
      "e": 126.12
     },
     {
      "t": "eliminate",
      "s": 126.12,
      "e": 126.64
     },
     {
      "t": "bars",
      "s": 126.64,
      "e": 127.24
     }
    ],
    "phrase": 1
   },
   {
    "start": 127.24,
    "end": 129.76,
    "text": "With the opposition and the ammunition, I'm amongst the stars",
    "words": [
     {
      "t": "With",
      "s": 127.24,
      "e": 127.46
     },
     {
      "t": "the",
      "s": 127.46,
      "e": 127.58
     },
     {
      "t": "opposition",
      "s": 127.58,
      "e": 127.9
     },
     {
      "t": "and",
      "s": 127.9,
      "e": 128.2
     },
     {
      "t": "the",
      "s": 128.2,
      "e": 128.3
     },
     {
      "t": "ammunition,",
      "s": 128.3,
      "e": 128.62
     },
     {
      "t": "I'm",
      "s": 128.78,
      "e": 128.86
     },
     {
      "t": "amongst",
      "s": 128.86,
      "e": 129.14
     },
     {
      "t": "the",
      "s": 129.14,
      "e": 129.36
     },
     {
      "t": "stars",
      "s": 129.36,
      "e": 129.76
     }
    ],
    "phrase": 1
   },
   {
    "start": 129.76,
    "end": 132.3,
    "text": "Tryna coo -compose rhymes that align broom -broom like cars",
    "words": [
     {
      "t": "Tryna",
      "s": 129.76,
      "e": 130.06
     },
     {
      "t": "coo",
      "s": 130.06,
      "e": 130.22
     },
     {
      "t": "-compose",
      "s": 130.22,
      "e": 130.54
     },
     {
      "t": "rhymes",
      "s": 130.54,
      "e": 130.76
     },
     {
      "t": "that",
      "s": 130.76,
      "e": 130.92
     },
     {
      "t": "align",
      "s": 130.92,
      "e": 131.18
     },
     {
      "t": "broom",
      "s": 131.18,
      "e": 131.42
     },
     {
      "t": "-broom",
      "s": 131.42,
      "e": 131.68
     },
     {
      "t": "like",
      "s": 131.68,
      "e": 131.92
     },
     {
      "t": "cars",
      "s": 131.92,
      "e": 132.3
     }
    ],
    "phrase": 1
   },
   {
    "start": 132.3,
    "end": 134.18,
    "text": "Make you feel the boob inherent in your heart",
    "words": [
     {
      "t": "Make",
      "s": 132.3,
      "e": 132.56
     },
     {
      "t": "you",
      "s": 132.56,
      "e": 132.66
     },
     {
      "t": "feel",
      "s": 132.66,
      "e": 132.78
     },
     {
      "t": "the",
      "s": 132.78,
      "e": 132.88
     },
     {
      "t": "boob",
      "s": 132.88,
      "e": 133.14
     },
     {
      "t": "inherent",
      "s": 133.14,
      "e": 133.36
     },
     {
      "t": "in",
      "s": 133.36,
      "e": 133.68
     },
     {
      "t": "your",
      "s": 133.68,
      "e": 133.82
     },
     {
      "t": "heart",
      "s": 133.82,
      "e": 134.18
     }
    ],
    "phrase": 1
   },
   {
    "start": 134.18,
    "end": 137.44,
    "text": "Catch me on the cat metro, inscribing them eternal odds",
    "words": [
     {
      "t": "Catch",
      "s": 134.18,
      "e": 134.36
     },
     {
      "t": "me",
      "s": 134.36,
      "e": 134.48
     },
     {
      "t": "on",
      "s": 134.48,
      "e": 134.62
     },
     {
      "t": "the",
      "s": 134.62,
      "e": 134.72
     },
     {
      "t": "cat",
      "s": 134.72,
      "e": 134.9
     },
     {
      "t": "metro,",
      "s": 134.9,
      "e": 135.36
     },
     {
      "t": "inscribing",
      "s": 135.42,
      "e": 135.92
     },
     {
      "t": "them",
      "s": 135.92,
      "e": 136.26
     },
     {
      "t": "eternal",
      "s": 136.26,
      "e": 136.86
     },
     {
      "t": "odds",
      "s": 136.86,
      "e": 137.44
     }
    ],
    "phrase": 1
   },
   {
    "start": 137.44,
    "end": 139.66,
    "text": "No issue that is to say that demonic art",
    "words": [
     {
      "t": "No",
      "s": 137.44,
      "e": 137.66
     },
     {
      "t": "issue",
      "s": 137.66,
      "e": 137.84
     },
     {
      "t": "that",
      "s": 137.84,
      "e": 138.12
     },
     {
      "t": "is",
      "s": 138.12,
      "e": 138.28
     },
     {
      "t": "to",
      "s": 138.28,
      "e": 138.4
     },
     {
      "t": "say",
      "s": 138.4,
      "e": 138.6
     },
     {
      "t": "that",
      "s": 138.6,
      "e": 138.78
     },
     {
      "t": "demonic",
      "s": 138.78,
      "e": 139.14
     },
     {
      "t": "art",
      "s": 139.14,
      "e": 139.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 139.66,
    "end": 141.78,
    "text": "Around rending, fuck them bars to Walmart",
    "words": [
     {
      "t": "Around",
      "s": 139.66,
      "e": 139.96
     },
     {
      "t": "rending,",
      "s": 139.96,
      "e": 140.46
     },
     {
      "t": "fuck",
      "s": 140.56,
      "e": 140.68
     },
     {
      "t": "them",
      "s": 140.68,
      "e": 140.9
     },
     {
      "t": "bars",
      "s": 140.9,
      "e": 141.24
     },
     {
      "t": "to",
      "s": 141.24,
      "e": 141.44
     },
     {
      "t": "Walmart",
      "s": 141.44,
      "e": 141.78
     }
    ],
    "phrase": 1
   },
   {
    "start": 141.78,
    "end": 144.28,
    "text": "I'm all hard, plus a little bit of soul embarked",
    "words": [
     {
      "t": "I'm",
      "s": 141.78,
      "e": 142.18
     },
     {
      "t": "all",
      "s": 142.18,
      "e": 142.34
     },
     {
      "t": "hard,",
      "s": 142.34,
      "e": 142.72
     },
     {
      "t": "plus",
      "s": 142.76,
      "e": 142.92
     },
     {
      "t": "a",
      "s": 142.92,
      "e": 143.08
     },
     {
      "t": "little",
      "s": 143.08,
      "e": 143.18
     },
     {
      "t": "bit",
      "s": 143.18,
      "e": 143.38
     },
     {
      "t": "of",
      "s": 143.38,
      "e": 143.48
     },
     {
      "t": "soul",
      "s": 143.48,
      "e": 143.7
     },
     {
      "t": "embarked",
      "s": 143.7,
      "e": 144.28
     }
    ],
    "phrase": 1
   },
   {
    "start": 144.28,
    "end": 145.94,
    "text": "On a mission for my own redemption archer",
    "words": [
     {
      "t": "On",
      "s": 144.28,
      "e": 144.32
     },
     {
      "t": "a",
      "s": 144.32,
      "e": 144.44
     },
     {
      "t": "mission",
      "s": 144.44,
      "e": 144.58
     },
     {
      "t": "for",
      "s": 144.58,
      "e": 144.74
     },
     {
      "t": "my",
      "s": 144.74,
      "e": 144.9
     },
     {
      "t": "own",
      "s": 144.9,
      "e": 145.08
     },
     {
      "t": "redemption",
      "s": 145.08,
      "e": 145.46
     },
     {
      "t": "archer",
      "s": 145.46,
      "e": 145.94
     }
    ],
    "phrase": 1
   },
   {
    "start": 145.94,
    "end": 147.32,
    "text": "But no, then I'm really not that smart",
    "words": [
     {
      "t": "But",
      "s": 145.94,
      "e": 146.08
     },
     {
      "t": "no,",
      "s": 146.08,
      "e": 146.22
     },
     {
      "t": "then",
      "s": 146.32,
      "e": 146.42
     },
     {
      "t": "I'm",
      "s": 146.42,
      "e": 146.52
     },
     {
      "t": "really",
      "s": 146.52,
      "e": 146.66
     },
     {
      "t": "not",
      "s": 146.66,
      "e": 146.9
     },
     {
      "t": "that",
      "s": 146.9,
      "e": 147.1
     },
     {
      "t": "smart",
      "s": 147.1,
      "e": 147.32
     }
    ],
    "phrase": 1
   },
   {
    "start": 147.32,
    "end": 149.54,
    "text": "Just blessed with the perspective to promote art",
    "words": [
     {
      "t": "Just",
      "s": 147.32,
      "e": 147.58
     },
     {
      "t": "blessed",
      "s": 147.58,
      "e": 147.82
     },
     {
      "t": "with",
      "s": 147.82,
      "e": 148.08
     },
     {
      "t": "the",
      "s": 148.08,
      "e": 148.22
     },
     {
      "t": "perspective",
      "s": 148.22,
      "e": 148.64
     },
     {
      "t": "to",
      "s": 148.64,
      "e": 148.92
     },
     {
      "t": "promote",
      "s": 148.92,
      "e": 149.14
     },
     {
      "t": "art",
      "s": 149.14,
      "e": 149.54
     }
    ],
    "phrase": 1
   },
   {
    "start": 149.54,
    "end": 150.92,
    "text": "Yeah, I'd be lost in that trajectory",
    "words": [
     {
      "t": "Yeah,",
      "s": 149.54,
      "e": 149.76
     },
     {
      "t": "I'd",
      "s": 149.84,
      "e": 149.92
     },
     {
      "t": "be",
      "s": 149.92,
      "e": 150.0
     },
     {
      "t": "lost",
      "s": 150.0,
      "e": 150.2
     },
     {
      "t": "in",
      "s": 150.2,
      "e": 150.36
     },
     {
      "t": "that",
      "s": 150.36,
      "e": 150.52
     },
     {
      "t": "trajectory",
      "s": 150.52,
      "e": 150.92
     }
    ],
    "phrase": 1
   },
   {
    "start": 150.92,
    "end": 153.66,
    "text": "Apart from everyone else lost in the feudal smarts",
    "words": [
     {
      "t": "Apart",
      "s": 150.92,
      "e": 151.48
     },
     {
      "t": "from",
      "s": 151.48,
      "e": 151.72
     },
     {
      "t": "everyone",
      "s": 151.72,
      "e": 152.02
     },
     {
      "t": "else",
      "s": 152.02,
      "e": 152.22
     },
     {
      "t": "lost",
      "s": 152.22,
      "e": 152.48
     },
     {
      "t": "in",
      "s": 152.48,
      "e": 152.64
     },
     {
      "t": "the",
      "s": 152.64,
      "e": 152.74
     },
     {
      "t": "feudal",
      "s": 152.74,
      "e": 153.12
     },
     {
      "t": "smarts",
      "s": 153.12,
      "e": 153.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 153.66,
    "end": 156.1,
    "text": "Thinkin' they no best, but I know less about the start",
    "words": [
     {
      "t": "Thinkin'",
      "s": 153.66,
      "e": 153.9
     },
     {
      "t": "they",
      "s": 153.92,
      "e": 154.0
     },
     {
      "t": "no",
      "s": 154.0,
      "e": 154.1
     },
     {
      "t": "best,",
      "s": 154.1,
      "e": 154.3
     },
     {
      "t": "but",
      "s": 154.34,
      "e": 154.46
     },
     {
      "t": "I",
      "s": 154.46,
      "e": 154.64
     },
     {
      "t": "know",
      "s": 154.64,
      "e": 154.86
     },
     {
      "t": "less",
      "s": 154.86,
      "e": 155.12
     },
     {
      "t": "about",
      "s": 155.12,
      "e": 155.44
     },
     {
      "t": "the",
      "s": 155.44,
      "e": 155.68
     },
     {
      "t": "start",
      "s": 155.68,
      "e": 156.1
     }
    ],
    "phrase": 1
   },
   {
    "start": 156.1,
    "end": 158.58,
    "text": "Catch me at the beginning of the race to start",
    "words": [
     {
      "t": "Catch",
      "s": 156.1,
      "e": 156.58
     },
     {
      "t": "me",
      "s": 156.58,
      "e": 156.82
     },
     {
      "t": "at",
      "s": 156.82,
      "e": 157.1
     },
     {
      "t": "the",
      "s": 157.1,
      "e": 157.22
     },
     {
      "t": "beginning",
      "s": 157.22,
      "e": 157.48
     },
     {
      "t": "of",
      "s": 157.48,
      "e": 157.7
     },
     {
      "t": "the",
      "s": 157.7,
      "e": 157.8
     },
     {
      "t": "race",
      "s": 157.8,
      "e": 157.98
     },
     {
      "t": "to",
      "s": 157.98,
      "e": 158.2
     },
     {
      "t": "start",
      "s": 158.2,
      "e": 158.58
     }
    ],
    "phrase": 1
   },
   {
    "start": 158.58,
    "end": 160.46,
    "text": "Still tryna compare forms in each part",
    "words": [
     {
      "t": "Still",
      "s": 158.58,
      "e": 158.9
     },
     {
      "t": "tryna",
      "s": 158.9,
      "e": 159.14
     },
     {
      "t": "compare",
      "s": 159.14,
      "e": 159.44
     },
     {
      "t": "forms",
      "s": 159.44,
      "e": 159.76
     },
     {
      "t": "in",
      "s": 159.76,
      "e": 159.96
     },
     {
      "t": "each",
      "s": 159.96,
      "e": 160.12
     },
     {
      "t": "part",
      "s": 160.12,
      "e": 160.46
     }
    ],
    "phrase": 1
   },
   {
    "start": 160.46,
    "end": 163.02,
    "text": "Heaven forbid, I figure any sort of chart",
    "words": [
     {
      "t": "Heaven",
      "s": 160.46,
      "e": 160.8
     },
     {
      "t": "forbid,",
      "s": 160.8,
      "e": 161.16
     },
     {
      "t": "I",
      "s": 161.32,
      "e": 161.46
     },
     {
      "t": "figure",
      "s": 161.46,
      "e": 161.68
     },
     {
      "t": "any",
      "s": 161.68,
      "e": 161.92
     },
     {
      "t": "sort",
      "s": 161.92,
      "e": 162.14
     },
     {
      "t": "of",
      "s": 162.14,
      "e": 162.42
     },
     {
      "t": "chart",
      "s": 162.42,
      "e": 163.02
     }
    ],
    "phrase": 1
   },
   {
    "start": 163.02,
    "end": 166.64,
    "text": "That might be useful in plotting my ascent in the part",
    "words": [
     {
      "t": "That",
      "s": 163.02,
      "e": 163.58
     },
     {
      "t": "might",
      "s": 163.58,
      "e": 163.66
     },
     {
      "t": "be",
      "s": 163.66,
      "e": 163.8
     },
     {
      "t": "useful",
      "s": 163.8,
      "e": 164.06
     },
     {
      "t": "in",
      "s": 164.06,
      "e": 164.3
     },
     {
      "t": "plotting",
      "s": 164.3,
      "e": 164.54
     },
     {
      "t": "my",
      "s": 164.54,
      "e": 164.98
     },
     {
      "t": "ascent",
      "s": 164.98,
      "e": 165.5
     },
     {
      "t": "in",
      "s": 165.5,
      "e": 165.84
     },
     {
      "t": "the",
      "s": 165.84,
      "e": 166.1
     },
     {
      "t": "part",
      "s": 166.1,
      "e": 166.64
     }
    ],
    "phrase": 1
   },
   {
    "start": 166.64,
    "end": 172.12,
    "text": "I'm just Ozduck hopin' only to redeem the art",
    "words": [
     {
      "t": "I'm",
      "s": 166.64,
      "e": 167.48
     },
     {
      "t": "just",
      "s": 167.48,
      "e": 167.74
     },
     {
      "t": "Ozduck",
      "s": 167.74,
      "e": 169.26
     },
     {
      "t": "hopin'",
      "s": 169.26,
      "e": 169.82
     },
     {
      "t": "only",
      "s": 170.08,
      "e": 170.36
     },
     {
      "t": "to",
      "s": 170.36,
      "e": 170.66
     },
     {
      "t": "redeem",
      "s": 170.66,
      "e": 171.32
     },
     {
      "t": "the",
      "s": 171.32,
      "e": 171.64
     },
     {
      "t": "art",
      "s": 171.64,
      "e": 172.12
     }
    ],
    "phrase": 1
   },
   {
    "start": 172.12,
    "end": 176.8,
    "text": "Art, art, art, art Fit, fit, interior demons keep me straight scheming",
    "words": [
     {
      "t": "Art,",
      "s": 172.12,
      "e": 172.58
     },
     {
      "t": "art,",
      "s": 172.64,
      "e": 172.76
     },
     {
      "t": "art,",
      "s": 172.76,
      "e": 173.14
     },
     {
      "t": "art",
      "s": 173.14,
      "e": 173.52
     },
     {
      "t": "Fit,",
      "s": 173.52,
      "e": 173.88
     },
     {
      "t": "fit,",
      "s": 174.02,
      "e": 174.18
     },
     {
      "t": "interior",
      "s": 174.74,
      "e": 174.74
     },
     {
      "t": "demons",
      "s": 174.74,
      "e": 175.48
     },
     {
      "t": "keep",
      "s": 175.48,
      "e": 175.94
     },
     {
      "t": "me",
      "s": 175.94,
      "e": 176.16
     },
     {
      "t": "straight",
      "s": 176.16,
      "e": 176.48
     },
     {
      "t": "scheming",
      "s": 176.48,
      "e": 176.8
     }
    ],
    "phrase": 1
   },
   {
    "start": 177.22,
    "end": 180.46,
    "text": "The fuckin' interior demons keep me shamin'",
    "words": [
     {
      "t": "The",
      "s": 177.22,
      "e": 177.58
     },
     {
      "t": "fuckin'",
      "s": 177.58,
      "e": 177.94
     },
     {
      "t": "interior",
      "s": 178.22,
      "e": 178.58
     },
     {
      "t": "demons",
      "s": 178.58,
      "e": 179.38
     },
     {
      "t": "keep",
      "s": 179.38,
      "e": 179.7
     },
     {
      "t": "me",
      "s": 179.7,
      "e": 179.96
     },
     {
      "t": "shamin'",
      "s": 179.96,
      "e": 180.46
     }
    ],
    "phrase": 1
   },
   {
    "start": 181.06,
    "end": 183.2,
    "text": "But I'm still here with the feelin'",
    "words": [
     {
      "t": "But",
      "s": 181.06,
      "e": 181.26
     },
     {
      "t": "I'm",
      "s": 181.26,
      "e": 181.54
     },
     {
      "t": "still",
      "s": 181.54,
      "e": 181.76
     },
     {
      "t": "here",
      "s": 181.76,
      "e": 182.08
     },
     {
      "t": "with",
      "s": 182.08,
      "e": 182.48
     },
     {
      "t": "the",
      "s": 182.48,
      "e": 182.7
     },
     {
      "t": "feelin'",
      "s": 182.7,
      "e": 183.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 183.42,
    "end": 186.0,
    "text": "This shit keep me livin', keep me willin'",
    "words": [
     {
      "t": "This",
      "s": 183.42,
      "e": 183.64
     },
     {
      "t": "shit",
      "s": 183.64,
      "e": 183.94
     },
     {
      "t": "keep",
      "s": 183.94,
      "e": 184.3
     },
     {
      "t": "me",
      "s": 184.3,
      "e": 184.48
     },
     {
      "t": "livin',",
      "s": 184.48,
      "e": 185.02
     },
     {
      "t": "keep",
      "s": 185.02,
      "e": 185.22
     },
     {
      "t": "me",
      "s": 185.22,
      "e": 185.42
     },
     {
      "t": "willin'",
      "s": 185.42,
      "e": 186.0
     }
    ],
    "phrase": 1
   },
   {
    "start": 186.28,
    "end": 188.72,
    "text": "Suckin' a croak in that fuckin' sealin'",
    "words": [
     {
      "t": "Suckin'",
      "s": 186.28,
      "e": 186.9
     },
     {
      "t": "a",
      "s": 186.9,
      "e": 187.08
     },
     {
      "t": "croak",
      "s": 187.08,
      "e": 187.4
     },
     {
      "t": "in",
      "s": 187.4,
      "e": 187.6
     },
     {
      "t": "that",
      "s": 187.6,
      "e": 187.82
     },
     {
      "t": "fuckin'",
      "s": 187.82,
      "e": 188.0
     },
     {
      "t": "sealin'",
      "s": 188.36,
      "e": 188.72
     }
    ],
    "phrase": 1
   },
   {
    "start": 188.82,
    "end": 192.4,
    "text": "Feelin', feelin', feelin' I feel like I'm no longer stealin'",
    "words": [
     {
      "t": "Feelin',",
      "s": 188.82,
      "e": 189.18
     },
     {
      "t": "feelin',",
      "s": 189.18,
      "e": 189.28
     },
     {
      "t": "feelin'",
      "s": 189.28,
      "e": 189.6
     },
     {
      "t": "I",
      "s": 189.88,
      "e": 190.0
     },
     {
      "t": "feel",
      "s": 190.0,
      "e": 190.26
     },
     {
      "t": "like",
      "s": 190.26,
      "e": 190.58
     },
     {
      "t": "I'm",
      "s": 190.58,
      "e": 190.82
     },
     {
      "t": "no",
      "s": 190.82,
      "e": 191.02
     },
     {
      "t": "longer",
      "s": 191.02,
      "e": 191.68
     },
     {
      "t": "stealin'",
      "s": 191.68,
      "e": 192.4
     }
    ],
    "phrase": 1
   },
   {
    "start": 192.48,
    "end": 196.1,
    "text": "That ass essence from the nature of reality concealin'",
    "words": [
     {
      "t": "That",
      "s": 192.48,
      "e": 192.66
     },
     {
      "t": "ass",
      "s": 192.66,
      "e": 192.94
     },
     {
      "t": "essence",
      "s": 192.94,
      "e": 193.3
     },
     {
      "t": "from",
      "s": 193.3,
      "e": 193.56
     },
     {
      "t": "the",
      "s": 193.56,
      "e": 193.8
     },
     {
      "t": "nature",
      "s": 193.8,
      "e": 194.12
     },
     {
      "t": "of",
      "s": 194.12,
      "e": 194.54
     },
     {
      "t": "reality",
      "s": 194.54,
      "e": 195.16
     },
     {
      "t": "concealin'",
      "s": 195.16,
      "e": 196.1
     }
    ],
    "phrase": 1
   },
   {
    "start": 196.1,
    "end": 199.3,
    "text": "My thoughts caught up in the loose leaf congealin'",
    "words": [
     {
      "t": "My",
      "s": 196.1,
      "e": 196.5
     },
     {
      "t": "thoughts",
      "s": 196.5,
      "e": 196.9
     },
     {
      "t": "caught",
      "s": 196.9,
      "e": 197.4
     },
     {
      "t": "up",
      "s": 197.4,
      "e": 197.92
     },
     {
      "t": "in",
      "s": 197.92,
      "e": 198.2
     },
     {
      "t": "the",
      "s": 198.2,
      "e": 198.4
     },
     {
      "t": "loose",
      "s": 198.4,
      "e": 198.68
     },
     {
      "t": "leaf",
      "s": 198.68,
      "e": 199.02
     },
     {
      "t": "congealin'",
      "s": 199.02,
      "e": 199.3
     }
    ],
    "phrase": 1
   },
   {
    "start": 199.96,
    "end": 203.42,
    "text": "No longer caught up in the heart of this unconcealin'",
    "words": [
     {
      "t": "No",
      "s": 199.96,
      "e": 200.26
     },
     {
      "t": "longer",
      "s": 200.26,
      "e": 200.54
     },
     {
      "t": "caught",
      "s": 200.54,
      "e": 200.96
     },
     {
      "t": "up",
      "s": 200.96,
      "e": 201.26
     },
     {
      "t": "in",
      "s": 201.26,
      "e": 201.46
     },
     {
      "t": "the",
      "s": 201.46,
      "e": 201.66
     },
     {
      "t": "heart",
      "s": 201.66,
      "e": 201.96
     },
     {
      "t": "of",
      "s": 201.96,
      "e": 202.2
     },
     {
      "t": "this",
      "s": 202.2,
      "e": 202.4
     },
     {
      "t": "unconcealin'",
      "s": 202.4,
      "e": 203.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 203.5,
    "end": 205.34,
    "text": "I'm still here with the feelin'",
    "words": [
     {
      "t": "I'm",
      "s": 203.5,
      "e": 203.68
     },
     {
      "t": "still",
      "s": 203.68,
      "e": 203.92
     },
     {
      "t": "here",
      "s": 203.92,
      "e": 204.28
     },
     {
      "t": "with",
      "s": 204.28,
      "e": 204.62
     },
     {
      "t": "the",
      "s": 204.62,
      "e": 204.86
     },
     {
      "t": "feelin'",
      "s": 204.86,
      "e": 205.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 205.54,
    "end": 208.12,
    "text": "This shit keep me livin', keep me willin'",
    "words": [
     {
      "t": "This",
      "s": 205.54,
      "e": 205.78
     },
     {
      "t": "shit",
      "s": 205.78,
      "e": 206.08
     },
     {
      "t": "keep",
      "s": 206.08,
      "e": 206.46
     },
     {
      "t": "me",
      "s": 206.46,
      "e": 206.66
     },
     {
      "t": "livin',",
      "s": 206.66,
      "e": 207.18
     },
     {
      "t": "keep",
      "s": 207.18,
      "e": 207.38
     },
     {
      "t": "me",
      "s": 207.38,
      "e": 207.6
     },
     {
      "t": "willin'",
      "s": 207.6,
      "e": 208.12
     }
    ],
    "phrase": 1
   },
   {
    "start": 208.34,
    "end": 210.88,
    "text": "Suckin' a croak in that fuckin' sealin'",
    "words": [
     {
      "t": "Suckin'",
      "s": 208.34,
      "e": 209.0
     },
     {
      "t": "a",
      "s": 209.02,
      "e": 209.24
     },
     {
      "t": "croak",
      "s": 209.24,
      "e": 209.54
     },
     {
      "t": "in",
      "s": 209.54,
      "e": 209.76
     },
     {
      "t": "that",
      "s": 209.76,
      "e": 209.96
     },
     {
      "t": "fuckin'",
      "s": 209.96,
      "e": 210.18
     },
     {
      "t": "sealin'",
      "s": 210.48,
      "e": 210.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 211.0,
    "end": 214.58,
    "text": "Feelin', feelin' I feel like I'm no longer stealin'",
    "words": [
     {
      "t": "Feelin',",
      "s": 211.0,
      "e": 211.36
     },
     {
      "t": "feelin'",
      "s": 211.36,
      "e": 211.74
     },
     {
      "t": "I",
      "s": 212.08,
      "e": 212.08
     },
     {
      "t": "feel",
      "s": 212.08,
      "e": 212.42
     },
     {
      "t": "like",
      "s": 212.42,
      "e": 212.76
     },
     {
      "t": "I'm",
      "s": 212.76,
      "e": 212.98
     },
     {
      "t": "no",
      "s": 212.98,
      "e": 213.2
     },
     {
      "t": "longer",
      "s": 213.2,
      "e": 213.9
     },
     {
      "t": "stealin'",
      "s": 213.9,
      "e": 214.58
     }
    ],
    "phrase": 1
   },
   {
    "start": 214.6,
    "end": 218.26,
    "text": "That ass essence from the nature of reality concealin'",
    "words": [
     {
      "t": "That",
      "s": 214.6,
      "e": 214.8
     },
     {
      "t": "ass",
      "s": 214.8,
      "e": 214.92
     },
     {
      "t": "essence",
      "s": 214.92,
      "e": 215.44
     },
     {
      "t": "from",
      "s": 215.44,
      "e": 215.7
     },
     {
      "t": "the",
      "s": 215.7,
      "e": 215.9
     },
     {
      "t": "nature",
      "s": 215.9,
      "e": 216.24
     },
     {
      "t": "of",
      "s": 216.24,
      "e": 216.66
     },
     {
      "t": "reality",
      "s": 216.66,
      "e": 217.04
     },
     {
      "t": "concealin'",
      "s": 217.04,
      "e": 218.26
     }
    ],
    "phrase": 1
   },
   {
    "start": 218.46,
    "end": 222.02,
    "text": "My thoughts caught up in the loose leaf congealin'",
    "words": [
     {
      "t": "My",
      "s": 218.46,
      "e": 218.66
     },
     {
      "t": "thoughts",
      "s": 218.66,
      "e": 219.0
     },
     {
      "t": "caught",
      "s": 219.0,
      "e": 219.44
     },
     {
      "t": "up",
      "s": 219.44,
      "e": 219.92
     },
     {
      "t": "in",
      "s": 219.92,
      "e": 220.34
     },
     {
      "t": "the",
      "s": 220.34,
      "e": 220.54
     },
     {
      "t": "loose",
      "s": 220.54,
      "e": 220.86
     },
     {
      "t": "leaf",
      "s": 220.86,
      "e": 221.12
     },
     {
      "t": "congealin'",
      "s": 221.12,
      "e": 222.02
     }
    ],
    "phrase": 1
   },
   {
    "start": 222.16,
    "end": 225.38,
    "text": "No longer caught up in the heart of this unconcealin'",
    "words": [
     {
      "t": "No",
      "s": 222.16,
      "e": 222.4
     },
     {
      "t": "longer",
      "s": 222.4,
      "e": 222.68
     },
     {
      "t": "caught",
      "s": 222.68,
      "e": 223.08
     },
     {
      "t": "up",
      "s": 223.08,
      "e": 223.4
     },
     {
      "t": "in",
      "s": 223.4,
      "e": 223.62
     },
     {
      "t": "the",
      "s": 223.62,
      "e": 223.82
     },
     {
      "t": "heart",
      "s": 223.82,
      "e": 224.08
     },
     {
      "t": "of",
      "s": 224.08,
      "e": 224.32
     },
     {
      "t": "this",
      "s": 224.32,
      "e": 224.54
     },
     {
      "t": "unconcealin'",
      "s": 224.54,
      "e": 225.38
     }
    ],
    "phrase": 1
   },
   {
    "start": 225.38,
    "end": 227.04,
    "text": "For what it's worth just from the real fam",
    "words": [
     {
      "t": "For",
      "s": 225.38,
      "e": 225.64
     },
     {
      "t": "what",
      "s": 225.64,
      "e": 225.8
     },
     {
      "t": "it's",
      "s": 225.8,
      "e": 225.94
     },
     {
      "t": "worth",
      "s": 225.94,
      "e": 226.06
     },
     {
      "t": "just",
      "s": 226.06,
      "e": 226.3
     },
     {
      "t": "from",
      "s": 226.3,
      "e": 226.48
     },
     {
      "t": "the",
      "s": 226.48,
      "e": 226.6
     },
     {
      "t": "real",
      "s": 226.6,
      "e": 226.76
     },
     {
      "t": "fam",
      "s": 226.76,
      "e": 227.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 227.04,
    "end": 229.88,
    "text": "That last extension was unintentional and it just happened lightly",
    "words": [
     {
      "t": "That",
      "s": 227.04,
      "e": 227.28
     },
     {
      "t": "last",
      "s": 227.28,
      "e": 227.4
     },
     {
      "t": "extension",
      "s": 227.4,
      "e": 227.74
     },
     {
      "t": "was",
      "s": 227.74,
      "e": 228.0
     },
     {
      "t": "unintentional",
      "s": 228.0,
      "e": 228.68
     },
     {
      "t": "and",
      "s": 228.68,
      "e": 228.9
     },
     {
      "t": "it",
      "s": 228.9,
      "e": 229.1
     },
     {
      "t": "just",
      "s": 229.1,
      "e": 229.3
     },
     {
      "t": "happened",
      "s": 229.3,
      "e": 229.54
     },
     {
      "t": "lightly",
      "s": 229.54,
      "e": 229.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 229.88,
    "end": 232.36,
    "text": "Because I am well kinda drunk as fuck, it's a plan",
    "words": [
     {
      "t": "Because",
      "s": 229.88,
      "e": 230.18
     },
     {
      "t": "I",
      "s": 230.18,
      "e": 230.48
     },
     {
      "t": "am",
      "s": 230.48,
      "e": 230.82
     },
     {
      "t": "well",
      "s": 230.82,
      "e": 231.12
     },
     {
      "t": "kinda",
      "s": 231.12,
      "e": 231.36
     },
     {
      "t": "drunk",
      "s": 231.36,
      "e": 231.54
     },
     {
      "t": "as",
      "s": 231.54,
      "e": 231.7
     },
     {
      "t": "fuck,",
      "s": 231.7,
      "e": 231.84
     },
     {
      "t": "it's",
      "s": 231.86,
      "e": 232.08
     },
     {
      "t": "a",
      "s": 232.08,
      "e": 232.1
     },
     {
      "t": "plan",
      "s": 232.1,
      "e": 232.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 232.36,
    "end": 234.4,
    "text": "Accidental copy -paste was a part of the plan",
    "words": [
     {
      "t": "Accidental",
      "s": 232.36,
      "e": 232.92
     },
     {
      "t": "copy",
      "s": 232.92,
      "e": 233.18
     },
     {
      "t": "-paste",
      "s": 233.18,
      "e": 233.46
     },
     {
      "t": "was",
      "s": 233.46,
      "e": 233.62
     },
     {
      "t": "a",
      "s": 233.62,
      "e": 233.74
     },
     {
      "t": "part",
      "s": 233.74,
      "e": 233.94
     },
     {
      "t": "of",
      "s": 233.94,
      "e": 234.08
     },
     {
      "t": "the",
      "s": 234.08,
      "e": 234.18
     },
     {
      "t": "plan",
      "s": 234.18,
      "e": 234.4
     }
    ],
    "phrase": 1
   },
   {
    "start": 234.4,
    "end": 236.0,
    "text": "But I've never been good at following the plan",
    "words": [
     {
      "t": "But",
      "s": 234.4,
      "e": 234.56
     },
     {
      "t": "I've",
      "s": 234.56,
      "e": 234.66
     },
     {
      "t": "never",
      "s": 234.66,
      "e": 234.84
     },
     {
      "t": "been",
      "s": 234.84,
      "e": 235.08
     },
     {
      "t": "good",
      "s": 235.08,
      "e": 235.22
     },
     {
      "t": "at",
      "s": 235.22,
      "e": 235.34
     },
     {
      "t": "following",
      "s": 235.34,
      "e": 235.54
     },
     {
      "t": "the",
      "s": 235.54,
      "e": 235.8
     },
     {
      "t": "plan",
      "s": 235.8,
      "e": 236.0
     }
    ],
    "phrase": 1
   },
   {
    "start": 236.0,
    "end": 239.18,
    "text": "Because I say goddamn, fuck it man, forget a plan",
    "words": [
     {
      "t": "Because",
      "s": 236.0,
      "e": 236.24
     },
     {
      "t": "I",
      "s": 236.24,
      "e": 236.42
     },
     {
      "t": "say",
      "s": 236.42,
      "e": 236.66
     },
     {
      "t": "goddamn,",
      "s": 236.66,
      "e": 237.24
     },
     {
      "t": "fuck",
      "s": 237.62,
      "e": 237.8
     },
     {
      "t": "it",
      "s": 237.8,
      "e": 237.96
     },
     {
      "t": "man,",
      "s": 237.96,
      "e": 238.22
     },
     {
      "t": "forget",
      "s": 238.3,
      "e": 238.66
     },
     {
      "t": "a",
      "s": 238.66,
      "e": 238.86
     },
     {
      "t": "plan",
      "s": 238.86,
      "e": 239.18
     }
    ],
    "phrase": 1
   },
   {
    "start": 239.18,
    "end": 241.42,
    "text": "I build up the damn thing as I go along",
    "words": [
     {
      "t": "I",
      "s": 239.18,
      "e": 239.42
     },
     {
      "t": "build",
      "s": 239.42,
      "e": 239.66
     },
     {
      "t": "up",
      "s": 239.66,
      "e": 239.84
     },
     {
      "t": "the",
      "s": 239.84,
      "e": 239.94
     },
     {
      "t": "damn",
      "s": 239.94,
      "e": 240.24
     },
     {
      "t": "thing",
      "s": 240.24,
      "e": 240.54
     },
     {
      "t": "as",
      "s": 240.54,
      "e": 240.78
     },
     {
      "t": "I",
      "s": 240.78,
      "e": 240.9
     },
     {
      "t": "go",
      "s": 240.9,
      "e": 241.02
     },
     {
      "t": "along",
      "s": 241.02,
      "e": 241.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 241.42,
    "end": 245.04,
    "text": "Fuck being pre -planned Improvisation, lies and airing",
    "words": [
     {
      "t": "Fuck",
      "s": 241.42,
      "e": 241.74
     },
     {
      "t": "being",
      "s": 241.74,
      "e": 242.1
     },
     {
      "t": "pre",
      "s": 242.1,
      "e": 242.4
     },
     {
      "t": "-planned",
      "s": 242.4,
      "e": 242.92
     },
     {
      "t": "Improvisation,",
      "s": 243.5,
      "e": 243.98
     },
     {
      "t": "lies",
      "s": 244.1,
      "e": 244.32
     },
     {
      "t": "and",
      "s": 244.32,
      "e": 244.58
     },
     {
      "t": "airing",
      "s": 244.58,
      "e": 245.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 245.04,
    "end": 248.22,
    "text": "And the intimate in the plan, perspective be lost",
    "words": [
     {
      "t": "And",
      "s": 245.04,
      "e": 245.24
     },
     {
      "t": "the",
      "s": 245.24,
      "e": 245.46
     },
     {
      "t": "intimate",
      "s": 245.46,
      "e": 245.88
     },
     {
      "t": "in",
      "s": 245.88,
      "e": 246.22
     },
     {
      "t": "the",
      "s": 246.22,
      "e": 246.34
     },
     {
      "t": "plan,",
      "s": 246.34,
      "e": 246.78
     },
     {
      "t": "perspective",
      "s": 246.9,
      "e": 247.34
     },
     {
      "t": "be",
      "s": 247.34,
      "e": 247.76
     },
     {
      "t": "lost",
      "s": 247.76,
      "e": 248.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 248.22,
    "end": 254.18,
    "text": "Within the overarching plan Guess you must be tired of hearing goddamn plan",
    "words": [
     {
      "t": "Within",
      "s": 248.22,
      "e": 248.84
     },
     {
      "t": "the",
      "s": 248.84,
      "e": 249.18
     },
     {
      "t": "overarching",
      "s": 249.18,
      "e": 249.82
     },
     {
      "t": "plan",
      "s": 249.82,
      "e": 250.42
     },
     {
      "t": "Guess",
      "s": 250.42,
      "e": 250.78
     },
     {
      "t": "you",
      "s": 250.78,
      "e": 250.96
     },
     {
      "t": "must",
      "s": 250.96,
      "e": 251.2
     },
     {
      "t": "be",
      "s": 251.2,
      "e": 251.46
     },
     {
      "t": "tired",
      "s": 251.46,
      "e": 251.86
     },
     {
      "t": "of",
      "s": 251.86,
      "e": 252.18
     },
     {
      "t": "hearing",
      "s": 252.18,
      "e": 252.48
     },
     {
      "t": "goddamn",
      "s": 252.48,
      "e": 253.2
     },
     {
      "t": "plan",
      "s": 253.2,
      "e": 254.18
     }
    ],
    "phrase": 1
   },
   {
    "start": 254.18,
    "end": 257.82,
    "text": "But what if that was all part of the master plan",
    "words": [
     {
      "t": "But",
      "s": 254.18,
      "e": 254.74
     },
     {
      "t": "what",
      "s": 254.74,
      "e": 255.0
     },
     {
      "t": "if",
      "s": 255.0,
      "e": 255.16
     },
     {
      "t": "that",
      "s": 255.16,
      "e": 255.42
     },
     {
      "t": "was",
      "s": 255.42,
      "e": 255.64
     },
     {
      "t": "all",
      "s": 255.64,
      "e": 255.88
     },
     {
      "t": "part",
      "s": 255.88,
      "e": 256.18
     },
     {
      "t": "of",
      "s": 256.18,
      "e": 256.38
     },
     {
      "t": "the",
      "s": 256.38,
      "e": 256.58
     },
     {
      "t": "master",
      "s": 256.58,
      "e": 257.1
     },
     {
      "t": "plan",
      "s": 257.1,
      "e": 257.82
     }
    ],
    "phrase": 1
   },
   {
    "start": 257.82,
    "end": 261.6,
    "text": "In interior demons, keep me schemin'",
    "words": [
     {
      "t": "In",
      "s": 257.82,
      "e": 258.8
     },
     {
      "t": "interior",
      "s": 258.8,
      "e": 259.7
     },
     {
      "t": "demons,",
      "s": 259.7,
      "e": 260.52
     },
     {
      "t": "keep",
      "s": 260.7,
      "e": 260.88
     },
     {
      "t": "me",
      "s": 260.88,
      "e": 261.08
     },
     {
      "t": "schemin'",
      "s": 261.08,
      "e": 261.6
     }
    ],
    "phrase": 1
   },
   {
    "start": 261.68,
    "end": 264.4,
    "text": "But I'm still here with the feelin'",
    "words": [
     {
      "t": "But",
      "s": 261.68,
      "e": 261.8
     },
     {
      "t": "I'm",
      "s": 261.8,
      "e": 262.56
     },
     {
      "t": "still",
      "s": 262.56,
      "e": 262.8
     },
     {
      "t": "here",
      "s": 262.8,
      "e": 263.34
     },
     {
      "t": "with",
      "s": 263.34,
      "e": 263.7
     },
     {
      "t": "the",
      "s": 263.7,
      "e": 263.9
     },
     {
      "t": "feelin'",
      "s": 263.9,
      "e": 264.4
     }
    ],
    "phrase": 1
   },
   {
    "start": 264.64,
    "end": 267.04,
    "text": "This shit keep me living, keep me willing",
    "words": [
     {
      "t": "This",
      "s": 264.64,
      "e": 264.9
     },
     {
      "t": "shit",
      "s": 264.9,
      "e": 265.18
     },
     {
      "t": "keep",
      "s": 265.18,
      "e": 265.5
     },
     {
      "t": "me",
      "s": 265.5,
      "e": 265.74
     },
     {
      "t": "living,",
      "s": 265.74,
      "e": 266.08
     },
     {
      "t": "keep",
      "s": 266.36,
      "e": 266.44
     },
     {
      "t": "me",
      "s": 266.44,
      "e": 266.66
     },
     {
      "t": "willing",
      "s": 266.66,
      "e": 267.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 267.04,
    "end": 269.96,
    "text": "It's something the probe can never concealin'",
    "words": [
     {
      "t": "It's",
      "s": 267.04,
      "e": 267.66
     },
     {
      "t": "something",
      "s": 267.66,
      "e": 267.96
     },
     {
      "t": "the",
      "s": 267.96,
      "e": 268.36
     },
     {
      "t": "probe",
      "s": 268.36,
      "e": 268.56
     },
     {
      "t": "can",
      "s": 268.56,
      "e": 268.8
     },
     {
      "t": "never",
      "s": 268.8,
      "e": 269.12
     },
     {
      "t": "concealin'",
      "s": 269.12,
      "e": 269.96
     }
    ],
    "phrase": 1
   },
   {
    "start": 270.42,
    "end": 273.6,
    "text": "Feel me, I feel like I'm no longer stealin'",
    "words": [
     {
      "t": "Feel",
      "s": 270.42,
      "e": 270.62
     },
     {
      "t": "me,",
      "s": 270.62,
      "e": 270.82
     },
     {
      "t": "I",
      "s": 271.12,
      "e": 271.28
     },
     {
      "t": "feel",
      "s": 271.28,
      "e": 271.5
     },
     {
      "t": "like",
      "s": 271.5,
      "e": 271.84
     },
     {
      "t": "I'm",
      "s": 271.84,
      "e": 272.04
     },
     {
      "t": "no",
      "s": 272.04,
      "e": 272.24
     },
     {
      "t": "longer",
      "s": 272.24,
      "e": 272.98
     },
     {
      "t": "stealin'",
      "s": 272.98,
      "e": 273.6
     }
    ],
    "phrase": 1
   },
   {
    "start": 273.68,
    "end": 277.36,
    "text": "That ass essence from the nature of reality concealin'",
    "words": [
     {
      "t": "That",
      "s": 273.68,
      "e": 273.86
     },
     {
      "t": "ass",
      "s": 273.86,
      "e": 273.98
     },
     {
      "t": "essence",
      "s": 273.98,
      "e": 274.52
     },
     {
      "t": "from",
      "s": 274.52,
      "e": 274.78
     },
     {
      "t": "the",
      "s": 274.78,
      "e": 275.02
     },
     {
      "t": "nature",
      "s": 275.02,
      "e": 275.34
     },
     {
      "t": "of",
      "s": 275.34,
      "e": 275.74
     },
     {
      "t": "reality",
      "s": 275.74,
      "e": 276.34
     },
     {
      "t": "concealin'",
      "s": 276.34,
      "e": 277.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 277.52,
    "end": 281.08,
    "text": "My thoughts caught up in the loose leaf congealin'",
    "words": [
     {
      "t": "My",
      "s": 277.52,
      "e": 277.76
     },
     {
      "t": "thoughts",
      "s": 277.76,
      "e": 278.08
     },
     {
      "t": "caught",
      "s": 278.08,
      "e": 278.62
     },
     {
      "t": "up",
      "s": 278.62,
      "e": 279.06
     },
     {
      "t": "in",
      "s": 279.06,
      "e": 279.44
     },
     {
      "t": "the",
      "s": 279.44,
      "e": 279.68
     },
     {
      "t": "loose",
      "s": 279.68,
      "e": 279.9
     },
     {
      "t": "leaf",
      "s": 279.9,
      "e": 280.18
     },
     {
      "t": "congealin'",
      "s": 280.18,
      "e": 281.08
     }
    ],
    "phrase": 1
   },
   {
    "start": 281.08,
    "end": 284.62,
    "text": "No longer caught up in the artificial conceitin'",
    "words": [
     {
      "t": "No",
      "s": 281.08,
      "e": 281.48
     },
     {
      "t": "longer",
      "s": 281.48,
      "e": 281.84
     },
     {
      "t": "caught",
      "s": 281.84,
      "e": 282.2
     },
     {
      "t": "up",
      "s": 282.2,
      "e": 282.5
     },
     {
      "t": "in",
      "s": 282.5,
      "e": 282.72
     },
     {
      "t": "the",
      "s": 282.72,
      "e": 282.9
     },
     {
      "t": "artificial",
      "s": 282.9,
      "e": 283.42
     },
     {
      "t": "conceitin'",
      "s": 283.42,
      "e": 284.62
     }
    ],
    "phrase": 1
   },
   {
    "start": 285.38,
    "end": 290.36,
    "text": "Geez, this guy sure wants to seem like he knows what he's doing",
    "words": [
     {
      "t": "Geez,",
      "s": 285.38,
      "e": 285.9
     },
     {
      "t": "this",
      "s": 286.58,
      "e": 286.74
     },
     {
      "t": "guy",
      "s": 286.74,
      "e": 287.12
     },
     {
      "t": "sure",
      "s": 287.12,
      "e": 288.08
     },
     {
      "t": "wants",
      "s": 288.08,
      "e": 288.38
     },
     {
      "t": "to",
      "s": 288.38,
      "e": 288.52
     },
     {
      "t": "seem",
      "s": 288.52,
      "e": 288.72
     },
     {
      "t": "like",
      "s": 288.72,
      "e": 289.0
     },
     {
      "t": "he",
      "s": 289.0,
      "e": 289.26
     },
     {
      "t": "knows",
      "s": 289.26,
      "e": 289.54
     },
     {
      "t": "what",
      "s": 289.54,
      "e": 289.8
     },
     {
      "t": "he's",
      "s": 289.8,
      "e": 290.04
     },
     {
      "t": "doing",
      "s": 290.04,
      "e": 290.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 291.08,
    "end": 297.1,
    "text": "Keeps insisting on us not misconstruing his intentions And",
    "words": [
     {
      "t": "Keeps",
      "s": 291.08,
      "e": 291.78
     },
     {
      "t": "insisting",
      "s": 291.78,
      "e": 292.46
     },
     {
      "t": "on",
      "s": 292.46,
      "e": 292.72
     },
     {
      "t": "us",
      "s": 292.72,
      "e": 293.02
     },
     {
      "t": "not",
      "s": 293.02,
      "e": 293.4
     },
     {
      "t": "misconstruing",
      "s": 293.4,
      "e": 294.72
     },
     {
      "t": "his",
      "s": 294.72,
      "e": 294.92
     },
     {
      "t": "intentions",
      "s": 294.92,
      "e": 295.62
     },
     {
      "t": "And",
      "s": 296.74,
      "e": 297.1
     }
    ],
    "phrase": 1
   },
   {
    "start": 297.1,
    "end": 301.54,
    "text": "what he's doing seems to be some fake fuck in the doing",
    "words": [
     {
      "t": "what",
      "s": 297.1,
      "e": 297.26
     },
     {
      "t": "he's",
      "s": 297.26,
      "e": 297.5
     },
     {
      "t": "doing",
      "s": 297.5,
      "e": 297.86
     },
     {
      "t": "seems",
      "s": 297.86,
      "e": 298.74
     },
     {
      "t": "to",
      "s": 298.74,
      "e": 299.0
     },
     {
      "t": "be",
      "s": 299.0,
      "e": 299.16
     },
     {
      "t": "some",
      "s": 299.16,
      "e": 299.4
     },
     {
      "t": "fake",
      "s": 299.4,
      "e": 299.88
     },
     {
      "t": "fuck",
      "s": 299.88,
      "e": 300.58
     },
     {
      "t": "in",
      "s": 300.58,
      "e": 300.96
     },
     {
      "t": "the",
      "s": 300.96,
      "e": 301.08
     },
     {
      "t": "doing",
      "s": 301.08,
      "e": 301.54
     }
    ],
    "phrase": 1
   },
   {
    "start": 302.08,
    "end": 306.42,
    "text": "Of his insincerity Never mind his other temerity",
    "words": [
     {
      "t": "Of",
      "s": 302.08,
      "e": 302.48
     },
     {
      "t": "his",
      "s": 302.48,
      "e": 302.84
     },
     {
      "t": "insincerity",
      "s": 302.84,
      "e": 304.42
     },
     {
      "t": "Never",
      "s": 304.42,
      "e": 304.96
     },
     {
      "t": "mind",
      "s": 304.96,
      "e": 305.28
     },
     {
      "t": "his",
      "s": 305.28,
      "e": 305.52
     },
     {
      "t": "other",
      "s": 305.52,
      "e": 305.72
     },
     {
      "t": "temerity",
      "s": 305.72,
      "e": 306.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 307.08,
    "end": 312.6,
    "text": "Guess he's just representing something He ain't with his personal erity",
    "words": [
     {
      "t": "Guess",
      "s": 307.08,
      "e": 307.54
     },
     {
      "t": "he's",
      "s": 307.54,
      "e": 307.82
     },
     {
      "t": "just",
      "s": 307.82,
      "e": 308.02
     },
     {
      "t": "representing",
      "s": 308.02,
      "e": 308.98
     },
     {
      "t": "something",
      "s": 308.98,
      "e": 309.48
     },
     {
      "t": "He",
      "s": 309.48,
      "e": 310.04
     },
     {
      "t": "ain't",
      "s": 310.04,
      "e": 310.5
     },
     {
      "t": "with",
      "s": 310.5,
      "e": 310.74
     },
     {
      "t": "his",
      "s": 310.74,
      "e": 310.98
     },
     {
      "t": "personal",
      "s": 310.98,
      "e": 311.64
     },
     {
      "t": "erity",
      "s": 311.64,
      "e": 312.6
     }
    ],
    "phrase": 1
   },
   {
    "start": 312.6,
    "end": 316.02,
    "text": "Need I enumerate the disparity?",
    "words": [
     {
      "t": "Need",
      "s": 312.6,
      "e": 313.34
     },
     {
      "t": "I",
      "s": 313.34,
      "e": 313.58
     },
     {
      "t": "enumerate",
      "s": 313.58,
      "e": 314.52
     },
     {
      "t": "the",
      "s": 314.52,
      "e": 315.1
     },
     {
      "t": "disparity?",
      "s": 315.1,
      "e": 316.02
     }
    ],
    "phrase": 1
   },
   {
    "start": 317.96,
    "end": 326.92,
    "text": "Why the fuck you rhymin'? Why the fuck you rhymin' with your disparaging comments?",
    "words": [
     {
      "t": "Why",
      "s": 317.96,
      "e": 318.28
     },
     {
      "t": "the",
      "s": 318.28,
      "e": 318.28
     },
     {
      "t": "fuck",
      "s": 318.28,
      "e": 319.54
     },
     {
      "t": "you",
      "s": 319.54,
      "e": 319.76
     },
     {
      "t": "rhymin'?",
      "s": 319.76,
      "e": 320.52
     },
     {
      "t": "Why",
      "s": 322.0,
      "e": 322.84
     },
     {
      "t": "the",
      "s": 322.84,
      "e": 323.4
     },
     {
      "t": "fuck",
      "s": 323.4,
      "e": 323.82
     },
     {
      "t": "you",
      "s": 323.82,
      "e": 324.16
     },
     {
      "t": "rhymin'",
      "s": 324.16,
      "e": 324.72
     },
     {
      "t": "with",
      "s": 324.88,
      "e": 324.98
     },
     {
      "t": "your",
      "s": 324.98,
      "e": 325.24
     },
     {
      "t": "disparaging",
      "s": 325.24,
      "e": 326.38
     },
     {
      "t": "comments?",
      "s": 326.38,
      "e": 326.92
     }
    ],
    "phrase": 2
   },
   {
    "start": 328.4,
    "end": 332.92,
    "text": "You just mad, because you know I'm eternally on it",
    "words": [
     {
      "t": "You",
      "s": 328.4,
      "e": 329.24
     },
     {
      "t": "just",
      "s": 329.24,
      "e": 329.44
     },
     {
      "t": "mad,",
      "s": 329.44,
      "e": 329.84
     },
     {
      "t": "because",
      "s": 330.16,
      "e": 330.54
     },
     {
      "t": "you",
      "s": 330.54,
      "e": 330.86
     },
     {
      "t": "know",
      "s": 330.86,
      "e": 331.1
     },
     {
      "t": "I'm",
      "s": 331.1,
      "e": 331.4
     },
     {
      "t": "eternally",
      "s": 331.4,
      "e": 332.16
     },
     {
      "t": "on",
      "s": 332.16,
      "e": 332.56
     },
     {
      "t": "it",
      "s": 332.56,
      "e": 332.92
     }
    ],
    "phrase": 2
   },
   {
    "start": 333.48,
    "end": 336.62,
    "text": "Ever lost in the sonnet of my soul",
    "words": [
     {
      "t": "Ever",
      "s": 333.48,
      "e": 334.14
     },
     {
      "t": "lost",
      "s": 334.14,
      "e": 334.56
     },
     {
      "t": "in",
      "s": 334.56,
      "e": 334.82
     },
     {
      "t": "the",
      "s": 334.82,
      "e": 334.96
     },
     {
      "t": "sonnet",
      "s": 334.96,
      "e": 335.52
     },
     {
      "t": "of",
      "s": 335.52,
      "e": 335.72
     },
     {
      "t": "my",
      "s": 335.72,
      "e": 335.94
     },
     {
      "t": "soul",
      "s": 335.94,
      "e": 336.62
     }
    ],
    "phrase": 2
   },
   {
    "start": 336.62,
    "end": 340.0,
    "text": "Sorry to hear that you'll never be home",
    "words": [
     {
      "t": "Sorry",
      "s": 336.62,
      "e": 337.48
     },
     {
      "t": "to",
      "s": 337.48,
      "e": 337.76
     },
     {
      "t": "hear",
      "s": 337.76,
      "e": 338.14
     },
     {
      "t": "that",
      "s": 338.14,
      "e": 338.44
     },
     {
      "t": "you'll",
      "s": 338.44,
      "e": 338.74
     },
     {
      "t": "never",
      "s": 338.74,
      "e": 339.02
     },
     {
      "t": "be",
      "s": 339.02,
      "e": 339.44
     },
     {
      "t": "home",
      "s": 339.44,
      "e": 340.0
     }
    ],
    "phrase": 2
   }
  ]
 },
 {
  "id": "09189f38-d27d-43c0-b390-4d1a420fd50c",
  "title": "beiß",
  "youtubeId": "iopvbm47GbA",
  "playlist": "deffo",
  "duration": 131.893,
  "lines": [
   {
    "start": 0.0,
    "end": 13.18,
    "text": "she had to totally get lost in the bullshit all the time all the time lost in so far lost just really though",
    "words": [
     {
      "t": "she",
      "s": 0.0,
      "e": 0.14
     },
     {
      "t": "had",
      "s": 0.14,
      "e": 0.32
     },
     {
      "t": "to",
      "s": 0.32,
      "e": 0.42
     },
     {
      "t": "totally",
      "s": 0.42,
      "e": 0.72
     },
     {
      "t": "get",
      "s": 0.72,
      "e": 0.92
     },
     {
      "t": "lost",
      "s": 0.92,
      "e": 1.16
     },
     {
      "t": "in",
      "s": 1.16,
      "e": 1.32
     },
     {
      "t": "the",
      "s": 1.32,
      "e": 1.46
     },
     {
      "t": "bullshit",
      "s": 1.46,
      "e": 1.78
     },
     {
      "t": "all",
      "s": 1.78,
      "e": 2.24
     },
     {
      "t": "the",
      "s": 2.24,
      "e": 2.38
     },
     {
      "t": "time",
      "s": 2.38,
      "e": 2.96
     },
     {
      "t": "all",
      "s": 2.96,
      "e": 6.58
     },
     {
      "t": "the",
      "s": 6.58,
      "e": 6.84
     },
     {
      "t": "time",
      "s": 6.84,
      "e": 7.46
     },
     {
      "t": "lost",
      "s": 7.46,
      "e": 9.38
     },
     {
      "t": "in",
      "s": 9.38,
      "e": 9.62
     },
     {
      "t": "so",
      "s": 9.62,
      "e": 9.82
     },
     {
      "t": "far",
      "s": 9.82,
      "e": 10.12
     },
     {
      "t": "lost",
      "s": 10.12,
      "e": 10.68
     },
     {
      "t": "just",
      "s": 10.68,
      "e": 12.66
     },
     {
      "t": "really",
      "s": 12.66,
      "e": 12.9
     },
     {
      "t": "though",
      "s": 12.9,
      "e": 13.18
     }
    ],
    "phrase": 0
   },
   {
    "start": 35.98,
    "end": 42.64,
    "text": "ists so easily lost, we are bad, ich denke, das du hast viele regrechter mir riecht, das stimmt schon",
    "words": [
     {
      "t": "ists",
      "s": 35.98,
      "e": 36.46
     },
     {
      "t": "so",
      "s": 36.46,
      "e": 36.7
     },
     {
      "t": "easily",
      "s": 36.7,
      "e": 38.0
     },
     {
      "t": "lost,",
      "s": 38.0,
      "e": 38.64
     },
     {
      "t": "we",
      "s": 38.74,
      "e": 38.86
     },
     {
      "t": "are",
      "s": 38.86,
      "e": 39.04
     },
     {
      "t": "bad,",
      "s": 39.04,
      "e": 39.48
     },
     {
      "t": "ich",
      "s": 39.52,
      "e": 39.72
     },
     {
      "t": "denke,",
      "s": 39.72,
      "e": 39.84
     },
     {
      "t": "das",
      "s": 40.08,
      "e": 40.18
     },
     {
      "t": "du",
      "s": 40.18,
      "e": 40.38
     },
     {
      "t": "hast",
      "s": 40.38,
      "e": 40.62
     },
     {
      "t": "viele",
      "s": 40.62,
      "e": 40.9
     },
     {
      "t": "regrechter",
      "s": 40.9,
      "e": 41.62
     },
     {
      "t": "mir",
      "s": 41.62,
      "e": 41.82
     },
     {
      "t": "riecht,",
      "s": 41.82,
      "e": 42.04
     },
     {
      "t": "das",
      "s": 42.12,
      "e": 42.16
     },
     {
      "t": "stimmt",
      "s": 42.16,
      "e": 42.34
     },
     {
      "t": "schon",
      "s": 42.34,
      "e": 42.64
     }
    ],
    "phrase": 1
   },
   {
    "start": 42.64,
    "end": 49.04,
    "text": "what's up next? etwas über was ich bewegt in the net gain what is fame? ich kenne nicht all the same",
    "words": [
     {
      "t": "what's",
      "s": 42.64,
      "e": 43.02
     },
     {
      "t": "up",
      "s": 43.02,
      "e": 43.1
     },
     {
      "t": "next?",
      "s": 43.1,
      "e": 43.52
     },
     {
      "t": "etwas",
      "s": 43.68,
      "e": 43.82
     },
     {
      "t": "über",
      "s": 43.82,
      "e": 44.1
     },
     {
      "t": "was",
      "s": 44.1,
      "e": 44.28
     },
     {
      "t": "ich",
      "s": 44.28,
      "e": 44.44
     },
     {
      "t": "bewegt",
      "s": 44.44,
      "e": 44.86
     },
     {
      "t": "in",
      "s": 44.86,
      "e": 45.02
     },
     {
      "t": "the",
      "s": 45.02,
      "e": 45.12
     },
     {
      "t": "net",
      "s": 45.12,
      "e": 45.42
     },
     {
      "t": "gain",
      "s": 45.42,
      "e": 46.0
     },
     {
      "t": "what",
      "s": 46.0,
      "e": 46.24
     },
     {
      "t": "is",
      "s": 46.24,
      "e": 46.4
     },
     {
      "t": "fame?",
      "s": 46.4,
      "e": 46.9
     },
     {
      "t": "ich",
      "s": 47.16,
      "e": 47.28
     },
     {
      "t": "kenne",
      "s": 47.28,
      "e": 47.48
     },
     {
      "t": "nicht",
      "s": 47.48,
      "e": 47.78
     },
     {
      "t": "all",
      "s": 47.78,
      "e": 48.26
     },
     {
      "t": "the",
      "s": 48.26,
      "e": 48.52
     },
     {
      "t": "same",
      "s": 48.52,
      "e": 49.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 49.04,
    "end": 56.9,
    "text": "ein einsam mit dem playin, but gemeinsam unter Pain woüber ich lese, I misplaced the phrase uh the fucking ways of the past",
    "words": [
     {
      "t": "ein",
      "s": 49.04,
      "e": 49.54
     },
     {
      "t": "einsam",
      "s": 49.54,
      "e": 50.08
     },
     {
      "t": "mit",
      "s": 50.08,
      "e": 50.32
     },
     {
      "t": "dem",
      "s": 50.32,
      "e": 50.52
     },
     {
      "t": "playin,",
      "s": 50.52,
      "e": 51.1
     },
     {
      "t": "but",
      "s": 51.12,
      "e": 51.28
     },
     {
      "t": "gemeinsam",
      "s": 51.28,
      "e": 51.86
     },
     {
      "t": "unter",
      "s": 51.86,
      "e": 52.46
     },
     {
      "t": "Pain",
      "s": 52.46,
      "e": 53.22
     },
     {
      "t": "woüber",
      "s": 53.22,
      "e": 53.86
     },
     {
      "t": "ich",
      "s": 53.86,
      "e": 54.04
     },
     {
      "t": "lese,",
      "s": 54.04,
      "e": 54.3
     },
     {
      "t": "I",
      "s": 54.5,
      "e": 54.54
     },
     {
      "t": "misplaced",
      "s": 54.54,
      "e": 54.9
     },
     {
      "t": "the",
      "s": 54.9,
      "e": 55.08
     },
     {
      "t": "phrase",
      "s": 55.08,
      "e": 55.24
     },
     {
      "t": "uh",
      "s": 55.24,
      "e": 55.58
     },
     {
      "t": "the",
      "s": 55.58,
      "e": 55.76
     },
     {
      "t": "fucking",
      "s": 55.76,
      "e": 55.96
     },
     {
      "t": "ways",
      "s": 55.96,
      "e": 56.26
     },
     {
      "t": "of",
      "s": 56.26,
      "e": 56.44
     },
     {
      "t": "the",
      "s": 56.44,
      "e": 56.54
     },
     {
      "t": "past",
      "s": 56.54,
      "e": 56.9
     }
    ],
    "phrase": 1
   },
   {
    "start": 56.9,
    "end": 60.84,
    "text": "I get lazy bruh Like me, do you see me in the scene, pure?",
    "words": [
     {
      "t": "I",
      "s": 56.9,
      "e": 57.18
     },
     {
      "t": "get",
      "s": 57.18,
      "e": 57.4
     },
     {
      "t": "lazy",
      "s": 57.4,
      "e": 57.82
     },
     {
      "t": "bruh",
      "s": 57.82,
      "e": 58.26
     },
     {
      "t": "Like",
      "s": 58.26,
      "e": 58.46
     },
     {
      "t": "me,",
      "s": 58.46,
      "e": 58.7
     },
     {
      "t": "do",
      "s": 58.76,
      "e": 59.04
     },
     {
      "t": "you",
      "s": 59.04,
      "e": 59.26
     },
     {
      "t": "see",
      "s": 59.26,
      "e": 59.44
     },
     {
      "t": "me",
      "s": 59.44,
      "e": 59.68
     },
     {
      "t": "in",
      "s": 59.68,
      "e": 59.9
     },
     {
      "t": "the",
      "s": 59.9,
      "e": 60.0
     },
     {
      "t": "scene,",
      "s": 60.0,
      "e": 60.32
     },
     {
      "t": "pure?",
      "s": 60.46,
      "e": 60.84
     }
    ],
    "phrase": 1
   },
   {
    "start": 61.1,
    "end": 62.3,
    "text": "Co -co -co -co, we the pre -delection",
    "words": [
     {
      "t": "Co",
      "s": 61.1,
      "e": 61.14
     },
     {
      "t": "-co",
      "s": 61.14,
      "e": 61.28
     },
     {
      "t": "-co",
      "s": 61.28,
      "e": 61.38
     },
     {
      "t": "-co,",
      "s": 61.38,
      "e": 61.46
     },
     {
      "t": "we",
      "s": 61.46,
      "e": 61.66
     },
     {
      "t": "the",
      "s": 61.66,
      "e": 61.76
     },
     {
      "t": "pre",
      "s": 61.76,
      "e": 61.9
     },
     {
      "t": "-delection",
      "s": 61.9,
      "e": 62.3
     }
    ],
    "phrase": 1
   },
   {
    "start": 62.3,
    "end": 66.84,
    "text": "Torts and actors, inclinations Years on years, I've been no sensation",
    "words": [
     {
      "t": "Torts",
      "s": 62.3,
      "e": 62.78
     },
     {
      "t": "and",
      "s": 62.78,
      "e": 62.98
     },
     {
      "t": "actors,",
      "s": 62.98,
      "e": 63.54
     },
     {
      "t": "inclinations",
      "s": 63.6,
      "e": 64.44
     },
     {
      "t": "Years",
      "s": 64.44,
      "e": 64.8
     },
     {
      "t": "on",
      "s": 64.8,
      "e": 65.14
     },
     {
      "t": "years,",
      "s": 65.14,
      "e": 65.48
     },
     {
      "t": "I've",
      "s": 65.72,
      "e": 65.94
     },
     {
      "t": "been",
      "s": 65.94,
      "e": 66.08
     },
     {
      "t": "no",
      "s": 66.08,
      "e": 66.22
     },
     {
      "t": "sensation",
      "s": 66.22,
      "e": 66.84
     }
    ],
    "phrase": 1
   },
   {
    "start": 66.84,
    "end": 69.56,
    "text": "I'm in creation, it's never abating, but waitin'",
    "words": [
     {
      "t": "I'm",
      "s": 66.84,
      "e": 67.12
     },
     {
      "t": "in",
      "s": 67.12,
      "e": 67.2
     },
     {
      "t": "creation,",
      "s": 67.2,
      "e": 67.82
     },
     {
      "t": "it's",
      "s": 67.98,
      "e": 68.08
     },
     {
      "t": "never",
      "s": 68.08,
      "e": 68.28
     },
     {
      "t": "abating,",
      "s": 68.28,
      "e": 68.88
     },
     {
      "t": "but",
      "s": 68.88,
      "e": 69.08
     },
     {
      "t": "waitin'",
      "s": 69.08,
      "e": 69.56
     }
    ],
    "phrase": 1
   },
   {
    "start": 69.78,
    "end": 71.92,
    "text": "Keep that folgend, the g -dunkin' cast from the making",
    "words": [
     {
      "t": "Keep",
      "s": 69.78,
      "e": 69.9
     },
     {
      "t": "that",
      "s": 69.9,
      "e": 70.06
     },
     {
      "t": "folgend,",
      "s": 70.06,
      "e": 70.42
     },
     {
      "t": "the",
      "s": 70.46,
      "e": 70.6
     },
     {
      "t": "g",
      "s": 70.6,
      "e": 70.72
     },
     {
      "t": "-dunkin'",
      "s": 70.72,
      "e": 71.12
     },
     {
      "t": "cast",
      "s": 71.22,
      "e": 71.26
     },
     {
      "t": "from",
      "s": 71.26,
      "e": 71.46
     },
     {
      "t": "the",
      "s": 71.46,
      "e": 71.6
     },
     {
      "t": "making",
      "s": 71.6,
      "e": 71.92
     }
    ],
    "phrase": 1
   },
   {
    "start": 71.92,
    "end": 74.34,
    "text": "Men in the baitin', wie man kann kleben, wait",
    "words": [
     {
      "t": "Men",
      "s": 71.92,
      "e": 72.28
     },
     {
      "t": "in",
      "s": 72.28,
      "e": 72.42
     },
     {
      "t": "the",
      "s": 72.42,
      "e": 72.6
     },
     {
      "t": "baitin',",
      "s": 72.6,
      "e": 73.12
     },
     {
      "t": "wie",
      "s": 73.12,
      "e": 73.24
     },
     {
      "t": "man",
      "s": 73.24,
      "e": 73.36
     },
     {
      "t": "kann",
      "s": 73.36,
      "e": 73.58
     },
     {
      "t": "kleben,",
      "s": 73.58,
      "e": 74.02
     },
     {
      "t": "wait",
      "s": 74.02,
      "e": 74.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 74.34,
    "end": 78.12,
    "text": "Is that even a word? Too many mistakes and attempts to trot down the ma form",
    "words": [
     {
      "t": "Is",
      "s": 74.34,
      "e": 74.66
     },
     {
      "t": "that",
      "s": 74.66,
      "e": 74.76
     },
     {
      "t": "even",
      "s": 74.76,
      "e": 74.98
     },
     {
      "t": "a",
      "s": 74.98,
      "e": 75.2
     },
     {
      "t": "word?",
      "s": 75.2,
      "e": 75.42
     },
     {
      "t": "Too",
      "s": 75.48,
      "e": 75.6
     },
     {
      "t": "many",
      "s": 75.6,
      "e": 75.86
     },
     {
      "t": "mistakes",
      "s": 75.86,
      "e": 76.26
     },
     {
      "t": "and",
      "s": 76.26,
      "e": 76.58
     },
     {
      "t": "attempts",
      "s": 76.58,
      "e": 76.84
     },
     {
      "t": "to",
      "s": 76.84,
      "e": 77.04
     },
     {
      "t": "trot",
      "s": 77.04,
      "e": 77.3
     },
     {
      "t": "down",
      "s": 77.3,
      "e": 77.56
     },
     {
      "t": "the",
      "s": 77.56,
      "e": 77.7
     },
     {
      "t": "ma",
      "s": 77.7,
      "e": 77.86
     },
     {
      "t": "form",
      "s": 77.86,
      "e": 78.12
     }
    ],
    "phrase": 1
   },
   {
    "start": 78.12,
    "end": 80.66,
    "text": "Pesite -taste -delay, passageways Hallo, has du any class?",
    "words": [
     {
      "t": "Pesite",
      "s": 78.12,
      "e": 78.58
     },
     {
      "t": "-taste",
      "s": 78.58,
      "e": 78.86
     },
     {
      "t": "-delay,",
      "s": 78.86,
      "e": 79.12
     },
     {
      "t": "passageways",
      "s": 79.18,
      "e": 79.66
     },
     {
      "t": "Hallo,",
      "s": 79.66,
      "e": 79.9
     },
     {
      "t": "has",
      "s": 80.0,
      "e": 80.1
     },
     {
      "t": "du",
      "s": 80.1,
      "e": 80.2
     },
     {
      "t": "any",
      "s": 80.2,
      "e": 80.38
     },
     {
      "t": "class?",
      "s": 80.38,
      "e": 80.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 81.0,
    "end": 84.04,
    "text": "Nah, kann nicht weiter schreiben Ich schreihe nach nacht, will Iit der Odemo",
    "words": [
     {
      "t": "Nah,",
      "s": 81.0,
      "e": 81.12
     },
     {
      "t": "kann",
      "s": 81.22,
      "e": 81.36
     },
     {
      "t": "nicht",
      "s": 81.36,
      "e": 81.48
     },
     {
      "t": "weiter",
      "s": 81.48,
      "e": 81.62
     },
     {
      "t": "schreiben",
      "s": 81.62,
      "e": 82.0
     },
     {
      "t": "Ich",
      "s": 82.0,
      "e": 82.2
     },
     {
      "t": "schreihe",
      "s": 82.2,
      "e": 82.56
     },
     {
      "t": "nach",
      "s": 82.56,
      "e": 82.72
     },
     {
      "t": "nacht,",
      "s": 82.72,
      "e": 82.98
     },
     {
      "t": "will",
      "s": 83.02,
      "e": 83.16
     },
     {
      "t": "Iit",
      "s": 83.16,
      "e": 83.48
     },
     {
      "t": "der",
      "s": 83.48,
      "e": 83.6
     },
     {
      "t": "Odemo",
      "s": 83.6,
      "e": 84.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 84.04,
    "end": 86.46,
    "text": "Da ich treibe mit Aktion verlei nicht so wie Kraft",
    "words": [
     {
      "t": "Da",
      "s": 84.04,
      "e": 84.28
     },
     {
      "t": "ich",
      "s": 84.28,
      "e": 84.44
     },
     {
      "t": "treibe",
      "s": 84.44,
      "e": 84.82
     },
     {
      "t": "mit",
      "s": 84.82,
      "e": 85.0
     },
     {
      "t": "Aktion",
      "s": 85.0,
      "e": 85.44
     },
     {
      "t": "verlei",
      "s": 85.44,
      "e": 85.72
     },
     {
      "t": "nicht",
      "s": 85.72,
      "e": 85.92
     },
     {
      "t": "so",
      "s": 85.92,
      "e": 86.1
     },
     {
      "t": "wie",
      "s": 86.1,
      "e": 86.22
     },
     {
      "t": "Kraft",
      "s": 86.22,
      "e": 86.46
     }
    ],
    "phrase": 1
   },
   {
    "start": 86.46,
    "end": 88.64,
    "text": "But make it free, no work with you",
    "words": [
     {
      "t": "But",
      "s": 86.46,
      "e": 86.7
     },
     {
      "t": "make",
      "s": 86.7,
      "e": 86.98
     },
     {
      "t": "it",
      "s": 86.98,
      "e": 87.48
     },
     {
      "t": "free,",
      "s": 87.48,
      "e": 87.48
     },
     {
      "t": "no",
      "s": 87.6,
      "e": 87.72
     },
     {
      "t": "work",
      "s": 87.72,
      "e": 88.02
     },
     {
      "t": "with",
      "s": 88.02,
      "e": 88.22
     },
     {
      "t": "you",
      "s": 88.22,
      "e": 88.64
     }
    ],
    "phrase": 1
   },
   {
    "start": 88.64,
    "end": 89.78,
    "text": "There was that, there was that",
    "words": [
     {
      "t": "There",
      "s": 88.64,
      "e": 88.98
     },
     {
      "t": "was",
      "s": 88.98,
      "e": 89.08
     },
     {
      "t": "that,",
      "s": 89.08,
      "e": 89.26
     },
     {
      "t": "there",
      "s": 89.32,
      "e": 89.48
     },
     {
      "t": "was",
      "s": 89.48,
      "e": 89.56
     },
     {
      "t": "that",
      "s": 89.56,
      "e": 89.78
     }
    ],
    "phrase": 1
   },
   {
    "start": 89.78,
    "end": 92.72,
    "text": "Kiss me with the fry And your bitch took not my part",
    "words": [
     {
      "t": "Kiss",
      "s": 89.78,
      "e": 89.92
     },
     {
      "t": "me",
      "s": 89.92,
      "e": 90.08
     },
     {
      "t": "with",
      "s": 90.08,
      "e": 90.2
     },
     {
      "t": "the",
      "s": 90.2,
      "e": 90.32
     },
     {
      "t": "fry",
      "s": 90.32,
      "e": 90.68
     },
     {
      "t": "And",
      "s": 90.68,
      "e": 91.12
     },
     {
      "t": "your",
      "s": 91.12,
      "e": 91.3
     },
     {
      "t": "bitch",
      "s": 91.3,
      "e": 91.56
     },
     {
      "t": "took",
      "s": 91.56,
      "e": 91.82
     },
     {
      "t": "not",
      "s": 91.82,
      "e": 92.02
     },
     {
      "t": "my",
      "s": 92.02,
      "e": 92.3
     },
     {
      "t": "part",
      "s": 92.3,
      "e": 92.72
     }
    ],
    "phrase": 1
   },
   {
    "start": 92.72,
    "end": 96.14,
    "text": "At least not yet Tomorrow is yet another day",
    "words": [
     {
      "t": "At",
      "s": 92.72,
      "e": 93.34
     },
     {
      "t": "least",
      "s": 93.34,
      "e": 93.52
     },
     {
      "t": "not",
      "s": 93.52,
      "e": 93.78
     },
     {
      "t": "yet",
      "s": 93.78,
      "e": 94.14
     },
     {
      "t": "Tomorrow",
      "s": 94.14,
      "e": 94.62
     },
     {
      "t": "is",
      "s": 94.62,
      "e": 94.92
     },
     {
      "t": "yet",
      "s": 94.92,
      "e": 95.12
     },
     {
      "t": "another",
      "s": 95.12,
      "e": 95.44
     },
     {
      "t": "day",
      "s": 95.44,
      "e": 96.14
     }
    ],
    "phrase": 1
   },
   {
    "start": 96.14,
    "end": 98.12,
    "text": "Catch me on the wave that I don't like",
    "words": [
     {
      "t": "Catch",
      "s": 96.14,
      "e": 96.38
     },
     {
      "t": "me",
      "s": 96.38,
      "e": 96.58
     },
     {
      "t": "on",
      "s": 96.58,
      "e": 96.78
     },
     {
      "t": "the",
      "s": 96.78,
      "e": 96.9
     },
     {
      "t": "wave",
      "s": 96.9,
      "e": 97.12
     },
     {
      "t": "that",
      "s": 97.12,
      "e": 97.3
     },
     {
      "t": "I",
      "s": 97.3,
      "e": 97.44
     },
     {
      "t": "don't",
      "s": 97.44,
      "e": 97.6
     },
     {
      "t": "like",
      "s": 97.6,
      "e": 98.12
     }
    ],
    "phrase": 1
   },
   {
    "start": 98.12,
    "end": 100.66,
    "text": "Get it? Crack or Ghandi Lack in my hand",
    "words": [
     {
      "t": "Get",
      "s": 98.12,
      "e": 98.56
     },
     {
      "t": "it?",
      "s": 98.56,
      "e": 98.72
     },
     {
      "t": "Crack",
      "s": 98.9,
      "e": 99.2
     },
     {
      "t": "or",
      "s": 99.2,
      "e": 99.4
     },
     {
      "t": "Ghandi",
      "s": 99.4,
      "e": 99.86
     },
     {
      "t": "Lack",
      "s": 99.86,
      "e": 100.12
     },
     {
      "t": "in",
      "s": 100.12,
      "e": 100.26
     },
     {
      "t": "my",
      "s": 100.26,
      "e": 100.38
     },
     {
      "t": "hand",
      "s": 100.38,
      "e": 100.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 100.66,
    "end": 103.16,
    "text": "My wife, you mean? And then how the tear in place",
    "words": [
     {
      "t": "My",
      "s": 100.66,
      "e": 100.84
     },
     {
      "t": "wife,",
      "s": 100.84,
      "e": 101.14
     },
     {
      "t": "you",
      "s": 101.26,
      "e": 101.36
     },
     {
      "t": "mean?",
      "s": 101.36,
      "e": 101.36
     },
     {
      "t": "And",
      "s": 101.58,
      "e": 101.84
     },
     {
      "t": "then",
      "s": 101.84,
      "e": 102.14
     },
     {
      "t": "how",
      "s": 102.14,
      "e": 102.34
     },
     {
      "t": "the",
      "s": 102.34,
      "e": 102.46
     },
     {
      "t": "tear",
      "s": 102.46,
      "e": 102.7
     },
     {
      "t": "in",
      "s": 102.7,
      "e": 102.96
     },
     {
      "t": "place",
      "s": 102.96,
      "e": 103.16
     }
    ],
    "phrase": 1
   },
   {
    "start": 103.16,
    "end": 105.44,
    "text": "Time is not really even palpable anymore",
    "words": [
     {
      "t": "Time",
      "s": 103.16,
      "e": 103.58
     },
     {
      "t": "is",
      "s": 103.58,
      "e": 103.8
     },
     {
      "t": "not",
      "s": 103.8,
      "e": 103.98
     },
     {
      "t": "really",
      "s": 103.98,
      "e": 104.24
     },
     {
      "t": "even",
      "s": 104.24,
      "e": 104.54
     },
     {
      "t": "palpable",
      "s": 104.54,
      "e": 104.92
     },
     {
      "t": "anymore",
      "s": 104.92,
      "e": 105.44
     }
    ],
    "phrase": 1
   },
   {
    "start": 105.44,
    "end": 107.8,
    "text": "I had my undemise Brought with you",
    "words": [
     {
      "t": "I",
      "s": 105.44,
      "e": 105.82
     },
     {
      "t": "had",
      "s": 105.82,
      "e": 105.98
     },
     {
      "t": "my",
      "s": 105.98,
      "e": 106.22
     },
     {
      "t": "undemise",
      "s": 106.22,
      "e": 106.94
     },
     {
      "t": "Brought",
      "s": 106.94,
      "e": 107.26
     },
     {
      "t": "with",
      "s": 107.26,
      "e": 107.26
     },
     {
      "t": "you",
      "s": 107.26,
      "e": 107.8
     }
    ],
    "phrase": 1
   },
   {
    "start": 107.8,
    "end": 109.94,
    "text": "You have the subjunctive The I've thought",
    "words": [
     {
      "t": "You",
      "s": 107.8,
      "e": 107.94
     },
     {
      "t": "have",
      "s": 107.94,
      "e": 108.0
     },
     {
      "t": "the",
      "s": 108.0,
      "e": 108.16
     },
     {
      "t": "subjunctive",
      "s": 108.16,
      "e": 108.88
     },
     {
      "t": "The",
      "s": 108.88,
      "e": 109.34
     },
     {
      "t": "I've",
      "s": 109.34,
      "e": 109.68
     },
     {
      "t": "thought",
      "s": 109.68,
      "e": 109.94
     }
    ],
    "phrase": 1
   },
   {
    "start": 109.94,
    "end": 113.4,
    "text": "Haha, I don't know Regardless I tear myself",
    "words": [
     {
      "t": "Haha,",
      "s": 109.94,
      "e": 110.6
     },
     {
      "t": "I",
      "s": 110.76,
      "e": 110.94
     },
     {
      "t": "don't",
      "s": 110.94,
      "e": 111.04
     },
     {
      "t": "know",
      "s": 111.04,
      "e": 111.18
     },
     {
      "t": "Regardless",
      "s": 111.84,
      "e": 112.32
     },
     {
      "t": "I",
      "s": 112.32,
      "e": 112.8
     },
     {
      "t": "tear",
      "s": 112.8,
      "e": 112.94
     },
     {
      "t": "myself",
      "s": 112.94,
      "e": 113.4
     }
    ],
    "phrase": 1
   },
   {
    "start": 113.4,
    "end": 118.5,
    "text": "The meat bites me Bitch I'm not sure that was intentional",
    "words": [
     {
      "t": "The",
      "s": 113.4,
      "e": 113.74
     },
     {
      "t": "meat",
      "s": 113.74,
      "e": 114.22
     },
     {
      "t": "bites",
      "s": 114.22,
      "e": 114.6
     },
     {
      "t": "me",
      "s": 114.6,
      "e": 114.98
     },
     {
      "t": "Bitch",
      "s": 115.68,
      "e": 116.12
     },
     {
      "t": "I'm",
      "s": 116.12,
      "e": 116.68
     },
     {
      "t": "not",
      "s": 116.68,
      "e": 116.9
     },
     {
      "t": "sure",
      "s": 116.9,
      "e": 117.16
     },
     {
      "t": "that",
      "s": 117.16,
      "e": 117.4
     },
     {
      "t": "was",
      "s": 117.4,
      "e": 117.68
     },
     {
      "t": "intentional",
      "s": 117.68,
      "e": 118.5
     }
    ],
    "phrase": 1
   },
   {
    "start": 118.5,
    "end": 120.58,
    "text": "Eyes are music Shit",
    "words": [
     {
      "t": "Eyes",
      "s": 118.5,
      "e": 119.32
     },
     {
      "t": "are",
      "s": 119.32,
      "e": 119.48
     },
     {
      "t": "music",
      "s": 119.48,
      "e": 119.92
     },
     {
      "t": "Shit",
      "s": 119.92,
      "e": 120.58
     }
    ],
    "phrase": 1
   }
  ]
 },
 {
  "id": "09273973-2b0a-4abb-9d19-f20dbf7b97a4",
  "title": "Broken Cartier Frames",
  "youtubeId": "0kWX67H5xQc",
  "playlist": "deffo",
  "duration": 191.573,
  "lines": [
   {
    "start": 0.0,
    "end": 8.26,
    "text": "The fucking Commission Cartier frames in the commission I strap your bitch up to the bed post in frame",
    "words": [
     {
      "t": "The",
      "s": 0.0,
      "e": 0.6
     },
     {
      "t": "fucking",
      "s": 0.6,
      "e": 1.44
     },
     {
      "t": "Commission",
      "s": 1.44,
      "e": 1.92
     },
     {
      "t": "Cartier",
      "s": 1.92,
      "e": 2.92
     },
     {
      "t": "frames",
      "s": 2.92,
      "e": 3.56
     },
     {
      "t": "in",
      "s": 3.56,
      "e": 3.94
     },
     {
      "t": "the",
      "s": 3.94,
      "e": 4.32
     },
     {
      "t": "commission",
      "s": 4.32,
      "e": 4.88
     },
     {
      "t": "I",
      "s": 4.88,
      "e": 5.48
     },
     {
      "t": "strap",
      "s": 5.48,
      "e": 5.7
     },
     {
      "t": "your",
      "s": 5.7,
      "e": 5.92
     },
     {
      "t": "bitch",
      "s": 5.92,
      "e": 6.2
     },
     {
      "t": "up",
      "s": 6.2,
      "e": 6.48
     },
     {
      "t": "to",
      "s": 6.48,
      "e": 6.9
     },
     {
      "t": "the",
      "s": 6.9,
      "e": 7.12
     },
     {
      "t": "bed",
      "s": 7.12,
      "e": 7.36
     },
     {
      "t": "post",
      "s": 7.36,
      "e": 7.66
     },
     {
      "t": "in",
      "s": 7.66,
      "e": 7.92
     },
     {
      "t": "frame",
      "s": 7.92,
      "e": 8.26
     }
    ],
    "phrase": 0
   },
   {
    "start": 8.26,
    "end": 19.2,
    "text": "And then I get closer and closer with the flame is the same game broken Cartier frames. yo remains up in the main electricity",
    "words": [
     {
      "t": "And",
      "s": 8.26,
      "e": 8.72
     },
     {
      "t": "then",
      "s": 8.72,
      "e": 8.94
     },
     {
      "t": "I",
      "s": 8.94,
      "e": 9.14
     },
     {
      "t": "get",
      "s": 9.14,
      "e": 9.32
     },
     {
      "t": "closer",
      "s": 9.32,
      "e": 9.7
     },
     {
      "t": "and",
      "s": 9.7,
      "e": 10.08
     },
     {
      "t": "closer",
      "s": 10.08,
      "e": 10.4
     },
     {
      "t": "with",
      "s": 10.4,
      "e": 10.86
     },
     {
      "t": "the",
      "s": 10.86,
      "e": 11.08
     },
     {
      "t": "flame",
      "s": 11.08,
      "e": 11.44
     },
     {
      "t": "is",
      "s": 11.44,
      "e": 11.68
     },
     {
      "t": "the",
      "s": 11.68,
      "e": 11.88
     },
     {
      "t": "same",
      "s": 11.88,
      "e": 12.2
     },
     {
      "t": "game",
      "s": 12.2,
      "e": 12.68
     },
     {
      "t": "broken",
      "s": 12.68,
      "e": 13.36
     },
     {
      "t": "Cartier",
      "s": 13.36,
      "e": 14.0
     },
     {
      "t": "frames.",
      "s": 14.0,
      "e": 14.76
     },
     {
      "t": "yo",
      "s": 14.98,
      "e": 15.64
     },
     {
      "t": "remains",
      "s": 15.64,
      "e": 16.12
     },
     {
      "t": "up",
      "s": 16.12,
      "e": 16.54
     },
     {
      "t": "in",
      "s": 16.54,
      "e": 16.98
     },
     {
      "t": "the",
      "s": 16.98,
      "e": 17.26
     },
     {
      "t": "main",
      "s": 17.26,
      "e": 17.84
     },
     {
      "t": "electricity",
      "s": 17.84,
      "e": 19.2
     }
    ],
    "phrase": 0
   },
   {
    "start": 19.2,
    "end": 21.18,
    "text": "through the veins",
    "words": [
     {
      "t": "through",
      "s": 19.2,
      "e": 20.1
     },
     {
      "t": "the",
      "s": 20.1,
      "e": 20.5
     },
     {
      "t": "veins",
      "s": 20.5,
      "e": 21.18
     }
    ],
    "phrase": 0
   },
   {
    "start": 81.66,
    "end": 85.7,
    "text": "No emotion, no commotion I committed the crime in motion",
    "words": [
     {
      "t": "No",
      "s": 81.66,
      "e": 82.26
     },
     {
      "t": "emotion,",
      "s": 82.26,
      "e": 82.76
     },
     {
      "t": "no",
      "s": 82.88,
      "e": 83.06
     },
     {
      "t": "commotion",
      "s": 83.06,
      "e": 83.54
     },
     {
      "t": "I",
      "s": 83.54,
      "e": 83.84
     },
     {
      "t": "committed",
      "s": 83.84,
      "e": 84.32
     },
     {
      "t": "the",
      "s": 84.32,
      "e": 84.62
     },
     {
      "t": "crime",
      "s": 84.62,
      "e": 84.96
     },
     {
      "t": "in",
      "s": 84.96,
      "e": 85.22
     },
     {
      "t": "motion",
      "s": 85.22,
      "e": 85.7
     }
    ],
    "phrase": 1
   },
   {
    "start": 85.7,
    "end": 90.86,
    "text": "Broken all the bonds I can still taste hormones",
    "words": [
     {
      "t": "Broken",
      "s": 85.7,
      "e": 86.7
     },
     {
      "t": "all",
      "s": 86.7,
      "e": 87.08
     },
     {
      "t": "the",
      "s": 87.08,
      "e": 87.22
     },
     {
      "t": "bonds",
      "s": 87.22,
      "e": 87.96
     },
     {
      "t": "I",
      "s": 88.74,
      "e": 89.34
     },
     {
      "t": "can",
      "s": 89.34,
      "e": 89.5
     },
     {
      "t": "still",
      "s": 89.5,
      "e": 89.8
     },
     {
      "t": "taste",
      "s": 89.8,
      "e": 90.14
     },
     {
      "t": "hormones",
      "s": 90.14,
      "e": 90.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 90.86,
    "end": 93.42,
    "text": "Eee -ee -ee Go -ee Go -ee",
    "words": [
     {
      "t": "Eee",
      "s": 90.86,
      "e": 91.8
     },
     {
      "t": "-ee",
      "s": 91.8,
      "e": 91.92
     },
     {
      "t": "-ee",
      "s": 91.92,
      "e": 92.08
     },
     {
      "t": "Go",
      "s": 92.08,
      "e": 92.58
     },
     {
      "t": "-ee",
      "s": 92.58,
      "e": 92.8
     },
     {
      "t": "Go",
      "s": 92.8,
      "e": 93.18
     },
     {
      "t": "-ee",
      "s": 93.18,
      "e": 93.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 93.42,
    "end": 98.34,
    "text": "Go -go Eee -ee -ee Eee -e",
    "words": [
     {
      "t": "Go",
      "s": 93.42,
      "e": 93.76
     },
     {
      "t": "-go",
      "s": 93.76,
      "e": 94.02
     },
     {
      "t": "Eee",
      "s": 95.42,
      "e": 96.02
     },
     {
      "t": "-ee",
      "s": 96.02,
      "e": 96.62
     },
     {
      "t": "-ee",
      "s": 96.62,
      "e": 97.42
     },
     {
      "t": "Eee",
      "s": 97.42,
      "e": 97.44
     },
     {
      "t": "-e",
      "s": 97.44,
      "e": 98.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 98.34,
    "end": 104.2,
    "text": "-ee Broken Cardiaphrames Yo bitch Aye, you caught up in the gang",
    "words": [
     {
      "t": "-ee",
      "s": 98.34,
      "e": 98.34
     },
     {
      "t": "Broken",
      "s": 98.34,
      "e": 98.54
     },
     {
      "t": "Cardiaphrames",
      "s": 100.04,
      "e": 100.64
     },
     {
      "t": "Yo",
      "s": 100.64,
      "e": 101.28
     },
     {
      "t": "bitch",
      "s": 101.28,
      "e": 101.8
     },
     {
      "t": "Aye,",
      "s": 101.8,
      "e": 102.66
     },
     {
      "t": "you",
      "s": 102.74,
      "e": 102.86
     },
     {
      "t": "caught",
      "s": 102.86,
      "e": 103.24
     },
     {
      "t": "up",
      "s": 103.24,
      "e": 103.48
     },
     {
      "t": "in",
      "s": 103.48,
      "e": 103.66
     },
     {
      "t": "the",
      "s": 103.66,
      "e": 103.78
     },
     {
      "t": "gang",
      "s": 103.78,
      "e": 104.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 104.2,
    "end": 105.88,
    "text": "Hit a cot, spit wet em",
    "words": [
     {
      "t": "Hit",
      "s": 104.2,
      "e": 104.46
     },
     {
      "t": "a",
      "s": 104.46,
      "e": 104.62
     },
     {
      "t": "cot,",
      "s": 104.62,
      "e": 104.88
     },
     {
      "t": "spit",
      "s": 105.1,
      "e": 105.24
     },
     {
      "t": "wet",
      "s": 105.24,
      "e": 105.64
     },
     {
      "t": "em",
      "s": 105.64,
      "e": 105.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 105.88,
    "end": 107.66,
    "text": "Slice in dumb Got da guts",
    "words": [
     {
      "t": "Slice",
      "s": 105.88,
      "e": 106.46
     },
     {
      "t": "in",
      "s": 106.46,
      "e": 106.82
     },
     {
      "t": "dumb",
      "s": 106.82,
      "e": 107.02
     },
     {
      "t": "Got",
      "s": 107.02,
      "e": 107.22
     },
     {
      "t": "da",
      "s": 107.22,
      "e": 107.36
     },
     {
      "t": "guts",
      "s": 107.36,
      "e": 107.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 107.66,
    "end": 110.32,
    "text": "Then you ro -d up Smoking like a blind",
    "words": [
     {
      "t": "Then",
      "s": 107.66,
      "e": 107.96
     },
     {
      "t": "you",
      "s": 107.96,
      "e": 108.14
     },
     {
      "t": "ro",
      "s": 108.14,
      "e": 108.42
     },
     {
      "t": "-d",
      "s": 108.42,
      "e": 108.68
     },
     {
      "t": "up",
      "s": 108.68,
      "e": 108.86
     },
     {
      "t": "Smoking",
      "s": 108.86,
      "e": 109.28
     },
     {
      "t": "like",
      "s": 109.28,
      "e": 109.74
     },
     {
      "t": "a",
      "s": 109.74,
      "e": 109.94
     },
     {
      "t": "blind",
      "s": 109.94,
      "e": 110.32
     }
    ],
    "phrase": 1
   },
   {
    "start": 110.32,
    "end": 114.34,
    "text": "I'm broken ,龍 honeymoon I strap yo bitch off to the bitch",
    "words": [
     {
      "t": "I'm",
      "s": 110.32,
      "e": 110.54
     },
     {
      "t": "broken",
      "s": 110.54,
      "e": 110.84
     },
     {
      "t": ",龍",
      "s": 110.84,
      "e": 111.22
     },
     {
      "t": "honeymoon",
      "s": 111.22,
      "e": 111.74
     },
     {
      "t": "I",
      "s": 112.18,
      "e": 112.5
     },
     {
      "t": "strap",
      "s": 112.5,
      "e": 112.66
     },
     {
      "t": "yo",
      "s": 112.66,
      "e": 112.86
     },
     {
      "t": "bitch",
      "s": 112.86,
      "e": 113.16
     },
     {
      "t": "off",
      "s": 113.16,
      "e": 113.54
     },
     {
      "t": "to",
      "s": 113.54,
      "e": 113.88
     },
     {
      "t": "the",
      "s": 113.88,
      "e": 114.04
     },
     {
      "t": "bitch",
      "s": 114.04,
      "e": 114.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 114.34,
    "end": 118.0,
    "text": "Posting frame and I use you as you for the flames",
    "words": [
     {
      "t": "Posting",
      "s": 114.34,
      "e": 114.8
     },
     {
      "t": "frame",
      "s": 114.8,
      "e": 115.18
     },
     {
      "t": "and",
      "s": 115.18,
      "e": 115.5
     },
     {
      "t": "I",
      "s": 115.5,
      "e": 115.66
     },
     {
      "t": "use",
      "s": 115.66,
      "e": 115.92
     },
     {
      "t": "you",
      "s": 115.92,
      "e": 116.16
     },
     {
      "t": "as",
      "s": 116.16,
      "e": 116.4
     },
     {
      "t": "you",
      "s": 116.4,
      "e": 116.62
     },
     {
      "t": "for",
      "s": 116.62,
      "e": 116.94
     },
     {
      "t": "the",
      "s": 116.94,
      "e": 117.1
     },
     {
      "t": "flames",
      "s": 117.1,
      "e": 118.0
     }
    ],
    "phrase": 1
   },
   {
    "start": 123.56,
    "end": 127.88,
    "text": "Taste of flesh Taste of me Eee",
    "words": [
     {
      "t": "Taste",
      "s": 123.56,
      "e": 124.2
     },
     {
      "t": "of",
      "s": 124.2,
      "e": 124.34
     },
     {
      "t": "flesh",
      "s": 124.34,
      "e": 124.74
     },
     {
      "t": "Taste",
      "s": 125.88,
      "e": 126.52
     },
     {
      "t": "of",
      "s": 126.52,
      "e": 126.7
     },
     {
      "t": "me",
      "s": 126.7,
      "e": 127.0
     },
     {
      "t": "Eee",
      "s": 127.56,
      "e": 127.88
     }
    ],
    "phrase": 2
   },
   {
    "start": 127.88,
    "end": 132.08,
    "text": "back And thus we see the cannibal in his natural habitat",
    "words": [
     {
      "t": "back",
      "s": 127.88,
      "e": 128.12
     },
     {
      "t": "And",
      "s": 128.86,
      "e": 129.5
     },
     {
      "t": "thus",
      "s": 129.5,
      "e": 129.74
     },
     {
      "t": "we",
      "s": 129.74,
      "e": 129.92
     },
     {
      "t": "see",
      "s": 129.92,
      "e": 130.08
     },
     {
      "t": "the",
      "s": 130.08,
      "e": 130.22
     },
     {
      "t": "cannibal",
      "s": 130.22,
      "e": 130.7
     },
     {
      "t": "in",
      "s": 130.7,
      "e": 130.86
     },
     {
      "t": "his",
      "s": 130.86,
      "e": 131.0
     },
     {
      "t": "natural",
      "s": 131.0,
      "e": 131.42
     },
     {
      "t": "habitat",
      "s": 131.42,
      "e": 132.08
     }
    ],
    "phrase": 2
   },
   {
    "start": 132.6,
    "end": 137.52,
    "text": "Truly a hideous But fascinating sight to see",
    "words": [
     {
      "t": "Truly",
      "s": 132.6,
      "e": 133.34
     },
     {
      "t": "a",
      "s": 133.34,
      "e": 133.58
     },
     {
      "t": "hideous",
      "s": 133.58,
      "e": 134.2
     },
     {
      "t": "But",
      "s": 135.0,
      "e": 135.64
     },
     {
      "t": "fascinating",
      "s": 135.64,
      "e": 136.18
     },
     {
      "t": "sight",
      "s": 136.18,
      "e": 136.78
     },
     {
      "t": "to",
      "s": 136.78,
      "e": 137.06
     },
     {
      "t": "see",
      "s": 137.06,
      "e": 137.52
     }
    ],
    "phrase": 2
   },
   {
    "start": 138.18,
    "end": 143.78,
    "text": "And still Despite their grotesque and ruinous habit",
    "words": [
     {
      "t": "And",
      "s": 138.18,
      "e": 138.66
     },
     {
      "t": "still",
      "s": 138.66,
      "e": 139.08
     },
     {
      "t": "Despite",
      "s": 140.52,
      "e": 141.44
     },
     {
      "t": "their",
      "s": 141.44,
      "e": 141.76
     },
     {
      "t": "grotesque",
      "s": 141.76,
      "e": 142.64
     },
     {
      "t": "and",
      "s": 142.64,
      "e": 142.78
     },
     {
      "t": "ruinous",
      "s": 142.78,
      "e": 143.32
     },
     {
      "t": "habit",
      "s": 143.32,
      "e": 143.78
     }
    ],
    "phrase": 2
   },
   {
    "start": 146.14,
    "end": 150.24,
    "text": "They still manage to keep their environment perfectly clean",
    "words": [
     {
      "t": "They",
      "s": 146.14,
      "e": 146.6
     },
     {
      "t": "still",
      "s": 146.6,
      "e": 146.92
     },
     {
      "t": "manage",
      "s": 146.92,
      "e": 147.34
     },
     {
      "t": "to",
      "s": 147.34,
      "e": 147.62
     },
     {
      "t": "keep",
      "s": 147.62,
      "e": 147.82
     },
     {
      "t": "their",
      "s": 147.82,
      "e": 148.1
     },
     {
      "t": "environment",
      "s": 148.1,
      "e": 148.76
     },
     {
      "t": "perfectly",
      "s": 148.76,
      "e": 149.48
     },
     {
      "t": "clean",
      "s": 149.48,
      "e": 150.24
     }
    ],
    "phrase": 3
   },
   {
    "start": 151.9,
    "end": 157.2,
    "text": "All that remains is a small halo of burnt matter",
    "words": [
     {
      "t": "All",
      "s": 151.9,
      "e": 152.82
     },
     {
      "t": "that",
      "s": 152.82,
      "e": 153.06
     },
     {
      "t": "remains",
      "s": 153.06,
      "e": 153.64
     },
     {
      "t": "is",
      "s": 153.64,
      "e": 154.12
     },
     {
      "t": "a",
      "s": 154.12,
      "e": 154.32
     },
     {
      "t": "small",
      "s": 154.32,
      "e": 154.82
     },
     {
      "t": "halo",
      "s": 154.82,
      "e": 155.68
     },
     {
      "t": "of",
      "s": 155.68,
      "e": 156.0
     },
     {
      "t": "burnt",
      "s": 156.0,
      "e": 156.44
     },
     {
      "t": "matter",
      "s": 156.44,
      "e": 157.2
     }
    ],
    "phrase": 4
   },
   {
    "start": 158.32,
    "end": 162.96,
    "text": "And the Grand were once stood their targeted meal",
    "words": [
     {
      "t": "And",
      "s": 158.32,
      "e": 158.98
     },
     {
      "t": "the",
      "s": 158.98,
      "e": 159.14
     },
     {
      "t": "Grand",
      "s": 159.14,
      "e": 159.58
     },
     {
      "t": "were",
      "s": 159.58,
      "e": 160.04
     },
     {
      "t": "once",
      "s": 160.04,
      "e": 160.52
     },
     {
      "t": "stood",
      "s": 160.52,
      "e": 161.08
     },
     {
      "t": "their",
      "s": 161.08,
      "e": 161.4
     },
     {
      "t": "targeted",
      "s": 161.4,
      "e": 162.28
     },
     {
      "t": "meal",
      "s": 162.28,
      "e": 162.96
     }
    ],
    "phrase": 4
   },
   {
    "start": 165.86,
    "end": 168.04,
    "text": "You wouldn't download a car",
    "words": [
     {
      "t": "You",
      "s": 165.86,
      "e": 166.78
     },
     {
      "t": "wouldn't",
      "s": 166.78,
      "e": 167.04
     },
     {
      "t": "download",
      "s": 167.04,
      "e": 167.44
     },
     {
      "t": "a",
      "s": 167.44,
      "e": 167.76
     },
     {
      "t": "car",
      "s": 167.76,
      "e": 168.04
     }
    ],
    "phrase": 5
   },
   {
    "start": 170.32,
    "end": 172.36,
    "text": "You wouldn't download a gun",
    "words": [
     {
      "t": "You",
      "s": 170.32,
      "e": 170.76
     },
     {
      "t": "wouldn't",
      "s": 170.76,
      "e": 171.08
     },
     {
      "t": "download",
      "s": 171.08,
      "e": 171.56
     },
     {
      "t": "a",
      "s": 171.56,
      "e": 171.88
     },
     {
      "t": "gun",
      "s": 171.88,
      "e": 172.36
     }
    ],
    "phrase": 6
   },
   {
    "start": 174.26,
    "end": 175.96,
    "text": "Would you download Kuro?",
    "words": [
     {
      "t": "Would",
      "s": 174.26,
      "e": 174.72
     },
     {
      "t": "you",
      "s": 174.72,
      "e": 174.88
     },
     {
      "t": "download",
      "s": 174.88,
      "e": 175.28
     },
     {
      "t": "Kuro?",
      "s": 175.28,
      "e": 175.96
     }
    ],
    "phrase": 7
   }
  ]
 },
 {
  "id": "a260e943-f763-4001-9da7-0e24c6ed2b92",
  "title": "come with the one last caress",
  "youtubeId": null,
  "playlist": null,
  "duration": 149.453,
  "lines": [
   {
    "start": 0.0,
    "end": 8.56,
    "text": "Oh my me, I'm so dumb, right? Like I keep losing track of what's come undone. What is to be spun?",
    "words": [
     {
      "t": "Oh",
      "s": 0.0,
      "e": 0.52
     },
     {
      "t": "my",
      "s": 0.52,
      "e": 1.28
     },
     {
      "t": "me,",
      "s": 1.28,
      "e": 2.06
     },
     {
      "t": "I'm",
      "s": 2.24,
      "e": 2.56
     },
     {
      "t": "so",
      "s": 2.56,
      "e": 3.06
     },
     {
      "t": "dumb,",
      "s": 3.06,
      "e": 3.38
     },
     {
      "t": "right?",
      "s": 3.38,
      "e": 3.9
     },
     {
      "t": "Like",
      "s": 4.08,
      "e": 4.2
     },
     {
      "t": "I",
      "s": 4.2,
      "e": 4.38
     },
     {
      "t": "keep",
      "s": 4.38,
      "e": 4.66
     },
     {
      "t": "losing",
      "s": 4.66,
      "e": 5.1
     },
     {
      "t": "track",
      "s": 5.1,
      "e": 5.56
     },
     {
      "t": "of",
      "s": 5.56,
      "e": 5.82
     },
     {
      "t": "what's",
      "s": 5.82,
      "e": 6.14
     },
     {
      "t": "come",
      "s": 6.14,
      "e": 6.46
     },
     {
      "t": "undone.",
      "s": 6.46,
      "e": 6.9
     },
     {
      "t": "What",
      "s": 7.08,
      "e": 7.3
     },
     {
      "t": "is",
      "s": 7.3,
      "e": 7.8
     },
     {
      "t": "to",
      "s": 7.8,
      "e": 8.02
     },
     {
      "t": "be",
      "s": 8.02,
      "e": 8.2
     },
     {
      "t": "spun?",
      "s": 8.2,
      "e": 8.56
     }
    ],
    "phrase": 0
   },
   {
    "start": 9.44,
    "end": 17.96,
    "text": "The tales that I weave, something from loom it comes, right? Oh no, not quite right. It's not a mighty",
    "words": [
     {
      "t": "The",
      "s": 9.44,
      "e": 9.94
     },
     {
      "t": "tales",
      "s": 9.94,
      "e": 10.36
     },
     {
      "t": "that",
      "s": 10.36,
      "e": 10.68
     },
     {
      "t": "I",
      "s": 10.68,
      "e": 10.84
     },
     {
      "t": "weave,",
      "s": 10.84,
      "e": 11.16
     },
     {
      "t": "something",
      "s": 11.38,
      "e": 11.68
     },
     {
      "t": "from",
      "s": 11.68,
      "e": 12.14
     },
     {
      "t": "loom",
      "s": 12.14,
      "e": 12.76
     },
     {
      "t": "it",
      "s": 12.76,
      "e": 12.94
     },
     {
      "t": "comes,",
      "s": 12.94,
      "e": 13.44
     },
     {
      "t": "right?",
      "s": 13.64,
      "e": 13.98
     },
     {
      "t": "Oh",
      "s": 14.22,
      "e": 14.46
     },
     {
      "t": "no,",
      "s": 14.46,
      "e": 14.76
     },
     {
      "t": "not",
      "s": 14.94,
      "e": 15.22
     },
     {
      "t": "quite",
      "s": 15.22,
      "e": 15.72
     },
     {
      "t": "right.",
      "s": 15.72,
      "e": 16.02
     },
     {
      "t": "It's",
      "s": 16.2,
      "e": 16.44
     },
     {
      "t": "not",
      "s": 16.44,
      "e": 16.66
     },
     {
      "t": "a",
      "s": 16.66,
      "e": 17.5
     },
     {
      "t": "mighty",
      "s": 17.5,
      "e": 17.96
     }
    ],
    "phrase": 0
   },
   {
    "start": 17.96,
    "end": 22.7,
    "text": "recollection you got there of the events that have passed within the last night, right?",
    "words": [
     {
      "t": "recollection",
      "s": 17.96,
      "e": 19.12
     },
     {
      "t": "you",
      "s": 19.12,
      "e": 19.46
     },
     {
      "t": "got",
      "s": 19.46,
      "e": 19.62
     },
     {
      "t": "there",
      "s": 19.62,
      "e": 19.96
     },
     {
      "t": "of",
      "s": 19.96,
      "e": 20.14
     },
     {
      "t": "the",
      "s": 20.14,
      "e": 20.3
     },
     {
      "t": "events",
      "s": 20.3,
      "e": 20.6
     },
     {
      "t": "that",
      "s": 20.6,
      "e": 20.84
     },
     {
      "t": "have",
      "s": 20.84,
      "e": 20.96
     },
     {
      "t": "passed",
      "s": 20.96,
      "e": 21.24
     },
     {
      "t": "within",
      "s": 21.24,
      "e": 21.54
     },
     {
      "t": "the",
      "s": 21.54,
      "e": 21.7
     },
     {
      "t": "last",
      "s": 21.7,
      "e": 22.02
     },
     {
      "t": "night,",
      "s": 22.02,
      "e": 22.36
     },
     {
      "t": "right?",
      "s": 22.36,
      "e": 22.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 23.08,
    "end": 29.84,
    "text": "You don't even know. Leave the lid on the kettle. Watch the shit blow.",
    "words": [
     {
      "t": "You",
      "s": 23.08,
      "e": 23.22
     },
     {
      "t": "don't",
      "s": 23.22,
      "e": 23.96
     },
     {
      "t": "even",
      "s": 23.96,
      "e": 24.2
     },
     {
      "t": "know.",
      "s": 24.2,
      "e": 24.82
     },
     {
      "t": "Leave",
      "s": 25.64,
      "e": 26.28
     },
     {
      "t": "the",
      "s": 26.28,
      "e": 26.78
     },
     {
      "t": "lid",
      "s": 26.78,
      "e": 27.2
     },
     {
      "t": "on",
      "s": 27.2,
      "e": 27.54
     },
     {
      "t": "the",
      "s": 27.54,
      "e": 27.72
     },
     {
      "t": "kettle.",
      "s": 27.72,
      "e": 28.16
     },
     {
      "t": "Watch",
      "s": 28.28,
      "e": 28.78
     },
     {
      "t": "the",
      "s": 28.78,
      "e": 29.06
     },
     {
      "t": "shit",
      "s": 29.06,
      "e": 29.38
     },
     {
      "t": "blow.",
      "s": 29.38,
      "e": 29.84
     }
    ],
    "phrase": 0
   },
   {
    "start": 30.16,
    "end": 31.8,
    "text": "There you go. Don't you fucking?",
    "words": [
     {
      "t": "There",
      "s": 30.16,
      "e": 30.46
     },
     {
      "t": "you",
      "s": 30.46,
      "e": 30.62
     },
     {
      "t": "go.",
      "s": 30.62,
      "e": 30.92
     },
     {
      "t": "Don't",
      "s": 31.0,
      "e": 31.34
     },
     {
      "t": "you",
      "s": 31.34,
      "e": 31.46
     },
     {
      "t": "fucking?",
      "s": 31.46,
      "e": 31.8
     }
    ],
    "phrase": 0
   },
   {
    "start": 32.66,
    "end": 39.98,
    "text": "So you show up late for the fucking performance and then you go on stage and you're the worst and",
    "words": [
     {
      "t": "So",
      "s": 32.66,
      "e": 33.3
     },
     {
      "t": "you",
      "s": 33.3,
      "e": 33.8
     },
     {
      "t": "show",
      "s": 33.8,
      "e": 34.28
     },
     {
      "t": "up",
      "s": 34.28,
      "e": 34.56
     },
     {
      "t": "late",
      "s": 34.56,
      "e": 34.92
     },
     {
      "t": "for",
      "s": 34.92,
      "e": 35.4
     },
     {
      "t": "the",
      "s": 35.4,
      "e": 35.72
     },
     {
      "t": "fucking",
      "s": 35.72,
      "e": 36.08
     },
     {
      "t": "performance",
      "s": 36.08,
      "e": 36.92
     },
     {
      "t": "and",
      "s": 36.92,
      "e": 37.2
     },
     {
      "t": "then",
      "s": 37.2,
      "e": 37.34
     },
     {
      "t": "you",
      "s": 37.34,
      "e": 37.5
     },
     {
      "t": "go",
      "s": 37.5,
      "e": 37.7
     },
     {
      "t": "on",
      "s": 37.7,
      "e": 37.96
     },
     {
      "t": "stage",
      "s": 37.96,
      "e": 38.34
     },
     {
      "t": "and",
      "s": 38.34,
      "e": 38.8
     },
     {
      "t": "you're",
      "s": 38.8,
      "e": 39.04
     },
     {
      "t": "the",
      "s": 39.04,
      "e": 39.2
     },
     {
      "t": "worst",
      "s": 39.2,
      "e": 39.64
     },
     {
      "t": "and",
      "s": 39.64,
      "e": 39.98
     }
    ],
    "phrase": 0
   },
   {
    "start": 39.98,
    "end": 45.84,
    "text": "you know it. But even in your worst, there is some value. Failing you forward, but what do you",
    "words": [
     {
      "t": "you",
      "s": 39.98,
      "e": 40.12
     },
     {
      "t": "know",
      "s": 40.12,
      "e": 40.44
     },
     {
      "t": "it.",
      "s": 40.44,
      "e": 40.66
     },
     {
      "t": "But",
      "s": 40.76,
      "e": 40.9
     },
     {
      "t": "even",
      "s": 40.9,
      "e": 41.24
     },
     {
      "t": "in",
      "s": 41.24,
      "e": 41.52
     },
     {
      "t": "your",
      "s": 41.52,
      "e": 41.68
     },
     {
      "t": "worst,",
      "s": 41.68,
      "e": 42.12
     },
     {
      "t": "there",
      "s": 42.26,
      "e": 42.42
     },
     {
      "t": "is",
      "s": 42.42,
      "e": 42.6
     },
     {
      "t": "some",
      "s": 42.6,
      "e": 42.82
     },
     {
      "t": "value.",
      "s": 42.82,
      "e": 43.4
     },
     {
      "t": "Failing",
      "s": 43.66,
      "e": 44.04
     },
     {
      "t": "you",
      "s": 44.04,
      "e": 44.28
     },
     {
      "t": "forward,",
      "s": 44.28,
      "e": 44.8
     },
     {
      "t": "but",
      "s": 44.82,
      "e": 45.2
     },
     {
      "t": "what",
      "s": 45.2,
      "e": 45.5
     },
     {
      "t": "do",
      "s": 45.5,
      "e": 45.7
     },
     {
      "t": "you",
      "s": 45.7,
      "e": 45.84
     }
    ],
    "phrase": 0
   },
   {
    "start": 45.84,
    "end": 53.08,
    "text": "propose is found within you? What is new? What do you contribute beyond just the bullshit you",
    "words": [
     {
      "t": "propose",
      "s": 45.84,
      "e": 46.3
     },
     {
      "t": "is",
      "s": 46.3,
      "e": 46.7
     },
     {
      "t": "found",
      "s": 46.7,
      "e": 47.12
     },
     {
      "t": "within",
      "s": 47.12,
      "e": 47.56
     },
     {
      "t": "you?",
      "s": 47.56,
      "e": 48.18
     },
     {
      "t": "What",
      "s": 48.36,
      "e": 48.4
     },
     {
      "t": "is",
      "s": 48.4,
      "e": 48.68
     },
     {
      "t": "new?",
      "s": 48.68,
      "e": 49.04
     },
     {
      "t": "What",
      "s": 49.36,
      "e": 49.5
     },
     {
      "t": "do",
      "s": 49.5,
      "e": 49.74
     },
     {
      "t": "you",
      "s": 49.74,
      "e": 49.94
     },
     {
      "t": "contribute",
      "s": 49.94,
      "e": 50.64
     },
     {
      "t": "beyond",
      "s": 50.64,
      "e": 51.28
     },
     {
      "t": "just",
      "s": 51.28,
      "e": 51.76
     },
     {
      "t": "the",
      "s": 51.76,
      "e": 52.04
     },
     {
      "t": "bullshit",
      "s": 52.04,
      "e": 52.6
     },
     {
      "t": "you",
      "s": 52.6,
      "e": 53.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 53.08,
    "end": 61.0,
    "text": "presume to express? Uh, uh, uh, uh, jazz hands motherfucker. Uh, uh, jazz hands motherfucker,",
    "words": [
     {
      "t": "presume",
      "s": 53.08,
      "e": 53.74
     },
     {
      "t": "to",
      "s": 53.74,
      "e": 54.18
     },
     {
      "t": "express?",
      "s": 54.18,
      "e": 55.18
     },
     {
      "t": "Uh,",
      "s": 55.62,
      "e": 55.82
     },
     {
      "t": "uh,",
      "s": 55.98,
      "e": 56.3
     },
     {
      "t": "uh,",
      "s": 56.34,
      "e": 57.04
     },
     {
      "t": "uh,",
      "s": 57.04,
      "e": 57.22
     },
     {
      "t": "jazz",
      "s": 57.22,
      "e": 57.52
     },
     {
      "t": "hands",
      "s": 57.52,
      "e": 58.0
     },
     {
      "t": "motherfucker.",
      "s": 58.0,
      "e": 58.44
     },
     {
      "t": "Uh,",
      "s": 59.04,
      "e": 59.28
     },
     {
      "t": "uh,",
      "s": 59.4,
      "e": 59.72
     },
     {
      "t": "jazz",
      "s": 59.8,
      "e": 60.06
     },
     {
      "t": "hands",
      "s": 60.06,
      "e": 60.56
     },
     {
      "t": "motherfucker,",
      "s": 60.56,
      "e": 61.0
     }
    ],
    "phrase": 0
   },
   {
    "start": 61.48,
    "end": 68.52,
    "text": "jazz hands motherfucker. Now why do you want to be my opponent? Don't you see you're just a component?",
    "words": [
     {
      "t": "jazz",
      "s": 61.48,
      "e": 61.78
     },
     {
      "t": "hands",
      "s": 61.78,
      "e": 62.28
     },
     {
      "t": "motherfucker.",
      "s": 62.28,
      "e": 63.0
     },
     {
      "t": "Now",
      "s": 63.72,
      "e": 64.0
     },
     {
      "t": "why",
      "s": 64.0,
      "e": 64.24
     },
     {
      "t": "do",
      "s": 64.24,
      "e": 64.34
     },
     {
      "t": "you",
      "s": 64.34,
      "e": 64.5
     },
     {
      "t": "want",
      "s": 64.5,
      "e": 64.76
     },
     {
      "t": "to",
      "s": 64.76,
      "e": 64.9
     },
     {
      "t": "be",
      "s": 64.9,
      "e": 65.12
     },
     {
      "t": "my",
      "s": 65.12,
      "e": 65.32
     },
     {
      "t": "opponent?",
      "s": 65.32,
      "e": 65.96
     },
     {
      "t": "Don't",
      "s": 66.52,
      "e": 66.92
     },
     {
      "t": "you",
      "s": 66.92,
      "e": 67.04
     },
     {
      "t": "see",
      "s": 67.04,
      "e": 67.26
     },
     {
      "t": "you're",
      "s": 67.26,
      "e": 67.48
     },
     {
      "t": "just",
      "s": 67.48,
      "e": 67.76
     },
     {
      "t": "a",
      "s": 67.76,
      "e": 67.94
     },
     {
      "t": "component?",
      "s": 67.94,
      "e": 68.52
     }
    ],
    "phrase": 0
   },
   {
    "start": 69.14,
    "end": 78.2,
    "text": "You don't realize the majesty of everything together and how one might own it. Uh, just here I am,",
    "words": [
     {
      "t": "You",
      "s": 69.14,
      "e": 69.82
     },
     {
      "t": "don't",
      "s": 69.82,
      "e": 70.22
     },
     {
      "t": "realize",
      "s": 70.22,
      "e": 70.82
     },
     {
      "t": "the",
      "s": 70.82,
      "e": 71.44
     },
     {
      "t": "majesty",
      "s": 71.44,
      "e": 72.3
     },
     {
      "t": "of",
      "s": 72.3,
      "e": 72.74
     },
     {
      "t": "everything",
      "s": 72.74,
      "e": 73.14
     },
     {
      "t": "together",
      "s": 73.14,
      "e": 73.98
     },
     {
      "t": "and",
      "s": 73.98,
      "e": 74.28
     },
     {
      "t": "how",
      "s": 74.28,
      "e": 74.58
     },
     {
      "t": "one",
      "s": 74.58,
      "e": 74.86
     },
     {
      "t": "might",
      "s": 74.86,
      "e": 75.1
     },
     {
      "t": "own",
      "s": 75.1,
      "e": 75.46
     },
     {
      "t": "it.",
      "s": 75.46,
      "e": 75.68
     },
     {
      "t": "Uh,",
      "s": 75.96,
      "e": 76.34
     },
     {
      "t": "just",
      "s": 76.44,
      "e": 76.82
     },
     {
      "t": "here",
      "s": 76.82,
      "e": 77.36
     },
     {
      "t": "I",
      "s": 77.36,
      "e": 77.76
     },
     {
      "t": "am,",
      "s": 77.76,
      "e": 78.2
     }
    ],
    "phrase": 0
   },
   {
    "start": 78.2,
    "end": 84.92,
    "text": "blocked in lockstep with the forever enthroned with. No, no, no, I'm not enthroned with any",
    "words": [
     {
      "t": "blocked",
      "s": 78.2,
      "e": 79.02
     },
     {
      "t": "in",
      "s": 79.02,
      "e": 79.34
     },
     {
      "t": "lockstep",
      "s": 79.34,
      "e": 80.12
     },
     {
      "t": "with",
      "s": 80.12,
      "e": 80.54
     },
     {
      "t": "the",
      "s": 80.54,
      "e": 80.74
     },
     {
      "t": "forever",
      "s": 80.74,
      "e": 81.16
     },
     {
      "t": "enthroned",
      "s": 81.16,
      "e": 82.0
     },
     {
      "t": "with.",
      "s": 82.0,
      "e": 82.28
     },
     {
      "t": "No,",
      "s": 82.56,
      "e": 82.66
     },
     {
      "t": "no,",
      "s": 82.76,
      "e": 82.88
     },
     {
      "t": "no,",
      "s": 82.96,
      "e": 83.1
     },
     {
      "t": "I'm",
      "s": 83.18,
      "e": 83.3
     },
     {
      "t": "not",
      "s": 83.3,
      "e": 83.5
     },
     {
      "t": "enthroned",
      "s": 83.5,
      "e": 84.2
     },
     {
      "t": "with",
      "s": 84.2,
      "e": 84.54
     },
     {
      "t": "any",
      "s": 84.54,
      "e": 84.92
     }
    ],
    "phrase": 0
   },
   {
    "start": 84.92,
    "end": 92.12,
    "text": "regal aspirations to be found, you know? Uh, you know what I'm saying? That pointy ass",
    "words": [
     {
      "t": "regal",
      "s": 84.92,
      "e": 85.74
     },
     {
      "t": "aspirations",
      "s": 85.74,
      "e": 86.5
     },
     {
      "t": "to",
      "s": 86.5,
      "e": 86.92
     },
     {
      "t": "be",
      "s": 86.92,
      "e": 87.1
     },
     {
      "t": "found,",
      "s": 87.1,
      "e": 87.62
     },
     {
      "t": "you",
      "s": 87.8,
      "e": 88.08
     },
     {
      "t": "know?",
      "s": 88.08,
      "e": 88.5
     },
     {
      "t": "Uh,",
      "s": 88.86,
      "e": 89.2
     },
     {
      "t": "you",
      "s": 89.56,
      "e": 89.78
     },
     {
      "t": "know",
      "s": 89.78,
      "e": 89.98
     },
     {
      "t": "what",
      "s": 89.98,
      "e": 90.16
     },
     {
      "t": "I'm",
      "s": 90.16,
      "e": 90.3
     },
     {
      "t": "saying?",
      "s": 90.3,
      "e": 90.66
     },
     {
      "t": "That",
      "s": 91.16,
      "e": 91.4
     },
     {
      "t": "pointy",
      "s": 91.4,
      "e": 91.88
     },
     {
      "t": "ass",
      "s": 91.88,
      "e": 92.12
     }
    ],
    "phrase": 0
   },
   {
    "start": 92.12,
    "end": 100.06,
    "text": "hat got me fucking redirected towards another station, fam. Uh, well how the hell do I do",
    "words": [
     {
      "t": "hat",
      "s": 92.12,
      "e": 92.48
     },
     {
      "t": "got",
      "s": 92.48,
      "e": 92.78
     },
     {
      "t": "me",
      "s": 92.78,
      "e": 92.98
     },
     {
      "t": "fucking",
      "s": 92.98,
      "e": 93.34
     },
     {
      "t": "redirected",
      "s": 93.34,
      "e": 94.22
     },
     {
      "t": "towards",
      "s": 94.22,
      "e": 94.44
     },
     {
      "t": "another",
      "s": 94.44,
      "e": 94.8
     },
     {
      "t": "station,",
      "s": 94.8,
      "e": 95.48
     },
     {
      "t": "fam.",
      "s": 95.78,
      "e": 96.3
     },
     {
      "t": "Uh,",
      "s": 97.54,
      "e": 98.14
     },
     {
      "t": "well",
      "s": 98.4,
      "e": 98.64
     },
     {
      "t": "how",
      "s": 98.64,
      "e": 98.96
     },
     {
      "t": "the",
      "s": 98.96,
      "e": 99.12
     },
     {
      "t": "hell",
      "s": 99.12,
      "e": 99.44
     },
     {
      "t": "do",
      "s": 99.44,
      "e": 99.64
     },
     {
      "t": "I",
      "s": 99.64,
      "e": 99.84
     },
     {
      "t": "do",
      "s": 99.84,
      "e": 100.06
     }
    ],
    "phrase": 0
   },
   {
    "start": 100.06,
    "end": 107.52,
    "text": "the damn? Like a water. A gate for water? No water gate, no Nixon scandal. I'm not a crook,",
    "words": [
     {
      "t": "the",
      "s": 100.06,
      "e": 100.24
     },
     {
      "t": "damn?",
      "s": 100.24,
      "e": 100.74
     },
     {
      "t": "Like",
      "s": 101.54,
      "e": 102.14
     },
     {
      "t": "a",
      "s": 102.14,
      "e": 102.6
     },
     {
      "t": "water.",
      "s": 102.6,
      "e": 102.98
     },
     {
      "t": "A",
      "s": 103.4,
      "e": 103.58
     },
     {
      "t": "gate",
      "s": 103.58,
      "e": 103.88
     },
     {
      "t": "for",
      "s": 103.88,
      "e": 104.12
     },
     {
      "t": "water?",
      "s": 104.12,
      "e": 104.42
     },
     {
      "t": "No",
      "s": 104.72,
      "e": 104.94
     },
     {
      "t": "water",
      "s": 104.94,
      "e": 105.16
     },
     {
      "t": "gate,",
      "s": 105.16,
      "e": 105.46
     },
     {
      "t": "no",
      "s": 105.62,
      "e": 105.76
     },
     {
      "t": "Nixon",
      "s": 105.76,
      "e": 106.08
     },
     {
      "t": "scandal.",
      "s": 106.08,
      "e": 106.52
     },
     {
      "t": "I'm",
      "s": 106.68,
      "e": 106.88
     },
     {
      "t": "not",
      "s": 106.88,
      "e": 107.04
     },
     {
      "t": "a",
      "s": 107.04,
      "e": 107.22
     },
     {
      "t": "crook,",
      "s": 107.22,
      "e": 107.52
     }
    ],
    "phrase": 0
   },
   {
    "start": 107.52,
    "end": 112.94,
    "text": "that's just great. Well I'm not a crook either, I'm just someone who's purely cooked, it seems,",
    "words": [
     {
      "t": "that's",
      "s": 107.52,
      "e": 107.78
     },
     {
      "t": "just",
      "s": 107.78,
      "e": 107.92
     },
     {
      "t": "great.",
      "s": 107.92,
      "e": 108.3
     },
     {
      "t": "Well",
      "s": 108.64,
      "e": 108.74
     },
     {
      "t": "I'm",
      "s": 108.74,
      "e": 109.12
     },
     {
      "t": "not",
      "s": 109.12,
      "e": 109.32
     },
     {
      "t": "a",
      "s": 109.32,
      "e": 109.48
     },
     {
      "t": "crook",
      "s": 109.48,
      "e": 109.68
     },
     {
      "t": "either,",
      "s": 109.68,
      "e": 109.96
     },
     {
      "t": "I'm",
      "s": 110.16,
      "e": 110.28
     },
     {
      "t": "just",
      "s": 110.28,
      "e": 110.48
     },
     {
      "t": "someone",
      "s": 110.48,
      "e": 110.9
     },
     {
      "t": "who's",
      "s": 110.9,
      "e": 111.26
     },
     {
      "t": "purely",
      "s": 111.26,
      "e": 111.62
     },
     {
      "t": "cooked,",
      "s": 111.62,
      "e": 112.24
     },
     {
      "t": "it",
      "s": 112.52,
      "e": 112.52
     },
     {
      "t": "seems,",
      "s": 112.52,
      "e": 112.94
     }
    ],
    "phrase": 0
   },
   {
    "start": 113.08,
    "end": 121.04,
    "text": "with the fever and predilection for something to drag forward towards at least a bigger erection.",
    "words": [
     {
      "t": "with",
      "s": 113.08,
      "e": 113.22
     },
     {
      "t": "the",
      "s": 113.22,
      "e": 113.4
     },
     {
      "t": "fever",
      "s": 113.4,
      "e": 113.86
     },
     {
      "t": "and",
      "s": 113.86,
      "e": 114.16
     },
     {
      "t": "predilection",
      "s": 114.16,
      "e": 114.94
     },
     {
      "t": "for",
      "s": 114.94,
      "e": 115.64
     },
     {
      "t": "something",
      "s": 115.64,
      "e": 116.04
     },
     {
      "t": "to",
      "s": 116.04,
      "e": 116.26
     },
     {
      "t": "drag",
      "s": 116.26,
      "e": 116.48
     },
     {
      "t": "forward",
      "s": 116.48,
      "e": 117.08
     },
     {
      "t": "towards",
      "s": 117.08,
      "e": 117.98
     },
     {
      "t": "at",
      "s": 117.98,
      "e": 118.48
     },
     {
      "t": "least",
      "s": 118.48,
      "e": 119.18
     },
     {
      "t": "a",
      "s": 119.18,
      "e": 119.64
     },
     {
      "t": "bigger",
      "s": 119.64,
      "e": 120.3
     },
     {
      "t": "erection.",
      "s": 120.3,
      "e": 121.04
     }
    ],
    "phrase": 0
   },
   {
    "start": 121.4,
    "end": 128.32,
    "text": "See, now you see the complexities of all the things under dissection, whether it be the",
    "words": [
     {
      "t": "See,",
      "s": 121.4,
      "e": 121.76
     },
     {
      "t": "now",
      "s": 121.96,
      "e": 122.16
     },
     {
      "t": "you",
      "s": 122.16,
      "e": 122.38
     },
     {
      "t": "see",
      "s": 122.38,
      "e": 122.68
     },
     {
      "t": "the",
      "s": 122.68,
      "e": 123.2
     },
     {
      "t": "complexities",
      "s": 123.2,
      "e": 123.8
     },
     {
      "t": "of",
      "s": 123.8,
      "e": 124.32
     },
     {
      "t": "all",
      "s": 124.32,
      "e": 124.68
     },
     {
      "t": "the",
      "s": 124.68,
      "e": 124.88
     },
     {
      "t": "things",
      "s": 124.88,
      "e": 125.18
     },
     {
      "t": "under",
      "s": 125.18,
      "e": 125.64
     },
     {
      "t": "dissection,",
      "s": 125.64,
      "e": 126.54
     },
     {
      "t": "whether",
      "s": 126.94,
      "e": 127.36
     },
     {
      "t": "it",
      "s": 127.36,
      "e": 127.62
     },
     {
      "t": "be",
      "s": 127.62,
      "e": 127.86
     },
     {
      "t": "the",
      "s": 127.86,
      "e": 128.32
     }
    ],
    "phrase": 0
   },
   {
    "start": 128.32,
    "end": 138.68,
    "text": "midsection, a truly vivisection impressed. But come, sweet baby, with one last caress.",
    "words": [
     {
      "t": "midsection,",
      "s": 128.32,
      "e": 129.58
     },
     {
      "t": "a",
      "s": 129.88,
      "e": 130.04
     },
     {
      "t": "truly",
      "s": 130.04,
      "e": 130.48
     },
     {
      "t": "vivisection",
      "s": 130.48,
      "e": 131.74
     },
     {
      "t": "impressed.",
      "s": 131.74,
      "e": 132.8
     },
     {
      "t": "But",
      "s": 133.46,
      "e": 134.42
     },
     {
      "t": "come,",
      "s": 134.42,
      "e": 135.0
     },
     {
      "t": "sweet",
      "s": 135.32,
      "e": 135.32
     },
     {
      "t": "baby,",
      "s": 135.32,
      "e": 135.66
     },
     {
      "t": "with",
      "s": 135.84,
      "e": 136.04
     },
     {
      "t": "one",
      "s": 136.04,
      "e": 136.52
     },
     {
      "t": "last",
      "s": 136.52,
      "e": 137.42
     },
     {
      "t": "caress.",
      "s": 137.42,
      "e": 138.68
     }
    ],
    "phrase": 0
   }
  ]
 },
 {
  "id": "031d158e-d9e4-4057-a130-ed8d9f716fc5",
  "title": "grassrootsier",
  "youtubeId": "s1-iubVRs9c",
  "playlist": "deffo",
  "duration": 193.494,
  "lines": [
   {
    "start": 0.0,
    "end": 28.1,
    "text": "... grassroots campaign down -home wonder environmental hazard modest folk one -eye town blink and you miss luminescent souls banjo and tobackey -pipe",
    "words": [
     {
      "t": "...",
      "s": 0.0,
      "e": 0.96
     },
     {
      "t": "grassroots",
      "s": 0.96,
      "e": 3.38
     },
     {
      "t": "campaign",
      "s": 3.38,
      "e": 4.14
     },
     {
      "t": "down",
      "s": 4.14,
      "e": 6.98
     },
     {
      "t": "-home",
      "s": 6.98,
      "e": 7.44
     },
     {
      "t": "wonder",
      "s": 7.44,
      "e": 8.02
     },
     {
      "t": "environmental",
      "s": 8.02,
      "e": 10.66
     },
     {
      "t": "hazard",
      "s": 10.66,
      "e": 11.84
     },
     {
      "t": "modest",
      "s": 11.84,
      "e": 13.92
     },
     {
      "t": "folk",
      "s": 13.92,
      "e": 14.9
     },
     {
      "t": "one",
      "s": 14.9,
      "e": 17.28
     },
     {
      "t": "-eye",
      "s": 17.28,
      "e": 17.64
     },
     {
      "t": "town",
      "s": 17.64,
      "e": 18.6
     },
     {
      "t": "blink",
      "s": 18.6,
      "e": 20.62
     },
     {
      "t": "and",
      "s": 20.62,
      "e": 20.9
     },
     {
      "t": "you",
      "s": 20.9,
      "e": 21.14
     },
     {
      "t": "miss",
      "s": 21.14,
      "e": 21.78
     },
     {
      "t": "luminescent",
      "s": 21.78,
      "e": 24.72
     },
     {
      "t": "souls",
      "s": 24.72,
      "e": 25.42
     },
     {
      "t": "banjo",
      "s": 25.42,
      "e": 26.34
     },
     {
      "t": "and",
      "s": 26.34,
      "e": 27.14
     },
     {
      "t": "tobackey",
      "s": 27.14,
      "e": 27.78
     },
     {
      "t": "-pipe",
      "s": 27.78,
      "e": 28.1
     }
    ],
    "phrase": 0
   },
   {
    "start": 30.46,
    "end": 42.44,
    "text": "wildwood flower folk without defense folk with no need of defense simplify, reduce, reuse.",
    "words": [
     {
      "t": "wildwood",
      "s": 30.46,
      "e": 31.58
     },
     {
      "t": "flower",
      "s": 31.58,
      "e": 32.08
     },
     {
      "t": "folk",
      "s": 32.08,
      "e": 34.02
     },
     {
      "t": "without",
      "s": 34.02,
      "e": 34.46
     },
     {
      "t": "defense",
      "s": 34.46,
      "e": 35.2
     },
     {
      "t": "folk",
      "s": 35.2,
      "e": 36.92
     },
     {
      "t": "with",
      "s": 36.92,
      "e": 37.26
     },
     {
      "t": "no",
      "s": 37.26,
      "e": 37.56
     },
     {
      "t": "need",
      "s": 37.56,
      "e": 37.98
     },
     {
      "t": "of",
      "s": 37.98,
      "e": 38.2
     },
     {
      "t": "defense",
      "s": 38.2,
      "e": 38.76
     },
     {
      "t": "simplify,",
      "s": 38.76,
      "e": 40.12
     },
     {
      "t": "reduce,",
      "s": 40.72,
      "e": 41.46
     },
     {
      "t": "reuse.",
      "s": 42.12,
      "e": 42.44
     }
    ],
    "phrase": 1
   },
   {
    "start": 71.52,
    "end": 89.98,
    "text": "grassroots campaign down -home wonder environmental hazard modest folk one -eye town blink and you miss luminescent souls banjo and tobackey -pipe",
    "words": [
     {
      "t": "grassroots",
      "s": 71.52,
      "e": 72.92
     },
     {
      "t": "campaign",
      "s": 72.92,
      "e": 73.8
     },
     {
      "t": "down",
      "s": 73.8,
      "e": 76.04
     },
     {
      "t": "-home",
      "s": 76.04,
      "e": 76.56
     },
     {
      "t": "wonder",
      "s": 76.56,
      "e": 77.06
     },
     {
      "t": "environmental",
      "s": 77.06,
      "e": 79.62
     },
     {
      "t": "hazard",
      "s": 79.62,
      "e": 80.6
     },
     {
      "t": "modest",
      "s": 80.6,
      "e": 83.14
     },
     {
      "t": "folk",
      "s": 83.14,
      "e": 83.96
     },
     {
      "t": "one",
      "s": 83.96,
      "e": 86.34
     },
     {
      "t": "-eye",
      "s": 86.34,
      "e": 86.78
     },
     {
      "t": "town",
      "s": 86.78,
      "e": 87.68
     },
     {
      "t": "blink",
      "s": 87.68,
      "e": 89.02
     },
     {
      "t": "and",
      "s": 89.02,
      "e": 89.98
     },
     {
      "t": "you",
      "s": 89.98,
      "e": 89.98
     },
     {
      "t": "miss",
      "s": 89.98,
      "e": 89.98
     },
     {
      "t": "luminescent",
      "s": 89.98,
      "e": 89.98
     },
     {
      "t": "souls",
      "s": 89.98,
      "e": 89.98
     },
     {
      "t": "banjo",
      "s": 89.98,
      "e": 89.98
     },
     {
      "t": "and",
      "s": 89.98,
      "e": 89.98
     },
     {
      "t": "tobackey",
      "s": 89.98,
      "e": 89.98
     },
     {
      "t": "-pipe",
      "s": 89.98,
      "e": 89.98
     }
    ],
    "phrase": 2
   },
   {
    "start": 99.26,
    "end": 111.5,
    "text": "wildwood flower folk without defense folk with no need of defense simplify, reduce, reuse.",
    "words": [
     {
      "t": "wildwood",
      "s": 99.26,
      "e": 100.66
     },
     {
      "t": "flower",
      "s": 100.66,
      "e": 101.16
     },
     {
      "t": "folk",
      "s": 101.16,
      "e": 103.06
     },
     {
      "t": "without",
      "s": 103.06,
      "e": 103.54
     },
     {
      "t": "defense",
      "s": 103.54,
      "e": 104.26
     },
     {
      "t": "folk",
      "s": 104.26,
      "e": 105.56
     },
     {
      "t": "with",
      "s": 105.56,
      "e": 106.34
     },
     {
      "t": "no",
      "s": 106.34,
      "e": 106.64
     },
     {
      "t": "need",
      "s": 106.64,
      "e": 107.04
     },
     {
      "t": "of",
      "s": 107.04,
      "e": 107.28
     },
     {
      "t": "defense",
      "s": 107.28,
      "e": 107.8
     },
     {
      "t": "simplify,",
      "s": 107.8,
      "e": 109.26
     },
     {
      "t": "reduce,",
      "s": 109.5,
      "e": 110.58
     },
     {
      "t": "reuse.",
      "s": 111.3,
      "e": 111.5
     }
    ],
    "phrase": 3
   },
   {
    "start": 128.82,
    "end": 149.48,
    "text": "... grassroots campaign down -home wonder environmental hazard modest folk one -eye town blink and you miss",
    "words": [
     {
      "t": "...",
      "s": 128.82,
      "e": 130.22
     },
     {
      "t": "grassroots",
      "s": 130.22,
      "e": 131.62
     },
     {
      "t": "campaign",
      "s": 131.62,
      "e": 132.52
     },
     {
      "t": "down",
      "s": 132.52,
      "e": 134.82
     },
     {
      "t": "-home",
      "s": 134.82,
      "e": 135.24
     },
     {
      "t": "wonder",
      "s": 135.24,
      "e": 135.82
     },
     {
      "t": "environmental",
      "s": 135.82,
      "e": 138.36
     },
     {
      "t": "hazard",
      "s": 138.36,
      "e": 139.32
     },
     {
      "t": "modest",
      "s": 139.32,
      "e": 141.76
     },
     {
      "t": "folk",
      "s": 141.76,
      "e": 142.64
     },
     {
      "t": "one",
      "s": 142.64,
      "e": 145.06
     },
     {
      "t": "-eye",
      "s": 145.06,
      "e": 145.44
     },
     {
      "t": "town",
      "s": 145.44,
      "e": 146.18
     },
     {
      "t": "blink",
      "s": 146.18,
      "e": 148.26
     },
     {
      "t": "and",
      "s": 148.26,
      "e": 148.7
     },
     {
      "t": "you",
      "s": 148.7,
      "e": 148.92
     },
     {
      "t": "miss",
      "s": 148.92,
      "e": 149.48
     }
    ],
    "phrase": 4
   },
   {
    "start": 151.24,
    "end": 168.06,
    "text": "luminescent souls banjo and tobackey -pipe wildwood flower folk without defense folk with no need of defense simplify,",
    "words": [
     {
      "t": "luminescent",
      "s": 151.24,
      "e": 152.52
     },
     {
      "t": "souls",
      "s": 152.52,
      "e": 153.26
     },
     {
      "t": "banjo",
      "s": 153.26,
      "e": 154.16
     },
     {
      "t": "and",
      "s": 154.16,
      "e": 154.8
     },
     {
      "t": "tobackey",
      "s": 154.8,
      "e": 155.62
     },
     {
      "t": "-pipe",
      "s": 155.62,
      "e": 155.9
     },
     {
      "t": "wildwood",
      "s": 155.9,
      "e": 159.38
     },
     {
      "t": "flower",
      "s": 159.38,
      "e": 159.92
     },
     {
      "t": "folk",
      "s": 159.92,
      "e": 161.8
     },
     {
      "t": "without",
      "s": 161.8,
      "e": 162.28
     },
     {
      "t": "defense",
      "s": 162.28,
      "e": 163.04
     },
     {
      "t": "folk",
      "s": 163.04,
      "e": 164.72
     },
     {
      "t": "with",
      "s": 164.72,
      "e": 165.06
     },
     {
      "t": "no",
      "s": 165.06,
      "e": 165.38
     },
     {
      "t": "need",
      "s": 165.38,
      "e": 165.76
     },
     {
      "t": "of",
      "s": 165.76,
      "e": 166.02
     },
     {
      "t": "defense",
      "s": 166.02,
      "e": 166.54
     },
     {
      "t": "simplify,",
      "s": 166.54,
      "e": 168.06
     }
    ],
    "phrase": 5
   },
   {
    "start": 168.54,
    "end": 170.14,
    "text": "reduce, reuse.",
    "words": [
     {
      "t": "reduce,",
      "s": 168.54,
      "e": 169.44
     },
     {
      "t": "reuse.",
      "s": 169.66,
      "e": 170.14
     }
    ],
    "phrase": 5
   },
   {
    "start": 181.24,
    "end": 193.46,
    "text": "... grassroots campaign down -home wonder environmental hazard modest folk one -eye town blink and you miss luminescent souls banjo and tobackey -pipe wildwood",
    "words": [
     {
      "t": "...",
      "s": 181.24,
      "e": 182.64
     },
     {
      "t": "grassroots",
      "s": 182.64,
      "e": 184.04
     },
     {
      "t": "campaign",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "down",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "-home",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "wonder",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "environmental",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "hazard",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "modest",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "folk",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "one",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "-eye",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "town",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "blink",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "and",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "you",
      "s": 184.04,
      "e": 184.04
     },
     {
      "t": "miss",
      "s": 184.04,
      "e": 187.44
     },
     {
      "t": "luminescent",
      "s": 187.44,
      "e": 188.0
     },
     {
      "t": "souls",
      "s": 188.0,
      "e": 188.1
     },
     {
      "t": "banjo",
      "s": 188.1,
      "e": 192.54
     },
     {
      "t": "and",
      "s": 192.54,
      "e": 193.46
     },
     {
      "t": "tobackey",
      "s": 193.46,
      "e": 193.46
     },
     {
      "t": "-pipe",
      "s": 193.46,
      "e": 193.46
     },
     {
      "t": "wildwood",
      "s": 193.46,
      "e": 193.46
     }
    ],
    "phrase": 6
   },
   {
    "start": 193.46,
    "end": 193.46,
    "text": "flower folk without defense",
    "words": [
     {
      "t": "flower",
      "s": 193.46,
      "e": 193.46
     },
     {
      "t": "folk",
      "s": 193.46,
      "e": 193.46
     },
     {
      "t": "without",
      "s": 193.46,
      "e": 193.46
     },
     {
      "t": "defense",
      "s": 193.46,
      "e": 193.46
     }
    ],
    "phrase": 6
   }
  ]
 },
 {
  "id": "85120c8f-d4fd-4d03-a493-0148e3fe8391",
  "title": "H👁️F👁️ [v5.5]",
  "youtubeId": null,
  "playlist": null,
  "duration": 299.894,
  "lines": [
   {
    "start": 30.0,
    "end": 35.12,
    "text": "the real little gain I got, I'll just state it plain, man I ain't really nothing but a cop and a fed, narconon for",
    "words": [
     {
      "t": "the",
      "s": 30.0,
      "e": 30.08
     },
     {
      "t": "real",
      "s": 30.08,
      "e": 30.08
     },
     {
      "t": "little",
      "s": 30.08,
      "e": 30.14
     },
     {
      "t": "gain",
      "s": 30.14,
      "e": 30.4
     },
     {
      "t": "I",
      "s": 30.4,
      "e": 30.6
     },
     {
      "t": "got,",
      "s": 30.6,
      "e": 30.8
     },
     {
      "t": "I'll",
      "s": 30.86,
      "e": 30.98
     },
     {
      "t": "just",
      "s": 30.98,
      "e": 31.08
     },
     {
      "t": "state",
      "s": 31.08,
      "e": 31.2
     },
     {
      "t": "it",
      "s": 31.2,
      "e": 31.3
     },
     {
      "t": "plain,",
      "s": 31.3,
      "e": 31.48
     },
     {
      "t": "man",
      "s": 31.56,
      "e": 31.7
     },
     {
      "t": "I",
      "s": 31.7,
      "e": 31.88
     },
     {
      "t": "ain't",
      "s": 31.88,
      "e": 31.96
     },
     {
      "t": "really",
      "s": 31.96,
      "e": 32.1
     },
     {
      "t": "nothing",
      "s": 32.1,
      "e": 32.32
     },
     {
      "t": "but",
      "s": 32.32,
      "e": 32.48
     },
     {
      "t": "a",
      "s": 32.48,
      "e": 32.64
     },
     {
      "t": "cop",
      "s": 32.64,
      "e": 32.86
     },
     {
      "t": "and",
      "s": 32.86,
      "e": 33.58
     },
     {
      "t": "a",
      "s": 33.58,
      "e": 33.72
     },
     {
      "t": "fed,",
      "s": 33.72,
      "e": 33.98
     },
     {
      "t": "narconon",
      "s": 34.14,
      "e": 34.96
     },
     {
      "t": "for",
      "s": 34.96,
      "e": 35.12
     }
    ],
    "phrase": 0
   },
   {
    "start": 35.12,
    "end": 41.1,
    "text": "a narcotic anon, trill conundrum got me lost among tha throng of mind altering blows, that tha bellows compose the song, my blood runs",
    "words": [
     {
      "t": "a",
      "s": 35.12,
      "e": 35.28
     },
     {
      "t": "narcotic",
      "s": 35.28,
      "e": 35.66
     },
     {
      "t": "anon,",
      "s": 35.66,
      "e": 36.0
     },
     {
      "t": "trill",
      "s": 36.1,
      "e": 36.3
     },
     {
      "t": "conundrum",
      "s": 36.3,
      "e": 36.74
     },
     {
      "t": "got",
      "s": 36.74,
      "e": 36.92
     },
     {
      "t": "me",
      "s": 36.92,
      "e": 37.1
     },
     {
      "t": "lost",
      "s": 37.1,
      "e": 37.4
     },
     {
      "t": "among",
      "s": 37.4,
      "e": 37.66
     },
     {
      "t": "tha",
      "s": 37.66,
      "e": 37.86
     },
     {
      "t": "throng",
      "s": 37.86,
      "e": 38.1
     },
     {
      "t": "of",
      "s": 38.1,
      "e": 38.22
     },
     {
      "t": "mind",
      "s": 38.22,
      "e": 38.46
     },
     {
      "t": "altering",
      "s": 38.46,
      "e": 38.9
     },
     {
      "t": "blows,",
      "s": 38.9,
      "e": 39.12
     },
     {
      "t": "that",
      "s": 39.12,
      "e": 39.3
     },
     {
      "t": "tha",
      "s": 39.3,
      "e": 39.4
     },
     {
      "t": "bellows",
      "s": 39.4,
      "e": 39.72
     },
     {
      "t": "compose",
      "s": 39.72,
      "e": 39.88
     },
     {
      "t": "the",
      "s": 39.88,
      "e": 40.22
     },
     {
      "t": "song,",
      "s": 40.22,
      "e": 40.52
     },
     {
      "t": "my",
      "s": 40.62,
      "e": 40.72
     },
     {
      "t": "blood",
      "s": 40.72,
      "e": 40.84
     },
     {
      "t": "runs",
      "s": 40.84,
      "e": 41.1
     }
    ],
    "phrase": 0
   },
   {
    "start": 41.1,
    "end": 46.68,
    "text": "thin with fear among the ping pong echoes, long gecko trips, blend into this phase like it would let go of shit, I ain't",
    "words": [
     {
      "t": "thin",
      "s": 41.1,
      "e": 41.34
     },
     {
      "t": "with",
      "s": 41.34,
      "e": 41.5
     },
     {
      "t": "fear",
      "s": 41.5,
      "e": 41.78
     },
     {
      "t": "among",
      "s": 41.78,
      "e": 42.14
     },
     {
      "t": "the",
      "s": 42.14,
      "e": 42.44
     },
     {
      "t": "ping",
      "s": 42.44,
      "e": 42.64
     },
     {
      "t": "pong",
      "s": 42.64,
      "e": 42.84
     },
     {
      "t": "echoes,",
      "s": 42.84,
      "e": 43.08
     },
     {
      "t": "long",
      "s": 43.4,
      "e": 43.54
     },
     {
      "t": "gecko",
      "s": 43.54,
      "e": 43.78
     },
     {
      "t": "trips,",
      "s": 43.78,
      "e": 44.08
     },
     {
      "t": "blend",
      "s": 44.14,
      "e": 44.34
     },
     {
      "t": "into",
      "s": 44.34,
      "e": 44.52
     },
     {
      "t": "this",
      "s": 44.52,
      "e": 44.66
     },
     {
      "t": "phase",
      "s": 44.66,
      "e": 44.84
     },
     {
      "t": "like",
      "s": 44.84,
      "e": 45.02
     },
     {
      "t": "it",
      "s": 45.02,
      "e": 45.12
     },
     {
      "t": "would",
      "s": 45.12,
      "e": 45.24
     },
     {
      "t": "let",
      "s": 45.24,
      "e": 45.46
     },
     {
      "t": "go",
      "s": 45.46,
      "e": 45.74
     },
     {
      "t": "of",
      "s": 45.74,
      "e": 45.92
     },
     {
      "t": "shit,",
      "s": 45.92,
      "e": 46.18
     },
     {
      "t": "I",
      "s": 46.42,
      "e": 46.58
     },
     {
      "t": "ain't",
      "s": 46.58,
      "e": 46.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 46.68,
    "end": 53.64,
    "text": "let go of it yet, trauma ain't ready to be regret Bong rips, gong hits, aumm shit I drop all wits overdub ya thug",
    "words": [
     {
      "t": "let",
      "s": 46.68,
      "e": 46.8
     },
     {
      "t": "go",
      "s": 46.8,
      "e": 47.06
     },
     {
      "t": "of",
      "s": 47.06,
      "e": 47.22
     },
     {
      "t": "it",
      "s": 47.22,
      "e": 47.32
     },
     {
      "t": "yet,",
      "s": 47.32,
      "e": 47.5
     },
     {
      "t": "trauma",
      "s": 47.52,
      "e": 47.94
     },
     {
      "t": "ain't",
      "s": 47.94,
      "e": 48.16
     },
     {
      "t": "ready",
      "s": 48.16,
      "e": 48.36
     },
     {
      "t": "to",
      "s": 48.36,
      "e": 48.58
     },
     {
      "t": "be",
      "s": 48.58,
      "e": 48.78
     },
     {
      "t": "regret",
      "s": 48.78,
      "e": 49.2
     },
     {
      "t": "Bong",
      "s": 49.2,
      "e": 49.76
     },
     {
      "t": "rips,",
      "s": 49.76,
      "e": 50.06
     },
     {
      "t": "gong",
      "s": 50.3,
      "e": 50.4
     },
     {
      "t": "hits,",
      "s": 50.4,
      "e": 50.68
     },
     {
      "t": "aumm",
      "s": 50.88,
      "e": 51.1
     },
     {
      "t": "shit",
      "s": 51.1,
      "e": 51.3
     },
     {
      "t": "I",
      "s": 51.3,
      "e": 51.5
     },
     {
      "t": "drop",
      "s": 51.5,
      "e": 51.64
     },
     {
      "t": "all",
      "s": 51.64,
      "e": 51.98
     },
     {
      "t": "wits",
      "s": 51.98,
      "e": 52.5
     },
     {
      "t": "overdub",
      "s": 52.5,
      "e": 53.34
     },
     {
      "t": "ya",
      "s": 53.34,
      "e": 53.48
     },
     {
      "t": "thug",
      "s": 53.48,
      "e": 53.64
     }
    ],
    "phrase": 0
   },
   {
    "start": 53.64,
    "end": 59.76,
    "text": "antics, guess you could call me pedantic, how I detach and dissect ya semantics, bring me back new commandments",
    "words": [
     {
      "t": "antics,",
      "s": 53.64,
      "e": 54.08
     },
     {
      "t": "guess",
      "s": 54.24,
      "e": 54.46
     },
     {
      "t": "you",
      "s": 54.46,
      "e": 54.66
     },
     {
      "t": "could",
      "s": 54.66,
      "e": 54.76
     },
     {
      "t": "call",
      "s": 54.76,
      "e": 54.94
     },
     {
      "t": "me",
      "s": 54.94,
      "e": 55.12
     },
     {
      "t": "pedantic,",
      "s": 55.12,
      "e": 55.72
     },
     {
      "t": "how",
      "s": 55.86,
      "e": 56.06
     },
     {
      "t": "I",
      "s": 56.06,
      "e": 56.24
     },
     {
      "t": "detach",
      "s": 56.24,
      "e": 56.48
     },
     {
      "t": "and",
      "s": 56.48,
      "e": 56.92
     },
     {
      "t": "dissect",
      "s": 56.92,
      "e": 57.2
     },
     {
      "t": "ya",
      "s": 57.2,
      "e": 57.54
     },
     {
      "t": "semantics,",
      "s": 57.54,
      "e": 58.1
     },
     {
      "t": "bring",
      "s": 58.3,
      "e": 58.42
     },
     {
      "t": "me",
      "s": 58.42,
      "e": 58.62
     },
     {
      "t": "back",
      "s": 58.62,
      "e": 58.92
     },
     {
      "t": "new",
      "s": 58.92,
      "e": 59.26
     },
     {
      "t": "commandments",
      "s": 59.26,
      "e": 59.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 59.76,
    "end": 65.9,
    "text": "never grasp the facts, bass blast skuljagger bubble gum back snapper the black in my soul got me thinking faster night or the day,",
    "words": [
     {
      "t": "never",
      "s": 59.76,
      "e": 60.18
     },
     {
      "t": "grasp",
      "s": 60.18,
      "e": 60.46
     },
     {
      "t": "the",
      "s": 60.46,
      "e": 60.68
     },
     {
      "t": "facts,",
      "s": 60.68,
      "e": 60.92
     },
     {
      "t": "bass",
      "s": 61.12,
      "e": 61.28
     },
     {
      "t": "blast",
      "s": 61.28,
      "e": 61.62
     },
     {
      "t": "skuljagger",
      "s": 61.62,
      "e": 62.16
     },
     {
      "t": "bubble",
      "s": 62.16,
      "e": 62.38
     },
     {
      "t": "gum",
      "s": 62.38,
      "e": 62.62
     },
     {
      "t": "back",
      "s": 62.62,
      "e": 62.86
     },
     {
      "t": "snapper",
      "s": 62.86,
      "e": 63.4
     },
     {
      "t": "the",
      "s": 63.4,
      "e": 63.54
     },
     {
      "t": "black",
      "s": 63.54,
      "e": 63.72
     },
     {
      "t": "in",
      "s": 63.72,
      "e": 63.88
     },
     {
      "t": "my",
      "s": 63.88,
      "e": 63.98
     },
     {
      "t": "soul",
      "s": 63.98,
      "e": 64.16
     },
     {
      "t": "got",
      "s": 64.16,
      "e": 64.32
     },
     {
      "t": "me",
      "s": 64.32,
      "e": 64.4
     },
     {
      "t": "thinking",
      "s": 64.4,
      "e": 64.68
     },
     {
      "t": "faster",
      "s": 64.68,
      "e": 65.06
     },
     {
      "t": "night",
      "s": 65.06,
      "e": 65.46
     },
     {
      "t": "or",
      "s": 65.46,
      "e": 65.64
     },
     {
      "t": "the",
      "s": 65.64,
      "e": 65.76
     },
     {
      "t": "day,",
      "s": 65.76,
      "e": 65.9
     }
    ],
    "phrase": 0
   },
   {
    "start": 65.94,
    "end": 68.58,
    "text": "why not try to say I need a new reason to believe the way",
    "words": [
     {
      "t": "why",
      "s": 65.94,
      "e": 66.08
     },
     {
      "t": "not",
      "s": 66.08,
      "e": 66.28
     },
     {
      "t": "try",
      "s": 66.28,
      "e": 66.5
     },
     {
      "t": "to",
      "s": 66.5,
      "e": 66.58
     },
     {
      "t": "say",
      "s": 66.58,
      "e": 66.78
     },
     {
      "t": "I",
      "s": 66.78,
      "e": 67.0
     },
     {
      "t": "need",
      "s": 67.0,
      "e": 67.16
     },
     {
      "t": "a",
      "s": 67.16,
      "e": 67.3
     },
     {
      "t": "new",
      "s": 67.3,
      "e": 67.42
     },
     {
      "t": "reason",
      "s": 67.42,
      "e": 67.66
     },
     {
      "t": "to",
      "s": 67.66,
      "e": 67.82
     },
     {
      "t": "believe",
      "s": 67.82,
      "e": 68.08
     },
     {
      "t": "the",
      "s": 68.08,
      "e": 68.32
     },
     {
      "t": "way",
      "s": 68.32,
      "e": 68.58
     }
    ],
    "phrase": 0
   },
   {
    "start": 69.56,
    "end": 76.38,
    "text": "hit me up on the samsung htclg3 technology peeping me, I break the barriers, bank resources, believe it",
    "words": [
     {
      "t": "hit",
      "s": 69.56,
      "e": 70.0
     },
     {
      "t": "me",
      "s": 70.0,
      "e": 70.14
     },
     {
      "t": "up",
      "s": 70.14,
      "e": 70.3
     },
     {
      "t": "on",
      "s": 70.3,
      "e": 70.48
     },
     {
      "t": "the",
      "s": 70.48,
      "e": 70.56
     },
     {
      "t": "samsung",
      "s": 70.56,
      "e": 70.92
     },
     {
      "t": "htclg3",
      "s": 70.92,
      "e": 72.44
     },
     {
      "t": "technology",
      "s": 72.44,
      "e": 72.86
     },
     {
      "t": "peeping",
      "s": 72.86,
      "e": 73.5
     },
     {
      "t": "me,",
      "s": 73.5,
      "e": 73.8
     },
     {
      "t": "I",
      "s": 73.82,
      "e": 74.02
     },
     {
      "t": "break",
      "s": 74.02,
      "e": 74.22
     },
     {
      "t": "the",
      "s": 74.22,
      "e": 74.4
     },
     {
      "t": "barriers,",
      "s": 74.4,
      "e": 74.74
     },
     {
      "t": "bank",
      "s": 74.92,
      "e": 75.1
     },
     {
      "t": "resources,",
      "s": 75.1,
      "e": 75.56
     },
     {
      "t": "believe",
      "s": 75.86,
      "e": 76.14
     },
     {
      "t": "it",
      "s": 76.14,
      "e": 76.38
     }
    ],
    "phrase": 0
   },
   {
    "start": 76.38,
    "end": 82.7,
    "text": "the obtuse forces manifest west, smoke sess while the sun sets you'll never catch me without my dex of knowledge and anals of auto,",
    "words": [
     {
      "t": "the",
      "s": 76.38,
      "e": 76.48
     },
     {
      "t": "obtuse",
      "s": 76.48,
      "e": 76.96
     },
     {
      "t": "forces",
      "s": 76.96,
      "e": 77.38
     },
     {
      "t": "manifest",
      "s": 77.38,
      "e": 77.82
     },
     {
      "t": "west,",
      "s": 77.82,
      "e": 78.26
     },
     {
      "t": "smoke",
      "s": 78.46,
      "e": 78.62
     },
     {
      "t": "sess",
      "s": 78.62,
      "e": 78.88
     },
     {
      "t": "while",
      "s": 78.88,
      "e": 79.04
     },
     {
      "t": "the",
      "s": 79.04,
      "e": 79.14
     },
     {
      "t": "sun",
      "s": 79.14,
      "e": 79.28
     },
     {
      "t": "sets",
      "s": 79.28,
      "e": 79.52
     },
     {
      "t": "you'll",
      "s": 79.52,
      "e": 79.74
     },
     {
      "t": "never",
      "s": 79.74,
      "e": 79.96
     },
     {
      "t": "catch",
      "s": 79.96,
      "e": 80.16
     },
     {
      "t": "me",
      "s": 80.16,
      "e": 80.38
     },
     {
      "t": "without",
      "s": 80.38,
      "e": 80.74
     },
     {
      "t": "my",
      "s": 80.74,
      "e": 81.0
     },
     {
      "t": "dex",
      "s": 81.0,
      "e": 81.4
     },
     {
      "t": "of",
      "s": 81.4,
      "e": 81.56
     },
     {
      "t": "knowledge",
      "s": 81.56,
      "e": 81.82
     },
     {
      "t": "and",
      "s": 81.82,
      "e": 82.02
     },
     {
      "t": "anals",
      "s": 82.02,
      "e": 82.28
     },
     {
      "t": "of",
      "s": 82.28,
      "e": 82.46
     },
     {
      "t": "auto,",
      "s": 82.46,
      "e": 82.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 82.76,
    "end": 85.18,
    "text": "they that collegiate abolish the lotto of desires",
    "words": [
     {
      "t": "they",
      "s": 82.76,
      "e": 82.86
     },
     {
      "t": "that",
      "s": 82.86,
      "e": 83.06
     },
     {
      "t": "collegiate",
      "s": 83.06,
      "e": 83.58
     },
     {
      "t": "abolish",
      "s": 83.58,
      "e": 84.0
     },
     {
      "t": "the",
      "s": 84.0,
      "e": 84.18
     },
     {
      "t": "lotto",
      "s": 84.18,
      "e": 84.58
     },
     {
      "t": "of",
      "s": 84.58,
      "e": 84.76
     },
     {
      "t": "desires",
      "s": 84.76,
      "e": 85.18
     }
    ],
    "phrase": 0
   },
   {
    "start": 85.18,
    "end": 92.82,
    "text": "blotto box drop not but rocks, smoking hot pockets of toxic gas, inhale the reason to pass on to the next life, the last",
    "words": [
     {
      "t": "blotto",
      "s": 85.18,
      "e": 85.82
     },
     {
      "t": "box",
      "s": 85.82,
      "e": 86.22
     },
     {
      "t": "drop",
      "s": 86.22,
      "e": 86.56
     },
     {
      "t": "not",
      "s": 86.56,
      "e": 86.84
     },
     {
      "t": "but",
      "s": 86.84,
      "e": 87.14
     },
     {
      "t": "rocks,",
      "s": 87.14,
      "e": 87.52
     },
     {
      "t": "smoking",
      "s": 87.58,
      "e": 87.88
     },
     {
      "t": "hot",
      "s": 87.88,
      "e": 88.12
     },
     {
      "t": "pockets",
      "s": 88.12,
      "e": 88.32
     },
     {
      "t": "of",
      "s": 88.32,
      "e": 88.52
     },
     {
      "t": "toxic",
      "s": 88.52,
      "e": 88.86
     },
     {
      "t": "gas,",
      "s": 88.86,
      "e": 89.34
     },
     {
      "t": "inhale",
      "s": 89.46,
      "e": 89.76
     },
     {
      "t": "the",
      "s": 89.76,
      "e": 90.08
     },
     {
      "t": "reason",
      "s": 90.08,
      "e": 90.4
     },
     {
      "t": "to",
      "s": 90.4,
      "e": 90.72
     },
     {
      "t": "pass",
      "s": 90.72,
      "e": 91.1
     },
     {
      "t": "on",
      "s": 91.1,
      "e": 91.5
     },
     {
      "t": "to",
      "s": 91.5,
      "e": 91.74
     },
     {
      "t": "the",
      "s": 91.74,
      "e": 91.86
     },
     {
      "t": "next",
      "s": 91.86,
      "e": 92.0
     },
     {
      "t": "life,",
      "s": 92.0,
      "e": 92.26
     },
     {
      "t": "the",
      "s": 92.26,
      "e": 92.46
     },
     {
      "t": "last",
      "s": 92.46,
      "e": 92.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 92.82,
    "end": 98.38,
    "text": "flight the reason was almighty divinity, discerning the piety of my ways",
    "words": [
     {
      "t": "flight",
      "s": 92.82,
      "e": 93.14
     },
     {
      "t": "the",
      "s": 93.14,
      "e": 93.4
     },
     {
      "t": "reason",
      "s": 93.4,
      "e": 93.68
     },
     {
      "t": "was",
      "s": 93.68,
      "e": 93.96
     },
     {
      "t": "almighty",
      "s": 93.96,
      "e": 94.56
     },
     {
      "t": "divinity,",
      "s": 94.56,
      "e": 95.44
     },
     {
      "t": "discerning",
      "s": 95.64,
      "e": 96.12
     },
     {
      "t": "the",
      "s": 96.12,
      "e": 96.42
     },
     {
      "t": "piety",
      "s": 96.42,
      "e": 96.96
     },
     {
      "t": "of",
      "s": 96.96,
      "e": 97.34
     },
     {
      "t": "my",
      "s": 97.34,
      "e": 97.6
     },
     {
      "t": "ways",
      "s": 97.6,
      "e": 98.38
     }
    ],
    "phrase": 0
   },
   {
    "start": 98.38,
    "end": 104.16,
    "text": "we the guys running this reality rhythm, simulating simulacra muggle rhythms designed to dumb down them, how can I say this, just a clown",
    "words": [
     {
      "t": "we",
      "s": 98.38,
      "e": 98.76
     },
     {
      "t": "the",
      "s": 98.76,
      "e": 98.88
     },
     {
      "t": "guys",
      "s": 98.88,
      "e": 99.04
     },
     {
      "t": "running",
      "s": 99.04,
      "e": 99.24
     },
     {
      "t": "this",
      "s": 99.24,
      "e": 99.42
     },
     {
      "t": "reality",
      "s": 99.42,
      "e": 99.62
     },
     {
      "t": "rhythm,",
      "s": 99.62,
      "e": 100.08
     },
     {
      "t": "simulating",
      "s": 100.18,
      "e": 100.5
     },
     {
      "t": "simulacra",
      "s": 100.5,
      "e": 101.06
     },
     {
      "t": "muggle",
      "s": 101.06,
      "e": 101.2
     },
     {
      "t": "rhythms",
      "s": 101.2,
      "e": 101.48
     },
     {
      "t": "designed",
      "s": 101.48,
      "e": 101.88
     },
     {
      "t": "to",
      "s": 101.88,
      "e": 102.12
     },
     {
      "t": "dumb",
      "s": 102.12,
      "e": 102.28
     },
     {
      "t": "down",
      "s": 102.28,
      "e": 102.58
     },
     {
      "t": "them,",
      "s": 102.58,
      "e": 102.76
     },
     {
      "t": "how",
      "s": 102.84,
      "e": 102.98
     },
     {
      "t": "can",
      "s": 102.98,
      "e": 103.16
     },
     {
      "t": "I",
      "s": 103.16,
      "e": 103.24
     },
     {
      "t": "say",
      "s": 103.24,
      "e": 103.4
     },
     {
      "t": "this,",
      "s": 103.4,
      "e": 103.64
     },
     {
      "t": "just",
      "s": 103.72,
      "e": 103.8
     },
     {
      "t": "a",
      "s": 103.8,
      "e": 103.94
     },
     {
      "t": "clown",
      "s": 103.94,
      "e": 104.16
     }
    ],
    "phrase": 0
   },
   {
    "start": 104.16,
    "end": 109.54,
    "text": "I guess I'm just out of my crown, out of my element, out of state and town, conflate in the reasons to confound",
    "words": [
     {
      "t": "I",
      "s": 104.16,
      "e": 104.38
     },
     {
      "t": "guess",
      "s": 104.38,
      "e": 104.48
     },
     {
      "t": "I'm",
      "s": 104.48,
      "e": 104.6
     },
     {
      "t": "just",
      "s": 104.6,
      "e": 104.72
     },
     {
      "t": "out",
      "s": 104.72,
      "e": 104.96
     },
     {
      "t": "of",
      "s": 104.96,
      "e": 105.04
     },
     {
      "t": "my",
      "s": 105.04,
      "e": 105.16
     },
     {
      "t": "crown,",
      "s": 105.16,
      "e": 105.52
     },
     {
      "t": "out",
      "s": 105.64,
      "e": 105.82
     },
     {
      "t": "of",
      "s": 105.82,
      "e": 105.92
     },
     {
      "t": "my",
      "s": 105.92,
      "e": 106.02
     },
     {
      "t": "element,",
      "s": 106.02,
      "e": 106.38
     },
     {
      "t": "out",
      "s": 106.52,
      "e": 106.68
     },
     {
      "t": "of",
      "s": 106.68,
      "e": 106.76
     },
     {
      "t": "state",
      "s": 106.76,
      "e": 106.94
     },
     {
      "t": "and",
      "s": 106.94,
      "e": 107.14
     },
     {
      "t": "town,",
      "s": 107.14,
      "e": 107.48
     },
     {
      "t": "conflate",
      "s": 107.66,
      "e": 108.0
     },
     {
      "t": "in",
      "s": 108.0,
      "e": 108.22
     },
     {
      "t": "the",
      "s": 108.22,
      "e": 108.34
     },
     {
      "t": "reasons",
      "s": 108.34,
      "e": 108.62
     },
     {
      "t": "to",
      "s": 108.62,
      "e": 108.86
     },
     {
      "t": "confound",
      "s": 108.86,
      "e": 109.54
     }
    ],
    "phrase": 0
   },
   {
    "start": 109.54,
    "end": 116.38,
    "text": "all halls, falling down, just wake me up if I start to dream, yeah they know I call me O .C.",
    "words": [
     {
      "t": "all",
      "s": 109.54,
      "e": 109.9
     },
     {
      "t": "halls,",
      "s": 109.9,
      "e": 110.6
     },
     {
      "t": "falling",
      "s": 110.82,
      "e": 111.48
     },
     {
      "t": "down,",
      "s": 111.48,
      "e": 112.24
     },
     {
      "t": "just",
      "s": 112.4,
      "e": 112.68
     },
     {
      "t": "wake",
      "s": 112.68,
      "e": 112.86
     },
     {
      "t": "me",
      "s": 112.86,
      "e": 113.14
     },
     {
      "t": "up",
      "s": 113.14,
      "e": 113.38
     },
     {
      "t": "if",
      "s": 113.38,
      "e": 113.48
     },
     {
      "t": "I",
      "s": 113.48,
      "e": 113.58
     },
     {
      "t": "start",
      "s": 113.58,
      "e": 113.74
     },
     {
      "t": "to",
      "s": 113.74,
      "e": 113.94
     },
     {
      "t": "dream,",
      "s": 113.94,
      "e": 114.26
     },
     {
      "t": "yeah",
      "s": 114.38,
      "e": 114.58
     },
     {
      "t": "they",
      "s": 114.58,
      "e": 114.7
     },
     {
      "t": "know",
      "s": 114.7,
      "e": 115.04
     },
     {
      "t": "I",
      "s": 115.04,
      "e": 115.12
     },
     {
      "t": "call",
      "s": 115.12,
      "e": 115.5
     },
     {
      "t": "me",
      "s": 115.5,
      "e": 115.72
     },
     {
      "t": "O",
      "s": 115.72,
      "e": 116.0
     },
     {
      "t": ".C.",
      "s": 116.0,
      "e": 116.38
     }
    ],
    "phrase": 0
   },
   {
    "start": 116.62,
    "end": 120.88,
    "text": "flitch it down and wiggle from across the way I weigh in on opinions, hitting them quick in the interim",
    "words": [
     {
      "t": "flitch",
      "s": 116.62,
      "e": 116.86
     },
     {
      "t": "it",
      "s": 116.86,
      "e": 117.04
     },
     {
      "t": "down",
      "s": 117.04,
      "e": 117.3
     },
     {
      "t": "and",
      "s": 117.3,
      "e": 117.48
     },
     {
      "t": "wiggle",
      "s": 117.48,
      "e": 117.64
     },
     {
      "t": "from",
      "s": 117.64,
      "e": 117.88
     },
     {
      "t": "across",
      "s": 117.88,
      "e": 118.14
     },
     {
      "t": "the",
      "s": 118.14,
      "e": 118.36
     },
     {
      "t": "way",
      "s": 118.36,
      "e": 118.54
     },
     {
      "t": "I",
      "s": 118.54,
      "e": 118.66
     },
     {
      "t": "weigh",
      "s": 118.66,
      "e": 118.78
     },
     {
      "t": "in",
      "s": 118.78,
      "e": 119.08
     },
     {
      "t": "on",
      "s": 119.08,
      "e": 119.2
     },
     {
      "t": "opinions,",
      "s": 119.2,
      "e": 119.5
     },
     {
      "t": "hitting",
      "s": 119.78,
      "e": 119.92
     },
     {
      "t": "them",
      "s": 119.92,
      "e": 120.08
     },
     {
      "t": "quick",
      "s": 120.08,
      "e": 120.32
     },
     {
      "t": "in",
      "s": 120.32,
      "e": 120.52
     },
     {
      "t": "the",
      "s": 120.52,
      "e": 120.6
     },
     {
      "t": "interim",
      "s": 120.6,
      "e": 120.88
     }
    ],
    "phrase": 0
   },
   {
    "start": 120.88,
    "end": 126.76,
    "text": "you can come in if a limb's been sick and twisted fantasies into dances, the fancy and Nancy moments unheard",
    "words": [
     {
      "t": "you",
      "s": 120.88,
      "e": 121.14
     },
     {
      "t": "can",
      "s": 121.14,
      "e": 121.24
     },
     {
      "t": "come",
      "s": 121.24,
      "e": 121.36
     },
     {
      "t": "in",
      "s": 121.36,
      "e": 121.5
     },
     {
      "t": "if",
      "s": 121.5,
      "e": 121.62
     },
     {
      "t": "a",
      "s": 121.62,
      "e": 121.7
     },
     {
      "t": "limb's",
      "s": 121.7,
      "e": 121.92
     },
     {
      "t": "been",
      "s": 121.92,
      "e": 122.04
     },
     {
      "t": "sick",
      "s": 122.04,
      "e": 122.3
     },
     {
      "t": "and",
      "s": 122.3,
      "e": 122.52
     },
     {
      "t": "twisted",
      "s": 122.52,
      "e": 122.76
     },
     {
      "t": "fantasies",
      "s": 122.76,
      "e": 123.66
     },
     {
      "t": "into",
      "s": 123.66,
      "e": 123.98
     },
     {
      "t": "dances,",
      "s": 123.98,
      "e": 124.36
     },
     {
      "t": "the",
      "s": 124.54,
      "e": 124.7
     },
     {
      "t": "fancy",
      "s": 124.7,
      "e": 125.0
     },
     {
      "t": "and",
      "s": 125.0,
      "e": 125.44
     },
     {
      "t": "Nancy",
      "s": 125.44,
      "e": 125.7
     },
     {
      "t": "moments",
      "s": 125.7,
      "e": 126.16
     },
     {
      "t": "unheard",
      "s": 126.16,
      "e": 126.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 126.76,
    "end": 133.62,
    "text": "bonus, I made the beat in the words, nerd was my name but hey, maybe I'm just a slim shady wannabe baby",
    "words": [
     {
      "t": "bonus,",
      "s": 126.76,
      "e": 127.48
     },
     {
      "t": "I",
      "s": 127.86,
      "e": 128.24
     },
     {
      "t": "made",
      "s": 128.24,
      "e": 128.38
     },
     {
      "t": "the",
      "s": 128.38,
      "e": 128.48
     },
     {
      "t": "beat",
      "s": 128.48,
      "e": 128.68
     },
     {
      "t": "in",
      "s": 128.68,
      "e": 128.84
     },
     {
      "t": "the",
      "s": 128.84,
      "e": 128.98
     },
     {
      "t": "words,",
      "s": 128.98,
      "e": 129.3
     },
     {
      "t": "nerd",
      "s": 129.76,
      "e": 129.96
     },
     {
      "t": "was",
      "s": 129.96,
      "e": 130.12
     },
     {
      "t": "my",
      "s": 130.12,
      "e": 130.24
     },
     {
      "t": "name",
      "s": 130.24,
      "e": 130.46
     },
     {
      "t": "but",
      "s": 130.46,
      "e": 130.64
     },
     {
      "t": "hey,",
      "s": 130.64,
      "e": 130.86
     },
     {
      "t": "maybe",
      "s": 131.06,
      "e": 131.42
     },
     {
      "t": "I'm",
      "s": 131.42,
      "e": 131.76
     },
     {
      "t": "just",
      "s": 131.76,
      "e": 131.9
     },
     {
      "t": "a",
      "s": 131.9,
      "e": 132.06
     },
     {
      "t": "slim",
      "s": 132.06,
      "e": 132.14
     },
     {
      "t": "shady",
      "s": 132.14,
      "e": 132.46
     },
     {
      "t": "wannabe",
      "s": 132.46,
      "e": 133.14
     },
     {
      "t": "baby",
      "s": 133.14,
      "e": 133.62
     }
    ],
    "phrase": 0
   },
   {
    "start": 133.62,
    "end": 138.08,
    "text": "obsessed with the 80s, rocking plaid like lately, have you seen the news?",
    "words": [
     {
      "t": "obsessed",
      "s": 133.62,
      "e": 134.08
     },
     {
      "t": "with",
      "s": 134.08,
      "e": 134.36
     },
     {
      "t": "the",
      "s": 134.36,
      "e": 134.64
     },
     {
      "t": "80s,",
      "s": 134.64,
      "e": 135.12
     },
     {
      "t": "rocking",
      "s": 135.14,
      "e": 135.36
     },
     {
      "t": "plaid",
      "s": 135.36,
      "e": 135.96
     },
     {
      "t": "like",
      "s": 135.96,
      "e": 136.18
     },
     {
      "t": "lately,",
      "s": 136.18,
      "e": 136.6
     },
     {
      "t": "have",
      "s": 136.86,
      "e": 137.0
     },
     {
      "t": "you",
      "s": 137.0,
      "e": 137.14
     },
     {
      "t": "seen",
      "s": 137.14,
      "e": 137.44
     },
     {
      "t": "the",
      "s": 137.44,
      "e": 137.68
     },
     {
      "t": "news?",
      "s": 137.68,
      "e": 138.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 138.54,
    "end": 143.7,
    "text": "fuck, I sure aint looked on into too much bullshit, going on in this bitch to quit, rather hit a split than split",
    "words": [
     {
      "t": "fuck,",
      "s": 138.54,
      "e": 138.78
     },
     {
      "t": "I",
      "s": 138.92,
      "e": 139.02
     },
     {
      "t": "sure",
      "s": 139.02,
      "e": 139.18
     },
     {
      "t": "aint",
      "s": 139.18,
      "e": 139.4
     },
     {
      "t": "looked",
      "s": 139.4,
      "e": 139.62
     },
     {
      "t": "on",
      "s": 139.62,
      "e": 139.92
     },
     {
      "t": "into",
      "s": 139.92,
      "e": 140.2
     },
     {
      "t": "too",
      "s": 140.2,
      "e": 140.46
     },
     {
      "t": "much",
      "s": 140.46,
      "e": 140.7
     },
     {
      "t": "bullshit,",
      "s": 140.7,
      "e": 141.14
     },
     {
      "t": "going",
      "s": 141.22,
      "e": 141.6
     },
     {
      "t": "on",
      "s": 141.6,
      "e": 141.88
     },
     {
      "t": "in",
      "s": 141.88,
      "e": 142.0
     },
     {
      "t": "this",
      "s": 142.0,
      "e": 142.12
     },
     {
      "t": "bitch",
      "s": 142.12,
      "e": 142.24
     },
     {
      "t": "to",
      "s": 142.24,
      "e": 142.42
     },
     {
      "t": "quit,",
      "s": 142.42,
      "e": 142.66
     },
     {
      "t": "rather",
      "s": 142.78,
      "e": 142.9
     },
     {
      "t": "hit",
      "s": 142.9,
      "e": 143.08
     },
     {
      "t": "a",
      "s": 143.08,
      "e": 143.18
     },
     {
      "t": "split",
      "s": 143.18,
      "e": 143.3
     },
     {
      "t": "than",
      "s": 143.3,
      "e": 143.52
     },
     {
      "t": "split",
      "s": 143.52,
      "e": 143.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 143.7,
    "end": 148.92,
    "text": "yo, wake three ways like a banana, bandana, feet, fingers, lux and ten, I wanna beat the contender",
    "words": [
     {
      "t": "yo,",
      "s": 143.7,
      "e": 143.98
     },
     {
      "t": "wake",
      "s": 144.1,
      "e": 144.24
     },
     {
      "t": "three",
      "s": 144.24,
      "e": 144.46
     },
     {
      "t": "ways",
      "s": 144.46,
      "e": 144.7
     },
     {
      "t": "like",
      "s": 144.7,
      "e": 144.86
     },
     {
      "t": "a",
      "s": 144.86,
      "e": 144.96
     },
     {
      "t": "banana,",
      "s": 144.96,
      "e": 145.28
     },
     {
      "t": "bandana,",
      "s": 145.6,
      "e": 146.04
     },
     {
      "t": "feet,",
      "s": 146.3,
      "e": 146.38
     },
     {
      "t": "fingers,",
      "s": 146.44,
      "e": 146.8
     },
     {
      "t": "lux",
      "s": 146.96,
      "e": 147.06
     },
     {
      "t": "and",
      "s": 147.06,
      "e": 147.3
     },
     {
      "t": "ten,",
      "s": 147.3,
      "e": 147.52
     },
     {
      "t": "I",
      "s": 147.66,
      "e": 147.76
     },
     {
      "t": "wanna",
      "s": 147.76,
      "e": 147.96
     },
     {
      "t": "beat",
      "s": 147.96,
      "e": 148.18
     },
     {
      "t": "the",
      "s": 148.18,
      "e": 148.36
     },
     {
      "t": "contender",
      "s": 148.36,
      "e": 148.92
     }
    ],
    "phrase": 0
   },
   {
    "start": 148.92,
    "end": 154.3,
    "text": "I need some new tender, this fire be burning, dimmer shit, is this the ending of my inner?",
    "words": [
     {
      "t": "I",
      "s": 148.92,
      "e": 149.22
     },
     {
      "t": "need",
      "s": 149.22,
      "e": 149.44
     },
     {
      "t": "some",
      "s": 149.44,
      "e": 149.66
     },
     {
      "t": "new",
      "s": 149.66,
      "e": 149.92
     },
     {
      "t": "tender,",
      "s": 149.92,
      "e": 150.26
     },
     {
      "t": "this",
      "s": 150.46,
      "e": 150.58
     },
     {
      "t": "fire",
      "s": 150.58,
      "e": 150.9
     },
     {
      "t": "be",
      "s": 150.9,
      "e": 151.2
     },
     {
      "t": "burning,",
      "s": 151.2,
      "e": 151.56
     },
     {
      "t": "dimmer",
      "s": 151.74,
      "e": 152.1
     },
     {
      "t": "shit,",
      "s": 152.1,
      "e": 152.36
     },
     {
      "t": "is",
      "s": 152.38,
      "e": 152.62
     },
     {
      "t": "this",
      "s": 152.62,
      "e": 152.78
     },
     {
      "t": "the",
      "s": 152.78,
      "e": 153.0
     },
     {
      "t": "ending",
      "s": 153.0,
      "e": 153.34
     },
     {
      "t": "of",
      "s": 153.34,
      "e": 153.68
     },
     {
      "t": "my",
      "s": 153.68,
      "e": 153.9
     },
     {
      "t": "inner?",
      "s": 153.9,
      "e": 154.3
     }
    ],
    "phrase": 0
   },
   {
    "start": 154.74,
    "end": 161.68,
    "text": "monologue, how odd, it said oh yes, I'm terrified, consider this shit, verified, lost in the burden, meadows are mine",
    "words": [
     {
      "t": "monologue,",
      "s": 154.74,
      "e": 155.18
     },
     {
      "t": "how",
      "s": 155.48,
      "e": 155.68
     },
     {
      "t": "odd,",
      "s": 155.68,
      "e": 156.16
     },
     {
      "t": "it",
      "s": 156.38,
      "e": 156.5
     },
     {
      "t": "said",
      "s": 156.5,
      "e": 156.7
     },
     {
      "t": "oh",
      "s": 156.7,
      "e": 156.86
     },
     {
      "t": "yes,",
      "s": 156.86,
      "e": 157.14
     },
     {
      "t": "I'm",
      "s": 157.26,
      "e": 157.44
     },
     {
      "t": "terrified,",
      "s": 157.44,
      "e": 157.9
     },
     {
      "t": "consider",
      "s": 158.14,
      "e": 158.44
     },
     {
      "t": "this",
      "s": 158.44,
      "e": 158.72
     },
     {
      "t": "shit,",
      "s": 158.72,
      "e": 158.96
     },
     {
      "t": "verified,",
      "s": 159.06,
      "e": 159.46
     },
     {
      "t": "lost",
      "s": 159.64,
      "e": 160.04
     },
     {
      "t": "in",
      "s": 160.04,
      "e": 160.22
     },
     {
      "t": "the",
      "s": 160.22,
      "e": 160.3
     },
     {
      "t": "burden,",
      "s": 160.3,
      "e": 160.56
     },
     {
      "t": "meadows",
      "s": 160.72,
      "e": 161.16
     },
     {
      "t": "are",
      "s": 161.16,
      "e": 161.36
     },
     {
      "t": "mine",
      "s": 161.36,
      "e": 161.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 161.68,
    "end": 168.5,
    "text": "my anxiety show, know how to climb, okay do it, but a distance, step out on a step, F and J bullet sweat",
    "words": [
     {
      "t": "my",
      "s": 161.68,
      "e": 162.02
     },
     {
      "t": "anxiety",
      "s": 162.02,
      "e": 162.68
     },
     {
      "t": "show,",
      "s": 162.68,
      "e": 163.14
     },
     {
      "t": "know",
      "s": 163.36,
      "e": 163.6
     },
     {
      "t": "how",
      "s": 163.6,
      "e": 164.1
     },
     {
      "t": "to",
      "s": 164.1,
      "e": 164.38
     },
     {
      "t": "climb,",
      "s": 164.38,
      "e": 164.9
     },
     {
      "t": "okay",
      "s": 165.14,
      "e": 165.48
     },
     {
      "t": "do",
      "s": 165.48,
      "e": 165.76
     },
     {
      "t": "it,",
      "s": 165.76,
      "e": 165.96
     },
     {
      "t": "but",
      "s": 166.02,
      "e": 166.12
     },
     {
      "t": "a",
      "s": 166.12,
      "e": 166.26
     },
     {
      "t": "distance,",
      "s": 166.26,
      "e": 166.46
     },
     {
      "t": "step",
      "s": 166.66,
      "e": 166.82
     },
     {
      "t": "out",
      "s": 166.82,
      "e": 167.04
     },
     {
      "t": "on",
      "s": 167.04,
      "e": 167.2
     },
     {
      "t": "a",
      "s": 167.2,
      "e": 167.28
     },
     {
      "t": "step,",
      "s": 167.28,
      "e": 167.44
     },
     {
      "t": "F",
      "s": 167.56,
      "e": 167.74
     },
     {
      "t": "and",
      "s": 167.74,
      "e": 167.9
     },
     {
      "t": "J",
      "s": 167.9,
      "e": 168.1
     },
     {
      "t": "bullet",
      "s": 168.1,
      "e": 168.3
     },
     {
      "t": "sweat",
      "s": 168.3,
      "e": 168.5
     }
    ],
    "phrase": 0
   },
   {
    "start": 168.5,
    "end": 171.86,
    "text": "I'm jumping and dismantling reasons to breathe, will it be okay, it never has yet",
    "words": [
     {
      "t": "I'm",
      "s": 168.5,
      "e": 168.8
     },
     {
      "t": "jumping",
      "s": 168.8,
      "e": 169.0
     },
     {
      "t": "and",
      "s": 169.0,
      "e": 169.2
     },
     {
      "t": "dismantling",
      "s": 169.2,
      "e": 169.56
     },
     {
      "t": "reasons",
      "s": 169.56,
      "e": 169.98
     },
     {
      "t": "to",
      "s": 169.98,
      "e": 170.18
     },
     {
      "t": "breathe,",
      "s": 170.18,
      "e": 170.36
     },
     {
      "t": "will",
      "s": 170.44,
      "e": 170.5
     },
     {
      "t": "it",
      "s": 170.5,
      "e": 170.6
     },
     {
      "t": "be",
      "s": 170.6,
      "e": 170.72
     },
     {
      "t": "okay,",
      "s": 170.72,
      "e": 170.96
     },
     {
      "t": "it",
      "s": 171.06,
      "e": 171.18
     },
     {
      "t": "never",
      "s": 171.18,
      "e": 171.4
     },
     {
      "t": "has",
      "s": 171.4,
      "e": 171.68
     },
     {
      "t": "yet",
      "s": 171.68,
      "e": 171.86
     }
    ],
    "phrase": 0
   },
   {
    "start": 171.86,
    "end": 176.22,
    "text": "I believe, reality come through with a tight grasp, run your neck in a bitch smack for that ass",
    "words": [
     {
      "t": "I",
      "s": 171.86,
      "e": 172.04
     },
     {
      "t": "believe,",
      "s": 172.04,
      "e": 172.32
     },
     {
      "t": "reality",
      "s": 172.44,
      "e": 172.74
     },
     {
      "t": "come",
      "s": 172.74,
      "e": 173.16
     },
     {
      "t": "through",
      "s": 173.16,
      "e": 173.4
     },
     {
      "t": "with",
      "s": 173.4,
      "e": 173.58
     },
     {
      "t": "a",
      "s": 173.58,
      "e": 173.68
     },
     {
      "t": "tight",
      "s": 173.68,
      "e": 173.8
     },
     {
      "t": "grasp,",
      "s": 173.8,
      "e": 174.18
     },
     {
      "t": "run",
      "s": 174.28,
      "e": 174.46
     },
     {
      "t": "your",
      "s": 174.46,
      "e": 174.54
     },
     {
      "t": "neck",
      "s": 174.54,
      "e": 174.74
     },
     {
      "t": "in",
      "s": 174.74,
      "e": 174.88
     },
     {
      "t": "a",
      "s": 174.88,
      "e": 174.98
     },
     {
      "t": "bitch",
      "s": 174.98,
      "e": 175.14
     },
     {
      "t": "smack",
      "s": 175.14,
      "e": 175.34
     },
     {
      "t": "for",
      "s": 175.34,
      "e": 175.58
     },
     {
      "t": "that",
      "s": 175.58,
      "e": 175.88
     },
     {
      "t": "ass",
      "s": 175.88,
      "e": 176.22
     }
    ],
    "phrase": 0
   },
   {
    "start": 176.22,
    "end": 179.64,
    "text": "nothing like the imminent head of chance, always beckoning for another damn dance",
    "words": [
     {
      "t": "nothing",
      "s": 176.22,
      "e": 176.38
     },
     {
      "t": "like",
      "s": 176.38,
      "e": 176.62
     },
     {
      "t": "the",
      "s": 176.62,
      "e": 176.7
     },
     {
      "t": "imminent",
      "s": 176.7,
      "e": 176.96
     },
     {
      "t": "head",
      "s": 176.96,
      "e": 177.38
     },
     {
      "t": "of",
      "s": 177.38,
      "e": 177.54
     },
     {
      "t": "chance,",
      "s": 177.54,
      "e": 177.92
     },
     {
      "t": "always",
      "s": 178.08,
      "e": 178.22
     },
     {
      "t": "beckoning",
      "s": 178.22,
      "e": 178.52
     },
     {
      "t": "for",
      "s": 178.52,
      "e": 178.8
     },
     {
      "t": "another",
      "s": 178.8,
      "e": 179.08
     },
     {
      "t": "damn",
      "s": 179.08,
      "e": 179.32
     },
     {
      "t": "dance",
      "s": 179.32,
      "e": 179.64
     }
    ],
    "phrase": 0
   },
   {
    "start": 179.64,
    "end": 184.96,
    "text": "a glance, peace worth frozen in the stance, to leave an earth, couldn't contain or enhance",
    "words": [
     {
      "t": "a",
      "s": 179.64,
      "e": 179.82
     },
     {
      "t": "glance,",
      "s": 179.82,
      "e": 180.02
     },
     {
      "t": "peace",
      "s": 180.26,
      "e": 180.4
     },
     {
      "t": "worth",
      "s": 180.4,
      "e": 180.64
     },
     {
      "t": "frozen",
      "s": 180.64,
      "e": 180.92
     },
     {
      "t": "in",
      "s": 180.92,
      "e": 181.32
     },
     {
      "t": "the",
      "s": 181.32,
      "e": 181.48
     },
     {
      "t": "stance,",
      "s": 181.48,
      "e": 181.88
     },
     {
      "t": "to",
      "s": 182.02,
      "e": 182.18
     },
     {
      "t": "leave",
      "s": 182.18,
      "e": 182.42
     },
     {
      "t": "an",
      "s": 182.42,
      "e": 182.6
     },
     {
      "t": "earth,",
      "s": 182.6,
      "e": 182.9
     },
     {
      "t": "couldn't",
      "s": 183.18,
      "e": 183.48
     },
     {
      "t": "contain",
      "s": 183.48,
      "e": 184.02
     },
     {
      "t": "or",
      "s": 184.02,
      "e": 184.4
     },
     {
      "t": "enhance",
      "s": 184.4,
      "e": 184.96
     }
    ],
    "phrase": 0
   },
   {
    "start": 184.96,
    "end": 189.24,
    "text": "so yeah, I'm out in space, suffocating on the mirror, new much, struggle with making",
    "words": [
     {
      "t": "so",
      "s": 184.96,
      "e": 185.44
     },
     {
      "t": "yeah,",
      "s": 185.44,
      "e": 185.66
     },
     {
      "t": "I'm",
      "s": 185.72,
      "e": 185.96
     },
     {
      "t": "out",
      "s": 185.96,
      "e": 186.12
     },
     {
      "t": "in",
      "s": 186.12,
      "e": 186.3
     },
     {
      "t": "space,",
      "s": 186.3,
      "e": 186.54
     },
     {
      "t": "suffocating",
      "s": 186.74,
      "e": 187.54
     },
     {
      "t": "on",
      "s": 187.54,
      "e": 187.8
     },
     {
      "t": "the",
      "s": 187.8,
      "e": 187.9
     },
     {
      "t": "mirror,",
      "s": 187.9,
      "e": 188.04
     },
     {
      "t": "new",
      "s": 188.1,
      "e": 188.28
     },
     {
      "t": "much,",
      "s": 188.28,
      "e": 188.5
     },
     {
      "t": "struggle",
      "s": 188.58,
      "e": 188.72
     },
     {
      "t": "with",
      "s": 188.72,
      "e": 188.9
     },
     {
      "t": "making",
      "s": 188.9,
      "e": 189.24
     }
    ],
    "phrase": 0
   },
   {
    "start": 189.24,
    "end": 193.74,
    "text": "unwilling muggle, but I rush to break it, till I cast that spell, that lets me fake it, the only mood trying",
    "words": [
     {
      "t": "unwilling",
      "s": 189.24,
      "e": 189.78
     },
     {
      "t": "muggle,",
      "s": 189.78,
      "e": 190.06
     },
     {
      "t": "but",
      "s": 190.06,
      "e": 190.22
     },
     {
      "t": "I",
      "s": 190.22,
      "e": 190.32
     },
     {
      "t": "rush",
      "s": 190.32,
      "e": 190.48
     },
     {
      "t": "to",
      "s": 190.48,
      "e": 190.64
     },
     {
      "t": "break",
      "s": 190.64,
      "e": 190.94
     },
     {
      "t": "it,",
      "s": 190.94,
      "e": 191.14
     },
     {
      "t": "till",
      "s": 191.14,
      "e": 191.3
     },
     {
      "t": "I",
      "s": 191.3,
      "e": 191.4
     },
     {
      "t": "cast",
      "s": 191.4,
      "e": 191.62
     },
     {
      "t": "that",
      "s": 191.62,
      "e": 191.78
     },
     {
      "t": "spell,",
      "s": 191.78,
      "e": 192.0
     },
     {
      "t": "that",
      "s": 192.04,
      "e": 192.22
     },
     {
      "t": "lets",
      "s": 192.22,
      "e": 192.48
     },
     {
      "t": "me",
      "s": 192.48,
      "e": 192.64
     },
     {
      "t": "fake",
      "s": 192.64,
      "e": 192.92
     },
     {
      "t": "it,",
      "s": 192.92,
      "e": 193.04
     },
     {
      "t": "the",
      "s": 193.08,
      "e": 193.16
     },
     {
      "t": "only",
      "s": 193.16,
      "e": 193.3
     },
     {
      "t": "mood",
      "s": 193.3,
      "e": 193.56
     },
     {
      "t": "trying",
      "s": 193.56,
      "e": 193.74
     }
    ],
    "phrase": 0
   },
   {
    "start": 193.74,
    "end": 197.48,
    "text": "I always throw my paint on my hands, throw my throat, choking down evil, my eyes roll so far back",
    "words": [
     {
      "t": "I",
      "s": 193.74,
      "e": 193.86
     },
     {
      "t": "always",
      "s": 193.86,
      "e": 194.02
     },
     {
      "t": "throw",
      "s": 194.02,
      "e": 194.12
     },
     {
      "t": "my",
      "s": 194.12,
      "e": 194.22
     },
     {
      "t": "paint",
      "s": 194.22,
      "e": 194.44
     },
     {
      "t": "on",
      "s": 194.44,
      "e": 194.56
     },
     {
      "t": "my",
      "s": 194.56,
      "e": 194.7
     },
     {
      "t": "hands,",
      "s": 194.7,
      "e": 194.86
     },
     {
      "t": "throw",
      "s": 194.92,
      "e": 195.0
     },
     {
      "t": "my",
      "s": 195.0,
      "e": 195.1
     },
     {
      "t": "throat,",
      "s": 195.1,
      "e": 195.26
     },
     {
      "t": "choking",
      "s": 195.62,
      "e": 195.66
     },
     {
      "t": "down",
      "s": 195.66,
      "e": 195.94
     },
     {
      "t": "evil,",
      "s": 195.94,
      "e": 196.22
     },
     {
      "t": "my",
      "s": 196.34,
      "e": 196.44
     },
     {
      "t": "eyes",
      "s": 196.44,
      "e": 196.62
     },
     {
      "t": "roll",
      "s": 196.62,
      "e": 196.8
     },
     {
      "t": "so",
      "s": 196.8,
      "e": 197.0
     },
     {
      "t": "far",
      "s": 197.0,
      "e": 197.26
     },
     {
      "t": "back",
      "s": 197.26,
      "e": 197.48
     }
    ],
    "phrase": 0
   },
   {
    "start": 197.48,
    "end": 202.62,
    "text": "I'm looking down into my own optic nerves, unbound, vitreous humor, wicked away by memories",
    "words": [
     {
      "t": "I'm",
      "s": 197.48,
      "e": 197.74
     },
     {
      "t": "looking",
      "s": 197.74,
      "e": 197.9
     },
     {
      "t": "down",
      "s": 197.9,
      "e": 198.16
     },
     {
      "t": "into",
      "s": 198.16,
      "e": 198.42
     },
     {
      "t": "my",
      "s": 198.42,
      "e": 198.64
     },
     {
      "t": "own",
      "s": 198.64,
      "e": 198.82
     },
     {
      "t": "optic",
      "s": 198.82,
      "e": 199.14
     },
     {
      "t": "nerves,",
      "s": 199.14,
      "e": 199.62
     },
     {
      "t": "unbound,",
      "s": 199.8,
      "e": 200.18
     },
     {
      "t": "vitreous",
      "s": 200.34,
      "e": 200.82
     },
     {
      "t": "humor,",
      "s": 200.82,
      "e": 201.06
     },
     {
      "t": "wicked",
      "s": 201.24,
      "e": 201.44
     },
     {
      "t": "away",
      "s": 201.44,
      "e": 201.78
     },
     {
      "t": "by",
      "s": 201.78,
      "e": 202.02
     },
     {
      "t": "memories",
      "s": 202.02,
      "e": 202.62
     }
    ],
    "phrase": 0
   },
   {
    "start": 202.62,
    "end": 206.94,
    "text": "down to the core of my inner peace, but the shit is infected and decaying",
    "words": [
     {
      "t": "down",
      "s": 202.62,
      "e": 203.16
     },
     {
      "t": "to",
      "s": 203.16,
      "e": 203.32
     },
     {
      "t": "the",
      "s": 203.32,
      "e": 203.42
     },
     {
      "t": "core",
      "s": 203.42,
      "e": 203.62
     },
     {
      "t": "of",
      "s": 203.62,
      "e": 203.76
     },
     {
      "t": "my",
      "s": 203.76,
      "e": 203.88
     },
     {
      "t": "inner",
      "s": 203.88,
      "e": 204.12
     },
     {
      "t": "peace,",
      "s": 204.12,
      "e": 204.6
     },
     {
      "t": "but",
      "s": 204.62,
      "e": 205.06
     },
     {
      "t": "the",
      "s": 205.06,
      "e": 205.16
     },
     {
      "t": "shit",
      "s": 205.16,
      "e": 205.32
     },
     {
      "t": "is",
      "s": 205.32,
      "e": 205.5
     },
     {
      "t": "infected",
      "s": 205.5,
      "e": 205.88
     },
     {
      "t": "and",
      "s": 205.88,
      "e": 206.24
     },
     {
      "t": "decaying",
      "s": 206.24,
      "e": 206.94
     }
    ],
    "phrase": 0
   },
   {
    "start": 206.94,
    "end": 212.06,
    "text": "and these words are but, me delaying, just relaying my slow and nethered, a bold decline",
    "words": [
     {
      "t": "and",
      "s": 206.94,
      "e": 207.12
     },
     {
      "t": "these",
      "s": 207.12,
      "e": 207.28
     },
     {
      "t": "words",
      "s": 207.28,
      "e": 207.56
     },
     {
      "t": "are",
      "s": 207.56,
      "e": 207.76
     },
     {
      "t": "but,",
      "s": 207.76,
      "e": 207.94
     },
     {
      "t": "me",
      "s": 208.22,
      "e": 208.38
     },
     {
      "t": "delaying,",
      "s": 208.38,
      "e": 209.08
     },
     {
      "t": "just",
      "s": 209.18,
      "e": 209.26
     },
     {
      "t": "relaying",
      "s": 209.26,
      "e": 209.96
     },
     {
      "t": "my",
      "s": 209.96,
      "e": 210.1
     },
     {
      "t": "slow",
      "s": 210.1,
      "e": 210.3
     },
     {
      "t": "and",
      "s": 210.3,
      "e": 210.62
     },
     {
      "t": "nethered,",
      "s": 210.62,
      "e": 211.16
     },
     {
      "t": "a",
      "s": 211.26,
      "e": 211.26
     },
     {
      "t": "bold",
      "s": 211.26,
      "e": 211.46
     },
     {
      "t": "decline",
      "s": 211.46,
      "e": 212.06
     }
    ],
    "phrase": 0
   },
   {
    "start": 212.06,
    "end": 214.66,
    "text": "to nothing, so something can then be refined",
    "words": [
     {
      "t": "to",
      "s": 212.06,
      "e": 212.26
     },
     {
      "t": "nothing,",
      "s": 212.26,
      "e": 212.6
     },
     {
      "t": "so",
      "s": 212.76,
      "e": 212.92
     },
     {
      "t": "something",
      "s": 212.92,
      "e": 213.3
     },
     {
      "t": "can",
      "s": 213.3,
      "e": 213.58
     },
     {
      "t": "then",
      "s": 213.58,
      "e": 213.84
     },
     {
      "t": "be",
      "s": 213.84,
      "e": 214.06
     },
     {
      "t": "refined",
      "s": 214.06,
      "e": 214.66
     }
    ],
    "phrase": 0
   },
   {
    "start": 217.84,
    "end": 222.58,
    "text": "sadistic, materialistic, you can't split wigs if you're too lost in the mystic",
    "words": [
     {
      "t": "sadistic,",
      "s": 217.84,
      "e": 218.42
     },
     {
      "t": "materialistic,",
      "s": 218.42,
      "e": 219.0
     },
     {
      "t": "you",
      "s": 219.1,
      "e": 219.26
     },
     {
      "t": "can't",
      "s": 219.26,
      "e": 219.7
     },
     {
      "t": "split",
      "s": 219.7,
      "e": 219.84
     },
     {
      "t": "wigs",
      "s": 219.84,
      "e": 220.32
     },
     {
      "t": "if",
      "s": 220.32,
      "e": 220.62
     },
     {
      "t": "you're",
      "s": 220.62,
      "e": 220.9
     },
     {
      "t": "too",
      "s": 220.9,
      "e": 221.02
     },
     {
      "t": "lost",
      "s": 221.02,
      "e": 221.56
     },
     {
      "t": "in",
      "s": 221.56,
      "e": 221.96
     },
     {
      "t": "the",
      "s": 221.96,
      "e": 222.1
     },
     {
      "t": "mystic",
      "s": 222.1,
      "e": 222.58
     }
    ],
    "phrase": 1
   },
   {
    "start": 222.58,
    "end": 228.64,
    "text": "I'm a mystic condensed with violent thrust, you can eat this dick, I'm cooking other rappers this quick",
    "words": [
     {
      "t": "I'm",
      "s": 222.58,
      "e": 222.84
     },
     {
      "t": "a",
      "s": 222.84,
      "e": 223.04
     },
     {
      "t": "mystic",
      "s": 223.04,
      "e": 223.58
     },
     {
      "t": "condensed",
      "s": 223.58,
      "e": 223.96
     },
     {
      "t": "with",
      "s": 223.96,
      "e": 224.52
     },
     {
      "t": "violent",
      "s": 224.52,
      "e": 225.06
     },
     {
      "t": "thrust,",
      "s": 225.06,
      "e": 225.48
     },
     {
      "t": "you",
      "s": 225.54,
      "e": 225.78
     },
     {
      "t": "can",
      "s": 225.78,
      "e": 226.0
     },
     {
      "t": "eat",
      "s": 226.0,
      "e": 226.24
     },
     {
      "t": "this",
      "s": 226.24,
      "e": 226.44
     },
     {
      "t": "dick,",
      "s": 226.44,
      "e": 226.66
     },
     {
      "t": "I'm",
      "s": 226.8,
      "e": 226.88
     },
     {
      "t": "cooking",
      "s": 226.88,
      "e": 227.18
     },
     {
      "t": "other",
      "s": 227.18,
      "e": 227.52
     },
     {
      "t": "rappers",
      "s": 227.52,
      "e": 227.84
     },
     {
      "t": "this",
      "s": 227.84,
      "e": 228.16
     },
     {
      "t": "quick",
      "s": 228.16,
      "e": 228.64
     }
    ],
    "phrase": 1
   },
   {
    "start": 228.64,
    "end": 233.18,
    "text": "get hit with a fist quick, buy a pacifist, you can't miss shit",
    "words": [
     {
      "t": "get",
      "s": 228.64,
      "e": 229.04
     },
     {
      "t": "hit",
      "s": 229.04,
      "e": 229.28
     },
     {
      "t": "with",
      "s": 229.28,
      "e": 229.7
     },
     {
      "t": "a",
      "s": 229.7,
      "e": 230.0
     },
     {
      "t": "fist",
      "s": 230.0,
      "e": 230.2
     },
     {
      "t": "quick,",
      "s": 230.2,
      "e": 230.58
     },
     {
      "t": "buy",
      "s": 230.74,
      "e": 231.04
     },
     {
      "t": "a",
      "s": 231.04,
      "e": 231.2
     },
     {
      "t": "pacifist,",
      "s": 231.2,
      "e": 231.92
     },
     {
      "t": "you",
      "s": 231.96,
      "e": 232.06
     },
     {
      "t": "can't",
      "s": 232.06,
      "e": 232.82
     },
     {
      "t": "miss",
      "s": 232.82,
      "e": 232.82
     },
     {
      "t": "shit",
      "s": 232.82,
      "e": 233.18
     }
    ],
    "phrase": 1
   },
   {
    "start": 233.18,
    "end": 237.34,
    "text": "pacifist, bitch I stay, liquid flowing through, leaving them levitate",
    "words": [
     {
      "t": "pacifist,",
      "s": 233.18,
      "e": 234.16
     },
     {
      "t": "bitch",
      "s": 234.22,
      "e": 234.44
     },
     {
      "t": "I",
      "s": 234.44,
      "e": 234.66
     },
     {
      "t": "stay,",
      "s": 234.66,
      "e": 234.92
     },
     {
      "t": "liquid",
      "s": 235.18,
      "e": 235.44
     },
     {
      "t": "flowing",
      "s": 235.44,
      "e": 235.84
     },
     {
      "t": "through,",
      "s": 235.84,
      "e": 236.2
     },
     {
      "t": "leaving",
      "s": 236.32,
      "e": 236.54
     },
     {
      "t": "them",
      "s": 236.54,
      "e": 236.86
     },
     {
      "t": "levitate",
      "s": 236.86,
      "e": 237.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 237.34,
    "end": 241.52,
    "text": "and textures bright and vivid, there's no peace, mirror war is given",
    "words": [
     {
      "t": "and",
      "s": 237.34,
      "e": 237.72
     },
     {
      "t": "textures",
      "s": 237.72,
      "e": 238.06
     },
     {
      "t": "bright",
      "s": 238.06,
      "e": 238.36
     },
     {
      "t": "and",
      "s": 238.36,
      "e": 238.62
     },
     {
      "t": "vivid,",
      "s": 238.62,
      "e": 238.9
     },
     {
      "t": "there's",
      "s": 239.08,
      "e": 239.32
     },
     {
      "t": "no",
      "s": 239.32,
      "e": 239.46
     },
     {
      "t": "peace,",
      "s": 239.46,
      "e": 239.76
     },
     {
      "t": "mirror",
      "s": 239.94,
      "e": 240.22
     },
     {
      "t": "war",
      "s": 240.22,
      "e": 240.72
     },
     {
      "t": "is",
      "s": 240.72,
      "e": 241.14
     },
     {
      "t": "given",
      "s": 241.14,
      "e": 241.52
     }
    ],
    "phrase": 1
   },
   {
    "start": 241.52,
    "end": 245.98,
    "text": "I may lose the battle, but I'm persistent, driven by a deeper vision",
    "words": [
     {
      "t": "I",
      "s": 241.52,
      "e": 241.88
     },
     {
      "t": "may",
      "s": 241.88,
      "e": 242.02
     },
     {
      "t": "lose",
      "s": 242.02,
      "e": 242.28
     },
     {
      "t": "the",
      "s": 242.28,
      "e": 242.5
     },
     {
      "t": "battle,",
      "s": 242.5,
      "e": 242.86
     },
     {
      "t": "but",
      "s": 242.86,
      "e": 243.2
     },
     {
      "t": "I'm",
      "s": 243.2,
      "e": 243.44
     },
     {
      "t": "persistent,",
      "s": 243.44,
      "e": 243.88
     },
     {
      "t": "driven",
      "s": 244.08,
      "e": 244.34
     },
     {
      "t": "by",
      "s": 244.34,
      "e": 244.7
     },
     {
      "t": "a",
      "s": 244.7,
      "e": 244.96
     },
     {
      "t": "deeper",
      "s": 244.96,
      "e": 245.2
     },
     {
      "t": "vision",
      "s": 245.2,
      "e": 245.98
     }
    ],
    "phrase": 1
   },
   {
    "start": 245.98,
    "end": 249.56,
    "text": "this sound inspired by commission, from brookling and on",
    "words": [
     {
      "t": "this",
      "s": 245.98,
      "e": 246.42
     },
     {
      "t": "sound",
      "s": 246.42,
      "e": 246.7
     },
     {
      "t": "inspired",
      "s": 246.7,
      "e": 247.18
     },
     {
      "t": "by",
      "s": 247.18,
      "e": 247.46
     },
     {
      "t": "commission,",
      "s": 247.46,
      "e": 248.02
     },
     {
      "t": "from",
      "s": 248.22,
      "e": 248.56
     },
     {
      "t": "brookling",
      "s": 248.56,
      "e": 249.08
     },
     {
      "t": "and",
      "s": 249.08,
      "e": 249.26
     },
     {
      "t": "on",
      "s": 249.26,
      "e": 249.56
     }
    ],
    "phrase": 1
   },
   {
    "start": 249.56,
    "end": 252.86,
    "text": "leaving victims bodies strewn on both sides of the schism",
    "words": [
     {
      "t": "leaving",
      "s": 249.56,
      "e": 250.16
     },
     {
      "t": "victims",
      "s": 250.16,
      "e": 250.6
     },
     {
      "t": "bodies",
      "s": 250.6,
      "e": 251.08
     },
     {
      "t": "strewn",
      "s": 251.08,
      "e": 251.44
     },
     {
      "t": "on",
      "s": 251.44,
      "e": 251.64
     },
     {
      "t": "both",
      "s": 251.64,
      "e": 251.8
     },
     {
      "t": "sides",
      "s": 251.8,
      "e": 252.06
     },
     {
      "t": "of",
      "s": 252.06,
      "e": 252.3
     },
     {
      "t": "the",
      "s": 252.3,
      "e": 252.46
     },
     {
      "t": "schism",
      "s": 252.46,
      "e": 252.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 252.86,
    "end": 257.1,
    "text": "I perpetrate with a cult, wisdom for those who still need convincing",
    "words": [
     {
      "t": "I",
      "s": 252.86,
      "e": 253.14
     },
     {
      "t": "perpetrate",
      "s": 253.14,
      "e": 253.74
     },
     {
      "t": "with",
      "s": 253.74,
      "e": 254.0
     },
     {
      "t": "a",
      "s": 254.0,
      "e": 254.22
     },
     {
      "t": "cult,",
      "s": 254.22,
      "e": 254.46
     },
     {
      "t": "wisdom",
      "s": 254.62,
      "e": 255.0
     },
     {
      "t": "for",
      "s": 255.0,
      "e": 255.3
     },
     {
      "t": "those",
      "s": 255.3,
      "e": 255.52
     },
     {
      "t": "who",
      "s": 255.52,
      "e": 255.72
     },
     {
      "t": "still",
      "s": 255.72,
      "e": 255.92
     },
     {
      "t": "need",
      "s": 255.92,
      "e": 256.52
     },
     {
      "t": "convincing",
      "s": 256.52,
      "e": 257.1
     }
    ],
    "phrase": 1
   },
   {
    "start": 257.1,
    "end": 259.78,
    "text": "listen to the motives, I am commencing",
    "words": [
     {
      "t": "listen",
      "s": 257.1,
      "e": 257.52
     },
     {
      "t": "to",
      "s": 257.52,
      "e": 257.9
     },
     {
      "t": "the",
      "s": 257.9,
      "e": 258.08
     },
     {
      "t": "motives,",
      "s": 258.08,
      "e": 258.44
     },
     {
      "t": "I",
      "s": 258.44,
      "e": 258.88
     },
     {
      "t": "am",
      "s": 258.88,
      "e": 259.02
     },
     {
      "t": "commencing",
      "s": 259.02,
      "e": 259.78
     }
    ],
    "phrase": 1
   },
   {
    "start": 259.78,
    "end": 263.2,
    "text": "for cooking, go here in prophetic systems, no shit's given",
    "words": [
     {
      "t": "for",
      "s": 259.78,
      "e": 260.24
     },
     {
      "t": "cooking,",
      "s": 260.24,
      "e": 260.62
     },
     {
      "t": "go",
      "s": 260.84,
      "e": 260.94
     },
     {
      "t": "here",
      "s": 260.94,
      "e": 261.18
     },
     {
      "t": "in",
      "s": 261.18,
      "e": 261.38
     },
     {
      "t": "prophetic",
      "s": 261.38,
      "e": 261.74
     },
     {
      "t": "systems,",
      "s": 261.74,
      "e": 262.38
     },
     {
      "t": "no",
      "s": 262.5,
      "e": 262.64
     },
     {
      "t": "shit's",
      "s": 262.64,
      "e": 262.92
     },
     {
      "t": "given",
      "s": 262.92,
      "e": 263.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 263.2,
    "end": 266.64,
    "text": "near this unforgiving onslaught forever in commitment",
    "words": [
     {
      "t": "near",
      "s": 263.2,
      "e": 263.56
     },
     {
      "t": "this",
      "s": 263.56,
      "e": 263.78
     },
     {
      "t": "unforgiving",
      "s": 263.78,
      "e": 264.52
     },
     {
      "t": "onslaught",
      "s": 264.52,
      "e": 265.3
     },
     {
      "t": "forever",
      "s": 265.3,
      "e": 265.74
     },
     {
      "t": "in",
      "s": 265.74,
      "e": 266.14
     },
     {
      "t": "commitment",
      "s": 266.14,
      "e": 266.64
     }
    ],
    "phrase": 1
   },
   {
    "start": 266.64,
    "end": 270.2,
    "text": "I keep them ready for any event, in demented forms",
    "words": [
     {
      "t": "I",
      "s": 266.64,
      "e": 266.98
     },
     {
      "t": "keep",
      "s": 266.98,
      "e": 267.18
     },
     {
      "t": "them",
      "s": 267.18,
      "e": 267.38
     },
     {
      "t": "ready",
      "s": 267.38,
      "e": 267.82
     },
     {
      "t": "for",
      "s": 267.82,
      "e": 268.02
     },
     {
      "t": "any",
      "s": 268.02,
      "e": 268.44
     },
     {
      "t": "event,",
      "s": 268.44,
      "e": 268.94
     },
     {
      "t": "in",
      "s": 269.08,
      "e": 269.34
     },
     {
      "t": "demented",
      "s": 269.34,
      "e": 269.66
     },
     {
      "t": "forms",
      "s": 269.66,
      "e": 270.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 270.2,
    "end": 274.36,
    "text": "they lost in lament, outfated to sit and be content",
    "words": [
     {
      "t": "they",
      "s": 270.2,
      "e": 270.44
     },
     {
      "t": "lost",
      "s": 270.44,
      "e": 270.8
     },
     {
      "t": "in",
      "s": 270.8,
      "e": 271.22
     },
     {
      "t": "lament,",
      "s": 271.22,
      "e": 271.78
     },
     {
      "t": "outfated",
      "s": 272.14,
      "e": 272.76
     },
     {
      "t": "to",
      "s": 272.76,
      "e": 273.1
     },
     {
      "t": "sit",
      "s": 273.1,
      "e": 273.34
     },
     {
      "t": "and",
      "s": 273.34,
      "e": 273.72
     },
     {
      "t": "be",
      "s": 273.72,
      "e": 273.92
     },
     {
      "t": "content",
      "s": 273.92,
      "e": 274.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 274.36,
    "end": 277.12,
    "text": "go to the grave and make peace in your ways",
    "words": [
     {
      "t": "go",
      "s": 274.36,
      "e": 275.22
     },
     {
      "t": "to",
      "s": 275.22,
      "e": 275.38
     },
     {
      "t": "the",
      "s": 275.38,
      "e": 275.5
     },
     {
      "t": "grave",
      "s": 275.5,
      "e": 275.7
     },
     {
      "t": "and",
      "s": 275.7,
      "e": 275.88
     },
     {
      "t": "make",
      "s": 275.88,
      "e": 276.1
     },
     {
      "t": "peace",
      "s": 276.1,
      "e": 276.36
     },
     {
      "t": "in",
      "s": 276.36,
      "e": 276.58
     },
     {
      "t": "your",
      "s": 276.58,
      "e": 276.76
     },
     {
      "t": "ways",
      "s": 276.76,
      "e": 277.12
     }
    ],
    "phrase": 1
   },
   {
    "start": 277.12,
    "end": 280.8,
    "text": "your body is just foreign to be rendered by the ravages",
    "words": [
     {
      "t": "your",
      "s": 277.12,
      "e": 277.38
     },
     {
      "t": "body",
      "s": 277.38,
      "e": 277.76
     },
     {
      "t": "is",
      "s": 277.76,
      "e": 278.06
     },
     {
      "t": "just",
      "s": 278.06,
      "e": 278.26
     },
     {
      "t": "foreign",
      "s": 278.26,
      "e": 278.7
     },
     {
      "t": "to",
      "s": 278.7,
      "e": 279.08
     },
     {
      "t": "be",
      "s": 279.08,
      "e": 279.32
     },
     {
      "t": "rendered",
      "s": 279.32,
      "e": 279.66
     },
     {
      "t": "by",
      "s": 279.66,
      "e": 280.02
     },
     {
      "t": "the",
      "s": 280.02,
      "e": 280.24
     },
     {
      "t": "ravages",
      "s": 280.24,
      "e": 280.8
     }
    ],
    "phrase": 1
   },
   {
    "start": 280.8,
    "end": 284.88,
    "text": "and through time might as well pitch a tent under tents",
    "words": [
     {
      "t": "and",
      "s": 280.8,
      "e": 281.38
     },
     {
      "t": "through",
      "s": 281.38,
      "e": 281.8
     },
     {
      "t": "time",
      "s": 281.8,
      "e": 282.26
     },
     {
      "t": "might",
      "s": 282.26,
      "e": 282.64
     },
     {
      "t": "as",
      "s": 282.64,
      "e": 282.84
     },
     {
      "t": "well",
      "s": 282.84,
      "e": 283.14
     },
     {
      "t": "pitch",
      "s": 283.14,
      "e": 283.48
     },
     {
      "t": "a",
      "s": 283.48,
      "e": 283.68
     },
     {
      "t": "tent",
      "s": 283.68,
      "e": 284.08
     },
     {
      "t": "under",
      "s": 284.08,
      "e": 284.44
     },
     {
      "t": "tents",
      "s": 284.44,
      "e": 284.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 284.88,
    "end": 288.48,
    "text": "of intense and tense, this is just a hint",
    "words": [
     {
      "t": "of",
      "s": 284.88,
      "e": 285.3
     },
     {
      "t": "intense",
      "s": 285.3,
      "e": 286.0
     },
     {
      "t": "and",
      "s": 286.0,
      "e": 286.32
     },
     {
      "t": "tense,",
      "s": 286.32,
      "e": 286.8
     },
     {
      "t": "this",
      "s": 286.96,
      "e": 287.42
     },
     {
      "t": "is",
      "s": 287.42,
      "e": 287.58
     },
     {
      "t": "just",
      "s": 287.58,
      "e": 287.8
     },
     {
      "t": "a",
      "s": 287.8,
      "e": 288.06
     },
     {
      "t": "hint",
      "s": 288.06,
      "e": 288.48
     }
    ],
    "phrase": 1
   },
   {
    "start": 288.48,
    "end": 292.22,
    "text": "don't get it twisted of actions to commit yet",
    "words": [
     {
      "t": "don't",
      "s": 288.48,
      "e": 289.34
     },
     {
      "t": "get",
      "s": 289.34,
      "e": 289.54
     },
     {
      "t": "it",
      "s": 289.54,
      "e": 289.74
     },
     {
      "t": "twisted",
      "s": 289.74,
      "e": 290.22
     },
     {
      "t": "of",
      "s": 290.22,
      "e": 290.72
     },
     {
      "t": "actions",
      "s": 290.72,
      "e": 290.96
     },
     {
      "t": "to",
      "s": 290.96,
      "e": 291.22
     },
     {
      "t": "commit",
      "s": 291.22,
      "e": 291.64
     },
     {
      "t": "yet",
      "s": 291.64,
      "e": 292.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 292.22,
    "end": 294.3,
    "text": "unconcent",
    "words": [
     {
      "t": "unconcent",
      "s": 292.22,
      "e": 294.3
     }
    ],
    "phrase": 1
   }
  ]
 },
 {
  "id": "0134bb04-cccd-492d-b5b1-8932207a438c",
  "title": "i ain't fuckin no dead bodies (this eternity)",
  "youtubeId": "frAqIbBPZnE",
  "playlist": "deffo",
  "duration": 223.133,
  "lines": [
   {
    "start": 4.86,
    "end": 13.36,
    "text": "I don't know, I don't know, I don't know, I don't know, I don't know, I don't know how to keep singing songs that",
    "words": [
     {
      "t": "I",
      "s": 4.86,
      "e": 5.46
     },
     {
      "t": "don't",
      "s": 5.46,
      "e": 5.8
     },
     {
      "t": "know,",
      "s": 5.8,
      "e": 5.96
     },
     {
      "t": "I",
      "s": 5.96,
      "e": 6.52
     },
     {
      "t": "don't",
      "s": 6.52,
      "e": 6.68
     },
     {
      "t": "know,",
      "s": 6.68,
      "e": 6.68
     },
     {
      "t": "I",
      "s": 6.68,
      "e": 7.06
     },
     {
      "t": "don't",
      "s": 7.06,
      "e": 7.36
     },
     {
      "t": "know,",
      "s": 7.36,
      "e": 7.36
     },
     {
      "t": "I",
      "s": 7.36,
      "e": 7.68
     },
     {
      "t": "don't",
      "s": 7.68,
      "e": 9.74
     },
     {
      "t": "know,",
      "s": 9.74,
      "e": 10.06
     },
     {
      "t": "I",
      "s": 10.06,
      "e": 10.5
     },
     {
      "t": "don't",
      "s": 10.5,
      "e": 10.66
     },
     {
      "t": "know,",
      "s": 10.66,
      "e": 10.86
     },
     {
      "t": "I",
      "s": 10.88,
      "e": 11.04
     },
     {
      "t": "don't",
      "s": 11.04,
      "e": 11.16
     },
     {
      "t": "know",
      "s": 11.16,
      "e": 11.4
     },
     {
      "t": "how",
      "s": 11.4,
      "e": 11.52
     },
     {
      "t": "to",
      "s": 11.52,
      "e": 11.7
     },
     {
      "t": "keep",
      "s": 11.7,
      "e": 12.1
     },
     {
      "t": "singing",
      "s": 12.1,
      "e": 12.62
     },
     {
      "t": "songs",
      "s": 12.62,
      "e": 13.06
     },
     {
      "t": "that",
      "s": 13.06,
      "e": 13.36
     }
    ],
    "phrase": 0
   },
   {
    "start": 13.36,
    "end": 14.28,
    "text": "don't improve",
    "words": [
     {
      "t": "don't",
      "s": 13.36,
      "e": 13.62
     },
     {
      "t": "improve",
      "s": 13.62,
      "e": 14.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 15.82,
    "end": 28.02,
    "text": "I know where we go, when we go in the day and don't you know, don't you know, don't you try to hammer on",
    "words": [
     {
      "t": "I",
      "s": 15.82,
      "e": 16.42
     },
     {
      "t": "know",
      "s": 16.42,
      "e": 17.02
     },
     {
      "t": "where",
      "s": 17.02,
      "e": 18.18
     },
     {
      "t": "we",
      "s": 18.18,
      "e": 18.44
     },
     {
      "t": "go,",
      "s": 18.44,
      "e": 18.82
     },
     {
      "t": "when",
      "s": 18.98,
      "e": 20.2
     },
     {
      "t": "we",
      "s": 20.2,
      "e": 20.44
     },
     {
      "t": "go",
      "s": 20.44,
      "e": 20.94
     },
     {
      "t": "in",
      "s": 20.94,
      "e": 21.98
     },
     {
      "t": "the",
      "s": 21.98,
      "e": 22.16
     },
     {
      "t": "day",
      "s": 22.16,
      "e": 22.6
     },
     {
      "t": "and",
      "s": 22.6,
      "e": 23.62
     },
     {
      "t": "don't",
      "s": 23.62,
      "e": 23.94
     },
     {
      "t": "you",
      "s": 23.94,
      "e": 24.1
     },
     {
      "t": "know,",
      "s": 24.1,
      "e": 24.4
     },
     {
      "t": "don't",
      "s": 24.64,
      "e": 25.48
     },
     {
      "t": "you",
      "s": 25.48,
      "e": 25.62
     },
     {
      "t": "know,",
      "s": 25.62,
      "e": 25.84
     },
     {
      "t": "don't",
      "s": 26.0,
      "e": 26.5
     },
     {
      "t": "you",
      "s": 26.5,
      "e": 26.62
     },
     {
      "t": "try",
      "s": 26.62,
      "e": 26.92
     },
     {
      "t": "to",
      "s": 26.92,
      "e": 27.16
     },
     {
      "t": "hammer",
      "s": 27.16,
      "e": 27.44
     },
     {
      "t": "on",
      "s": 27.44,
      "e": 28.02
     }
    ],
    "phrase": 1
   },
   {
    "start": 28.02,
    "end": 32.28,
    "text": "break the surface, that's the song I don't know what's right or wrong",
    "words": [
     {
      "t": "break",
      "s": 28.02,
      "e": 28.46
     },
     {
      "t": "the",
      "s": 28.46,
      "e": 28.68
     },
     {
      "t": "surface,",
      "s": 28.68,
      "e": 29.14
     },
     {
      "t": "that's",
      "s": 29.3,
      "e": 29.54
     },
     {
      "t": "the",
      "s": 29.54,
      "e": 29.66
     },
     {
      "t": "song",
      "s": 29.66,
      "e": 30.06
     },
     {
      "t": "I",
      "s": 30.06,
      "e": 30.48
     },
     {
      "t": "don't",
      "s": 30.48,
      "e": 30.7
     },
     {
      "t": "know",
      "s": 30.7,
      "e": 30.88
     },
     {
      "t": "what's",
      "s": 30.88,
      "e": 31.3
     },
     {
      "t": "right",
      "s": 31.3,
      "e": 31.48
     },
     {
      "t": "or",
      "s": 31.48,
      "e": 31.68
     },
     {
      "t": "wrong",
      "s": 31.68,
      "e": 32.28
     }
    ],
    "phrase": 1
   },
   {
    "start": 41.34,
    "end": 44.86,
    "text": "everything, kelevere pins, sweet telextro, tightly reefin",
    "words": [
     {
      "t": "everything,",
      "s": 41.34,
      "e": 41.78
     },
     {
      "t": "kelevere",
      "s": 41.78,
      "e": 42.22
     },
     {
      "t": "pins,",
      "s": 42.22,
      "e": 42.84
     },
     {
      "t": "sweet",
      "s": 43.1,
      "e": 43.32
     },
     {
      "t": "telextro,",
      "s": 43.32,
      "e": 43.9
     },
     {
      "t": "tightly",
      "s": 44.0,
      "e": 44.22
     },
     {
      "t": "reefin",
      "s": 44.22,
      "e": 44.86
     }
    ],
    "phrase": 2
   },
   {
    "start": 44.86,
    "end": 46.98,
    "text": "we make it add up, I am fair away bro",
    "words": [
     {
      "t": "we",
      "s": 44.86,
      "e": 45.08
     },
     {
      "t": "make",
      "s": 45.08,
      "e": 45.28
     },
     {
      "t": "it",
      "s": 45.28,
      "e": 45.42
     },
     {
      "t": "add",
      "s": 45.42,
      "e": 45.62
     },
     {
      "t": "up,",
      "s": 45.62,
      "e": 45.78
     },
     {
      "t": "I",
      "s": 45.82,
      "e": 45.94
     },
     {
      "t": "am",
      "s": 45.94,
      "e": 46.08
     },
     {
      "t": "fair",
      "s": 46.08,
      "e": 46.36
     },
     {
      "t": "away",
      "s": 46.36,
      "e": 46.66
     },
     {
      "t": "bro",
      "s": 46.66,
      "e": 46.98
     }
    ],
    "phrase": 2
   },
   {
    "start": 46.98,
    "end": 50.68,
    "text": "kalamata all of life, psilocybe duh who ya kumutua in da junt huh",
    "words": [
     {
      "t": "kalamata",
      "s": 46.98,
      "e": 47.62
     },
     {
      "t": "all",
      "s": 47.62,
      "e": 47.82
     },
     {
      "t": "of",
      "s": 47.82,
      "e": 47.92
     },
     {
      "t": "life,",
      "s": 47.92,
      "e": 48.1
     },
     {
      "t": "psilocybe",
      "s": 48.16,
      "e": 48.72
     },
     {
      "t": "duh",
      "s": 48.72,
      "e": 48.98
     },
     {
      "t": "who",
      "s": 48.98,
      "e": 49.32
     },
     {
      "t": "ya",
      "s": 49.32,
      "e": 49.42
     },
     {
      "t": "kumutua",
      "s": 49.42,
      "e": 49.9
     },
     {
      "t": "in",
      "s": 49.9,
      "e": 50.1
     },
     {
      "t": "da",
      "s": 50.1,
      "e": 50.2
     },
     {
      "t": "junt",
      "s": 50.2,
      "e": 50.38
     },
     {
      "t": "huh",
      "s": 50.38,
      "e": 50.68
     }
    ],
    "phrase": 2
   },
   {
    "start": 50.68,
    "end": 54.72,
    "text": "I'm in da hunt rez in past tribal cuntz runtz runtz them blanabas suxk",
    "words": [
     {
      "t": "I'm",
      "s": 50.68,
      "e": 51.0
     },
     {
      "t": "in",
      "s": 51.0,
      "e": 51.12
     },
     {
      "t": "da",
      "s": 51.12,
      "e": 51.26
     },
     {
      "t": "hunt",
      "s": 51.26,
      "e": 51.44
     },
     {
      "t": "rez",
      "s": 51.44,
      "e": 51.74
     },
     {
      "t": "in",
      "s": 51.74,
      "e": 51.94
     },
     {
      "t": "past",
      "s": 51.94,
      "e": 52.16
     },
     {
      "t": "tribal",
      "s": 52.16,
      "e": 52.6
     },
     {
      "t": "cuntz",
      "s": 52.6,
      "e": 52.96
     },
     {
      "t": "runtz",
      "s": 52.96,
      "e": 53.26
     },
     {
      "t": "runtz",
      "s": 53.26,
      "e": 53.66
     },
     {
      "t": "them",
      "s": 53.66,
      "e": 53.78
     },
     {
      "t": "blanabas",
      "s": 53.78,
      "e": 54.24
     },
     {
      "t": "suxk",
      "s": 54.24,
      "e": 54.72
     }
    ],
    "phrase": 2
   },
   {
    "start": 54.72,
    "end": 58.64,
    "text": "do vt fork, business luck, this style, my story vile",
    "words": [
     {
      "t": "do",
      "s": 54.72,
      "e": 54.94
     },
     {
      "t": "vt",
      "s": 54.94,
      "e": 55.16
     },
     {
      "t": "fork,",
      "s": 55.16,
      "e": 55.86
     },
     {
      "t": "business",
      "s": 55.86,
      "e": 56.06
     },
     {
      "t": "luck,",
      "s": 56.06,
      "e": 56.5
     },
     {
      "t": "this",
      "s": 56.5,
      "e": 56.78
     },
     {
      "t": "style,",
      "s": 56.78,
      "e": 57.12
     },
     {
      "t": "my",
      "s": 57.32,
      "e": 57.68
     },
     {
      "t": "story",
      "s": 57.68,
      "e": 58.04
     },
     {
      "t": "vile",
      "s": 58.04,
      "e": 58.64
     }
    ],
    "phrase": 2
   },
   {
    "start": 58.64,
    "end": 61.1,
    "text": "ink haigle, he'll make them mile and a half on the wild",
    "words": [
     {
      "t": "ink",
      "s": 58.64,
      "e": 58.82
     },
     {
      "t": "haigle,",
      "s": 58.82,
      "e": 59.24
     },
     {
      "t": "he'll",
      "s": 59.3,
      "e": 59.48
     },
     {
      "t": "make",
      "s": 59.48,
      "e": 59.64
     },
     {
      "t": "them",
      "s": 59.64,
      "e": 59.82
     },
     {
      "t": "mile",
      "s": 59.82,
      "e": 60.14
     },
     {
      "t": "and",
      "s": 60.14,
      "e": 60.3
     },
     {
      "t": "a",
      "s": 60.3,
      "e": 60.42
     },
     {
      "t": "half",
      "s": 60.42,
      "e": 60.66
     },
     {
      "t": "on",
      "s": 60.66,
      "e": 60.8
     },
     {
      "t": "the",
      "s": 60.8,
      "e": 60.9
     },
     {
      "t": "wild",
      "s": 60.9,
      "e": 61.1
     }
    ],
    "phrase": 2
   },
   {
    "start": 61.1,
    "end": 62.66,
    "text": "20 flicks, clicks like click a rile",
    "words": [
     {
      "t": "20",
      "s": 61.1,
      "e": 61.38
     },
     {
      "t": "flicks,",
      "s": 61.38,
      "e": 61.6
     },
     {
      "t": "clicks",
      "s": 61.72,
      "e": 61.84
     },
     {
      "t": "like",
      "s": 61.84,
      "e": 62.12
     },
     {
      "t": "click",
      "s": 62.12,
      "e": 62.3
     },
     {
      "t": "a",
      "s": 62.3,
      "e": 62.42
     },
     {
      "t": "rile",
      "s": 62.42,
      "e": 62.66
     }
    ],
    "phrase": 2
   },
   {
    "start": 62.66,
    "end": 64.82,
    "text": "hofak ya lik a ben jai main wing",
    "words": [
     {
      "t": "hofak",
      "s": 62.66,
      "e": 63.26
     },
     {
      "t": "ya",
      "s": 63.26,
      "e": 63.42
     },
     {
      "t": "lik",
      "s": 63.42,
      "e": 63.56
     },
     {
      "t": "a",
      "s": 63.56,
      "e": 63.72
     },
     {
      "t": "ben",
      "s": 63.72,
      "e": 63.86
     },
     {
      "t": "jai",
      "s": 63.86,
      "e": 64.16
     },
     {
      "t": "main",
      "s": 64.16,
      "e": 64.36
     },
     {
      "t": "wing",
      "s": 64.36,
      "e": 64.82
     }
    ],
    "phrase": 2
   },
   {
    "start": 64.82,
    "end": 68.06,
    "text": "won't believe it if I'm not so bright",
    "words": [
     {
      "t": "won't",
      "s": 64.82,
      "e": 65.12
     },
     {
      "t": "believe",
      "s": 65.12,
      "e": 65.62
     },
     {
      "t": "it",
      "s": 65.62,
      "e": 65.86
     },
     {
      "t": "if",
      "s": 65.86,
      "e": 66.1
     },
     {
      "t": "I'm",
      "s": 66.1,
      "e": 66.6
     },
     {
      "t": "not",
      "s": 66.6,
      "e": 66.9
     },
     {
      "t": "so",
      "s": 66.9,
      "e": 67.38
     },
     {
      "t": "bright",
      "s": 67.38,
      "e": 68.06
     }
    ],
    "phrase": 2
   },
   {
    "start": 75.56,
    "end": 79.38,
    "text": "so do u see de means I mean? I tell de story for de fiends in between",
    "words": [
     {
      "t": "so",
      "s": 75.56,
      "e": 76.04
     },
     {
      "t": "do",
      "s": 76.04,
      "e": 76.2
     },
     {
      "t": "u",
      "s": 76.2,
      "e": 76.38
     },
     {
      "t": "see",
      "s": 76.38,
      "e": 76.62
     },
     {
      "t": "de",
      "s": 76.62,
      "e": 76.82
     },
     {
      "t": "means",
      "s": 76.82,
      "e": 77.0
     },
     {
      "t": "I",
      "s": 77.0,
      "e": 77.24
     },
     {
      "t": "mean?",
      "s": 77.24,
      "e": 77.44
     },
     {
      "t": "I",
      "s": 77.64,
      "e": 77.72
     },
     {
      "t": "tell",
      "s": 77.72,
      "e": 77.84
     },
     {
      "t": "de",
      "s": 77.84,
      "e": 77.94
     },
     {
      "t": "story",
      "s": 77.94,
      "e": 78.14
     },
     {
      "t": "for",
      "s": 78.14,
      "e": 78.34
     },
     {
      "t": "de",
      "s": 78.34,
      "e": 78.46
     },
     {
      "t": "fiends",
      "s": 78.46,
      "e": 78.96
     },
     {
      "t": "in",
      "s": 78.96,
      "e": 79.1
     },
     {
      "t": "between",
      "s": 79.1,
      "e": 79.38
     }
    ],
    "phrase": 3
   },
   {
    "start": 79.38,
    "end": 83.64,
    "text": "the scenes u seen spinnin clean interobang interobang sarcastivein",
    "words": [
     {
      "t": "the",
      "s": 79.38,
      "e": 79.76
     },
     {
      "t": "scenes",
      "s": 79.76,
      "e": 80.04
     },
     {
      "t": "u",
      "s": 80.04,
      "e": 80.28
     },
     {
      "t": "seen",
      "s": 80.28,
      "e": 80.52
     },
     {
      "t": "spinnin",
      "s": 80.52,
      "e": 81.04
     },
     {
      "t": "clean",
      "s": 81.04,
      "e": 81.32
     },
     {
      "t": "interobang",
      "s": 81.32,
      "e": 82.1
     },
     {
      "t": "interobang",
      "s": 82.1,
      "e": 82.74
     },
     {
      "t": "sarcastivein",
      "s": 82.74,
      "e": 83.64
     }
    ],
    "phrase": 3
   },
   {
    "start": 83.64,
    "end": 85.82,
    "text": "my art past, a plain boring motif in da game",
    "words": [
     {
      "t": "my",
      "s": 83.64,
      "e": 83.84
     },
     {
      "t": "art",
      "s": 83.84,
      "e": 84.06
     },
     {
      "t": "past,",
      "s": 84.06,
      "e": 84.32
     },
     {
      "t": "a",
      "s": 84.44,
      "e": 84.48
     },
     {
      "t": "plain",
      "s": 84.48,
      "e": 84.68
     },
     {
      "t": "boring",
      "s": 84.68,
      "e": 84.88
     },
     {
      "t": "motif",
      "s": 84.88,
      "e": 85.26
     },
     {
      "t": "in",
      "s": 85.26,
      "e": 85.5
     },
     {
      "t": "da",
      "s": 85.5,
      "e": 85.6
     },
     {
      "t": "game",
      "s": 85.6,
      "e": 85.82
     }
    ],
    "phrase": 3
   },
   {
    "start": 85.82,
    "end": 87.6,
    "text": "hai u been a morse or da mark is a game",
    "words": [
     {
      "t": "hai",
      "s": 85.82,
      "e": 86.04
     },
     {
      "t": "u",
      "s": 86.04,
      "e": 86.12
     },
     {
      "t": "been",
      "s": 86.12,
      "e": 86.26
     },
     {
      "t": "a",
      "s": 86.26,
      "e": 86.38
     },
     {
      "t": "morse",
      "s": 86.38,
      "e": 86.68
     },
     {
      "t": "or",
      "s": 86.68,
      "e": 86.78
     },
     {
      "t": "da",
      "s": 86.78,
      "e": 86.9
     },
     {
      "t": "mark",
      "s": 86.9,
      "e": 87.14
     },
     {
      "t": "is",
      "s": 87.14,
      "e": 87.3
     },
     {
      "t": "a",
      "s": 87.3,
      "e": 87.4
     },
     {
      "t": "game",
      "s": 87.4,
      "e": 87.6
     }
    ],
    "phrase": 3
   },
   {
    "start": 87.6,
    "end": 90.02,
    "text": "wie der k -plus algorithmus den string zu steichen",
    "words": [
     {
      "t": "wie",
      "s": 87.6,
      "e": 87.76
     },
     {
      "t": "der",
      "s": 87.76,
      "e": 87.9
     },
     {
      "t": "k",
      "s": 87.9,
      "e": 88.06
     },
     {
      "t": "-plus",
      "s": 88.06,
      "e": 88.34
     },
     {
      "t": "algorithmus",
      "s": 88.34,
      "e": 88.94
     },
     {
      "t": "den",
      "s": 88.94,
      "e": 89.06
     },
     {
      "t": "string",
      "s": 89.06,
      "e": 89.32
     },
     {
      "t": "zu",
      "s": 89.32,
      "e": 89.54
     },
     {
      "t": "steichen",
      "s": 89.54,
      "e": 90.02
     }
    ],
    "phrase": 3
   },
   {
    "start": 90.02,
    "end": 93.12,
    "text": "nirgendwann bin ich da nur gebleiben, zum ewigkeit treiben",
    "words": [
     {
      "t": "nirgendwann",
      "s": 90.02,
      "e": 90.62
     },
     {
      "t": "bin",
      "s": 90.62,
      "e": 90.82
     },
     {
      "t": "ich",
      "s": 90.82,
      "e": 90.94
     },
     {
      "t": "da",
      "s": 90.94,
      "e": 91.1
     },
     {
      "t": "nur",
      "s": 91.1,
      "e": 91.36
     },
     {
      "t": "gebleiben,",
      "s": 91.36,
      "e": 91.9
     },
     {
      "t": "zum",
      "s": 92.0,
      "e": 92.1
     },
     {
      "t": "ewigkeit",
      "s": 92.1,
      "e": 92.62
     },
     {
      "t": "treiben",
      "s": 92.62,
      "e": 93.12
     }
    ],
    "phrase": 3
   },
   {
    "start": 93.12,
    "end": 95.46,
    "text": "bist du allein denn? mit meiner meinsamkeit",
    "words": [
     {
      "t": "bist",
      "s": 93.12,
      "e": 93.38
     },
     {
      "t": "du",
      "s": 93.38,
      "e": 93.54
     },
     {
      "t": "allein",
      "s": 93.54,
      "e": 93.78
     },
     {
      "t": "denn?",
      "s": 93.78,
      "e": 94.16
     },
     {
      "t": "mit",
      "s": 94.34,
      "e": 94.48
     },
     {
      "t": "meiner",
      "s": 94.48,
      "e": 94.66
     },
     {
      "t": "meinsamkeit",
      "s": 94.66,
      "e": 95.46
     }
    ],
    "phrase": 3
   },
   {
    "start": 95.46,
    "end": 97.66,
    "text": "herr 'ein steering the starship towards destruction",
    "words": [
     {
      "t": "herr",
      "s": 95.46,
      "e": 95.78
     },
     {
      "t": "'ein",
      "s": 95.78,
      "e": 95.86
     },
     {
      "t": "steering",
      "s": 95.86,
      "e": 96.04
     },
     {
      "t": "the",
      "s": 96.04,
      "e": 96.26
     },
     {
      "t": "starship",
      "s": 96.26,
      "e": 96.7
     },
     {
      "t": "towards",
      "s": 96.7,
      "e": 97.0
     },
     {
      "t": "destruction",
      "s": 97.0,
      "e": 97.66
     }
    ],
    "phrase": 3
   },
   {
    "start": 97.66,
    "end": 99.66,
    "text": "ja, ich geh in nirgendwo fast, but actually",
    "words": [
     {
      "t": "ja,",
      "s": 97.66,
      "e": 97.94
     },
     {
      "t": "ich",
      "s": 98.02,
      "e": 98.06
     },
     {
      "t": "geh",
      "s": 98.06,
      "e": 98.2
     },
     {
      "t": "in",
      "s": 98.2,
      "e": 98.34
     },
     {
      "t": "nirgendwo",
      "s": 98.34,
      "e": 98.74
     },
     {
      "t": "fast,",
      "s": 98.74,
      "e": 99.04
     },
     {
      "t": "but",
      "s": 99.06,
      "e": 99.22
     },
     {
      "t": "actually",
      "s": 99.22,
      "e": 99.66
     }
    ],
    "phrase": 3
   },
   {
    "start": 99.66,
    "end": 101.8,
    "text": "keff 'n wo ya somewhere quite subbelly and gradually",
    "words": [
     {
      "t": "keff",
      "s": 99.66,
      "e": 100.0
     },
     {
      "t": "'n",
      "s": 100.0,
      "e": 100.06
     },
     {
      "t": "wo",
      "s": 100.06,
      "e": 100.18
     },
     {
      "t": "ya",
      "s": 100.18,
      "e": 100.32
     },
     {
      "t": "somewhere",
      "s": 100.32,
      "e": 100.52
     },
     {
      "t": "quite",
      "s": 100.52,
      "e": 100.8
     },
     {
      "t": "subbelly",
      "s": 100.8,
      "e": 101.26
     },
     {
      "t": "and",
      "s": 101.26,
      "e": 101.34
     },
     {
      "t": "gradually",
      "s": 101.34,
      "e": 101.8
     }
    ],
    "phrase": 3
   },
   {
    "start": 101.8,
    "end": 103.42,
    "text": "I beeped you while you mad at me",
    "words": [
     {
      "t": "I",
      "s": 101.8,
      "e": 102.12
     },
     {
      "t": "beeped",
      "s": 102.12,
      "e": 102.44
     },
     {
      "t": "you",
      "s": 102.44,
      "e": 102.52
     },
     {
      "t": "while",
      "s": 102.52,
      "e": 102.68
     },
     {
      "t": "you",
      "s": 102.68,
      "e": 102.86
     },
     {
      "t": "mad",
      "s": 102.86,
      "e": 103.12
     },
     {
      "t": "at",
      "s": 103.12,
      "e": 103.26
     },
     {
      "t": "me",
      "s": 103.26,
      "e": 103.42
     }
    ],
    "phrase": 3
   },
   {
    "start": 103.42,
    "end": 105.46,
    "text": "just cause my BDE ain't an act, you see",
    "words": [
     {
      "t": "just",
      "s": 103.42,
      "e": 103.6
     },
     {
      "t": "cause",
      "s": 103.6,
      "e": 103.72
     },
     {
      "t": "my",
      "s": 103.72,
      "e": 103.9
     },
     {
      "t": "BDE",
      "s": 103.9,
      "e": 104.4
     },
     {
      "t": "ain't",
      "s": 104.4,
      "e": 104.82
     },
     {
      "t": "an",
      "s": 104.82,
      "e": 104.94
     },
     {
      "t": "act,",
      "s": 104.94,
      "e": 105.16
     },
     {
      "t": "you",
      "s": 105.2,
      "e": 105.3
     },
     {
      "t": "see",
      "s": 105.3,
      "e": 105.46
     }
    ],
    "phrase": 3
   },
   {
    "start": 105.46,
    "end": 107.02,
    "text": "I be obsessed with the hack, you see",
    "words": [
     {
      "t": "I",
      "s": 105.46,
      "e": 105.66
     },
     {
      "t": "be",
      "s": 105.66,
      "e": 105.82
     },
     {
      "t": "obsessed",
      "s": 105.82,
      "e": 106.06
     },
     {
      "t": "with",
      "s": 106.06,
      "e": 106.34
     },
     {
      "t": "the",
      "s": 106.34,
      "e": 106.48
     },
     {
      "t": "hack,",
      "s": 106.48,
      "e": 106.68
     },
     {
      "t": "you",
      "s": 106.76,
      "e": 106.86
     },
     {
      "t": "see",
      "s": 106.86,
      "e": 107.02
     }
    ],
    "phrase": 3
   },
   {
    "start": 107.02,
    "end": 109.26,
    "text": "the child winning with the social engineering tragedy",
    "words": [
     {
      "t": "the",
      "s": 107.02,
      "e": 107.18
     },
     {
      "t": "child",
      "s": 107.18,
      "e": 107.42
     },
     {
      "t": "winning",
      "s": 107.42,
      "e": 107.62
     },
     {
      "t": "with",
      "s": 107.62,
      "e": 107.86
     },
     {
      "t": "the",
      "s": 107.86,
      "e": 107.96
     },
     {
      "t": "social",
      "s": 107.96,
      "e": 108.12
     },
     {
      "t": "engineering",
      "s": 108.12,
      "e": 108.6
     },
     {
      "t": "tragedy",
      "s": 108.6,
      "e": 109.26
     }
    ],
    "phrase": 3
   },
   {
    "start": 109.26,
    "end": 111.46,
    "text": "you won't like ins both of the contents flow",
    "words": [
     {
      "t": "you",
      "s": 109.26,
      "e": 109.66
     },
     {
      "t": "won't",
      "s": 109.66,
      "e": 109.76
     },
     {
      "t": "like",
      "s": 109.76,
      "e": 109.96
     },
     {
      "t": "ins",
      "s": 109.96,
      "e": 110.22
     },
     {
      "t": "both",
      "s": 110.22,
      "e": 110.44
     },
     {
      "t": "of",
      "s": 110.44,
      "e": 110.66
     },
     {
      "t": "the",
      "s": 110.66,
      "e": 110.78
     },
     {
      "t": "contents",
      "s": 110.78,
      "e": 111.1
     },
     {
      "t": "flow",
      "s": 111.1,
      "e": 111.46
     }
    ],
    "phrase": 3
   },
   {
    "start": 111.46,
    "end": 113.24,
    "text": "actively something, something more made up",
    "words": [
     {
      "t": "actively",
      "s": 111.46,
      "e": 111.98
     },
     {
      "t": "something,",
      "s": 111.98,
      "e": 112.18
     },
     {
      "t": "something",
      "s": 112.2,
      "e": 112.42
     },
     {
      "t": "more",
      "s": 112.42,
      "e": 112.74
     },
     {
      "t": "made",
      "s": 112.74,
      "e": 113.04
     },
     {
      "t": "up",
      "s": 113.04,
      "e": 113.24
     }
    ],
    "phrase": 3
   },
   {
    "start": 113.24,
    "end": 116.5,
    "text": "worse passively, kelashnikov magically mobbing with the chastity abstinence",
    "words": [
     {
      "t": "worse",
      "s": 113.24,
      "e": 113.5
     },
     {
      "t": "passively,",
      "s": 113.5,
      "e": 114.06
     },
     {
      "t": "kelashnikov",
      "s": 114.14,
      "e": 114.58
     },
     {
      "t": "magically",
      "s": 114.58,
      "e": 114.82
     },
     {
      "t": "mobbing",
      "s": 114.82,
      "e": 115.34
     },
     {
      "t": "with",
      "s": 115.34,
      "e": 115.48
     },
     {
      "t": "the",
      "s": 115.48,
      "e": 115.58
     },
     {
      "t": "chastity",
      "s": 115.58,
      "e": 116.04
     },
     {
      "t": "abstinence",
      "s": 116.04,
      "e": 116.5
     }
    ],
    "phrase": 3
   },
   {
    "start": 116.5,
    "end": 118.6,
    "text": "cause I don't fuck with you fiends, oh actually",
    "words": [
     {
      "t": "cause",
      "s": 116.5,
      "e": 116.62
     },
     {
      "t": "I",
      "s": 116.62,
      "e": 116.76
     },
     {
      "t": "don't",
      "s": 116.76,
      "e": 116.96
     },
     {
      "t": "fuck",
      "s": 116.96,
      "e": 117.16
     },
     {
      "t": "with",
      "s": 117.16,
      "e": 117.38
     },
     {
      "t": "you",
      "s": 117.38,
      "e": 117.5
     },
     {
      "t": "fiends,",
      "s": 117.5,
      "e": 117.92
     },
     {
      "t": "oh",
      "s": 117.92,
      "e": 118.04
     },
     {
      "t": "actually",
      "s": 118.04,
      "e": 118.6
     }
    ],
    "phrase": 3
   },
   {
    "start": 118.6,
    "end": 120.74,
    "text": "heep, is the hot, is the hot just kidding",
    "words": [
     {
      "t": "heep,",
      "s": 118.6,
      "e": 119.18
     },
     {
      "t": "is",
      "s": 119.2,
      "e": 119.28
     },
     {
      "t": "the",
      "s": 119.28,
      "e": 119.4
     },
     {
      "t": "hot,",
      "s": 119.4,
      "e": 119.54
     },
     {
      "t": "is",
      "s": 119.66,
      "e": 119.8
     },
     {
      "t": "the",
      "s": 119.8,
      "e": 119.9
     },
     {
      "t": "hot",
      "s": 119.9,
      "e": 120.1
     },
     {
      "t": "just",
      "s": 120.1,
      "e": 120.38
     },
     {
      "t": "kidding",
      "s": 120.38,
      "e": 120.74
     }
    ],
    "phrase": 3
   },
   {
    "start": 120.74,
    "end": 123.04,
    "text": "hi, bored, I'm dead, you see",
    "words": [
     {
      "t": "hi,",
      "s": 120.74,
      "e": 121.16
     },
     {
      "t": "bored,",
      "s": 121.32,
      "e": 121.56
     },
     {
      "t": "I'm",
      "s": 121.68,
      "e": 121.78
     },
     {
      "t": "dead,",
      "s": 121.78,
      "e": 122.08
     },
     {
      "t": "you",
      "s": 122.5,
      "e": 122.74
     },
     {
      "t": "see",
      "s": 122.74,
      "e": 123.04
     }
    ],
    "phrase": 3
   },
   {
    "start": 123.66,
    "end": 128.02,
    "text": "everything, clever routine speed, telextro, tightly repeat",
    "words": [
     {
      "t": "everything,",
      "s": 123.66,
      "e": 124.1
     },
     {
      "t": "clever",
      "s": 124.96,
      "e": 125.34
     },
     {
      "t": "routine",
      "s": 125.34,
      "e": 125.84
     },
     {
      "t": "speed,",
      "s": 125.84,
      "e": 126.52
     },
     {
      "t": "telextro,",
      "s": 126.64,
      "e": 127.2
     },
     {
      "t": "tightly",
      "s": 127.32,
      "e": 127.54
     },
     {
      "t": "repeat",
      "s": 127.54,
      "e": 128.02
     }
    ],
    "phrase": 3
   },
   {
    "start": 128.02,
    "end": 130.26,
    "text": "a k .r. answer in fairer ways, bro",
    "words": [
     {
      "t": "a",
      "s": 128.02,
      "e": 128.52
     },
     {
      "t": "k",
      "s": 128.52,
      "e": 128.68
     },
     {
      "t": ".r.",
      "s": 128.68,
      "e": 128.86
     },
     {
      "t": "answer",
      "s": 128.96,
      "e": 129.1
     },
     {
      "t": "in",
      "s": 129.1,
      "e": 129.36
     },
     {
      "t": "fairer",
      "s": 129.36,
      "e": 129.8
     },
     {
      "t": "ways,",
      "s": 129.8,
      "e": 130.0
     },
     {
      "t": "bro",
      "s": 130.12,
      "e": 130.26
     }
    ],
    "phrase": 3
   },
   {
    "start": 130.26,
    "end": 134.0,
    "text": "kelama da olive like psilocyda wo ya kumu toa in da john hub",
    "words": [
     {
      "t": "kelama",
      "s": 130.26,
      "e": 130.72
     },
     {
      "t": "da",
      "s": 130.72,
      "e": 130.92
     },
     {
      "t": "olive",
      "s": 130.92,
      "e": 131.12
     },
     {
      "t": "like",
      "s": 131.12,
      "e": 131.38
     },
     {
      "t": "psilocyda",
      "s": 131.38,
      "e": 132.24
     },
     {
      "t": "wo",
      "s": 132.24,
      "e": 132.6
     },
     {
      "t": "ya",
      "s": 132.6,
      "e": 132.7
     },
     {
      "t": "kumu",
      "s": 132.7,
      "e": 132.92
     },
     {
      "t": "toa",
      "s": 132.92,
      "e": 133.24
     },
     {
      "t": "in",
      "s": 133.24,
      "e": 133.38
     },
     {
      "t": "da",
      "s": 133.38,
      "e": 133.48
     },
     {
      "t": "john",
      "s": 133.48,
      "e": 133.68
     },
     {
      "t": "hub",
      "s": 133.68,
      "e": 134.0
     }
    ],
    "phrase": 3
   },
   {
    "start": 134.0,
    "end": 136.18,
    "text": "in da hundreds in past tribal cons",
    "words": [
     {
      "t": "in",
      "s": 134.0,
      "e": 134.36
     },
     {
      "t": "da",
      "s": 134.36,
      "e": 134.5
     },
     {
      "t": "hundreds",
      "s": 134.5,
      "e": 134.8
     },
     {
      "t": "in",
      "s": 134.8,
      "e": 135.24
     },
     {
      "t": "past",
      "s": 135.24,
      "e": 135.44
     },
     {
      "t": "tribal",
      "s": 135.44,
      "e": 135.88
     },
     {
      "t": "cons",
      "s": 135.88,
      "e": 136.18
     }
    ],
    "phrase": 3
   },
   {
    "start": 136.18,
    "end": 140.36,
    "text": "rons, rons, da plana bassock do be a tea, fuck is the lock, this guy",
    "words": [
     {
      "t": "rons,",
      "s": 136.18,
      "e": 136.52
     },
     {
      "t": "rons,",
      "s": 136.66,
      "e": 136.9
     },
     {
      "t": "da",
      "s": 137.0,
      "e": 137.06
     },
     {
      "t": "plana",
      "s": 137.06,
      "e": 137.34
     },
     {
      "t": "bassock",
      "s": 137.34,
      "e": 137.98
     },
     {
      "t": "do",
      "s": 137.98,
      "e": 138.16
     },
     {
      "t": "be",
      "s": 138.16,
      "e": 138.32
     },
     {
      "t": "a",
      "s": 138.32,
      "e": 138.42
     },
     {
      "t": "tea,",
      "s": 138.42,
      "e": 138.6
     },
     {
      "t": "fuck",
      "s": 138.88,
      "e": 139.06
     },
     {
      "t": "is",
      "s": 139.06,
      "e": 139.34
     },
     {
      "t": "the",
      "s": 139.34,
      "e": 139.48
     },
     {
      "t": "lock,",
      "s": 139.48,
      "e": 139.76
     },
     {
      "t": "this",
      "s": 139.9,
      "e": 140.08
     },
     {
      "t": "guy",
      "s": 140.08,
      "e": 140.36
     }
    ],
    "phrase": 3
   },
   {
    "start": 140.36,
    "end": 142.12,
    "text": "I owe my story by a lick",
    "words": [
     {
      "t": "I",
      "s": 140.36,
      "e": 140.42
     },
     {
      "t": "owe",
      "s": 140.42,
      "e": 140.56
     },
     {
      "t": "my",
      "s": 140.56,
      "e": 140.86
     },
     {
      "t": "story",
      "s": 140.86,
      "e": 141.36
     },
     {
      "t": "by",
      "s": 141.36,
      "e": 141.78
     },
     {
      "t": "a",
      "s": 141.78,
      "e": 141.96
     },
     {
      "t": "lick",
      "s": 141.96,
      "e": 142.12
     }
    ],
    "phrase": 3
   },
   {
    "start": 142.12,
    "end": 143.92,
    "text": "I'll heal me damn mile in a half",
    "words": [
     {
      "t": "I'll",
      "s": 142.12,
      "e": 142.5
     },
     {
      "t": "heal",
      "s": 142.5,
      "e": 142.7
     },
     {
      "t": "me",
      "s": 142.7,
      "e": 142.88
     },
     {
      "t": "damn",
      "s": 142.88,
      "e": 143.08
     },
     {
      "t": "mile",
      "s": 143.08,
      "e": 143.42
     },
     {
      "t": "in",
      "s": 143.42,
      "e": 143.58
     },
     {
      "t": "a",
      "s": 143.58,
      "e": 143.7
     },
     {
      "t": "half",
      "s": 143.7,
      "e": 143.92
     }
    ],
    "phrase": 3
   },
   {
    "start": 143.92,
    "end": 145.98,
    "text": "for the wild 26 clicks like click a dwell",
    "words": [
     {
      "t": "for",
      "s": 143.92,
      "e": 144.08
     },
     {
      "t": "the",
      "s": 144.08,
      "e": 144.2
     },
     {
      "t": "wild",
      "s": 144.2,
      "e": 144.38
     },
     {
      "t": "26",
      "s": 144.38,
      "e": 144.76
     },
     {
      "t": "clicks",
      "s": 144.76,
      "e": 145.1
     },
     {
      "t": "like",
      "s": 145.1,
      "e": 145.4
     },
     {
      "t": "click",
      "s": 145.4,
      "e": 145.62
     },
     {
      "t": "a",
      "s": 145.62,
      "e": 145.74
     },
     {
      "t": "dwell",
      "s": 145.74,
      "e": 145.98
     }
    ],
    "phrase": 3
   },
   {
    "start": 145.98,
    "end": 148.04,
    "text": "I'll fuck ya like a vegetarian wing",
    "words": [
     {
      "t": "I'll",
      "s": 145.98,
      "e": 146.32
     },
     {
      "t": "fuck",
      "s": 146.32,
      "e": 146.52
     },
     {
      "t": "ya",
      "s": 146.52,
      "e": 146.72
     },
     {
      "t": "like",
      "s": 146.72,
      "e": 146.86
     },
     {
      "t": "a",
      "s": 146.86,
      "e": 147.04
     },
     {
      "t": "vegetarian",
      "s": 147.04,
      "e": 147.46
     },
     {
      "t": "wing",
      "s": 147.46,
      "e": 148.04
     }
    ],
    "phrase": 3
   },
   {
    "start": 148.04,
    "end": 151.3,
    "text": "believe da if I'm not so bright",
    "words": [
     {
      "t": "believe",
      "s": 148.04,
      "e": 148.9
     },
     {
      "t": "da",
      "s": 148.9,
      "e": 149.26
     },
     {
      "t": "if",
      "s": 149.26,
      "e": 149.58
     },
     {
      "t": "I'm",
      "s": 149.58,
      "e": 149.88
     },
     {
      "t": "not",
      "s": 149.88,
      "e": 150.2
     },
     {
      "t": "so",
      "s": 150.2,
      "e": 150.66
     },
     {
      "t": "bright",
      "s": 150.66,
      "e": 151.3
     }
    ],
    "phrase": 3
   },
   {
    "start": 151.3,
    "end": 153.6,
    "text": "maybe I'm hella, he'll stupid alright",
    "words": [
     {
      "t": "maybe",
      "s": 151.3,
      "e": 152.16
     },
     {
      "t": "I'm",
      "s": 152.16,
      "e": 152.42
     },
     {
      "t": "hella,",
      "s": 152.42,
      "e": 152.66
     },
     {
      "t": "he'll",
      "s": 152.66,
      "e": 152.9
     },
     {
      "t": "stupid",
      "s": 152.9,
      "e": 153.22
     },
     {
      "t": "alright",
      "s": 153.22,
      "e": 153.6
     }
    ],
    "phrase": 3
   },
   {
    "start": 153.6,
    "end": 155.9,
    "text": "we out here lit fire, some light",
    "words": [
     {
      "t": "we",
      "s": 153.6,
      "e": 154.28
     },
     {
      "t": "out",
      "s": 154.28,
      "e": 154.46
     },
     {
      "t": "here",
      "s": 154.46,
      "e": 154.68
     },
     {
      "t": "lit",
      "s": 154.68,
      "e": 154.9
     },
     {
      "t": "fire,",
      "s": 154.9,
      "e": 155.24
     },
     {
      "t": "some",
      "s": 155.32,
      "e": 155.52
     },
     {
      "t": "light",
      "s": 155.52,
      "e": 155.9
     }
    ],
    "phrase": 3
   },
   {
    "start": 155.9,
    "end": 159.0,
    "text": "brandon the night commons to fly, they hate the glimmer",
    "words": [
     {
      "t": "brandon",
      "s": 155.9,
      "e": 156.44
     },
     {
      "t": "the",
      "s": 156.44,
      "e": 156.62
     },
     {
      "t": "night",
      "s": 156.62,
      "e": 156.9
     },
     {
      "t": "commons",
      "s": 156.9,
      "e": 157.44
     },
     {
      "t": "to",
      "s": 157.44,
      "e": 157.6
     },
     {
      "t": "fly,",
      "s": 157.6,
      "e": 157.98
     },
     {
      "t": "they",
      "s": 158.14,
      "e": 158.34
     },
     {
      "t": "hate",
      "s": 158.34,
      "e": 158.54
     },
     {
      "t": "the",
      "s": 158.54,
      "e": 158.7
     },
     {
      "t": "glimmer",
      "s": 158.7,
      "e": 159.0
     }
    ],
    "phrase": 3
   },
   {
    "start": 159.0,
    "end": 161.22,
    "text": "right, fucking on you, imagine I'd be right",
    "words": [
     {
      "t": "right,",
      "s": 159.0,
      "e": 159.44
     },
     {
      "t": "fucking",
      "s": 159.46,
      "e": 159.92
     },
     {
      "t": "on",
      "s": 159.92,
      "e": 160.18
     },
     {
      "t": "you,",
      "s": 160.18,
      "e": 160.36
     },
     {
      "t": "imagine",
      "s": 160.42,
      "e": 160.68
     },
     {
      "t": "I'd",
      "s": 160.68,
      "e": 160.96
     },
     {
      "t": "be",
      "s": 160.96,
      "e": 161.02
     },
     {
      "t": "right",
      "s": 161.02,
      "e": 161.22
     }
    ],
    "phrase": 3
   },
   {
    "start": 161.22,
    "end": 162.62,
    "text": "to be detached from my plight",
    "words": [
     {
      "t": "to",
      "s": 161.22,
      "e": 161.52
     },
     {
      "t": "be",
      "s": 161.52,
      "e": 161.66
     },
     {
      "t": "detached",
      "s": 161.66,
      "e": 161.96
     },
     {
      "t": "from",
      "s": 161.96,
      "e": 162.2
     },
     {
      "t": "my",
      "s": 162.2,
      "e": 162.34
     },
     {
      "t": "plight",
      "s": 162.34,
      "e": 162.62
     }
    ],
    "phrase": 3
   },
   {
    "start": 162.62,
    "end": 163.7,
    "text": "my pa -pa -pa -pa -ply",
    "words": [
     {
      "t": "my",
      "s": 162.62,
      "e": 162.84
     },
     {
      "t": "pa",
      "s": 162.84,
      "e": 162.96
     },
     {
      "t": "-pa",
      "s": 162.96,
      "e": 163.12
     },
     {
      "t": "-pa",
      "s": 163.12,
      "e": 163.26
     },
     {
      "t": "-pa",
      "s": 163.26,
      "e": 163.34
     },
     {
      "t": "-ply",
      "s": 163.34,
      "e": 163.7
     }
    ],
    "phrase": 3
   },
   {
    "start": 163.7,
    "end": 167.18,
    "text": "t -t -t -t condens, okay I need me a bitch alright",
    "words": [
     {
      "t": "t",
      "s": 163.7,
      "e": 164.22
     },
     {
      "t": "-t",
      "s": 164.22,
      "e": 164.42
     },
     {
      "t": "-t",
      "s": 164.42,
      "e": 164.5
     },
     {
      "t": "-t",
      "s": 164.5,
      "e": 164.62
     },
     {
      "t": "condens,",
      "s": 164.62,
      "e": 165.14
     },
     {
      "t": "okay",
      "s": 165.32,
      "e": 165.54
     },
     {
      "t": "I",
      "s": 165.54,
      "e": 165.68
     },
     {
      "t": "need",
      "s": 165.68,
      "e": 165.82
     },
     {
      "t": "me",
      "s": 165.82,
      "e": 166.12
     },
     {
      "t": "a",
      "s": 166.12,
      "e": 166.38
     },
     {
      "t": "bitch",
      "s": 166.38,
      "e": 166.64
     },
     {
      "t": "alright",
      "s": 166.64,
      "e": 167.18
     }
    ],
    "phrase": 3
   },
   {
    "start": 167.18,
    "end": 169.14,
    "text": "do asphyxiation upon my cock tonight",
    "words": [
     {
      "t": "do",
      "s": 167.18,
      "e": 167.6
     },
     {
      "t": "asphyxiation",
      "s": 167.6,
      "e": 168.16
     },
     {
      "t": "upon",
      "s": 168.16,
      "e": 168.44
     },
     {
      "t": "my",
      "s": 168.44,
      "e": 168.76
     },
     {
      "t": "cock",
      "s": 168.76,
      "e": 168.9
     },
     {
      "t": "tonight",
      "s": 168.9,
      "e": 169.14
     }
    ],
    "phrase": 3
   },
   {
    "start": 169.14,
    "end": 170.72,
    "text": "but no more reed, no necrometric",
    "words": [
     {
      "t": "but",
      "s": 169.14,
      "e": 169.4
     },
     {
      "t": "no",
      "s": 169.4,
      "e": 169.56
     },
     {
      "t": "more",
      "s": 169.56,
      "e": 169.78
     },
     {
      "t": "reed,",
      "s": 169.78,
      "e": 170.06
     },
     {
      "t": "no",
      "s": 170.1,
      "e": 170.18
     },
     {
      "t": "necrometric",
      "s": 170.18,
      "e": 170.72
     }
    ],
    "phrase": 3
   },
   {
    "start": 170.72,
    "end": 172.78,
    "text": "as I key in, I ain't fucking no dead body",
    "words": [
     {
      "t": "as",
      "s": 170.72,
      "e": 170.98
     },
     {
      "t": "I",
      "s": 170.98,
      "e": 171.1
     },
     {
      "t": "key",
      "s": 171.1,
      "e": 171.28
     },
     {
      "t": "in,",
      "s": 171.28,
      "e": 171.5
     },
     {
      "t": "I",
      "s": 171.52,
      "e": 171.62
     },
     {
      "t": "ain't",
      "s": 171.62,
      "e": 171.86
     },
     {
      "t": "fucking",
      "s": 171.86,
      "e": 172.02
     },
     {
      "t": "no",
      "s": 172.02,
      "e": 172.32
     },
     {
      "t": "dead",
      "s": 172.32,
      "e": 172.52
     },
     {
      "t": "body",
      "s": 172.52,
      "e": 172.78
     }
    ],
    "phrase": 3
   },
   {
    "start": 172.78,
    "end": 176.64,
    "text": "not this eternity okay, maybe if she really fine",
    "words": [
     {
      "t": "not",
      "s": 172.78,
      "e": 173.06
     },
     {
      "t": "this",
      "s": 173.06,
      "e": 173.28
     },
     {
      "t": "eternity",
      "s": 173.28,
      "e": 173.7
     },
     {
      "t": "okay,",
      "s": 174.84,
      "e": 175.32
     },
     {
      "t": "maybe",
      "s": 175.64,
      "e": 175.92
     },
     {
      "t": "if",
      "s": 175.92,
      "e": 176.12
     },
     {
      "t": "she",
      "s": 176.12,
      "e": 176.22
     },
     {
      "t": "really",
      "s": 176.22,
      "e": 176.4
     },
     {
      "t": "fine",
      "s": 176.4,
      "e": 176.64
     }
    ],
    "phrase": 3
   },
   {
    "start": 176.64,
    "end": 178.48,
    "text": "everybody like whoa, full of a million",
    "words": [
     {
      "t": "everybody",
      "s": 176.64,
      "e": 176.9
     },
     {
      "t": "like",
      "s": 176.9,
      "e": 177.24
     },
     {
      "t": "whoa,",
      "s": 177.24,
      "e": 177.54
     },
     {
      "t": "full",
      "s": 177.82,
      "e": 177.94
     },
     {
      "t": "of",
      "s": 177.94,
      "e": 178.08
     },
     {
      "t": "a",
      "s": 178.08,
      "e": 178.18
     },
     {
      "t": "million",
      "s": 178.18,
      "e": 178.48
     }
    ],
    "phrase": 3
   },
   {
    "start": 178.48,
    "end": 181.26,
    "text": "do potential, hoes I mean high, no never mind",
    "words": [
     {
      "t": "do",
      "s": 178.48,
      "e": 178.68
     },
     {
      "t": "potential,",
      "s": 178.68,
      "e": 178.98
     },
     {
      "t": "hoes",
      "s": 179.38,
      "e": 179.56
     },
     {
      "t": "I",
      "s": 179.56,
      "e": 179.62
     },
     {
      "t": "mean",
      "s": 179.62,
      "e": 179.78
     },
     {
      "t": "high,",
      "s": 179.78,
      "e": 180.2
     },
     {
      "t": "no",
      "s": 180.42,
      "e": 180.58
     },
     {
      "t": "never",
      "s": 180.58,
      "e": 180.86
     },
     {
      "t": "mind",
      "s": 180.86,
      "e": 181.26
     }
    ],
    "phrase": 3
   },
   {
    "start": 181.26,
    "end": 185.3,
    "text": "no fucking dead bodies jesus, this really",
    "words": [
     {
      "t": "no",
      "s": 181.26,
      "e": 181.64
     },
     {
      "t": "fucking",
      "s": 181.64,
      "e": 181.9
     },
     {
      "t": "dead",
      "s": 181.9,
      "e": 182.28
     },
     {
      "t": "bodies",
      "s": 182.28,
      "e": 182.92
     },
     {
      "t": "jesus,",
      "s": 183.54,
      "e": 184.02
     },
     {
      "t": "this",
      "s": 184.26,
      "e": 184.5
     },
     {
      "t": "really",
      "s": 185.06,
      "e": 185.3
     }
    ],
    "phrase": 3
   },
   {
    "start": 185.3,
    "end": 189.26,
    "text": "kinda shitty, like not even if she got some girls to pity man",
    "words": [
     {
      "t": "kinda",
      "s": 185.3,
      "e": 185.52
     },
     {
      "t": "shitty,",
      "s": 185.52,
      "e": 186.02
     },
     {
      "t": "like",
      "s": 186.24,
      "e": 186.6
     },
     {
      "t": "not",
      "s": 186.6,
      "e": 186.84
     },
     {
      "t": "even",
      "s": 186.84,
      "e": 187.16
     },
     {
      "t": "if",
      "s": 187.16,
      "e": 187.34
     },
     {
      "t": "she",
      "s": 187.34,
      "e": 187.44
     },
     {
      "t": "got",
      "s": 187.44,
      "e": 187.58
     },
     {
      "t": "some",
      "s": 187.58,
      "e": 187.72
     },
     {
      "t": "girls",
      "s": 187.72,
      "e": 187.96
     },
     {
      "t": "to",
      "s": 187.96,
      "e": 188.16
     },
     {
      "t": "pity",
      "s": 188.16,
      "e": 188.54
     },
     {
      "t": "man",
      "s": 189.02,
      "e": 189.26
     }
    ],
    "phrase": 3
   },
   {
    "start": 189.26,
    "end": 192.28,
    "text": "self, you a bitch with this committee",
    "words": [
     {
      "t": "self,",
      "s": 189.26,
      "e": 189.54
     },
     {
      "t": "you",
      "s": 189.9,
      "e": 190.04
     },
     {
      "t": "a",
      "s": 190.04,
      "e": 190.22
     },
     {
      "t": "bitch",
      "s": 190.22,
      "e": 190.68
     },
     {
      "t": "with",
      "s": 190.68,
      "e": 191.16
     },
     {
      "t": "this",
      "s": 191.16,
      "e": 191.74
     },
     {
      "t": "committee",
      "s": 191.74,
      "e": 192.28
     }
    ],
    "phrase": 3
   }
  ]
 },
 {
  "id": "00951de1-631c-476b-86cf-2c14d3b79909",
  "title": "i mean identity theft",
  "youtubeId": null,
  "playlist": null,
  "duration": 154.733,
  "lines": [
   {
    "start": 6.28,
    "end": 12.3,
    "text": "Give me your document I need your document please",
    "words": [
     {
      "t": "Give",
      "s": 6.28,
      "e": 7.04
     },
     {
      "t": "me",
      "s": 7.04,
      "e": 7.26
     },
     {
      "t": "your",
      "s": 7.26,
      "e": 7.46
     },
     {
      "t": "document",
      "s": 7.46,
      "e": 7.96
     },
     {
      "t": "I",
      "s": 7.96,
      "e": 11.2
     },
     {
      "t": "need",
      "s": 11.2,
      "e": 11.32
     },
     {
      "t": "your",
      "s": 11.32,
      "e": 11.44
     },
     {
      "t": "document",
      "s": 11.44,
      "e": 11.74
     },
     {
      "t": "please",
      "s": 11.74,
      "e": 12.3
     }
    ],
    "phrase": 0
   },
   {
    "start": 13.86,
    "end": 19.68,
    "text": "I have every document That you could ever need",
    "words": [
     {
      "t": "I",
      "s": 13.86,
      "e": 14.62
     },
     {
      "t": "have",
      "s": 14.62,
      "e": 15.06
     },
     {
      "t": "every",
      "s": 15.06,
      "e": 15.38
     },
     {
      "t": "document",
      "s": 15.38,
      "e": 15.96
     },
     {
      "t": "That",
      "s": 15.96,
      "e": 18.26
     },
     {
      "t": "you",
      "s": 18.26,
      "e": 18.48
     },
     {
      "t": "could",
      "s": 18.48,
      "e": 18.76
     },
     {
      "t": "ever",
      "s": 18.76,
      "e": 19.08
     },
     {
      "t": "need",
      "s": 19.08,
      "e": 19.68
     }
    ],
    "phrase": 1
   },
   {
    "start": 38.02,
    "end": 44.16,
    "text": "I want commitment insurance fraud Oh wait no it's called I did 9",
    "words": [
     {
      "t": "I",
      "s": 38.02,
      "e": 38.78
     },
     {
      "t": "want",
      "s": 38.78,
      "e": 38.9
     },
     {
      "t": "commitment",
      "s": 38.9,
      "e": 39.28
     },
     {
      "t": "insurance",
      "s": 39.28,
      "e": 40.16
     },
     {
      "t": "fraud",
      "s": 40.16,
      "e": 40.94
     },
     {
      "t": "Oh",
      "s": 40.94,
      "e": 41.46
     },
     {
      "t": "wait",
      "s": 41.46,
      "e": 41.66
     },
     {
      "t": "no",
      "s": 41.66,
      "e": 41.9
     },
     {
      "t": "it's",
      "s": 41.9,
      "e": 42.16
     },
     {
      "t": "called",
      "s": 42.16,
      "e": 42.5
     },
     {
      "t": "I",
      "s": 42.5,
      "e": 43.04
     },
     {
      "t": "did",
      "s": 43.04,
      "e": 43.32
     },
     {
      "t": "9",
      "s": 43.32,
      "e": 44.16
     }
    ],
    "phrase": 2
   },
   {
    "start": 44.16,
    "end": 73.16,
    "text": "Give me your document I need your document please",
    "words": [
     {
      "t": "Give",
      "s": 44.16,
      "e": 44.6
     },
     {
      "t": "me",
      "s": 44.6,
      "e": 44.8
     },
     {
      "t": "your",
      "s": 44.8,
      "e": 48.72
     },
     {
      "t": "document",
      "s": 48.72,
      "e": 48.72
     },
     {
      "t": "I",
      "s": 48.72,
      "e": 48.74
     },
     {
      "t": "need",
      "s": 48.74,
      "e": 57.88
     },
     {
      "t": "your",
      "s": 57.88,
      "e": 59.64
     },
     {
      "t": "document",
      "s": 59.64,
      "e": 59.64
     },
     {
      "t": "please",
      "s": 59.64,
      "e": 73.16
     }
    ],
    "phrase": 2
   },
   {
    "start": 100.34,
    "end": 103.14,
    "text": "I want commitment insurance fraud Oh wait no it's called I did 9",
    "words": [
     {
      "t": "I",
      "s": 100.34,
      "e": 101.74
     },
     {
      "t": "want",
      "s": 101.74,
      "e": 103.14
     },
     {
      "t": "commitment",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "insurance",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "fraud",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "Oh",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "wait",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "no",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "it's",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "called",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "I",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "did",
      "s": 103.14,
      "e": 103.14
     },
     {
      "t": "9",
      "s": 103.14,
      "e": 103.14
     }
    ],
    "phrase": 3
   },
   {
    "start": 119.18,
    "end": 127.02,
    "text": "Give me your document I need your document please",
    "words": [
     {
      "t": "Give",
      "s": 119.18,
      "e": 120.34
     },
     {
      "t": "me",
      "s": 120.34,
      "e": 120.66
     },
     {
      "t": "your",
      "s": 120.66,
      "e": 120.92
     },
     {
      "t": "document",
      "s": 120.92,
      "e": 121.76
     },
     {
      "t": "I",
      "s": 121.76,
      "e": 125.06
     },
     {
      "t": "need",
      "s": 125.06,
      "e": 125.36
     },
     {
      "t": "your",
      "s": 125.36,
      "e": 125.6
     },
     {
      "t": "document",
      "s": 125.6,
      "e": 126.44
     },
     {
      "t": "please",
      "s": 126.44,
      "e": 127.02
     }
    ],
    "phrase": 4
   },
   {
    "start": 127.02,
    "end": 137.02,
    "text": "I have every document That you could ever need",
    "words": [
     {
      "t": "I",
      "s": 127.02,
      "e": 129.28
     },
     {
      "t": "have",
      "s": 129.28,
      "e": 129.86
     },
     {
      "t": "every",
      "s": 129.86,
      "e": 130.4
     },
     {
      "t": "document",
      "s": 130.4,
      "e": 131.36
     },
     {
      "t": "That",
      "s": 131.36,
      "e": 134.0
     },
     {
      "t": "you",
      "s": 134.0,
      "e": 134.4
     },
     {
      "t": "could",
      "s": 134.4,
      "e": 134.98
     },
     {
      "t": "ever",
      "s": 134.98,
      "e": 135.76
     },
     {
      "t": "need",
      "s": 135.76,
      "e": 137.02
     }
    ],
    "phrase": 4
   },
   {
    "start": 137.54,
    "end": 145.32,
    "text": "I want commitment insurance fraud Oh wait no it's called I did 9",
    "words": [
     {
      "t": "I",
      "s": 137.54,
      "e": 138.22
     },
     {
      "t": "want",
      "s": 138.22,
      "e": 138.56
     },
     {
      "t": "commitment",
      "s": 138.56,
      "e": 139.34
     },
     {
      "t": "insurance",
      "s": 139.34,
      "e": 140.32
     },
     {
      "t": "fraud",
      "s": 140.32,
      "e": 141.24
     },
     {
      "t": "Oh",
      "s": 141.24,
      "e": 141.84
     },
     {
      "t": "wait",
      "s": 141.84,
      "e": 142.28
     },
     {
      "t": "no",
      "s": 142.28,
      "e": 142.86
     },
     {
      "t": "it's",
      "s": 142.86,
      "e": 143.2
     },
     {
      "t": "called",
      "s": 143.2,
      "e": 143.58
     },
     {
      "t": "I",
      "s": 143.58,
      "e": 144.42
     },
     {
      "t": "did",
      "s": 144.42,
      "e": 144.74
     },
     {
      "t": "9",
      "s": 144.74,
      "e": 145.32
     }
    ],
    "phrase": 4
   },
   {
    "start": 145.32,
    "end": 150.32,
    "text": "Give me your document I need your document please",
    "words": [
     {
      "t": "Give",
      "s": 145.32,
      "e": 145.42
     },
     {
      "t": "me",
      "s": 145.42,
      "e": 145.64
     },
     {
      "t": "your",
      "s": 145.64,
      "e": 145.64
     },
     {
      "t": "document",
      "s": 145.64,
      "e": 146.1
     },
     {
      "t": "I",
      "s": 146.1,
      "e": 150.32
     },
     {
      "t": "need",
      "s": 150.32,
      "e": 150.32
     },
     {
      "t": "your",
      "s": 150.32,
      "e": 150.32
     },
     {
      "t": "document",
      "s": 150.32,
      "e": 150.32
     },
     {
      "t": "please",
      "s": 150.32,
      "e": 150.32
     }
    ],
    "phrase": 4
   }
  ]
 },
 {
  "id": "016b908c-1a76-4cfc-90ba-71cfb21a9527",
  "title": "ill supply",
  "youtubeId": "30mY3cuLKV4",
  "playlist": "retro",
  "duration": 345.654,
  "lines": [
   {
    "start": 0.0,
    "end": 2.72,
    "text": "tee -e -e -e -e -e",
    "words": [
     {
      "t": "tee",
      "s": 0.0,
      "e": 0.34
     },
     {
      "t": "-e",
      "s": 0.34,
      "e": 0.74
     },
     {
      "t": "-e",
      "s": 0.74,
      "e": 1.14
     },
     {
      "t": "-e",
      "s": 1.14,
      "e": 1.74
     },
     {
      "t": "-e",
      "s": 1.74,
      "e": 2.24
     },
     {
      "t": "-e",
      "s": 2.24,
      "e": 2.72
     }
    ],
    "phrase": 0
   },
   {
    "start": 4.68,
    "end": 10.56,
    "text": "first things first, I got some wounds, I got a nurse, why?",
    "words": [
     {
      "t": "first",
      "s": 4.68,
      "e": 5.42
     },
     {
      "t": "things",
      "s": 5.42,
      "e": 5.96
     },
     {
      "t": "first,",
      "s": 5.96,
      "e": 6.42
     },
     {
      "t": "I",
      "s": 6.66,
      "e": 7.18
     },
     {
      "t": "got",
      "s": 7.18,
      "e": 8.44
     },
     {
      "t": "some",
      "s": 8.44,
      "e": 8.72
     },
     {
      "t": "wounds,",
      "s": 8.72,
      "e": 9.02
     },
     {
      "t": "I",
      "s": 9.14,
      "e": 9.2
     },
     {
      "t": "got",
      "s": 9.2,
      "e": 9.44
     },
     {
      "t": "a",
      "s": 9.44,
      "e": 9.64
     },
     {
      "t": "nurse,",
      "s": 9.64,
      "e": 9.96
     },
     {
      "t": "why?",
      "s": 10.06,
      "e": 10.56
     }
    ],
    "phrase": 1
   },
   {
    "start": 11.12,
    "end": 17.0,
    "text": "this curse got me flauntin to the worst, I couldn't even feel more absurd",
    "words": [
     {
      "t": "this",
      "s": 11.12,
      "e": 11.28
     },
     {
      "t": "curse",
      "s": 11.28,
      "e": 11.6
     },
     {
      "t": "got",
      "s": 11.6,
      "e": 11.98
     },
     {
      "t": "me",
      "s": 11.98,
      "e": 12.14
     },
     {
      "t": "flauntin",
      "s": 12.14,
      "e": 12.62
     },
     {
      "t": "to",
      "s": 12.62,
      "e": 12.86
     },
     {
      "t": "the",
      "s": 12.86,
      "e": 12.96
     },
     {
      "t": "worst,",
      "s": 12.96,
      "e": 13.48
     },
     {
      "t": "I",
      "s": 13.5,
      "e": 14.1
     },
     {
      "t": "couldn't",
      "s": 14.1,
      "e": 15.28
     },
     {
      "t": "even",
      "s": 15.28,
      "e": 15.54
     },
     {
      "t": "feel",
      "s": 15.54,
      "e": 16.06
     },
     {
      "t": "more",
      "s": 16.06,
      "e": 16.42
     },
     {
      "t": "absurd",
      "s": 16.42,
      "e": 17.0
     }
    ],
    "phrase": 1
   },
   {
    "start": 17.0,
    "end": 24.62,
    "text": "like 80 miles per hour in reverse, my hearse is never late, always on time",
    "words": [
     {
      "t": "like",
      "s": 17.0,
      "e": 17.44
     },
     {
      "t": "80",
      "s": 17.44,
      "e": 18.62
     },
     {
      "t": "miles",
      "s": 18.62,
      "e": 18.96
     },
     {
      "t": "per",
      "s": 18.96,
      "e": 19.28
     },
     {
      "t": "hour",
      "s": 19.28,
      "e": 19.58
     },
     {
      "t": "in",
      "s": 19.58,
      "e": 19.9
     },
     {
      "t": "reverse,",
      "s": 19.9,
      "e": 20.3
     },
     {
      "t": "my",
      "s": 20.6,
      "e": 21.08
     },
     {
      "t": "hearse",
      "s": 21.08,
      "e": 22.22
     },
     {
      "t": "is",
      "s": 22.22,
      "e": 22.36
     },
     {
      "t": "never",
      "s": 22.36,
      "e": 22.62
     },
     {
      "t": "late,",
      "s": 22.62,
      "e": 23.06
     },
     {
      "t": "always",
      "s": 23.16,
      "e": 23.52
     },
     {
      "t": "on",
      "s": 23.52,
      "e": 24.02
     },
     {
      "t": "time",
      "s": 24.02,
      "e": 24.62
     }
    ],
    "phrase": 1
   },
   {
    "start": 24.62,
    "end": 28.78,
    "text": "I'ma find it, heal the soul to know you can go at any second minute",
    "words": [
     {
      "t": "I'ma",
      "s": 24.62,
      "e": 24.86
     },
     {
      "t": "find",
      "s": 24.86,
      "e": 25.18
     },
     {
      "t": "it,",
      "s": 25.18,
      "e": 25.34
     },
     {
      "t": "heal",
      "s": 25.36,
      "e": 25.58
     },
     {
      "t": "the",
      "s": 25.58,
      "e": 25.8
     },
     {
      "t": "soul",
      "s": 25.8,
      "e": 26.08
     },
     {
      "t": "to",
      "s": 26.08,
      "e": 26.24
     },
     {
      "t": "know",
      "s": 26.24,
      "e": 26.44
     },
     {
      "t": "you",
      "s": 26.44,
      "e": 26.66
     },
     {
      "t": "can",
      "s": 26.66,
      "e": 26.86
     },
     {
      "t": "go",
      "s": 26.86,
      "e": 27.14
     },
     {
      "t": "at",
      "s": 27.14,
      "e": 27.56
     },
     {
      "t": "any",
      "s": 27.56,
      "e": 27.84
     },
     {
      "t": "second",
      "s": 27.84,
      "e": 28.28
     },
     {
      "t": "minute",
      "s": 28.28,
      "e": 28.78
     }
    ],
    "phrase": 1
   },
   {
    "start": 28.78,
    "end": 34.36,
    "text": "hour in the blaze of falling power, I don't want sour nature to the flavor of insanity",
    "words": [
     {
      "t": "hour",
      "s": 28.78,
      "e": 29.16
     },
     {
      "t": "in",
      "s": 29.16,
      "e": 29.56
     },
     {
      "t": "the",
      "s": 29.56,
      "e": 29.72
     },
     {
      "t": "blaze",
      "s": 29.72,
      "e": 30.06
     },
     {
      "t": "of",
      "s": 30.06,
      "e": 30.2
     },
     {
      "t": "falling",
      "s": 30.2,
      "e": 30.52
     },
     {
      "t": "power,",
      "s": 30.52,
      "e": 30.94
     },
     {
      "t": "I",
      "s": 30.96,
      "e": 31.3
     },
     {
      "t": "don't",
      "s": 31.3,
      "e": 31.7
     },
     {
      "t": "want",
      "s": 31.7,
      "e": 31.92
     },
     {
      "t": "sour",
      "s": 31.92,
      "e": 32.22
     },
     {
      "t": "nature",
      "s": 32.22,
      "e": 32.6
     },
     {
      "t": "to",
      "s": 32.6,
      "e": 32.92
     },
     {
      "t": "the",
      "s": 32.92,
      "e": 33.16
     },
     {
      "t": "flavor",
      "s": 33.16,
      "e": 33.5
     },
     {
      "t": "of",
      "s": 33.5,
      "e": 33.9
     },
     {
      "t": "insanity",
      "s": 33.9,
      "e": 34.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 34.36,
    "end": 38.5,
    "text": "blessings for planetation, I got vanity for calamity, no one may ever command and beat",
    "words": [
     {
      "t": "blessings",
      "s": 34.36,
      "e": 34.72
     },
     {
      "t": "for",
      "s": 34.72,
      "e": 34.96
     },
     {
      "t": "planetation,",
      "s": 34.96,
      "e": 35.48
     },
     {
      "t": "I",
      "s": 35.66,
      "e": 35.7
     },
     {
      "t": "got",
      "s": 35.7,
      "e": 35.84
     },
     {
      "t": "vanity",
      "s": 35.84,
      "e": 36.14
     },
     {
      "t": "for",
      "s": 36.14,
      "e": 36.46
     },
     {
      "t": "calamity,",
      "s": 36.46,
      "e": 37.08
     },
     {
      "t": "no",
      "s": 37.16,
      "e": 37.32
     },
     {
      "t": "one",
      "s": 37.32,
      "e": 37.46
     },
     {
      "t": "may",
      "s": 37.46,
      "e": 37.58
     },
     {
      "t": "ever",
      "s": 37.58,
      "e": 37.8
     },
     {
      "t": "command",
      "s": 37.8,
      "e": 38.1
     },
     {
      "t": "and",
      "s": 38.1,
      "e": 38.3
     },
     {
      "t": "beat",
      "s": 38.3,
      "e": 38.5
     }
    ],
    "phrase": 1
   },
   {
    "start": 38.5,
    "end": 41.92,
    "text": "I'm unsigned and I better be the dopest lo -fi rapper ever, G",
    "words": [
     {
      "t": "I'm",
      "s": 38.5,
      "e": 39.12
     },
     {
      "t": "unsigned",
      "s": 39.12,
      "e": 39.56
     },
     {
      "t": "and",
      "s": 39.56,
      "e": 39.7
     },
     {
      "t": "I",
      "s": 39.7,
      "e": 39.82
     },
     {
      "t": "better",
      "s": 39.82,
      "e": 39.96
     },
     {
      "t": "be",
      "s": 39.96,
      "e": 40.22
     },
     {
      "t": "the",
      "s": 40.22,
      "e": 40.46
     },
     {
      "t": "dopest",
      "s": 40.46,
      "e": 40.68
     },
     {
      "t": "lo",
      "s": 40.68,
      "e": 40.82
     },
     {
      "t": "-fi",
      "s": 40.82,
      "e": 40.96
     },
     {
      "t": "rapper",
      "s": 40.96,
      "e": 41.26
     },
     {
      "t": "ever,",
      "s": 41.26,
      "e": 41.7
     },
     {
      "t": "G",
      "s": 41.82,
      "e": 41.92
     }
    ],
    "phrase": 1
   },
   {
    "start": 41.92,
    "end": 46.98,
    "text": "I don't doubt myself on the mic just the flows a fake fool finds to bite and imitate in shadowed delights",
    "words": [
     {
      "t": "I",
      "s": 41.92,
      "e": 42.2
     },
     {
      "t": "don't",
      "s": 42.2,
      "e": 42.4
     },
     {
      "t": "doubt",
      "s": 42.4,
      "e": 42.58
     },
     {
      "t": "myself",
      "s": 42.58,
      "e": 43.0
     },
     {
      "t": "on",
      "s": 43.0,
      "e": 43.18
     },
     {
      "t": "the",
      "s": 43.18,
      "e": 43.28
     },
     {
      "t": "mic",
      "s": 43.28,
      "e": 43.46
     },
     {
      "t": "just",
      "s": 43.46,
      "e": 43.58
     },
     {
      "t": "the",
      "s": 43.58,
      "e": 43.72
     },
     {
      "t": "flows",
      "s": 43.72,
      "e": 43.9
     },
     {
      "t": "a",
      "s": 43.9,
      "e": 44.1
     },
     {
      "t": "fake",
      "s": 44.1,
      "e": 44.36
     },
     {
      "t": "fool",
      "s": 44.36,
      "e": 44.54
     },
     {
      "t": "finds",
      "s": 44.54,
      "e": 44.82
     },
     {
      "t": "to",
      "s": 44.82,
      "e": 45.02
     },
     {
      "t": "bite",
      "s": 45.02,
      "e": 45.24
     },
     {
      "t": "and",
      "s": 45.24,
      "e": 45.42
     },
     {
      "t": "imitate",
      "s": 45.42,
      "e": 45.88
     },
     {
      "t": "in",
      "s": 45.88,
      "e": 46.28
     },
     {
      "t": "shadowed",
      "s": 46.28,
      "e": 46.68
     },
     {
      "t": "delights",
      "s": 46.68,
      "e": 46.98
     }
    ],
    "phrase": 1
   },
   {
    "start": 46.98,
    "end": 53.56,
    "text": "I know the crown Heights are burnin, alight with my plight to stay non sober over twenty empty bottles of cough syrup on the",
    "words": [
     {
      "t": "I",
      "s": 46.98,
      "e": 47.16
     },
     {
      "t": "know",
      "s": 47.16,
      "e": 47.26
     },
     {
      "t": "the",
      "s": 47.26,
      "e": 47.44
     },
     {
      "t": "crown",
      "s": 47.44,
      "e": 47.64
     },
     {
      "t": "Heights",
      "s": 47.64,
      "e": 47.86
     },
     {
      "t": "are",
      "s": 47.86,
      "e": 48.06
     },
     {
      "t": "burnin,",
      "s": 48.06,
      "e": 48.44
     },
     {
      "t": "alight",
      "s": 48.46,
      "e": 48.74
     },
     {
      "t": "with",
      "s": 48.74,
      "e": 48.86
     },
     {
      "t": "my",
      "s": 48.86,
      "e": 48.98
     },
     {
      "t": "plight",
      "s": 48.98,
      "e": 49.2
     },
     {
      "t": "to",
      "s": 49.2,
      "e": 49.36
     },
     {
      "t": "stay",
      "s": 49.36,
      "e": 49.58
     },
     {
      "t": "non",
      "s": 49.58,
      "e": 49.8
     },
     {
      "t": "sober",
      "s": 49.8,
      "e": 50.08
     },
     {
      "t": "over",
      "s": 50.08,
      "e": 50.6
     },
     {
      "t": "twenty",
      "s": 50.6,
      "e": 51.08
     },
     {
      "t": "empty",
      "s": 51.08,
      "e": 51.46
     },
     {
      "t": "bottles",
      "s": 51.46,
      "e": 51.94
     },
     {
      "t": "of",
      "s": 51.94,
      "e": 52.28
     },
     {
      "t": "cough",
      "s": 52.28,
      "e": 52.52
     },
     {
      "t": "syrup",
      "s": 52.52,
      "e": 52.96
     },
     {
      "t": "on",
      "s": 52.96,
      "e": 53.4
     },
     {
      "t": "the",
      "s": 53.4,
      "e": 53.56
     }
    ],
    "phrase": 1
   },
   {
    "start": 53.56,
    "end": 60.0,
    "text": "ground hollow and empty like the feelings that follow me night and day, I can't",
    "words": [
     {
      "t": "ground",
      "s": 53.56,
      "e": 53.88
     },
     {
      "t": "hollow",
      "s": 53.88,
      "e": 54.36
     },
     {
      "t": "and",
      "s": 54.36,
      "e": 54.7
     },
     {
      "t": "empty",
      "s": 54.7,
      "e": 55.02
     },
     {
      "t": "like",
      "s": 55.02,
      "e": 55.3
     },
     {
      "t": "the",
      "s": 55.3,
      "e": 55.52
     },
     {
      "t": "feelings",
      "s": 55.52,
      "e": 55.92
     },
     {
      "t": "that",
      "s": 55.92,
      "e": 56.18
     },
     {
      "t": "follow",
      "s": 56.18,
      "e": 56.52
     },
     {
      "t": "me",
      "s": 56.52,
      "e": 56.8
     },
     {
      "t": "night",
      "s": 56.8,
      "e": 57.24
     },
     {
      "t": "and",
      "s": 57.24,
      "e": 57.68
     },
     {
      "t": "day,",
      "s": 57.68,
      "e": 58.1
     },
     {
      "t": "I",
      "s": 58.2,
      "e": 58.58
     },
     {
      "t": "can't",
      "s": 58.58,
      "e": 60.0
     }
    ],
    "phrase": 1
   },
   {
    "start": 60.0,
    "end": 67.62,
    "text": "deny I try and escape, supply gets me high, I know the brain of my past brains in my heart just wrecked",
    "words": [
     {
      "t": "deny",
      "s": 60.0,
      "e": 60.0
     },
     {
      "t": "I",
      "s": 60.0,
      "e": 60.34
     },
     {
      "t": "try",
      "s": 60.34,
      "e": 60.6
     },
     {
      "t": "and",
      "s": 60.6,
      "e": 60.86
     },
     {
      "t": "escape,",
      "s": 60.86,
      "e": 61.34
     },
     {
      "t": "supply",
      "s": 61.92,
      "e": 62.3
     },
     {
      "t": "gets",
      "s": 62.3,
      "e": 62.54
     },
     {
      "t": "me",
      "s": 62.54,
      "e": 62.76
     },
     {
      "t": "high,",
      "s": 62.76,
      "e": 63.18
     },
     {
      "t": "I",
      "s": 63.18,
      "e": 64.06
     },
     {
      "t": "know",
      "s": 64.06,
      "e": 64.24
     },
     {
      "t": "the",
      "s": 64.24,
      "e": 64.46
     },
     {
      "t": "brain",
      "s": 64.46,
      "e": 64.7
     },
     {
      "t": "of",
      "s": 64.7,
      "e": 64.94
     },
     {
      "t": "my",
      "s": 64.94,
      "e": 65.14
     },
     {
      "t": "past",
      "s": 65.14,
      "e": 65.44
     },
     {
      "t": "brains",
      "s": 65.44,
      "e": 65.88
     },
     {
      "t": "in",
      "s": 65.88,
      "e": 66.02
     },
     {
      "t": "my",
      "s": 66.02,
      "e": 66.24
     },
     {
      "t": "heart",
      "s": 66.24,
      "e": 66.44
     },
     {
      "t": "just",
      "s": 66.44,
      "e": 67.06
     },
     {
      "t": "wrecked",
      "s": 67.06,
      "e": 67.62
     }
    ],
    "phrase": 1
   },
   {
    "start": 67.62,
    "end": 71.98,
    "text": "the combs I could pop lost in the fakes at last crash",
    "words": [
     {
      "t": "the",
      "s": 67.62,
      "e": 67.72
     },
     {
      "t": "combs",
      "s": 67.72,
      "e": 68.26
     },
     {
      "t": "I",
      "s": 68.26,
      "e": 68.44
     },
     {
      "t": "could",
      "s": 68.44,
      "e": 68.68
     },
     {
      "t": "pop",
      "s": 68.68,
      "e": 69.16
     },
     {
      "t": "lost",
      "s": 69.16,
      "e": 69.54
     },
     {
      "t": "in",
      "s": 69.54,
      "e": 69.8
     },
     {
      "t": "the",
      "s": 69.8,
      "e": 69.96
     },
     {
      "t": "fakes",
      "s": 69.96,
      "e": 70.3
     },
     {
      "t": "at",
      "s": 70.3,
      "e": 70.58
     },
     {
      "t": "last",
      "s": 70.58,
      "e": 71.24
     },
     {
      "t": "crash",
      "s": 71.72,
      "e": 71.98
     }
    ],
    "phrase": 1
   },
   {
    "start": 71.98,
    "end": 76.32,
    "text": "land a egg flight, the tongue of scuff isn't, it's exploding and corroding",
    "words": [
     {
      "t": "land",
      "s": 71.98,
      "e": 72.48
     },
     {
      "t": "a",
      "s": 72.48,
      "e": 72.64
     },
     {
      "t": "egg",
      "s": 72.64,
      "e": 73.04
     },
     {
      "t": "flight,",
      "s": 73.04,
      "e": 73.24
     },
     {
      "t": "the",
      "s": 73.44,
      "e": 73.48
     },
     {
      "t": "tongue",
      "s": 73.48,
      "e": 73.7
     },
     {
      "t": "of",
      "s": 73.7,
      "e": 73.9
     },
     {
      "t": "scuff",
      "s": 73.9,
      "e": 74.12
     },
     {
      "t": "isn't,",
      "s": 74.12,
      "e": 74.62
     },
     {
      "t": "it's",
      "s": 74.68,
      "e": 74.86
     },
     {
      "t": "exploding",
      "s": 74.86,
      "e": 75.34
     },
     {
      "t": "and",
      "s": 75.34,
      "e": 75.66
     },
     {
      "t": "corroding",
      "s": 75.66,
      "e": 76.32
     }
    ],
    "phrase": 1
   },
   {
    "start": 76.32,
    "end": 78.8,
    "text": "the less floating that they deep throw in the mic",
    "words": [
     {
      "t": "the",
      "s": 76.32,
      "e": 76.52
     },
     {
      "t": "less",
      "s": 76.52,
      "e": 76.74
     },
     {
      "t": "floating",
      "s": 76.74,
      "e": 77.12
     },
     {
      "t": "that",
      "s": 77.12,
      "e": 77.42
     },
     {
      "t": "they",
      "s": 77.42,
      "e": 77.6
     },
     {
      "t": "deep",
      "s": 77.6,
      "e": 77.78
     },
     {
      "t": "throw",
      "s": 77.78,
      "e": 78.1
     },
     {
      "t": "in",
      "s": 78.1,
      "e": 78.32
     },
     {
      "t": "the",
      "s": 78.32,
      "e": 78.46
     },
     {
      "t": "mic",
      "s": 78.46,
      "e": 78.8
     }
    ],
    "phrase": 1
   },
   {
    "start": 78.8,
    "end": 83.34,
    "text": "but ay, I say stay five feet away, ay any day from me or my mic I pray",
    "words": [
     {
      "t": "but",
      "s": 78.8,
      "e": 79.14
     },
     {
      "t": "ay,",
      "s": 79.14,
      "e": 79.42
     },
     {
      "t": "I",
      "s": 79.66,
      "e": 79.78
     },
     {
      "t": "say",
      "s": 79.78,
      "e": 79.98
     },
     {
      "t": "stay",
      "s": 79.98,
      "e": 80.24
     },
     {
      "t": "five",
      "s": 80.24,
      "e": 80.66
     },
     {
      "t": "feet",
      "s": 80.66,
      "e": 80.84
     },
     {
      "t": "away,",
      "s": 80.84,
      "e": 81.08
     },
     {
      "t": "ay",
      "s": 81.14,
      "e": 81.38
     },
     {
      "t": "any",
      "s": 81.38,
      "e": 81.64
     },
     {
      "t": "day",
      "s": 81.64,
      "e": 81.86
     },
     {
      "t": "from",
      "s": 81.86,
      "e": 82.04
     },
     {
      "t": "me",
      "s": 82.04,
      "e": 82.24
     },
     {
      "t": "or",
      "s": 82.24,
      "e": 82.46
     },
     {
      "t": "my",
      "s": 82.46,
      "e": 82.64
     },
     {
      "t": "mic",
      "s": 82.64,
      "e": 82.94
     },
     {
      "t": "I",
      "s": 82.94,
      "e": 83.08
     },
     {
      "t": "pray",
      "s": 83.08,
      "e": 83.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 83.34,
    "end": 87.14,
    "text": "many ways to end these great trapeze and they dismay, may display",
    "words": [
     {
      "t": "many",
      "s": 83.34,
      "e": 83.82
     },
     {
      "t": "ways",
      "s": 83.82,
      "e": 84.18
     },
     {
      "t": "to",
      "s": 84.18,
      "e": 84.38
     },
     {
      "t": "end",
      "s": 84.38,
      "e": 84.66
     },
     {
      "t": "these",
      "s": 84.66,
      "e": 84.86
     },
     {
      "t": "great",
      "s": 84.86,
      "e": 85.1
     },
     {
      "t": "trapeze",
      "s": 85.1,
      "e": 85.64
     },
     {
      "t": "and",
      "s": 85.64,
      "e": 86.0
     },
     {
      "t": "they",
      "s": 86.0,
      "e": 86.14
     },
     {
      "t": "dismay,",
      "s": 86.14,
      "e": 86.58
     },
     {
      "t": "may",
      "s": 86.62,
      "e": 86.8
     },
     {
      "t": "display",
      "s": 86.8,
      "e": 87.14
     }
    ],
    "phrase": 1
   },
   {
    "start": 87.14,
    "end": 90.74,
    "text": "can't wake my sense and sanity, god damn it seems I'm playing the B",
    "words": [
     {
      "t": "can't",
      "s": 87.14,
      "e": 87.5
     },
     {
      "t": "wake",
      "s": 87.5,
      "e": 87.62
     },
     {
      "t": "my",
      "s": 87.62,
      "e": 87.88
     },
     {
      "t": "sense",
      "s": 87.88,
      "e": 88.12
     },
     {
      "t": "and",
      "s": 88.12,
      "e": 88.34
     },
     {
      "t": "sanity,",
      "s": 88.34,
      "e": 88.82
     },
     {
      "t": "god",
      "s": 89.06,
      "e": 89.24
     },
     {
      "t": "damn",
      "s": 89.24,
      "e": 89.5
     },
     {
      "t": "it",
      "s": 89.5,
      "e": 89.62
     },
     {
      "t": "seems",
      "s": 89.62,
      "e": 89.84
     },
     {
      "t": "I'm",
      "s": 89.84,
      "e": 90.18
     },
     {
      "t": "playing",
      "s": 90.18,
      "e": 90.32
     },
     {
      "t": "the",
      "s": 90.32,
      "e": 90.52
     },
     {
      "t": "B",
      "s": 90.52,
      "e": 90.74
     }
    ],
    "phrase": 1
   },
   {
    "start": 90.74,
    "end": 94.34,
    "text": "I clear my mind, at least it was a fact like a social path, oh why",
    "words": [
     {
      "t": "I",
      "s": 90.74,
      "e": 90.94
     },
     {
      "t": "clear",
      "s": 90.94,
      "e": 91.18
     },
     {
      "t": "my",
      "s": 91.18,
      "e": 91.52
     },
     {
      "t": "mind,",
      "s": 91.52,
      "e": 92.02
     },
     {
      "t": "at",
      "s": 92.02,
      "e": 92.28
     },
     {
      "t": "least",
      "s": 92.28,
      "e": 92.46
     },
     {
      "t": "it",
      "s": 92.46,
      "e": 92.6
     },
     {
      "t": "was",
      "s": 92.6,
      "e": 92.66
     },
     {
      "t": "a",
      "s": 92.66,
      "e": 92.8
     },
     {
      "t": "fact",
      "s": 92.8,
      "e": 92.94
     },
     {
      "t": "like",
      "s": 92.94,
      "e": 93.1
     },
     {
      "t": "a",
      "s": 93.1,
      "e": 93.2
     },
     {
      "t": "social",
      "s": 93.2,
      "e": 93.36
     },
     {
      "t": "path,",
      "s": 93.36,
      "e": 93.82
     },
     {
      "t": "oh",
      "s": 93.86,
      "e": 94.04
     },
     {
      "t": "why",
      "s": 94.04,
      "e": 94.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 94.34,
    "end": 97.76,
    "text": "with the control set, sex beats so long but let's bring J. Dill, I'm back",
    "words": [
     {
      "t": "with",
      "s": 94.34,
      "e": 94.68
     },
     {
      "t": "the",
      "s": 94.68,
      "e": 94.82
     },
     {
      "t": "control",
      "s": 94.82,
      "e": 95.06
     },
     {
      "t": "set,",
      "s": 95.06,
      "e": 95.32
     },
     {
      "t": "sex",
      "s": 95.4,
      "e": 95.52
     },
     {
      "t": "beats",
      "s": 95.52,
      "e": 95.78
     },
     {
      "t": "so",
      "s": 95.78,
      "e": 96.02
     },
     {
      "t": "long",
      "s": 96.02,
      "e": 96.24
     },
     {
      "t": "but",
      "s": 96.24,
      "e": 96.38
     },
     {
      "t": "let's",
      "s": 96.38,
      "e": 96.72
     },
     {
      "t": "bring",
      "s": 96.72,
      "e": 96.86
     },
     {
      "t": "J.",
      "s": 96.86,
      "e": 97.08
     },
     {
      "t": "Dill,",
      "s": 97.12,
      "e": 97.4
     },
     {
      "t": "I'm",
      "s": 97.46,
      "e": 97.62
     },
     {
      "t": "back",
      "s": 97.62,
      "e": 97.76
     }
    ],
    "phrase": 1
   },
   {
    "start": 97.76,
    "end": 101.44,
    "text": "I'm a king and my whole mind drop, it rhymes like Donkey Kong and Barrels, right?",
    "words": [
     {
      "t": "I'm",
      "s": 97.76,
      "e": 98.0
     },
     {
      "t": "a",
      "s": 98.0,
      "e": 98.06
     },
     {
      "t": "king",
      "s": 98.06,
      "e": 98.2
     },
     {
      "t": "and",
      "s": 98.2,
      "e": 98.36
     },
     {
      "t": "my",
      "s": 98.36,
      "e": 98.5
     },
     {
      "t": "whole",
      "s": 98.5,
      "e": 98.62
     },
     {
      "t": "mind",
      "s": 98.62,
      "e": 98.8
     },
     {
      "t": "drop,",
      "s": 98.8,
      "e": 99.08
     },
     {
      "t": "it",
      "s": 99.08,
      "e": 99.3
     },
     {
      "t": "rhymes",
      "s": 99.3,
      "e": 99.54
     },
     {
      "t": "like",
      "s": 99.54,
      "e": 99.78
     },
     {
      "t": "Donkey",
      "s": 99.78,
      "e": 100.08
     },
     {
      "t": "Kong",
      "s": 100.08,
      "e": 100.4
     },
     {
      "t": "and",
      "s": 100.4,
      "e": 100.6
     },
     {
      "t": "Barrels,",
      "s": 100.6,
      "e": 101.06
     },
     {
      "t": "right?",
      "s": 101.12,
      "e": 101.44
     }
    ],
    "phrase": 1
   },
   {
    "start": 111.62,
    "end": 114.76,
    "text": "with no jump man inside, I guess my fight is empty",
    "words": [
     {
      "t": "with",
      "s": 111.62,
      "e": 112.18
     },
     {
      "t": "no",
      "s": 112.18,
      "e": 112.38
     },
     {
      "t": "jump",
      "s": 112.38,
      "e": 112.64
     },
     {
      "t": "man",
      "s": 112.64,
      "e": 112.94
     },
     {
      "t": "inside,",
      "s": 112.94,
      "e": 113.3
     },
     {
      "t": "I",
      "s": 113.42,
      "e": 113.54
     },
     {
      "t": "guess",
      "s": 113.54,
      "e": 113.74
     },
     {
      "t": "my",
      "s": 113.74,
      "e": 113.96
     },
     {
      "t": "fight",
      "s": 113.96,
      "e": 114.26
     },
     {
      "t": "is",
      "s": 114.26,
      "e": 114.46
     },
     {
      "t": "empty",
      "s": 114.46,
      "e": 114.76
     }
    ],
    "phrase": 2
   },
   {
    "start": 114.76,
    "end": 117.84,
    "text": "so Dina, can't it see that you die if you promising?",
    "words": [
     {
      "t": "so",
      "s": 114.76,
      "e": 115.04
     },
     {
      "t": "Dina,",
      "s": 115.04,
      "e": 115.48
     },
     {
      "t": "can't",
      "s": 115.56,
      "e": 115.84
     },
     {
      "t": "it",
      "s": 115.84,
      "e": 115.92
     },
     {
      "t": "see",
      "s": 115.92,
      "e": 116.18
     },
     {
      "t": "that",
      "s": 116.18,
      "e": 116.38
     },
     {
      "t": "you",
      "s": 116.38,
      "e": 116.58
     },
     {
      "t": "die",
      "s": 116.58,
      "e": 116.92
     },
     {
      "t": "if",
      "s": 116.92,
      "e": 117.12
     },
     {
      "t": "you",
      "s": 117.12,
      "e": 117.24
     },
     {
      "t": "promising?",
      "s": 117.24,
      "e": 117.84
     }
    ],
    "phrase": 2
   },
   {
    "start": 118.56,
    "end": 121.7,
    "text": "open blooms, they can't predict, they'll say stay",
    "words": [
     {
      "t": "open",
      "s": 118.56,
      "e": 118.88
     },
     {
      "t": "blooms,",
      "s": 118.88,
      "e": 119.38
     },
     {
      "t": "they",
      "s": 119.54,
      "e": 119.68
     },
     {
      "t": "can't",
      "s": 119.68,
      "e": 120.02
     },
     {
      "t": "predict,",
      "s": 120.02,
      "e": 120.38
     },
     {
      "t": "they'll",
      "s": 120.4,
      "e": 120.86
     },
     {
      "t": "say",
      "s": 120.86,
      "e": 121.18
     },
     {
      "t": "stay",
      "s": 121.18,
      "e": 121.7
     }
    ],
    "phrase": 2
   },
   {
    "start": 121.7,
    "end": 124.44,
    "text": "tenacity and blue waters with kick -offs",
    "words": [
     {
      "t": "tenacity",
      "s": 121.7,
      "e": 122.48
     },
     {
      "t": "and",
      "s": 122.48,
      "e": 122.92
     },
     {
      "t": "blue",
      "s": 122.92,
      "e": 123.2
     },
     {
      "t": "waters",
      "s": 123.2,
      "e": 123.54
     },
     {
      "t": "with",
      "s": 123.54,
      "e": 123.82
     },
     {
      "t": "kick",
      "s": 123.82,
      "e": 124.14
     },
     {
      "t": "-offs",
      "s": 124.14,
      "e": 124.44
     }
    ],
    "phrase": 2
   },
   {
    "start": 124.44,
    "end": 127.38,
    "text": "to break up every kick -off, to break up in life",
    "words": [
     {
      "t": "to",
      "s": 124.44,
      "e": 124.72
     },
     {
      "t": "break",
      "s": 124.72,
      "e": 124.96
     },
     {
      "t": "up",
      "s": 124.96,
      "e": 125.18
     },
     {
      "t": "every",
      "s": 125.18,
      "e": 125.52
     },
     {
      "t": "kick",
      "s": 125.52,
      "e": 125.84
     },
     {
      "t": "-off,",
      "s": 125.84,
      "e": 126.16
     },
     {
      "t": "to",
      "s": 126.34,
      "e": 126.42
     },
     {
      "t": "break",
      "s": 126.42,
      "e": 126.66
     },
     {
      "t": "up",
      "s": 126.66,
      "e": 126.94
     },
     {
      "t": "in",
      "s": 126.94,
      "e": 127.1
     },
     {
      "t": "life",
      "s": 127.1,
      "e": 127.38
     }
    ],
    "phrase": 2
   },
   {
    "start": 127.38,
    "end": 133.22,
    "text": "last sleep please, conserve your words, cause they stay in unheard",
    "words": [
     {
      "t": "last",
      "s": 127.38,
      "e": 127.98
     },
     {
      "t": "sleep",
      "s": 127.98,
      "e": 129.42
     },
     {
      "t": "please,",
      "s": 129.42,
      "e": 130.14
     },
     {
      "t": "conserve",
      "s": 130.2,
      "e": 131.1
     },
     {
      "t": "your",
      "s": 131.1,
      "e": 131.32
     },
     {
      "t": "words,",
      "s": 131.32,
      "e": 131.76
     },
     {
      "t": "cause",
      "s": 131.84,
      "e": 131.96
     },
     {
      "t": "they",
      "s": 131.96,
      "e": 132.14
     },
     {
      "t": "stay",
      "s": 132.14,
      "e": 132.46
     },
     {
      "t": "in",
      "s": 132.46,
      "e": 132.66
     },
     {
      "t": "unheard",
      "s": 132.66,
      "e": 133.22
     }
    ],
    "phrase": 2
   },
   {
    "start": 133.22,
    "end": 136.52,
    "text": "fam, I don't rep nerd, poor anymore",
    "words": [
     {
      "t": "fam,",
      "s": 133.22,
      "e": 134.18
     },
     {
      "t": "I",
      "s": 134.26,
      "e": 134.36
     },
     {
      "t": "don't",
      "s": 134.36,
      "e": 134.56
     },
     {
      "t": "rep",
      "s": 134.56,
      "e": 134.76
     },
     {
      "t": "nerd,",
      "s": 134.76,
      "e": 135.12
     },
     {
      "t": "poor",
      "s": 135.62,
      "e": 136.06
     },
     {
      "t": "anymore",
      "s": 136.06,
      "e": 136.52
     }
    ],
    "phrase": 2
   },
   {
    "start": 136.52,
    "end": 140.44,
    "text": "I'm a goat fucking writer, I don't need some fucking genre",
    "words": [
     {
      "t": "I'm",
      "s": 136.52,
      "e": 137.26
     },
     {
      "t": "a",
      "s": 137.26,
      "e": 137.38
     },
     {
      "t": "goat",
      "s": 137.38,
      "e": 137.72
     },
     {
      "t": "fucking",
      "s": 137.72,
      "e": 138.22
     },
     {
      "t": "writer,",
      "s": 138.22,
      "e": 138.68
     },
     {
      "t": "I",
      "s": 138.9,
      "e": 139.1
     },
     {
      "t": "don't",
      "s": 139.1,
      "e": 139.24
     },
     {
      "t": "need",
      "s": 139.24,
      "e": 139.36
     },
     {
      "t": "some",
      "s": 139.36,
      "e": 139.58
     },
     {
      "t": "fucking",
      "s": 139.58,
      "e": 139.96
     },
     {
      "t": "genre",
      "s": 139.96,
      "e": 140.44
     }
    ],
    "phrase": 2
   },
   {
    "start": 140.44,
    "end": 144.84,
    "text": "to inspire my desire to spit flame and get these fucks up on a pyre",
    "words": [
     {
      "t": "to",
      "s": 140.44,
      "e": 140.72
     },
     {
      "t": "inspire",
      "s": 140.72,
      "e": 141.22
     },
     {
      "t": "my",
      "s": 141.22,
      "e": 141.58
     },
     {
      "t": "desire",
      "s": 141.58,
      "e": 142.12
     },
     {
      "t": "to",
      "s": 142.12,
      "e": 142.42
     },
     {
      "t": "spit",
      "s": 142.42,
      "e": 142.64
     },
     {
      "t": "flame",
      "s": 142.64,
      "e": 142.94
     },
     {
      "t": "and",
      "s": 142.94,
      "e": 143.14
     },
     {
      "t": "get",
      "s": 143.14,
      "e": 143.32
     },
     {
      "t": "these",
      "s": 143.32,
      "e": 143.54
     },
     {
      "t": "fucks",
      "s": 143.54,
      "e": 143.92
     },
     {
      "t": "up",
      "s": 143.92,
      "e": 144.04
     },
     {
      "t": "on",
      "s": 144.04,
      "e": 144.3
     },
     {
      "t": "a",
      "s": 144.3,
      "e": 144.42
     },
     {
      "t": "pyre",
      "s": 144.42,
      "e": 144.84
     }
    ],
    "phrase": 2
   },
   {
    "start": 144.84,
    "end": 148.52,
    "text": "my ire just goes higher and higher, a liar in sheeps",
    "words": [
     {
      "t": "my",
      "s": 144.84,
      "e": 145.06
     },
     {
      "t": "ire",
      "s": 145.06,
      "e": 145.44
     },
     {
      "t": "just",
      "s": 145.44,
      "e": 145.74
     },
     {
      "t": "goes",
      "s": 145.74,
      "e": 146.08
     },
     {
      "t": "higher",
      "s": 146.08,
      "e": 146.5
     },
     {
      "t": "and",
      "s": 146.5,
      "e": 146.84
     },
     {
      "t": "higher,",
      "s": 146.84,
      "e": 147.14
     },
     {
      "t": "a",
      "s": 147.3,
      "e": 147.52
     },
     {
      "t": "liar",
      "s": 147.52,
      "e": 147.78
     },
     {
      "t": "in",
      "s": 147.78,
      "e": 148.14
     },
     {
      "t": "sheeps",
      "s": 148.14,
      "e": 148.52
     }
    ],
    "phrase": 2
   },
   {
    "start": 148.52,
    "end": 151.96,
    "text": "clothing, I'd rather be dissed, clothing myself than they contest",
    "words": [
     {
      "t": "clothing,",
      "s": 148.52,
      "e": 148.9
     },
     {
      "t": "I'd",
      "s": 149.16,
      "e": 149.38
     },
     {
      "t": "rather",
      "s": 149.38,
      "e": 149.48
     },
     {
      "t": "be",
      "s": 149.48,
      "e": 149.86
     },
     {
      "t": "dissed,",
      "s": 149.86,
      "e": 150.36
     },
     {
      "t": "clothing",
      "s": 150.36,
      "e": 150.66
     },
     {
      "t": "myself",
      "s": 150.66,
      "e": 151.16
     },
     {
      "t": "than",
      "s": 151.16,
      "e": 151.44
     },
     {
      "t": "they",
      "s": 151.44,
      "e": 151.64
     },
     {
      "t": "contest",
      "s": 151.64,
      "e": 151.96
     }
    ],
    "phrase": 2
   },
   {
    "start": 151.96,
    "end": 154.7,
    "text": "from the kitchen shelf, I'd be poor but you know all they the",
    "words": [
     {
      "t": "from",
      "s": 151.96,
      "e": 152.24
     },
     {
      "t": "the",
      "s": 152.24,
      "e": 152.38
     },
     {
      "t": "kitchen",
      "s": 152.38,
      "e": 152.56
     },
     {
      "t": "shelf,",
      "s": 152.56,
      "e": 152.94
     },
     {
      "t": "I'd",
      "s": 152.94,
      "e": 153.28
     },
     {
      "t": "be",
      "s": 153.28,
      "e": 153.38
     },
     {
      "t": "poor",
      "s": 153.38,
      "e": 153.62
     },
     {
      "t": "but",
      "s": 153.62,
      "e": 153.82
     },
     {
      "t": "you",
      "s": 153.82,
      "e": 154.02
     },
     {
      "t": "know",
      "s": 154.02,
      "e": 154.18
     },
     {
      "t": "all",
      "s": 154.18,
      "e": 154.34
     },
     {
      "t": "they",
      "s": 154.34,
      "e": 154.46
     },
     {
      "t": "the",
      "s": 154.46,
      "e": 154.7
     }
    ],
    "phrase": 2
   },
   {
    "start": 154.7,
    "end": 156.88,
    "text": "people are up in the shadow of my colossus",
    "words": [
     {
      "t": "people",
      "s": 154.7,
      "e": 155.04
     },
     {
      "t": "are",
      "s": 155.04,
      "e": 155.24
     },
     {
      "t": "up",
      "s": 155.24,
      "e": 155.44
     },
     {
      "t": "in",
      "s": 155.44,
      "e": 155.64
     },
     {
      "t": "the",
      "s": 155.64,
      "e": 155.78
     },
     {
      "t": "shadow",
      "s": 155.78,
      "e": 156.14
     },
     {
      "t": "of",
      "s": 156.14,
      "e": 156.48
     },
     {
      "t": "my",
      "s": 156.48,
      "e": 156.68
     },
     {
      "t": "colossus",
      "s": 156.68,
      "e": 156.88
     }
    ],
    "phrase": 2
   },
   {
    "start": 157.42,
    "end": 161.04,
    "text": "I'll level with my whole office and studio, love nothing's made of",
    "words": [
     {
      "t": "I'll",
      "s": 157.42,
      "e": 157.64
     },
     {
      "t": "level",
      "s": 157.64,
      "e": 157.86
     },
     {
      "t": "with",
      "s": 157.86,
      "e": 158.24
     },
     {
      "t": "my",
      "s": 158.24,
      "e": 158.46
     },
     {
      "t": "whole",
      "s": 158.46,
      "e": 158.66
     },
     {
      "t": "office",
      "s": 158.66,
      "e": 158.98
     },
     {
      "t": "and",
      "s": 158.98,
      "e": 159.26
     },
     {
      "t": "studio,",
      "s": 159.26,
      "e": 159.58
     },
     {
      "t": "love",
      "s": 160.02,
      "e": 160.18
     },
     {
      "t": "nothing's",
      "s": 160.18,
      "e": 160.66
     },
     {
      "t": "made",
      "s": 160.66,
      "e": 160.84
     },
     {
      "t": "of",
      "s": 160.84,
      "e": 161.04
     }
    ],
    "phrase": 2
   },
   {
    "start": 161.04,
    "end": 163.9,
    "text": "greatest sense, a sick confidence from what bands I got",
    "words": [
     {
      "t": "greatest",
      "s": 161.04,
      "e": 161.3
     },
     {
      "t": "sense,",
      "s": 161.3,
      "e": 161.74
     },
     {
      "t": "a",
      "s": 161.84,
      "e": 161.94
     },
     {
      "t": "sick",
      "s": 161.94,
      "e": 162.18
     },
     {
      "t": "confidence",
      "s": 162.18,
      "e": 162.6
     },
     {
      "t": "from",
      "s": 162.6,
      "e": 163.0
     },
     {
      "t": "what",
      "s": 163.0,
      "e": 163.24
     },
     {
      "t": "bands",
      "s": 163.24,
      "e": 163.5
     },
     {
      "t": "I",
      "s": 163.5,
      "e": 163.66
     },
     {
      "t": "got",
      "s": 163.66,
      "e": 163.9
     }
    ],
    "phrase": 2
   },
   {
    "start": 163.9,
    "end": 166.44,
    "text": "tossing this toss and the dick with godless fun",
    "words": [
     {
      "t": "tossing",
      "s": 163.9,
      "e": 164.38
     },
     {
      "t": "this",
      "s": 164.38,
      "e": 164.58
     },
     {
      "t": "toss",
      "s": 164.58,
      "e": 164.76
     },
     {
      "t": "and",
      "s": 164.76,
      "e": 165.06
     },
     {
      "t": "the",
      "s": 165.06,
      "e": 165.2
     },
     {
      "t": "dick",
      "s": 165.2,
      "e": 165.46
     },
     {
      "t": "with",
      "s": 165.46,
      "e": 165.62
     },
     {
      "t": "godless",
      "s": 165.62,
      "e": 166.12
     },
     {
      "t": "fun",
      "s": 166.12,
      "e": 166.44
     }
    ],
    "phrase": 2
   },
   {
    "start": 166.44,
    "end": 168.04,
    "text": "gets like when I die, they shit it a lot",
    "words": [
     {
      "t": "gets",
      "s": 166.44,
      "e": 166.72
     },
     {
      "t": "like",
      "s": 166.72,
      "e": 166.96
     },
     {
      "t": "when",
      "s": 166.96,
      "e": 167.14
     },
     {
      "t": "I",
      "s": 167.14,
      "e": 167.24
     },
     {
      "t": "die,",
      "s": 167.24,
      "e": 167.44
     },
     {
      "t": "they",
      "s": 167.5,
      "e": 167.54
     },
     {
      "t": "shit",
      "s": 167.54,
      "e": 167.68
     },
     {
      "t": "it",
      "s": 167.68,
      "e": 167.78
     },
     {
      "t": "a",
      "s": 167.78,
      "e": 167.9
     },
     {
      "t": "lot",
      "s": 167.9,
      "e": 168.04
     }
    ],
    "phrase": 2
   },
   {
    "start": 168.04,
    "end": 171.04,
    "text": "minute at the end, but a sign that says how you wasted your time",
    "words": [
     {
      "t": "minute",
      "s": 168.04,
      "e": 168.26
     },
     {
      "t": "at",
      "s": 168.26,
      "e": 168.46
     },
     {
      "t": "the",
      "s": 168.46,
      "e": 168.58
     },
     {
      "t": "end,",
      "s": 168.58,
      "e": 168.74
     },
     {
      "t": "but",
      "s": 168.74,
      "e": 168.86
     },
     {
      "t": "a",
      "s": 168.86,
      "e": 169.02
     },
     {
      "t": "sign",
      "s": 169.02,
      "e": 169.18
     },
     {
      "t": "that",
      "s": 169.18,
      "e": 169.36
     },
     {
      "t": "says",
      "s": 169.36,
      "e": 169.56
     },
     {
      "t": "how",
      "s": 169.56,
      "e": 169.84
     },
     {
      "t": "you",
      "s": 169.84,
      "e": 170.02
     },
     {
      "t": "wasted",
      "s": 170.02,
      "e": 170.38
     },
     {
      "t": "your",
      "s": 170.38,
      "e": 170.68
     },
     {
      "t": "time",
      "s": 170.68,
      "e": 171.04
     }
    ],
    "phrase": 2
   },
   {
    "start": 171.04,
    "end": 174.5,
    "text": "try again, next prime, oh wait, no, I'm lying",
    "words": [
     {
      "t": "try",
      "s": 171.04,
      "e": 171.34
     },
     {
      "t": "again,",
      "s": 171.34,
      "e": 171.82
     },
     {
      "t": "next",
      "s": 171.82,
      "e": 172.3
     },
     {
      "t": "prime,",
      "s": 172.3,
      "e": 172.78
     },
     {
      "t": "oh",
      "s": 172.78,
      "e": 173.16
     },
     {
      "t": "wait,",
      "s": 173.16,
      "e": 173.34
     },
     {
      "t": "no,",
      "s": 173.42,
      "e": 173.58
     },
     {
      "t": "I'm",
      "s": 173.88,
      "e": 174.16
     },
     {
      "t": "lying",
      "s": 174.16,
      "e": 174.5
     }
    ],
    "phrase": 2
   },
   {
    "start": 174.5,
    "end": 177.44,
    "text": "try again, never worry, find it a little like an endless loop",
    "words": [
     {
      "t": "try",
      "s": 174.5,
      "e": 174.86
     },
     {
      "t": "again,",
      "s": 174.86,
      "e": 175.12
     },
     {
      "t": "never",
      "s": 175.2,
      "e": 175.46
     },
     {
      "t": "worry,",
      "s": 175.46,
      "e": 175.9
     },
     {
      "t": "find",
      "s": 175.96,
      "e": 176.2
     },
     {
      "t": "it",
      "s": 176.2,
      "e": 176.34
     },
     {
      "t": "a",
      "s": 176.34,
      "e": 176.46
     },
     {
      "t": "little",
      "s": 176.46,
      "e": 176.56
     },
     {
      "t": "like",
      "s": 176.56,
      "e": 176.78
     },
     {
      "t": "an",
      "s": 176.78,
      "e": 176.92
     },
     {
      "t": "endless",
      "s": 176.92,
      "e": 177.1
     },
     {
      "t": "loop",
      "s": 177.1,
      "e": 177.44
     }
    ],
    "phrase": 2
   },
   {
    "start": 177.44,
    "end": 179.46,
    "text": "forever gone, little mind's lost in the reverie",
    "words": [
     {
      "t": "forever",
      "s": 177.44,
      "e": 177.7
     },
     {
      "t": "gone,",
      "s": 177.7,
      "e": 178.12
     },
     {
      "t": "little",
      "s": 178.16,
      "e": 178.32
     },
     {
      "t": "mind's",
      "s": 178.32,
      "e": 178.64
     },
     {
      "t": "lost",
      "s": 178.64,
      "e": 178.82
     },
     {
      "t": "in",
      "s": 178.82,
      "e": 178.98
     },
     {
      "t": "the",
      "s": 178.98,
      "e": 179.08
     },
     {
      "t": "reverie",
      "s": 179.08,
      "e": 179.46
     }
    ],
    "phrase": 2
   },
   {
    "start": 179.46,
    "end": 181.9,
    "text": "look at them, I'll see the revolution, color them like a raffle screen",
    "words": [
     {
      "t": "look",
      "s": 179.46,
      "e": 179.64
     },
     {
      "t": "at",
      "s": 179.64,
      "e": 179.72
     },
     {
      "t": "them,",
      "s": 179.72,
      "e": 179.82
     },
     {
      "t": "I'll",
      "s": 179.86,
      "e": 179.98
     },
     {
      "t": "see",
      "s": 179.98,
      "e": 180.0
     },
     {
      "t": "the",
      "s": 180.0,
      "e": 180.12
     },
     {
      "t": "revolution,",
      "s": 180.12,
      "e": 180.32
     },
     {
      "t": "color",
      "s": 180.58,
      "e": 180.74
     },
     {
      "t": "them",
      "s": 180.74,
      "e": 180.88
     },
     {
      "t": "like",
      "s": 180.88,
      "e": 181.1
     },
     {
      "t": "a",
      "s": 181.1,
      "e": 181.22
     },
     {
      "t": "raffle",
      "s": 181.22,
      "e": 181.5
     },
     {
      "t": "screen",
      "s": 181.5,
      "e": 181.9
     }
    ],
    "phrase": 2
   },
   {
    "start": 181.9,
    "end": 185.1,
    "text": "his soul's kid ain't simple, see, he complex like the ripples",
    "words": [
     {
      "t": "his",
      "s": 181.9,
      "e": 182.16
     },
     {
      "t": "soul's",
      "s": 182.16,
      "e": 182.5
     },
     {
      "t": "kid",
      "s": 182.5,
      "e": 182.7
     },
     {
      "t": "ain't",
      "s": 182.7,
      "e": 182.92
     },
     {
      "t": "simple,",
      "s": 182.92,
      "e": 183.32
     },
     {
      "t": "see,",
      "s": 183.38,
      "e": 183.64
     },
     {
      "t": "he",
      "s": 183.74,
      "e": 183.88
     },
     {
      "t": "complex",
      "s": 183.88,
      "e": 184.18
     },
     {
      "t": "like",
      "s": 184.18,
      "e": 184.52
     },
     {
      "t": "the",
      "s": 184.52,
      "e": 184.7
     },
     {
      "t": "ripples",
      "s": 184.7,
      "e": 185.1
     }
    ],
    "phrase": 2
   },
   {
    "start": 185.1,
    "end": 188.32,
    "text": "his space -time form and designs of ultimate dimensions",
    "words": [
     {
      "t": "his",
      "s": 185.1,
      "e": 185.44
     },
     {
      "t": "space",
      "s": 185.44,
      "e": 185.78
     },
     {
      "t": "-time",
      "s": 185.78,
      "e": 186.02
     },
     {
      "t": "form",
      "s": 186.02,
      "e": 186.26
     },
     {
      "t": "and",
      "s": 186.26,
      "e": 186.46
     },
     {
      "t": "designs",
      "s": 186.46,
      "e": 186.78
     },
     {
      "t": "of",
      "s": 186.78,
      "e": 187.18
     },
     {
      "t": "ultimate",
      "s": 187.18,
      "e": 187.46
     },
     {
      "t": "dimensions",
      "s": 187.46,
      "e": 188.32
     }
    ],
    "phrase": 2
   },
   {
    "start": 188.32,
    "end": 191.0,
    "text": "supplying me with a dope line, on to like that one",
    "words": [
     {
      "t": "supplying",
      "s": 188.32,
      "e": 188.9
     },
     {
      "t": "me",
      "s": 188.9,
      "e": 189.26
     },
     {
      "t": "with",
      "s": 189.26,
      "e": 189.46
     },
     {
      "t": "a",
      "s": 189.46,
      "e": 189.6
     },
     {
      "t": "dope",
      "s": 189.6,
      "e": 189.74
     },
     {
      "t": "line,",
      "s": 189.74,
      "e": 189.98
     },
     {
      "t": "on",
      "s": 190.0,
      "e": 190.16
     },
     {
      "t": "to",
      "s": 190.16,
      "e": 190.36
     },
     {
      "t": "like",
      "s": 190.36,
      "e": 190.62
     },
     {
      "t": "that",
      "s": 190.62,
      "e": 190.8
     },
     {
      "t": "one",
      "s": 190.8,
      "e": 191.0
     }
    ],
    "phrase": 2
   },
   {
    "start": 191.0,
    "end": 194.16,
    "text": "30 seconds behind, this thing's on string, like the pain",
    "words": [
     {
      "t": "30",
      "s": 191.0,
      "e": 191.22
     },
     {
      "t": "seconds",
      "s": 191.22,
      "e": 191.56
     },
     {
      "t": "behind,",
      "s": 191.56,
      "e": 192.1
     },
     {
      "t": "this",
      "s": 192.22,
      "e": 192.4
     },
     {
      "t": "thing's",
      "s": 192.4,
      "e": 192.66
     },
     {
      "t": "on",
      "s": 192.66,
      "e": 192.88
     },
     {
      "t": "string,",
      "s": 192.88,
      "e": 193.3
     },
     {
      "t": "like",
      "s": 193.38,
      "e": 193.72
     },
     {
      "t": "the",
      "s": 193.72,
      "e": 193.92
     },
     {
      "t": "pain",
      "s": 193.92,
      "e": 194.16
     }
    ],
    "phrase": 2
   },
   {
    "start": 194.16,
    "end": 196.78,
    "text": "I can't get just past my ego, make me huge",
    "words": [
     {
      "t": "I",
      "s": 194.16,
      "e": 194.4
     },
     {
      "t": "can't",
      "s": 194.4,
      "e": 194.74
     },
     {
      "t": "get",
      "s": 194.74,
      "e": 194.96
     },
     {
      "t": "just",
      "s": 194.96,
      "e": 195.24
     },
     {
      "t": "past",
      "s": 195.24,
      "e": 195.52
     },
     {
      "t": "my",
      "s": 195.52,
      "e": 195.76
     },
     {
      "t": "ego,",
      "s": 195.76,
      "e": 195.92
     },
     {
      "t": "make",
      "s": 196.14,
      "e": 196.36
     },
     {
      "t": "me",
      "s": 196.36,
      "e": 196.54
     },
     {
      "t": "huge",
      "s": 196.54,
      "e": 196.78
     }
    ],
    "phrase": 2
   },
   {
    "start": 196.78,
    "end": 200.06,
    "text": "but I got skill and wit and big supply, no lie",
    "words": [
     {
      "t": "but",
      "s": 196.78,
      "e": 197.02
     },
     {
      "t": "I",
      "s": 197.02,
      "e": 197.2
     },
     {
      "t": "got",
      "s": 197.2,
      "e": 197.38
     },
     {
      "t": "skill",
      "s": 197.38,
      "e": 197.6
     },
     {
      "t": "and",
      "s": 197.6,
      "e": 197.86
     },
     {
      "t": "wit",
      "s": 197.86,
      "e": 198.08
     },
     {
      "t": "and",
      "s": 198.08,
      "e": 198.32
     },
     {
      "t": "big",
      "s": 198.32,
      "e": 198.5
     },
     {
      "t": "supply,",
      "s": 198.5,
      "e": 198.96
     },
     {
      "t": "no",
      "s": 199.18,
      "e": 199.5
     },
     {
      "t": "lie",
      "s": 199.5,
      "e": 200.06
     }
    ],
    "phrase": 2
   },
   {
    "start": 213.24,
    "end": 216.3,
    "text": "ill pheasant, no I'm a peasant, I am pleasant in any sense",
    "words": [
     {
      "t": "ill",
      "s": 213.24,
      "e": 213.7
     },
     {
      "t": "pheasant,",
      "s": 213.7,
      "e": 214.16
     },
     {
      "t": "no",
      "s": 214.16,
      "e": 214.52
     },
     {
      "t": "I'm",
      "s": 214.52,
      "e": 214.68
     },
     {
      "t": "a",
      "s": 214.68,
      "e": 214.78
     },
     {
      "t": "peasant,",
      "s": 214.78,
      "e": 215.1
     },
     {
      "t": "I",
      "s": 215.18,
      "e": 215.3
     },
     {
      "t": "am",
      "s": 215.3,
      "e": 215.4
     },
     {
      "t": "pleasant",
      "s": 215.4,
      "e": 215.6
     },
     {
      "t": "in",
      "s": 215.6,
      "e": 215.88
     },
     {
      "t": "any",
      "s": 215.88,
      "e": 216.08
     },
     {
      "t": "sense",
      "s": 216.08,
      "e": 216.3
     }
    ],
    "phrase": 3
   },
   {
    "start": 216.3,
    "end": 218.62,
    "text": "of a convalescent essence, covalent antidepressants",
    "words": [
     {
      "t": "of",
      "s": 216.3,
      "e": 216.48
     },
     {
      "t": "a",
      "s": 216.48,
      "e": 216.58
     },
     {
      "t": "convalescent",
      "s": 216.58,
      "e": 217.14
     },
     {
      "t": "essence,",
      "s": 217.14,
      "e": 217.34
     },
     {
      "t": "covalent",
      "s": 217.5,
      "e": 217.9
     },
     {
      "t": "antidepressants",
      "s": 217.9,
      "e": 218.62
     }
    ],
    "phrase": 3
   },
   {
    "start": 218.62,
    "end": 220.84,
    "text": "and valence electrons convey this with wet bongs",
    "words": [
     {
      "t": "and",
      "s": 218.62,
      "e": 218.78
     },
     {
      "t": "valence",
      "s": 218.78,
      "e": 219.06
     },
     {
      "t": "electrons",
      "s": 219.06,
      "e": 219.54
     },
     {
      "t": "convey",
      "s": 219.54,
      "e": 219.88
     },
     {
      "t": "this",
      "s": 219.88,
      "e": 220.04
     },
     {
      "t": "with",
      "s": 220.04,
      "e": 220.2
     },
     {
      "t": "wet",
      "s": 220.2,
      "e": 220.44
     },
     {
      "t": "bongs",
      "s": 220.44,
      "e": 220.84
     }
    ],
    "phrase": 3
   },
   {
    "start": 220.84,
    "end": 222.8,
    "text": "rips to the dome among the consumption",
    "words": [
     {
      "t": "rips",
      "s": 220.84,
      "e": 221.08
     },
     {
      "t": "to",
      "s": 221.08,
      "e": 221.26
     },
     {
      "t": "the",
      "s": 221.26,
      "e": 221.36
     },
     {
      "t": "dome",
      "s": 221.36,
      "e": 221.54
     },
     {
      "t": "among",
      "s": 221.54,
      "e": 221.84
     },
     {
      "t": "the",
      "s": 221.84,
      "e": 222.12
     },
     {
      "t": "consumption",
      "s": 222.12,
      "e": 222.8
     }
    ],
    "phrase": 3
   },
   {
    "start": 222.8,
    "end": 226.02,
    "text": "man, I'm filled with no gumption, corruption and a loss of function",
    "words": [
     {
      "t": "man,",
      "s": 222.8,
      "e": 223.22
     },
     {
      "t": "I'm",
      "s": 223.3,
      "e": 223.32
     },
     {
      "t": "filled",
      "s": 223.32,
      "e": 223.5
     },
     {
      "t": "with",
      "s": 223.5,
      "e": 223.68
     },
     {
      "t": "no",
      "s": 223.68,
      "e": 223.88
     },
     {
      "t": "gumption,",
      "s": 223.88,
      "e": 224.36
     },
     {
      "t": "corruption",
      "s": 224.44,
      "e": 224.9
     },
     {
      "t": "and",
      "s": 224.9,
      "e": 225.18
     },
     {
      "t": "a",
      "s": 225.18,
      "e": 225.3
     },
     {
      "t": "loss",
      "s": 225.3,
      "e": 225.5
     },
     {
      "t": "of",
      "s": 225.5,
      "e": 225.66
     },
     {
      "t": "function",
      "s": 225.66,
      "e": 226.02
     }
    ],
    "phrase": 3
   },
   {
    "start": 226.02,
    "end": 227.84,
    "text": "all my guests, it's extreme unchin'",
    "words": [
     {
      "t": "all",
      "s": 226.02,
      "e": 226.34
     },
     {
      "t": "my",
      "s": 226.34,
      "e": 226.52
     },
     {
      "t": "guests,",
      "s": 226.52,
      "e": 226.8
     },
     {
      "t": "it's",
      "s": 226.92,
      "e": 227.08
     },
     {
      "t": "extreme",
      "s": 227.08,
      "e": 227.46
     },
     {
      "t": "unchin'",
      "s": 227.46,
      "e": 227.84
     }
    ],
    "phrase": 3
   },
   {
    "start": 227.96,
    "end": 231.24,
    "text": "forever curried at this junction, I'll be back with a new meaning",
    "words": [
     {
      "t": "forever",
      "s": 227.96,
      "e": 228.12
     },
     {
      "t": "curried",
      "s": 228.12,
      "e": 228.78
     },
     {
      "t": "at",
      "s": 228.78,
      "e": 228.96
     },
     {
      "t": "this",
      "s": 228.96,
      "e": 229.14
     },
     {
      "t": "junction,",
      "s": 229.14,
      "e": 229.46
     },
     {
      "t": "I'll",
      "s": 229.64,
      "e": 229.84
     },
     {
      "t": "be",
      "s": 229.84,
      "e": 230.0
     },
     {
      "t": "back",
      "s": 230.0,
      "e": 230.3
     },
     {
      "t": "with",
      "s": 230.3,
      "e": 230.52
     },
     {
      "t": "a",
      "s": 230.52,
      "e": 230.66
     },
     {
      "t": "new",
      "s": 230.66,
      "e": 230.9
     },
     {
      "t": "meaning",
      "s": 230.9,
      "e": 231.24
     }
    ],
    "phrase": 3
   },
   {
    "start": 231.24,
    "end": 233.98,
    "text": "once you catch me, finding myself feeding methods",
    "words": [
     {
      "t": "once",
      "s": 231.24,
      "e": 231.6
     },
     {
      "t": "you",
      "s": 231.6,
      "e": 231.78
     },
     {
      "t": "catch",
      "s": 231.78,
      "e": 232.0
     },
     {
      "t": "me,",
      "s": 232.0,
      "e": 232.24
     },
     {
      "t": "finding",
      "s": 232.24,
      "e": 232.56
     },
     {
      "t": "myself",
      "s": 232.56,
      "e": 233.0
     },
     {
      "t": "feeding",
      "s": 233.0,
      "e": 233.44
     },
     {
      "t": "methods",
      "s": 233.44,
      "e": 233.98
     }
    ],
    "phrase": 3
   },
   {
    "start": 233.98,
    "end": 236.78,
    "text": "and I'm keening my fuffa, hoisin' like convenin'",
    "words": [
     {
      "t": "and",
      "s": 233.98,
      "e": 234.24
     },
     {
      "t": "I'm",
      "s": 234.24,
      "e": 234.52
     },
     {
      "t": "keening",
      "s": 234.52,
      "e": 234.78
     },
     {
      "t": "my",
      "s": 234.78,
      "e": 235.06
     },
     {
      "t": "fuffa,",
      "s": 235.06,
      "e": 235.48
     },
     {
      "t": "hoisin'",
      "s": 235.58,
      "e": 235.86
     },
     {
      "t": "like",
      "s": 236.02,
      "e": 236.16
     },
     {
      "t": "convenin'",
      "s": 236.16,
      "e": 236.78
     }
    ],
    "phrase": 3
   },
   {
    "start": 236.88,
    "end": 243.06,
    "text": "just to manic the nerve ill pheasant, no I'm a peasant, I am pleasant in any sense",
    "words": [
     {
      "t": "just",
      "s": 236.88,
      "e": 237.04
     },
     {
      "t": "to",
      "s": 237.04,
      "e": 237.26
     },
     {
      "t": "manic",
      "s": 237.26,
      "e": 237.62
     },
     {
      "t": "the",
      "s": 237.62,
      "e": 237.92
     },
     {
      "t": "nerve",
      "s": 237.92,
      "e": 238.2
     },
     {
      "t": "ill",
      "s": 238.2,
      "e": 238.7
     },
     {
      "t": "pheasant,",
      "s": 238.7,
      "e": 239.14
     },
     {
      "t": "no",
      "s": 239.32,
      "e": 239.42
     },
     {
      "t": "I'm",
      "s": 239.42,
      "e": 239.7
     },
     {
      "t": "a",
      "s": 239.7,
      "e": 239.82
     },
     {
      "t": "peasant,",
      "s": 239.82,
      "e": 239.82
     },
     {
      "t": "I",
      "s": 239.82,
      "e": 239.84
     },
     {
      "t": "am",
      "s": 239.84,
      "e": 239.84
     },
     {
      "t": "pleasant",
      "s": 239.84,
      "e": 239.84
     },
     {
      "t": "in",
      "s": 239.84,
      "e": 240.22
     },
     {
      "t": "any",
      "s": 240.22,
      "e": 241.92
     },
     {
      "t": "sense",
      "s": 241.92,
      "e": 243.06
     }
    ],
    "phrase": 3
   },
   {
    "start": 243.06,
    "end": 245.74,
    "text": "of a convalescent essence, covalent antidepressants",
    "words": [
     {
      "t": "of",
      "s": 243.06,
      "e": 244.08
     },
     {
      "t": "a",
      "s": 244.08,
      "e": 244.22
     },
     {
      "t": "convalescent",
      "s": 244.22,
      "e": 244.7
     },
     {
      "t": "essence,",
      "s": 244.7,
      "e": 245.08
     },
     {
      "t": "covalent",
      "s": 245.08,
      "e": 245.08
     },
     {
      "t": "antidepressants",
      "s": 245.08,
      "e": 245.74
     }
    ],
    "phrase": 3
   },
   {
    "start": 245.74,
    "end": 252.54,
    "text": "and valence electrons convey this with wet bongs",
    "words": [
     {
      "t": "and",
      "s": 245.74,
      "e": 246.28
     },
     {
      "t": "valence",
      "s": 246.28,
      "e": 246.98
     },
     {
      "t": "electrons",
      "s": 246.98,
      "e": 247.56
     },
     {
      "t": "convey",
      "s": 247.56,
      "e": 247.56
     },
     {
      "t": "this",
      "s": 247.56,
      "e": 247.9
     },
     {
      "t": "with",
      "s": 247.9,
      "e": 248.34
     },
     {
      "t": "wet",
      "s": 248.34,
      "e": 251.12
     },
     {
      "t": "bongs",
      "s": 251.12,
      "e": 252.54
     }
    ],
    "phrase": 3
   },
   {
    "start": 252.54,
    "end": 259.76,
    "text": "rips to the dome among the consumption man, I'm filled with no gumption, corruption and a loss of function",
    "words": [
     {
      "t": "rips",
      "s": 252.54,
      "e": 252.8
     },
     {
      "t": "to",
      "s": 252.8,
      "e": 252.86
     },
     {
      "t": "the",
      "s": 252.86,
      "e": 252.86
     },
     {
      "t": "dome",
      "s": 252.86,
      "e": 253.08
     },
     {
      "t": "among",
      "s": 253.08,
      "e": 253.08
     },
     {
      "t": "the",
      "s": 253.08,
      "e": 253.08
     },
     {
      "t": "consumption",
      "s": 253.08,
      "e": 253.08
     },
     {
      "t": "man,",
      "s": 253.08,
      "e": 253.12
     },
     {
      "t": "I'm",
      "s": 254.04,
      "e": 254.24
     },
     {
      "t": "filled",
      "s": 254.24,
      "e": 255.42
     },
     {
      "t": "with",
      "s": 255.42,
      "e": 255.94
     },
     {
      "t": "no",
      "s": 255.94,
      "e": 256.44
     },
     {
      "t": "gumption,",
      "s": 256.44,
      "e": 257.9
     },
     {
      "t": "corruption",
      "s": 258.9,
      "e": 258.9
     },
     {
      "t": "and",
      "s": 258.9,
      "e": 259.22
     },
     {
      "t": "a",
      "s": 259.22,
      "e": 259.26
     },
     {
      "t": "loss",
      "s": 259.26,
      "e": 259.36
     },
     {
      "t": "of",
      "s": 259.36,
      "e": 259.64
     },
     {
      "t": "function",
      "s": 259.64,
      "e": 259.76
     }
    ],
    "phrase": 3
   },
   {
    "start": 261.68,
    "end": 265.2,
    "text": "all my guests, it's extreme unchin' forever curried at this junction, I'll be back with a new meaning",
    "words": [
     {
      "t": "all",
      "s": 261.68,
      "e": 262.48
     },
     {
      "t": "my",
      "s": 262.48,
      "e": 263.06
     },
     {
      "t": "guests,",
      "s": 263.06,
      "e": 263.06
     },
     {
      "t": "it's",
      "s": 263.06,
      "e": 263.1
     },
     {
      "t": "extreme",
      "s": 263.1,
      "e": 263.1
     },
     {
      "t": "unchin'",
      "s": 263.1,
      "e": 263.1
     },
     {
      "t": "forever",
      "s": 263.1,
      "e": 263.1
     },
     {
      "t": "curried",
      "s": 263.1,
      "e": 264.96
     },
     {
      "t": "at",
      "s": 264.96,
      "e": 264.96
     },
     {
      "t": "this",
      "s": 264.96,
      "e": 264.96
     },
     {
      "t": "junction,",
      "s": 264.96,
      "e": 264.96
     },
     {
      "t": "I'll",
      "s": 264.98,
      "e": 265.16
     },
     {
      "t": "be",
      "s": 265.16,
      "e": 265.16
     },
     {
      "t": "back",
      "s": 265.16,
      "e": 265.16
     },
     {
      "t": "with",
      "s": 265.16,
      "e": 265.16
     },
     {
      "t": "a",
      "s": 265.16,
      "e": 265.16
     },
     {
      "t": "new",
      "s": 265.16,
      "e": 265.18
     },
     {
      "t": "meaning",
      "s": 265.18,
      "e": 265.2
     }
    ],
    "phrase": 4
   },
   {
    "start": 265.2,
    "end": 268.0,
    "text": "once you catch me, finding myself",
    "words": [
     {
      "t": "once",
      "s": 265.2,
      "e": 265.88
     },
     {
      "t": "you",
      "s": 265.88,
      "e": 266.3
     },
     {
      "t": "catch",
      "s": 266.3,
      "e": 266.76
     },
     {
      "t": "me,",
      "s": 266.76,
      "e": 266.76
     },
     {
      "t": "finding",
      "s": 266.76,
      "e": 266.76
     },
     {
      "t": "myself",
      "s": 266.76,
      "e": 268.0
     }
    ],
    "phrase": 4
   },
   {
    "start": 268.0,
    "end": 268.18,
    "text": "feeding methods and valence electrons convey this with wet bongs",
    "words": [
     {
      "t": "feeding",
      "s": 268.0,
      "e": 268.0
     },
     {
      "t": "methods",
      "s": 268.0,
      "e": 268.0
     },
     {
      "t": "and",
      "s": 268.0,
      "e": 268.0
     },
     {
      "t": "valence",
      "s": 268.0,
      "e": 268.02
     },
     {
      "t": "electrons",
      "s": 268.02,
      "e": 268.18
     },
     {
      "t": "convey",
      "s": 268.18,
      "e": 268.18
     },
     {
      "t": "this",
      "s": 268.18,
      "e": 268.18
     },
     {
      "t": "with",
      "s": 268.18,
      "e": 268.18
     },
     {
      "t": "wet",
      "s": 268.18,
      "e": 268.18
     },
     {
      "t": "bongs",
      "s": 268.18,
      "e": 268.18
     }
    ],
    "phrase": 4
   },
   {
    "start": 271.38,
    "end": 275.04,
    "text": "rips to the dome among the consumption man, I'm filled with no gumption, corruption and a loss of function",
    "words": [
     {
      "t": "rips",
      "s": 271.38,
      "e": 272.08
     },
     {
      "t": "to",
      "s": 272.08,
      "e": 272.08
     },
     {
      "t": "the",
      "s": 272.08,
      "e": 272.22
     },
     {
      "t": "dome",
      "s": 272.22,
      "e": 272.58
     },
     {
      "t": "among",
      "s": 272.58,
      "e": 272.58
     },
     {
      "t": "the",
      "s": 272.58,
      "e": 272.58
     },
     {
      "t": "consumption",
      "s": 272.58,
      "e": 272.58
     },
     {
      "t": "man,",
      "s": 272.58,
      "e": 272.6
     },
     {
      "t": "I'm",
      "s": 272.6,
      "e": 272.6
     },
     {
      "t": "filled",
      "s": 272.6,
      "e": 272.6
     },
     {
      "t": "with",
      "s": 272.6,
      "e": 272.6
     },
     {
      "t": "no",
      "s": 272.6,
      "e": 272.6
     },
     {
      "t": "gumption,",
      "s": 272.6,
      "e": 272.6
     },
     {
      "t": "corruption",
      "s": 272.6,
      "e": 272.6
     },
     {
      "t": "and",
      "s": 272.6,
      "e": 274.2
     },
     {
      "t": "a",
      "s": 274.2,
      "e": 274.2
     },
     {
      "t": "loss",
      "s": 274.2,
      "e": 274.28
     },
     {
      "t": "of",
      "s": 274.28,
      "e": 274.74
     },
     {
      "t": "function",
      "s": 274.74,
      "e": 275.04
     }
    ],
    "phrase": 5
   },
   {
    "start": 275.04,
    "end": 276.94,
    "text": "all my guests, it's extreme unchin' forever curried at this junction,",
    "words": [
     {
      "t": "all",
      "s": 275.04,
      "e": 275.26
     },
     {
      "t": "my",
      "s": 275.26,
      "e": 275.78
     },
     {
      "t": "guests,",
      "s": 275.78,
      "e": 275.84
     },
     {
      "t": "it's",
      "s": 276.28,
      "e": 276.28
     },
     {
      "t": "extreme",
      "s": 276.28,
      "e": 276.28
     },
     {
      "t": "unchin'",
      "s": 276.28,
      "e": 276.28
     },
     {
      "t": "forever",
      "s": 276.28,
      "e": 276.94
     },
     {
      "t": "curried",
      "s": 276.94,
      "e": 276.94
     },
     {
      "t": "at",
      "s": 276.94,
      "e": 276.94
     },
     {
      "t": "this",
      "s": 276.94,
      "e": 276.94
     },
     {
      "t": "junction,",
      "s": 276.94,
      "e": 276.94
     }
    ],
    "phrase": 5
   },
   {
    "start": 287.74,
    "end": 289.3,
    "text": "I'll be back with a new meaning",
    "words": [
     {
      "t": "I'll",
      "s": 287.74,
      "e": 288.12
     },
     {
      "t": "be",
      "s": 288.12,
      "e": 288.66
     },
     {
      "t": "back",
      "s": 288.66,
      "e": 288.66
     },
     {
      "t": "with",
      "s": 288.66,
      "e": 288.66
     },
     {
      "t": "a",
      "s": 288.66,
      "e": 288.66
     },
     {
      "t": "new",
      "s": 288.66,
      "e": 288.66
     },
     {
      "t": "meaning",
      "s": 288.66,
      "e": 289.3
     }
    ],
    "phrase": 6
   },
   {
    "start": 289.3,
    "end": 289.34,
    "text": "once you catch me, finding myself feeding methods and valence electrons convey this with wet bongs",
    "words": [
     {
      "t": "once",
      "s": 289.3,
      "e": 289.3
     },
     {
      "t": "you",
      "s": 289.3,
      "e": 289.32
     },
     {
      "t": "catch",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "me,",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "finding",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "myself",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "feeding",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "methods",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "and",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "valence",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "electrons",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "convey",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "this",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "with",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "wet",
      "s": 289.32,
      "e": 289.32
     },
     {
      "t": "bongs",
      "s": 289.32,
      "e": 289.34
     }
    ],
    "phrase": 6
   },
   {
    "start": 289.34,
    "end": 292.76,
    "text": "rips to the dome among the consumption man, I'm filled with no gumption, corruption and a loss of function",
    "words": [
     {
      "t": "rips",
      "s": 289.34,
      "e": 289.34
     },
     {
      "t": "to",
      "s": 289.34,
      "e": 289.6
     },
     {
      "t": "the",
      "s": 289.6,
      "e": 289.6
     },
     {
      "t": "dome",
      "s": 289.6,
      "e": 289.62
     },
     {
      "t": "among",
      "s": 289.62,
      "e": 292.0
     },
     {
      "t": "the",
      "s": 292.0,
      "e": 292.0
     },
     {
      "t": "consumption",
      "s": 292.0,
      "e": 292.0
     },
     {
      "t": "man,",
      "s": 292.0,
      "e": 292.0
     },
     {
      "t": "I'm",
      "s": 292.4,
      "e": 292.4
     },
     {
      "t": "filled",
      "s": 292.4,
      "e": 292.42
     },
     {
      "t": "with",
      "s": 292.42,
      "e": 292.42
     },
     {
      "t": "no",
      "s": 292.42,
      "e": 292.42
     },
     {
      "t": "gumption,",
      "s": 292.42,
      "e": 292.42
     },
     {
      "t": "corruption",
      "s": 292.42,
      "e": 292.42
     },
     {
      "t": "and",
      "s": 292.42,
      "e": 292.42
     },
     {
      "t": "a",
      "s": 292.42,
      "e": 292.42
     },
     {
      "t": "loss",
      "s": 292.42,
      "e": 292.42
     },
     {
      "t": "of",
      "s": 292.42,
      "e": 292.76
     },
     {
      "t": "function",
      "s": 292.76,
      "e": 292.76
     }
    ],
    "phrase": 6
   },
   {
    "start": 293.54,
    "end": 296.04,
    "text": "man, I'm filled with no gumption, corruption and a loss of",
    "words": [
     {
      "t": "man,",
      "s": 293.54,
      "e": 294.24
     },
     {
      "t": "I'm",
      "s": 294.36,
      "e": 294.48
     },
     {
      "t": "filled",
      "s": 294.48,
      "e": 294.86
     },
     {
      "t": "with",
      "s": 294.86,
      "e": 294.86
     },
     {
      "t": "no",
      "s": 294.86,
      "e": 295.24
     },
     {
      "t": "gumption,",
      "s": 295.24,
      "e": 295.38
     },
     {
      "t": "corruption",
      "s": 295.38,
      "e": 295.4
     },
     {
      "t": "and",
      "s": 295.4,
      "e": 295.4
     },
     {
      "t": "a",
      "s": 295.4,
      "e": 295.54
     },
     {
      "t": "loss",
      "s": 295.54,
      "e": 295.54
     },
     {
      "t": "of",
      "s": 295.54,
      "e": 296.04
     }
    ],
    "phrase": 6
   },
   {
    "start": 296.04,
    "end": 299.4,
    "text": "function the battle is fought and lost",
    "words": [
     {
      "t": "function",
      "s": 296.04,
      "e": 296.04
     },
     {
      "t": "the",
      "s": 296.04,
      "e": 296.16
     },
     {
      "t": "battle",
      "s": 296.16,
      "e": 296.52
     },
     {
      "t": "is",
      "s": 296.52,
      "e": 296.82
     },
     {
      "t": "fought",
      "s": 296.82,
      "e": 297.24
     },
     {
      "t": "and",
      "s": 297.24,
      "e": 297.66
     },
     {
      "t": "lost",
      "s": 297.66,
      "e": 299.4
     }
    ],
    "phrase": 6
   },
   {
    "start": 303.12,
    "end": 307.06,
    "text": "the past that compressed with the minds of experience",
    "words": [
     {
      "t": "the",
      "s": 303.12,
      "e": 303.84
     },
     {
      "t": "past",
      "s": 303.84,
      "e": 304.2
     },
     {
      "t": "that",
      "s": 304.2,
      "e": 304.48
     },
     {
      "t": "compressed",
      "s": 304.48,
      "e": 304.94
     },
     {
      "t": "with",
      "s": 304.94,
      "e": 305.36
     },
     {
      "t": "the",
      "s": 305.36,
      "e": 305.54
     },
     {
      "t": "minds",
      "s": 305.54,
      "e": 305.92
     },
     {
      "t": "of",
      "s": 305.92,
      "e": 306.18
     },
     {
      "t": "experience",
      "s": 306.18,
      "e": 307.06
     }
    ],
    "phrase": 7
   },
   {
    "start": 308.58,
    "end": 311.4,
    "text": "here I come, forget me, dearest",
    "words": [
     {
      "t": "here",
      "s": 308.58,
      "e": 309.3
     },
     {
      "t": "I",
      "s": 309.3,
      "e": 309.6
     },
     {
      "t": "come,",
      "s": 309.6,
      "e": 310.02
     },
     {
      "t": "forget",
      "s": 310.26,
      "e": 310.58
     },
     {
      "t": "me,",
      "s": 310.58,
      "e": 310.82
     },
     {
      "t": "dearest",
      "s": 311.12,
      "e": 311.4
     }
    ],
    "phrase": 8
   }
  ]
 },
 {
  "id": "02fb622f-8496-43c6-b66f-6e81dc739ca9",
  "title": "IM LATE (CAN\"T SLEEP)",
  "youtubeId": "OBDellJBbyk",
  "playlist": "deffo",
  "duration": 271.613,
  "lines": [
   {
    "start": 0.0,
    "end": 11.38,
    "text": "umm fuck is sleep is sleep my",
    "words": [
     {
      "t": "umm",
      "s": 0.0,
      "e": 0.8
     },
     {
      "t": "fuck",
      "s": 1.84,
      "e": 2.54
     },
     {
      "t": "is",
      "s": 2.54,
      "e": 2.92
     },
     {
      "t": "sleep",
      "s": 2.92,
      "e": 3.62
     },
     {
      "t": "is",
      "s": 3.62,
      "e": 5.88
     },
     {
      "t": "sleep",
      "s": 5.88,
      "e": 9.38
     },
     {
      "t": "my",
      "s": 10.68,
      "e": 11.38
     }
    ],
    "phrase": 0
   },
   {
    "start": 11.38,
    "end": 15.08,
    "text": "fucking sleep my fuckingשוב",
    "words": [
     {
      "t": "fucking",
      "s": 11.38,
      "e": 12.04
     },
     {
      "t": "sleep",
      "s": 12.04,
      "e": 12.6
     },
     {
      "t": "my",
      "s": 12.98,
      "e": 13.68
     },
     {
      "t": "fuckingשוב",
      "s": 13.68,
      "e": 15.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 47.56,
    "end": 50.56,
    "text": "Fuck your head like it's still growing In opposite direction",
    "words": [
     {
      "t": "Fuck",
      "s": 47.56,
      "e": 48.1
     },
     {
      "t": "your",
      "s": 48.1,
      "e": 48.22
     },
     {
      "t": "head",
      "s": 48.22,
      "e": 48.46
     },
     {
      "t": "like",
      "s": 48.46,
      "e": 48.62
     },
     {
      "t": "it's",
      "s": 48.62,
      "e": 48.86
     },
     {
      "t": "still",
      "s": 48.86,
      "e": 48.92
     },
     {
      "t": "growing",
      "s": 48.92,
      "e": 49.24
     },
     {
      "t": "In",
      "s": 49.24,
      "e": 49.62
     },
     {
      "t": "opposite",
      "s": 49.62,
      "e": 49.92
     },
     {
      "t": "direction",
      "s": 49.92,
      "e": 50.56
     }
    ],
    "phrase": 1
   },
   {
    "start": 50.56,
    "end": 53.4,
    "text": "Like I can't find selections and loves you from better perspective",
    "words": [
     {
      "t": "Like",
      "s": 50.56,
      "e": 50.94
     },
     {
      "t": "I",
      "s": 50.94,
      "e": 51.14
     },
     {
      "t": "can't",
      "s": 51.14,
      "e": 51.5
     },
     {
      "t": "find",
      "s": 51.5,
      "e": 51.5
     },
     {
      "t": "selections",
      "s": 51.5,
      "e": 51.98
     },
     {
      "t": "and",
      "s": 51.98,
      "e": 52.2
     },
     {
      "t": "loves",
      "s": 52.2,
      "e": 52.34
     },
     {
      "t": "you",
      "s": 52.34,
      "e": 52.5
     },
     {
      "t": "from",
      "s": 52.5,
      "e": 52.62
     },
     {
      "t": "better",
      "s": 52.62,
      "e": 52.8
     },
     {
      "t": "perspective",
      "s": 52.8,
      "e": 53.4
     }
    ],
    "phrase": 1
   },
   {
    "start": 53.4,
    "end": 56.42,
    "text": "The course correction The fuck is sweet my guys",
    "words": [
     {
      "t": "The",
      "s": 53.4,
      "e": 53.62
     },
     {
      "t": "course",
      "s": 53.62,
      "e": 53.9
     },
     {
      "t": "correction",
      "s": 53.9,
      "e": 54.44
     },
     {
      "t": "The",
      "s": 54.44,
      "e": 54.94
     },
     {
      "t": "fuck",
      "s": 54.94,
      "e": 55.3
     },
     {
      "t": "is",
      "s": 55.3,
      "e": 55.46
     },
     {
      "t": "sweet",
      "s": 55.46,
      "e": 55.72
     },
     {
      "t": "my",
      "s": 55.72,
      "e": 55.96
     },
     {
      "t": "guys",
      "s": 55.96,
      "e": 56.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 56.42,
    "end": 59.2,
    "text": "Something like my eyes Full of some unsavory substance",
    "words": [
     {
      "t": "Something",
      "s": 56.42,
      "e": 56.84
     },
     {
      "t": "like",
      "s": 56.84,
      "e": 57.18
     },
     {
      "t": "my",
      "s": 57.18,
      "e": 57.44
     },
     {
      "t": "eyes",
      "s": 57.44,
      "e": 57.9
     },
     {
      "t": "Full",
      "s": 57.9,
      "e": 58.12
     },
     {
      "t": "of",
      "s": 58.12,
      "e": 58.24
     },
     {
      "t": "some",
      "s": 58.24,
      "e": 58.36
     },
     {
      "t": "unsavory",
      "s": 58.36,
      "e": 58.84
     },
     {
      "t": "substance",
      "s": 58.84,
      "e": 59.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 59.2,
    "end": 60.88,
    "text": "Giving me propelled in the stairs",
    "words": [
     {
      "t": "Giving",
      "s": 59.2,
      "e": 59.64
     },
     {
      "t": "me",
      "s": 59.64,
      "e": 59.8
     },
     {
      "t": "propelled",
      "s": 59.8,
      "e": 60.16
     },
     {
      "t": "in",
      "s": 60.16,
      "e": 60.32
     },
     {
      "t": "the",
      "s": 60.32,
      "e": 60.4
     },
     {
      "t": "stairs",
      "s": 60.4,
      "e": 60.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 60.88,
    "end": 63.82,
    "text": "See what they got, stop like that, I said don't tell me",
    "words": [
     {
      "t": "See",
      "s": 60.88,
      "e": 61.78
     },
     {
      "t": "what",
      "s": 61.78,
      "e": 62.0
     },
     {
      "t": "they",
      "s": 62.0,
      "e": 62.14
     },
     {
      "t": "got,",
      "s": 62.14,
      "e": 62.28
     },
     {
      "t": "stop",
      "s": 62.36,
      "e": 62.56
     },
     {
      "t": "like",
      "s": 62.56,
      "e": 62.82
     },
     {
      "t": "that,",
      "s": 62.82,
      "e": 63.0
     },
     {
      "t": "I",
      "s": 63.08,
      "e": 63.2
     },
     {
      "t": "said",
      "s": 63.2,
      "e": 63.34
     },
     {
      "t": "don't",
      "s": 63.34,
      "e": 63.46
     },
     {
      "t": "tell",
      "s": 63.46,
      "e": 63.6
     },
     {
      "t": "me",
      "s": 63.6,
      "e": 63.82
     }
    ],
    "phrase": 1
   },
   {
    "start": 63.82,
    "end": 66.22,
    "text": "What? I'm the fucking master in this shit",
    "words": [
     {
      "t": "What?",
      "s": 63.82,
      "e": 64.54
     },
     {
      "t": "I'm",
      "s": 64.78,
      "e": 64.96
     },
     {
      "t": "the",
      "s": 64.96,
      "e": 65.02
     },
     {
      "t": "fucking",
      "s": 65.02,
      "e": 65.2
     },
     {
      "t": "master",
      "s": 65.2,
      "e": 65.52
     },
     {
      "t": "in",
      "s": 65.52,
      "e": 65.86
     },
     {
      "t": "this",
      "s": 65.86,
      "e": 66.0
     },
     {
      "t": "shit",
      "s": 66.0,
      "e": 66.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 66.22,
    "end": 67.88,
    "text": "Naked in a bed for some quick wit",
    "words": [
     {
      "t": "Naked",
      "s": 66.22,
      "e": 66.44
     },
     {
      "t": "in",
      "s": 66.44,
      "e": 66.62
     },
     {
      "t": "a",
      "s": 66.62,
      "e": 66.74
     },
     {
      "t": "bed",
      "s": 66.74,
      "e": 66.88
     },
     {
      "t": "for",
      "s": 66.88,
      "e": 67.06
     },
     {
      "t": "some",
      "s": 67.06,
      "e": 67.26
     },
     {
      "t": "quick",
      "s": 67.26,
      "e": 67.54
     },
     {
      "t": "wit",
      "s": 67.54,
      "e": 67.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 67.88,
    "end": 70.08,
    "text": "I've been around 3 meters, lost",
    "words": [
     {
      "t": "I've",
      "s": 67.88,
      "e": 68.58
     },
     {
      "t": "been",
      "s": 68.58,
      "e": 68.7
     },
     {
      "t": "around",
      "s": 68.7,
      "e": 68.88
     },
     {
      "t": "3",
      "s": 68.88,
      "e": 69.06
     },
     {
      "t": "meters,",
      "s": 69.06,
      "e": 69.42
     },
     {
      "t": "lost",
      "s": 69.52,
      "e": 70.08
     }
    ],
    "phrase": 1
   },
   {
    "start": 70.08,
    "end": 75.9,
    "text": "My skeletal system got crashed Now, neurological down, I'm ontologically all about it",
    "words": [
     {
      "t": "My",
      "s": 70.08,
      "e": 70.52
     },
     {
      "t": "skeletal",
      "s": 70.52,
      "e": 71.0
     },
     {
      "t": "system",
      "s": 71.0,
      "e": 71.26
     },
     {
      "t": "got",
      "s": 71.26,
      "e": 71.5
     },
     {
      "t": "crashed",
      "s": 71.5,
      "e": 72.0
     },
     {
      "t": "Now,",
      "s": 72.0,
      "e": 72.3
     },
     {
      "t": "neurological",
      "s": 72.58,
      "e": 73.3
     },
     {
      "t": "down,",
      "s": 73.3,
      "e": 73.76
     },
     {
      "t": "I'm",
      "s": 73.88,
      "e": 74.1
     },
     {
      "t": "ontologically",
      "s": 74.1,
      "e": 74.7
     },
     {
      "t": "all",
      "s": 74.7,
      "e": 75.26
     },
     {
      "t": "about",
      "s": 75.26,
      "e": 75.56
     },
     {
      "t": "it",
      "s": 75.56,
      "e": 75.9
     }
    ],
    "phrase": 1
   },
   {
    "start": 75.9,
    "end": 77.22,
    "text": "Yeah, what you got or something?",
    "words": [
     {
      "t": "Yeah,",
      "s": 75.9,
      "e": 76.3
     },
     {
      "t": "what",
      "s": 76.44,
      "e": 76.56
     },
     {
      "t": "you",
      "s": 76.56,
      "e": 76.68
     },
     {
      "t": "got",
      "s": 76.68,
      "e": 76.82
     },
     {
      "t": "or",
      "s": 76.82,
      "e": 76.96
     },
     {
      "t": "something?",
      "s": 76.96,
      "e": 77.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 77.44,
    "end": 79.34,
    "text": "What's the schema? What's the loud shit?",
    "words": [
     {
      "t": "What's",
      "s": 77.44,
      "e": 77.68
     },
     {
      "t": "the",
      "s": 77.68,
      "e": 77.82
     },
     {
      "t": "schema?",
      "s": 77.82,
      "e": 78.18
     },
     {
      "t": "What's",
      "s": 78.44,
      "e": 78.64
     },
     {
      "t": "the",
      "s": 78.64,
      "e": 78.88
     },
     {
      "t": "loud",
      "s": 78.88,
      "e": 79.08
     },
     {
      "t": "shit?",
      "s": 79.08,
      "e": 79.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 79.42,
    "end": 83.2,
    "text": "It keeps fucking fire Keeping me awake",
    "words": [
     {
      "t": "It",
      "s": 79.42,
      "e": 79.68
     },
     {
      "t": "keeps",
      "s": 79.68,
      "e": 80.14
     },
     {
      "t": "fucking",
      "s": 80.14,
      "e": 80.64
     },
     {
      "t": "fire",
      "s": 80.64,
      "e": 81.12
     },
     {
      "t": "Keeping",
      "s": 81.12,
      "e": 82.08
     },
     {
      "t": "me",
      "s": 82.08,
      "e": 82.5
     },
     {
      "t": "awake",
      "s": 82.5,
      "e": 83.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 83.72,
    "end": 89.8,
    "text": "The fuck is sleep? I can't be lied",
    "words": [
     {
      "t": "The",
      "s": 83.72,
      "e": 84.14
     },
     {
      "t": "fuck",
      "s": 84.14,
      "e": 84.42
     },
     {
      "t": "is",
      "s": 84.42,
      "e": 84.68
     },
     {
      "t": "sleep?",
      "s": 84.68,
      "e": 86.18
     },
     {
      "t": "I",
      "s": 86.88,
      "e": 87.52
     },
     {
      "t": "can't",
      "s": 87.52,
      "e": 88.12
     },
     {
      "t": "be",
      "s": 88.12,
      "e": 88.38
     },
     {
      "t": "lied",
      "s": 88.38,
      "e": 89.8
     }
    ],
    "phrase": 1
   },
   {
    "start": 91.68,
    "end": 95.6,
    "text": "I'm late, I'm late for a very important date",
    "words": [
     {
      "t": "I'm",
      "s": 91.68,
      "e": 92.32
     },
     {
      "t": "late,",
      "s": 92.32,
      "e": 92.7
     },
     {
      "t": "I'm",
      "s": 93.16,
      "e": 93.46
     },
     {
      "t": "late",
      "s": 93.46,
      "e": 93.68
     },
     {
      "t": "for",
      "s": 93.68,
      "e": 94.04
     },
     {
      "t": "a",
      "s": 94.04,
      "e": 94.4
     },
     {
      "t": "very",
      "s": 94.4,
      "e": 94.58
     },
     {
      "t": "important",
      "s": 94.58,
      "e": 95.14
     },
     {
      "t": "date",
      "s": 95.14,
      "e": 95.6
     }
    ],
    "phrase": 2
   },
   {
    "start": 95.6,
    "end": 99.48,
    "text": "I'm late, I'm late for my own impending fight",
    "words": [
     {
      "t": "I'm",
      "s": 95.6,
      "e": 96.2
     },
     {
      "t": "late,",
      "s": 96.2,
      "e": 96.7
     },
     {
      "t": "I'm",
      "s": 96.96,
      "e": 97.34
     },
     {
      "t": "late",
      "s": 97.34,
      "e": 97.56
     },
     {
      "t": "for",
      "s": 97.56,
      "e": 97.96
     },
     {
      "t": "my",
      "s": 97.96,
      "e": 98.28
     },
     {
      "t": "own",
      "s": 98.28,
      "e": 98.54
     },
     {
      "t": "impending",
      "s": 98.54,
      "e": 99.02
     },
     {
      "t": "fight",
      "s": 99.02,
      "e": 99.48
     }
    ],
    "phrase": 2
   },
   {
    "start": 100.18,
    "end": 103.2,
    "text": "I'm more fucking as they say in my mental more",
    "words": [
     {
      "t": "I'm",
      "s": 100.18,
      "e": 100.76
     },
     {
      "t": "more",
      "s": 100.76,
      "e": 100.96
     },
     {
      "t": "fucking",
      "s": 100.96,
      "e": 101.4
     },
     {
      "t": "as",
      "s": 101.4,
      "e": 101.88
     },
     {
      "t": "they",
      "s": 101.88,
      "e": 102.1
     },
     {
      "t": "say",
      "s": 102.1,
      "e": 102.28
     },
     {
      "t": "in",
      "s": 102.28,
      "e": 102.52
     },
     {
      "t": "my",
      "s": 102.52,
      "e": 102.62
     },
     {
      "t": "mental",
      "s": 102.62,
      "e": 102.9
     },
     {
      "t": "more",
      "s": 102.9,
      "e": 103.2
     }
    ],
    "phrase": 2
   },
   {
    "start": 103.2,
    "end": 106.18,
    "text": "Anyhow, in your ratio, a lynch, you get to forget",
    "words": [
     {
      "t": "Anyhow,",
      "s": 103.2,
      "e": 104.12
     },
     {
      "t": "in",
      "s": 104.34,
      "e": 104.44
     },
     {
      "t": "your",
      "s": 104.44,
      "e": 104.58
     },
     {
      "t": "ratio,",
      "s": 104.58,
      "e": 104.88
     },
     {
      "t": "a",
      "s": 105.24,
      "e": 105.3
     },
     {
      "t": "lynch,",
      "s": 105.3,
      "e": 105.54
     },
     {
      "t": "you",
      "s": 105.58,
      "e": 105.66
     },
     {
      "t": "get",
      "s": 105.66,
      "e": 105.76
     },
     {
      "t": "to",
      "s": 105.76,
      "e": 105.86
     },
     {
      "t": "forget",
      "s": 105.86,
      "e": 106.18
     }
    ],
    "phrase": 2
   },
   {
    "start": 106.18,
    "end": 108.1,
    "text": "I'm forty -odd That's what this brandy",
    "words": [
     {
      "t": "I'm",
      "s": 106.18,
      "e": 106.5
     },
     {
      "t": "forty",
      "s": 106.5,
      "e": 106.8
     },
     {
      "t": "-odd",
      "s": 106.8,
      "e": 107.3
     },
     {
      "t": "That's",
      "s": 107.3,
      "e": 107.52
     },
     {
      "t": "what",
      "s": 107.52,
      "e": 107.6
     },
     {
      "t": "this",
      "s": 107.6,
      "e": 107.76
     },
     {
      "t": "brandy",
      "s": 107.76,
      "e": 108.1
     }
    ],
    "phrase": 2
   },
   {
    "start": 108.1,
    "end": 111.04,
    "text": "I'm forty -odd The argument persists",
    "words": [
     {
      "t": "I'm",
      "s": 108.1,
      "e": 108.44
     },
     {
      "t": "forty",
      "s": 108.44,
      "e": 108.7
     },
     {
      "t": "-odd",
      "s": 108.7,
      "e": 109.46
     },
     {
      "t": "The",
      "s": 109.46,
      "e": 109.8
     },
     {
      "t": "argument",
      "s": 109.8,
      "e": 110.26
     },
     {
      "t": "persists",
      "s": 110.26,
      "e": 111.04
     }
    ],
    "phrase": 2
   },
   {
    "start": 111.04,
    "end": 114.78,
    "text": "I'm posty -odd Before the perceived, we're all more fucking",
    "words": [
     {
      "t": "I'm",
      "s": 111.04,
      "e": 111.36
     },
     {
      "t": "posty",
      "s": 111.36,
      "e": 111.76
     },
     {
      "t": "-odd",
      "s": 111.76,
      "e": 112.06
     },
     {
      "t": "Before",
      "s": 112.06,
      "e": 112.76
     },
     {
      "t": "the",
      "s": 112.76,
      "e": 113.02
     },
     {
      "t": "perceived,",
      "s": 113.02,
      "e": 113.52
     },
     {
      "t": "we're",
      "s": 113.66,
      "e": 114.06
     },
     {
      "t": "all",
      "s": 114.06,
      "e": 114.22
     },
     {
      "t": "more",
      "s": 114.22,
      "e": 114.42
     },
     {
      "t": "fucking",
      "s": 114.42,
      "e": 114.78
     }
    ],
    "phrase": 2
   },
   {
    "start": 114.78,
    "end": 118.04,
    "text": "I'm posty -odd Man, man, don't worry",
    "words": [
     {
      "t": "I'm",
      "s": 114.78,
      "e": 115.44
     },
     {
      "t": "posty",
      "s": 115.44,
      "e": 115.62
     },
     {
      "t": "-odd",
      "s": 115.62,
      "e": 116.08
     },
     {
      "t": "Man,",
      "s": 116.62,
      "e": 117.02
     },
     {
      "t": "man,",
      "s": 117.34,
      "e": 117.42
     },
     {
      "t": "don't",
      "s": 117.46,
      "e": 117.58
     },
     {
      "t": "worry",
      "s": 117.58,
      "e": 118.04
     }
    ],
    "phrase": 2
   },
   {
    "start": 118.04,
    "end": 125.68,
    "text": "You two shall die One day, man, tomorrow",
    "words": [
     {
      "t": "You",
      "s": 118.04,
      "e": 119.02
     },
     {
      "t": "two",
      "s": 119.02,
      "e": 119.22
     },
     {
      "t": "shall",
      "s": 119.22,
      "e": 119.5
     },
     {
      "t": "die",
      "s": 119.5,
      "e": 120.96
     },
     {
      "t": "One",
      "s": 120.96,
      "e": 122.0
     },
     {
      "t": "day,",
      "s": 122.0,
      "e": 123.74
     },
     {
      "t": "man,",
      "s": 123.82,
      "e": 124.7
     },
     {
      "t": "tomorrow",
      "s": 125.26,
      "e": 125.68
     }
    ],
    "phrase": 2
   },
   {
    "start": 125.68,
    "end": 133.06,
    "text": "Riot more fat days On shoulders of giants",
    "words": [
     {
      "t": "Riot",
      "s": 125.68,
      "e": 126.66
     },
     {
      "t": "more",
      "s": 126.66,
      "e": 126.98
     },
     {
      "t": "fat",
      "s": 126.98,
      "e": 127.26
     },
     {
      "t": "days",
      "s": 127.26,
      "e": 130.68
     },
     {
      "t": "On",
      "s": 130.68,
      "e": 131.6
     },
     {
      "t": "shoulders",
      "s": 131.6,
      "e": 132.02
     },
     {
      "t": "of",
      "s": 132.02,
      "e": 132.58
     },
     {
      "t": "giants",
      "s": 132.58,
      "e": 133.06
     }
    ],
    "phrase": 2
   },
   {
    "start": 133.06,
    "end": 135.04,
    "text": "Pushing voters in defiance",
    "words": [
     {
      "t": "Pushing",
      "s": 133.06,
      "e": 133.54
     },
     {
      "t": "voters",
      "s": 133.54,
      "e": 133.96
     },
     {
      "t": "in",
      "s": 133.96,
      "e": 134.34
     },
     {
      "t": "defiance",
      "s": 134.34,
      "e": 135.04
     }
    ],
    "phrase": 2
   },
   {
    "start": 142.72,
    "end": 153.84,
    "text": "I hold my own Grudge against the expectations",
    "words": [
     {
      "t": "I",
      "s": 142.72,
      "e": 144.12
     },
     {
      "t": "hold",
      "s": 144.12,
      "e": 145.52
     },
     {
      "t": "my",
      "s": 145.52,
      "e": 146.48
     },
     {
      "t": "own",
      "s": 146.48,
      "e": 147.8
     },
     {
      "t": "Grudge",
      "s": 147.8,
      "e": 149.22
     },
     {
      "t": "against",
      "s": 149.22,
      "e": 149.84
     },
     {
      "t": "the",
      "s": 149.84,
      "e": 151.74
     },
     {
      "t": "expectations",
      "s": 151.74,
      "e": 153.84
     }
    ],
    "phrase": 3
   },
   {
    "start": 153.84,
    "end": 163.46,
    "text": "That still persist But I let it go",
    "words": [
     {
      "t": "That",
      "s": 153.84,
      "e": 154.72
     },
     {
      "t": "still",
      "s": 154.72,
      "e": 155.5
     },
     {
      "t": "persist",
      "s": 155.5,
      "e": 157.1
     },
     {
      "t": "But",
      "s": 157.66,
      "e": 158.36
     },
     {
      "t": "I",
      "s": 158.36,
      "e": 158.96
     },
     {
      "t": "let",
      "s": 158.96,
      "e": 159.98
     },
     {
      "t": "it",
      "s": 159.98,
      "e": 162.84
     },
     {
      "t": "go",
      "s": 162.84,
      "e": 163.46
     }
    ],
    "phrase": 3
   },
   {
    "start": 173.6,
    "end": 176.44,
    "text": "I let it go",
    "words": [
     {
      "t": "I",
      "s": 173.6,
      "e": 174.26
     },
     {
      "t": "let",
      "s": 174.26,
      "e": 174.42
     },
     {
      "t": "it",
      "s": 174.42,
      "e": 174.58
     },
     {
      "t": "go",
      "s": 174.58,
      "e": 176.44
     }
    ],
    "phrase": 4
   },
   {
    "start": 189.24,
    "end": 193.64,
    "text": "What was the point anyway? These songs can never really say",
    "words": [
     {
      "t": "What",
      "s": 189.24,
      "e": 189.9
     },
     {
      "t": "was",
      "s": 189.9,
      "e": 190.56
     },
     {
      "t": "the",
      "s": 190.56,
      "e": 190.72
     },
     {
      "t": "point",
      "s": 190.72,
      "e": 191.04
     },
     {
      "t": "anyway?",
      "s": 191.04,
      "e": 191.72
     },
     {
      "t": "These",
      "s": 192.2,
      "e": 192.38
     },
     {
      "t": "songs",
      "s": 192.38,
      "e": 192.52
     },
     {
      "t": "can",
      "s": 192.52,
      "e": 192.68
     },
     {
      "t": "never",
      "s": 192.68,
      "e": 192.92
     },
     {
      "t": "really",
      "s": 192.92,
      "e": 193.26
     },
     {
      "t": "say",
      "s": 193.26,
      "e": 193.64
     }
    ],
    "phrase": 5
   },
   {
    "start": 193.64,
    "end": 195.32,
    "text": "What it is they intend to portray",
    "words": [
     {
      "t": "What",
      "s": 193.64,
      "e": 194.06
     },
     {
      "t": "it",
      "s": 194.06,
      "e": 194.2
     },
     {
      "t": "is",
      "s": 194.2,
      "e": 194.36
     },
     {
      "t": "they",
      "s": 194.36,
      "e": 194.54
     },
     {
      "t": "intend",
      "s": 194.54,
      "e": 194.78
     },
     {
      "t": "to",
      "s": 194.78,
      "e": 194.96
     },
     {
      "t": "portray",
      "s": 194.96,
      "e": 195.32
     }
    ],
    "phrase": 5
   },
   {
    "start": 195.32,
    "end": 198.36,
    "text": "Like, will this even rhyme? No, I think not",
    "words": [
     {
      "t": "Like,",
      "s": 195.32,
      "e": 195.9
     },
     {
      "t": "will",
      "s": 196.1,
      "e": 196.34
     },
     {
      "t": "this",
      "s": 196.34,
      "e": 196.62
     },
     {
      "t": "even",
      "s": 196.62,
      "e": 197.04
     },
     {
      "t": "rhyme?",
      "s": 197.04,
      "e": 197.44
     },
     {
      "t": "No,",
      "s": 197.64,
      "e": 197.74
     },
     {
      "t": "I",
      "s": 197.82,
      "e": 197.9
     },
     {
      "t": "think",
      "s": 197.9,
      "e": 198.04
     },
     {
      "t": "not",
      "s": 198.04,
      "e": 198.36
     }
    ],
    "phrase": 5
   },
   {
    "start": 198.36,
    "end": 200.3,
    "text": "Why should I have thought that I would have never run?",
    "words": [
     {
      "t": "Why",
      "s": 198.36,
      "e": 198.72
     },
     {
      "t": "should",
      "s": 198.72,
      "e": 198.84
     },
     {
      "t": "I",
      "s": 198.84,
      "e": 198.96
     },
     {
      "t": "have",
      "s": 198.96,
      "e": 199.1
     },
     {
      "t": "thought",
      "s": 199.1,
      "e": 199.3
     },
     {
      "t": "that",
      "s": 199.3,
      "e": 199.46
     },
     {
      "t": "I",
      "s": 199.46,
      "e": 199.58
     },
     {
      "t": "would",
      "s": 199.58,
      "e": 199.68
     },
     {
      "t": "have",
      "s": 199.68,
      "e": 199.8
     },
     {
      "t": "never",
      "s": 199.8,
      "e": 199.98
     },
     {
      "t": "run?",
      "s": 199.98,
      "e": 200.3
     }
    ],
    "phrase": 5
   },
   {
    "start": 200.42,
    "end": 202.44,
    "text": "A better arrangement What was the derangement?",
    "words": [
     {
      "t": "A",
      "s": 200.42,
      "e": 200.56
     },
     {
      "t": "better",
      "s": 200.56,
      "e": 200.7
     },
     {
      "t": "arrangement",
      "s": 200.7,
      "e": 201.2
     },
     {
      "t": "What",
      "s": 201.2,
      "e": 201.62
     },
     {
      "t": "was",
      "s": 201.62,
      "e": 201.76
     },
     {
      "t": "the",
      "s": 201.76,
      "e": 201.86
     },
     {
      "t": "derangement?",
      "s": 201.86,
      "e": 202.44
     }
    ],
    "phrase": 5
   },
   {
    "start": 202.52,
    "end": 205.7,
    "text": "Wonder what the way meant Who, a bitch, gets your playin' shit?",
    "words": [
     {
      "t": "Wonder",
      "s": 202.52,
      "e": 202.66
     },
     {
      "t": "what",
      "s": 202.66,
      "e": 202.82
     },
     {
      "t": "the",
      "s": 202.82,
      "e": 202.94
     },
     {
      "t": "way",
      "s": 202.94,
      "e": 203.18
     },
     {
      "t": "meant",
      "s": 203.18,
      "e": 203.42
     },
     {
      "t": "Who,",
      "s": 203.42,
      "e": 203.74
     },
     {
      "t": "a",
      "s": 203.86,
      "e": 203.86
     },
     {
      "t": "bitch,",
      "s": 203.86,
      "e": 204.28
     },
     {
      "t": "gets",
      "s": 204.5,
      "e": 204.62
     },
     {
      "t": "your",
      "s": 204.62,
      "e": 204.86
     },
     {
      "t": "playin'",
      "s": 204.86,
      "e": 205.38
     },
     {
      "t": "shit?",
      "s": 205.48,
      "e": 205.7
     }
    ],
    "phrase": 5
   },
   {
    "start": 205.92,
    "end": 207.48,
    "text": "Hope you convey the way to stay",
    "words": [
     {
      "t": "Hope",
      "s": 205.92,
      "e": 206.06
     },
     {
      "t": "you",
      "s": 206.06,
      "e": 206.18
     },
     {
      "t": "convey",
      "s": 206.18,
      "e": 206.56
     },
     {
      "t": "the",
      "s": 206.56,
      "e": 206.84
     },
     {
      "t": "way",
      "s": 206.84,
      "e": 207.02
     },
     {
      "t": "to",
      "s": 207.02,
      "e": 207.22
     },
     {
      "t": "stay",
      "s": 207.22,
      "e": 207.48
     }
    ],
    "phrase": 5
   },
   {
    "start": 207.48,
    "end": 208.52,
    "text": "With the shit that you play",
    "words": [
     {
      "t": "With",
      "s": 207.48,
      "e": 207.68
     },
     {
      "t": "the",
      "s": 207.68,
      "e": 207.8
     },
     {
      "t": "shit",
      "s": 207.8,
      "e": 207.94
     },
     {
      "t": "that",
      "s": 207.94,
      "e": 208.08
     },
     {
      "t": "you",
      "s": 208.08,
      "e": 208.2
     },
     {
      "t": "play",
      "s": 208.2,
      "e": 208.52
     }
    ],
    "phrase": 5
   },
   {
    "start": 208.52,
    "end": 210.16,
    "text": "I guess it gets no true",
    "words": [
     {
      "t": "I",
      "s": 208.52,
      "e": 208.74
     },
     {
      "t": "guess",
      "s": 208.74,
      "e": 208.98
     },
     {
      "t": "it",
      "s": 208.98,
      "e": 209.18
     },
     {
      "t": "gets",
      "s": 209.18,
      "e": 209.48
     },
     {
      "t": "no",
      "s": 209.48,
      "e": 209.7
     },
     {
      "t": "true",
      "s": 209.7,
      "e": 210.16
     }
    ],
    "phrase": 5
   },
   {
    "start": 210.88,
    "end": 216.76,
    "text": "Other than this Who, we, who, may do stay true",
    "words": [
     {
      "t": "Other",
      "s": 210.88,
      "e": 211.32
     },
     {
      "t": "than",
      "s": 211.32,
      "e": 211.76
     },
     {
      "t": "this",
      "s": 211.76,
      "e": 212.88
     },
     {
      "t": "Who,",
      "s": 213.46,
      "e": 213.9
     },
     {
      "t": "we,",
      "s": 213.96,
      "e": 214.34
     },
     {
      "t": "who,",
      "s": 214.62,
      "e": 214.86
     },
     {
      "t": "may",
      "s": 214.94,
      "e": 215.3
     },
     {
      "t": "do",
      "s": 215.3,
      "e": 215.76
     },
     {
      "t": "stay",
      "s": 215.76,
      "e": 216.28
     },
     {
      "t": "true",
      "s": 216.28,
      "e": 216.76
     }
    ],
    "phrase": 5
   },
   {
    "start": 216.76,
    "end": 220.64,
    "text": "I'm late, I'm late for a very important date",
    "words": [
     {
      "t": "I'm",
      "s": 216.76,
      "e": 217.56
     },
     {
      "t": "late,",
      "s": 217.56,
      "e": 217.84
     },
     {
      "t": "I'm",
      "s": 218.26,
      "e": 218.52
     },
     {
      "t": "late",
      "s": 218.52,
      "e": 218.8
     },
     {
      "t": "for",
      "s": 218.8,
      "e": 219.16
     },
     {
      "t": "a",
      "s": 219.16,
      "e": 219.44
     },
     {
      "t": "very",
      "s": 219.44,
      "e": 219.66
     },
     {
      "t": "important",
      "s": 219.66,
      "e": 220.24
     },
     {
      "t": "date",
      "s": 220.24,
      "e": 220.64
     }
    ],
    "phrase": 5
   },
   {
    "start": 220.64,
    "end": 224.66,
    "text": "I'm late, I'm late for my own impending trap",
    "words": [
     {
      "t": "I'm",
      "s": 220.64,
      "e": 221.4
     },
     {
      "t": "late,",
      "s": 221.4,
      "e": 221.82
     },
     {
      "t": "I'm",
      "s": 222.08,
      "e": 222.38
     },
     {
      "t": "late",
      "s": 222.38,
      "e": 222.66
     },
     {
      "t": "for",
      "s": 222.66,
      "e": 223.06
     },
     {
      "t": "my",
      "s": 223.06,
      "e": 223.36
     },
     {
      "t": "own",
      "s": 223.36,
      "e": 223.6
     },
     {
      "t": "impending",
      "s": 223.6,
      "e": 224.16
     },
     {
      "t": "trap",
      "s": 224.16,
      "e": 224.66
     }
    ],
    "phrase": 5
   },
   {
    "start": 224.66,
    "end": 227.3,
    "text": "I'm more funny as they say",
    "words": [
     {
      "t": "I'm",
      "s": 224.66,
      "e": 225.84
     },
     {
      "t": "more",
      "s": 225.84,
      "e": 226.0
     },
     {
      "t": "funny",
      "s": 226.0,
      "e": 226.4
     },
     {
      "t": "as",
      "s": 226.4,
      "e": 226.98
     },
     {
      "t": "they",
      "s": 226.98,
      "e": 227.12
     },
     {
      "t": "say",
      "s": 227.12,
      "e": 227.3
     }
    ],
    "phrase": 5
   },
   {
    "start": 227.3,
    "end": 230.14,
    "text": "I am a mental moron In a way she know",
    "words": [
     {
      "t": "I",
      "s": 227.3,
      "e": 227.5
     },
     {
      "t": "am",
      "s": 227.5,
      "e": 227.6
     },
     {
      "t": "a",
      "s": 227.6,
      "e": 227.7
     },
     {
      "t": "mental",
      "s": 227.7,
      "e": 227.96
     },
     {
      "t": "moron",
      "s": 227.96,
      "e": 228.54
     },
     {
      "t": "In",
      "s": 228.54,
      "e": 229.48
     },
     {
      "t": "a",
      "s": 229.48,
      "e": 229.66
     },
     {
      "t": "way",
      "s": 229.66,
      "e": 229.8
     },
     {
      "t": "she",
      "s": 229.8,
      "e": 230.0
     },
     {
      "t": "know",
      "s": 230.0,
      "e": 230.14
     }
    ],
    "phrase": 5
   },
   {
    "start": 230.14,
    "end": 231.18,
    "text": "I like she need to forget",
    "words": [
     {
      "t": "I",
      "s": 230.14,
      "e": 230.36
     },
     {
      "t": "like",
      "s": 230.36,
      "e": 230.48
     },
     {
      "t": "she",
      "s": 230.48,
      "e": 230.7
     },
     {
      "t": "need",
      "s": 230.7,
      "e": 230.8
     },
     {
      "t": "to",
      "s": 230.8,
      "e": 230.94
     },
     {
      "t": "forget",
      "s": 230.94,
      "e": 231.18
     }
    ],
    "phrase": 5
   },
   {
    "start": 231.18,
    "end": 232.84,
    "text": "I'm 40 or more That's obsession",
    "words": [
     {
      "t": "I'm",
      "s": 231.18,
      "e": 231.56
     },
     {
      "t": "40",
      "s": 231.56,
      "e": 231.88
     },
     {
      "t": "or",
      "s": 231.88,
      "e": 232.14
     },
     {
      "t": "more",
      "s": 232.14,
      "e": 232.3
     },
     {
      "t": "That's",
      "s": 232.3,
      "e": 232.62
     },
     {
      "t": "obsession",
      "s": 232.62,
      "e": 232.84
     }
    ],
    "phrase": 5
   },
   {
    "start": 232.84,
    "end": 235.94,
    "text": "I'm 40 or more The ultimate person",
    "words": [
     {
      "t": "I'm",
      "s": 232.84,
      "e": 233.5
     },
     {
      "t": "40",
      "s": 233.5,
      "e": 233.8
     },
     {
      "t": "or",
      "s": 233.8,
      "e": 234.06
     },
     {
      "t": "more",
      "s": 234.06,
      "e": 234.32
     },
     {
      "t": "The",
      "s": 234.32,
      "e": 234.86
     },
     {
      "t": "ultimate",
      "s": 234.86,
      "e": 235.3
     },
     {
      "t": "person",
      "s": 235.3,
      "e": 235.94
     }
    ],
    "phrase": 5
   },
   {
    "start": 235.94,
    "end": 238.98,
    "text": "I'll post you Before they're perceived with",
    "words": [
     {
      "t": "I'll",
      "s": 235.94,
      "e": 236.4
     },
     {
      "t": "post",
      "s": 236.4,
      "e": 236.6
     },
     {
      "t": "you",
      "s": 236.6,
      "e": 236.86
     },
     {
      "t": "Before",
      "s": 236.86,
      "e": 237.78
     },
     {
      "t": "they're",
      "s": 237.78,
      "e": 238.12
     },
     {
      "t": "perceived",
      "s": 238.12,
      "e": 238.58
     },
     {
      "t": "with",
      "s": 238.58,
      "e": 238.98
     }
    ],
    "phrase": 5
   },
   {
    "start": 238.98,
    "end": 243.12,
    "text": "I'm more dirty I'm foreseen And then don't worry",
    "words": [
     {
      "t": "I'm",
      "s": 238.98,
      "e": 239.34
     },
     {
      "t": "more",
      "s": 239.34,
      "e": 239.52
     },
     {
      "t": "dirty",
      "s": 239.52,
      "e": 239.74
     },
     {
      "t": "I'm",
      "s": 239.74,
      "e": 240.54
     },
     {
      "t": "foreseen",
      "s": 240.54,
      "e": 241.44
     },
     {
      "t": "And",
      "s": 241.44,
      "e": 242.18
     },
     {
      "t": "then",
      "s": 242.18,
      "e": 242.32
     },
     {
      "t": "don't",
      "s": 242.32,
      "e": 242.64
     },
     {
      "t": "worry",
      "s": 242.64,
      "e": 243.12
     }
    ],
    "phrase": 5
   },
   {
    "start": 243.64,
    "end": 248.94,
    "text": "You two shall die I won't die",
    "words": [
     {
      "t": "You",
      "s": 243.64,
      "e": 244.06
     },
     {
      "t": "two",
      "s": 244.06,
      "e": 244.28
     },
     {
      "t": "shall",
      "s": 244.28,
      "e": 244.56
     },
     {
      "t": "die",
      "s": 244.56,
      "e": 245.86
     },
     {
      "t": "I",
      "s": 245.86,
      "e": 246.6
     },
     {
      "t": "won't",
      "s": 246.6,
      "e": 248.54
     },
     {
      "t": "die",
      "s": 248.54,
      "e": 248.94
     }
    ],
    "phrase": 5
   }
  ]
 },
 {
  "id": "08b28808-14dc-4838-ab38-fa07f4404a7b",
  "title": "may all who seek the path find their way",
  "youtubeId": "VYzUW04Ss1Y",
  "playlist": "deffo",
  "duration": 479.413,
  "lines": [
   {
    "start": 1.1,
    "end": 8.82,
    "text": "this be death, I'm the shuffle, get on yo wit sweet on the hustle, craving brins like what's your aim?",
    "words": [
     {
      "t": "this",
      "s": 1.1,
      "e": 1.66
     },
     {
      "t": "be",
      "s": 1.66,
      "e": 1.98
     },
     {
      "t": "death,",
      "s": 1.98,
      "e": 2.32
     },
     {
      "t": "I'm",
      "s": 2.38,
      "e": 2.8
     },
     {
      "t": "the",
      "s": 2.8,
      "e": 2.94
     },
     {
      "t": "shuffle,",
      "s": 2.94,
      "e": 3.4
     },
     {
      "t": "get",
      "s": 3.62,
      "e": 4.16
     },
     {
      "t": "on",
      "s": 4.16,
      "e": 4.44
     },
     {
      "t": "yo",
      "s": 4.44,
      "e": 4.72
     },
     {
      "t": "wit",
      "s": 4.72,
      "e": 5.04
     },
     {
      "t": "sweet",
      "s": 5.04,
      "e": 5.26
     },
     {
      "t": "on",
      "s": 5.26,
      "e": 5.72
     },
     {
      "t": "the",
      "s": 5.72,
      "e": 5.98
     },
     {
      "t": "hustle,",
      "s": 5.98,
      "e": 6.36
     },
     {
      "t": "craving",
      "s": 6.6,
      "e": 6.98
     },
     {
      "t": "brins",
      "s": 6.98,
      "e": 7.48
     },
     {
      "t": "like",
      "s": 7.48,
      "e": 7.76
     },
     {
      "t": "what's",
      "s": 7.76,
      "e": 8.22
     },
     {
      "t": "your",
      "s": 8.22,
      "e": 8.36
     },
     {
      "t": "aim?",
      "s": 8.36,
      "e": 8.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 8.98,
    "end": 16.48,
    "text": "no more jimmies lef -lef -left for tha rustle here we go again with that old tussle man",
    "words": [
     {
      "t": "no",
      "s": 8.98,
      "e": 9.2
     },
     {
      "t": "more",
      "s": 9.2,
      "e": 9.58
     },
     {
      "t": "jimmies",
      "s": 9.58,
      "e": 9.96
     },
     {
      "t": "lef",
      "s": 9.96,
      "e": 10.38
     },
     {
      "t": "-lef",
      "s": 10.38,
      "e": 10.56
     },
     {
      "t": "-left",
      "s": 10.56,
      "e": 10.62
     },
     {
      "t": "for",
      "s": 10.62,
      "e": 10.62
     },
     {
      "t": "tha",
      "s": 10.62,
      "e": 10.74
     },
     {
      "t": "rustle",
      "s": 10.74,
      "e": 11.4
     },
     {
      "t": "here",
      "s": 11.4,
      "e": 13.92
     },
     {
      "t": "we",
      "s": 13.92,
      "e": 14.04
     },
     {
      "t": "go",
      "s": 14.04,
      "e": 14.2
     },
     {
      "t": "again",
      "s": 14.2,
      "e": 14.6
     },
     {
      "t": "with",
      "s": 14.6,
      "e": 14.94
     },
     {
      "t": "that",
      "s": 14.94,
      "e": 15.24
     },
     {
      "t": "old",
      "s": 15.24,
      "e": 15.46
     },
     {
      "t": "tussle",
      "s": 15.46,
      "e": 16.16
     },
     {
      "t": "man",
      "s": 16.16,
      "e": 16.48
     }
    ],
    "phrase": 0
   },
   {
    "start": 16.48,
    "end": 26.0,
    "text": "no more jimmies lef -lef -left for tha rustle here we go again with that old spigot steam of consciousness artistic pivot till I",
    "words": [
     {
      "t": "no",
      "s": 16.48,
      "e": 17.12
     },
     {
      "t": "more",
      "s": 17.12,
      "e": 17.92
     },
     {
      "t": "jimmies",
      "s": 17.92,
      "e": 18.36
     },
     {
      "t": "lef",
      "s": 18.36,
      "e": 18.96
     },
     {
      "t": "-lef",
      "s": 18.96,
      "e": 19.5
     },
     {
      "t": "-left",
      "s": 19.5,
      "e": 19.76
     },
     {
      "t": "for",
      "s": 19.76,
      "e": 20.22
     },
     {
      "t": "tha",
      "s": 20.22,
      "e": 20.44
     },
     {
      "t": "rustle",
      "s": 20.44,
      "e": 21.0
     },
     {
      "t": "here",
      "s": 21.0,
      "e": 21.12
     },
     {
      "t": "we",
      "s": 21.12,
      "e": 21.26
     },
     {
      "t": "go",
      "s": 21.26,
      "e": 21.42
     },
     {
      "t": "again",
      "s": 21.42,
      "e": 21.68
     },
     {
      "t": "with",
      "s": 21.68,
      "e": 21.94
     },
     {
      "t": "that",
      "s": 21.94,
      "e": 22.2
     },
     {
      "t": "old",
      "s": 22.2,
      "e": 22.46
     },
     {
      "t": "spigot",
      "s": 22.46,
      "e": 23.22
     },
     {
      "t": "steam",
      "s": 23.22,
      "e": 23.58
     },
     {
      "t": "of",
      "s": 23.58,
      "e": 23.8
     },
     {
      "t": "consciousness",
      "s": 23.8,
      "e": 24.24
     },
     {
      "t": "artistic",
      "s": 24.24,
      "e": 24.78
     },
     {
      "t": "pivot",
      "s": 24.78,
      "e": 25.34
     },
     {
      "t": "till",
      "s": 25.34,
      "e": 25.78
     },
     {
      "t": "I",
      "s": 25.78,
      "e": 26.0
     }
    ],
    "phrase": 0
   },
   {
    "start": 26.0,
    "end": 29.98,
    "text": "can force it on and make a divot in yo soul and mind to not forget",
    "words": [
     {
      "t": "can",
      "s": 26.0,
      "e": 26.16
     },
     {
      "t": "force",
      "s": 26.16,
      "e": 26.4
     },
     {
      "t": "it",
      "s": 26.4,
      "e": 26.64
     },
     {
      "t": "on",
      "s": 26.64,
      "e": 26.86
     },
     {
      "t": "and",
      "s": 26.86,
      "e": 27.02
     },
     {
      "t": "make",
      "s": 27.02,
      "e": 27.24
     },
     {
      "t": "a",
      "s": 27.24,
      "e": 27.4
     },
     {
      "t": "divot",
      "s": 27.4,
      "e": 27.8
     },
     {
      "t": "in",
      "s": 27.8,
      "e": 28.0
     },
     {
      "t": "yo",
      "s": 28.0,
      "e": 28.18
     },
     {
      "t": "soul",
      "s": 28.18,
      "e": 28.52
     },
     {
      "t": "and",
      "s": 28.52,
      "e": 28.8
     },
     {
      "t": "mind",
      "s": 28.8,
      "e": 29.08
     },
     {
      "t": "to",
      "s": 29.08,
      "e": 29.38
     },
     {
      "t": "not",
      "s": 29.38,
      "e": 29.62
     },
     {
      "t": "forget",
      "s": 29.62,
      "e": 29.98
     }
    ],
    "phrase": 0
   },
   {
    "start": 29.98,
    "end": 37.56,
    "text": "it get it quick, forget it anyway hey maybe it ain't worth the space in yo brain but maybe you buy all that terrain",
    "words": [
     {
      "t": "it",
      "s": 29.98,
      "e": 29.98
     },
     {
      "t": "get",
      "s": 29.98,
      "e": 30.26
     },
     {
      "t": "it",
      "s": 30.26,
      "e": 30.44
     },
     {
      "t": "quick,",
      "s": 30.44,
      "e": 31.38
     },
     {
      "t": "forget",
      "s": 31.5,
      "e": 31.92
     },
     {
      "t": "it",
      "s": 31.92,
      "e": 32.22
     },
     {
      "t": "anyway",
      "s": 32.22,
      "e": 32.58
     },
     {
      "t": "hey",
      "s": 32.58,
      "e": 33.06
     },
     {
      "t": "maybe",
      "s": 33.06,
      "e": 33.42
     },
     {
      "t": "it",
      "s": 33.42,
      "e": 33.62
     },
     {
      "t": "ain't",
      "s": 33.62,
      "e": 33.8
     },
     {
      "t": "worth",
      "s": 33.8,
      "e": 33.96
     },
     {
      "t": "the",
      "s": 33.96,
      "e": 34.16
     },
     {
      "t": "space",
      "s": 34.16,
      "e": 34.38
     },
     {
      "t": "in",
      "s": 34.38,
      "e": 34.62
     },
     {
      "t": "yo",
      "s": 34.62,
      "e": 34.76
     },
     {
      "t": "brain",
      "s": 34.76,
      "e": 35.12
     },
     {
      "t": "but",
      "s": 35.12,
      "e": 35.38
     },
     {
      "t": "maybe",
      "s": 35.38,
      "e": 35.68
     },
     {
      "t": "you",
      "s": 35.68,
      "e": 36.0
     },
     {
      "t": "buy",
      "s": 36.0,
      "e": 36.62
     },
     {
      "t": "all",
      "s": 36.62,
      "e": 36.84
     },
     {
      "t": "that",
      "s": 36.84,
      "e": 36.96
     },
     {
      "t": "terrain",
      "s": 36.96,
      "e": 37.56
     }
    ],
    "phrase": 0
   },
   {
    "start": 37.56,
    "end": 44.68,
    "text": "unavoid it to those lost in vain, attempts to conjure up some pain as if suffering could be such a game",
    "words": [
     {
      "t": "unavoid",
      "s": 37.56,
      "e": 38.38
     },
     {
      "t": "it",
      "s": 38.38,
      "e": 38.62
     },
     {
      "t": "to",
      "s": 38.62,
      "e": 38.78
     },
     {
      "t": "those",
      "s": 38.78,
      "e": 38.96
     },
     {
      "t": "lost",
      "s": 38.96,
      "e": 39.36
     },
     {
      "t": "in",
      "s": 39.36,
      "e": 39.56
     },
     {
      "t": "vain,",
      "s": 39.56,
      "e": 39.88
     },
     {
      "t": "attempts",
      "s": 40.1,
      "e": 40.42
     },
     {
      "t": "to",
      "s": 40.42,
      "e": 40.74
     },
     {
      "t": "conjure",
      "s": 40.74,
      "e": 41.36
     },
     {
      "t": "up",
      "s": 41.36,
      "e": 41.62
     },
     {
      "t": "some",
      "s": 41.62,
      "e": 41.94
     },
     {
      "t": "pain",
      "s": 41.94,
      "e": 42.32
     },
     {
      "t": "as",
      "s": 42.32,
      "e": 42.64
     },
     {
      "t": "if",
      "s": 42.64,
      "e": 42.8
     },
     {
      "t": "suffering",
      "s": 42.8,
      "e": 43.24
     },
     {
      "t": "could",
      "s": 43.24,
      "e": 43.54
     },
     {
      "t": "be",
      "s": 43.54,
      "e": 43.74
     },
     {
      "t": "such",
      "s": 43.74,
      "e": 43.98
     },
     {
      "t": "a",
      "s": 43.98,
      "e": 44.3
     },
     {
      "t": "game",
      "s": 44.3,
      "e": 44.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 44.68,
    "end": 51.04,
    "text": "so desirable as to be such to attain when you lost in the dust and the grain avogadro game, got a mole of a",
    "words": [
     {
      "t": "so",
      "s": 44.68,
      "e": 44.88
     },
     {
      "t": "desirable",
      "s": 44.88,
      "e": 45.28
     },
     {
      "t": "as",
      "s": 45.28,
      "e": 45.76
     },
     {
      "t": "to",
      "s": 45.76,
      "e": 45.94
     },
     {
      "t": "be",
      "s": 45.94,
      "e": 46.12
     },
     {
      "t": "such",
      "s": 46.12,
      "e": 46.34
     },
     {
      "t": "to",
      "s": 46.34,
      "e": 46.56
     },
     {
      "t": "attain",
      "s": 46.56,
      "e": 47.04
     },
     {
      "t": "when",
      "s": 47.04,
      "e": 47.28
     },
     {
      "t": "you",
      "s": 47.28,
      "e": 47.38
     },
     {
      "t": "lost",
      "s": 47.38,
      "e": 47.6
     },
     {
      "t": "in",
      "s": 47.6,
      "e": 47.82
     },
     {
      "t": "the",
      "s": 47.82,
      "e": 47.92
     },
     {
      "t": "dust",
      "s": 47.92,
      "e": 48.18
     },
     {
      "t": "and",
      "s": 48.18,
      "e": 48.42
     },
     {
      "t": "the",
      "s": 48.42,
      "e": 48.58
     },
     {
      "t": "grain",
      "s": 48.58,
      "e": 48.92
     },
     {
      "t": "avogadro",
      "s": 48.92,
      "e": 49.54
     },
     {
      "t": "game,",
      "s": 49.54,
      "e": 49.86
     },
     {
      "t": "got",
      "s": 49.86,
      "e": 50.2
     },
     {
      "t": "a",
      "s": 50.2,
      "e": 50.38
     },
     {
      "t": "mole",
      "s": 50.38,
      "e": 50.6
     },
     {
      "t": "of",
      "s": 50.6,
      "e": 50.84
     },
     {
      "t": "a",
      "s": 50.84,
      "e": 51.04
     }
    ],
    "phrase": 0
   },
   {
    "start": 51.04,
    "end": 59.7,
    "text": "hill to make a mountain with words I fill the experiential canvas with until it burst right on out the till heal thyself",
    "words": [
     {
      "t": "hill",
      "s": 51.04,
      "e": 51.32
     },
     {
      "t": "to",
      "s": 51.32,
      "e": 51.6
     },
     {
      "t": "make",
      "s": 51.6,
      "e": 51.8
     },
     {
      "t": "a",
      "s": 51.8,
      "e": 51.96
     },
     {
      "t": "mountain",
      "s": 51.96,
      "e": 52.22
     },
     {
      "t": "with",
      "s": 52.22,
      "e": 52.58
     },
     {
      "t": "words",
      "s": 52.58,
      "e": 53.1
     },
     {
      "t": "I",
      "s": 53.1,
      "e": 53.36
     },
     {
      "t": "fill",
      "s": 53.36,
      "e": 53.68
     },
     {
      "t": "the",
      "s": 53.68,
      "e": 53.96
     },
     {
      "t": "experiential",
      "s": 53.96,
      "e": 54.92
     },
     {
      "t": "canvas",
      "s": 54.92,
      "e": 55.26
     },
     {
      "t": "with",
      "s": 55.26,
      "e": 55.58
     },
     {
      "t": "until",
      "s": 55.58,
      "e": 55.9
     },
     {
      "t": "it",
      "s": 55.9,
      "e": 56.4
     },
     {
      "t": "burst",
      "s": 56.4,
      "e": 56.68
     },
     {
      "t": "right",
      "s": 56.68,
      "e": 57.24
     },
     {
      "t": "on",
      "s": 57.24,
      "e": 57.54
     },
     {
      "t": "out",
      "s": 57.54,
      "e": 57.84
     },
     {
      "t": "the",
      "s": 57.84,
      "e": 58.16
     },
     {
      "t": "till",
      "s": 58.16,
      "e": 58.58
     },
     {
      "t": "heal",
      "s": 58.58,
      "e": 59.04
     },
     {
      "t": "thyself",
      "s": 59.04,
      "e": 59.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 60.38,
    "end": 66.44,
    "text": "be thyself still and let the ego know the state of ill, ideal in ass, ulterior dances of the trail",
    "words": [
     {
      "t": "be",
      "s": 60.38,
      "e": 60.94
     },
     {
      "t": "thyself",
      "s": 60.94,
      "e": 61.44
     },
     {
      "t": "still",
      "s": 61.44,
      "e": 61.76
     },
     {
      "t": "and",
      "s": 61.76,
      "e": 62.1
     },
     {
      "t": "let",
      "s": 62.1,
      "e": 62.22
     },
     {
      "t": "the",
      "s": 62.22,
      "e": 62.36
     },
     {
      "t": "ego",
      "s": 62.36,
      "e": 62.66
     },
     {
      "t": "know",
      "s": 62.66,
      "e": 62.98
     },
     {
      "t": "the",
      "s": 62.98,
      "e": 63.14
     },
     {
      "t": "state",
      "s": 63.14,
      "e": 63.36
     },
     {
      "t": "of",
      "s": 63.36,
      "e": 63.62
     },
     {
      "t": "ill,",
      "s": 63.62,
      "e": 63.9
     },
     {
      "t": "ideal",
      "s": 64.0,
      "e": 64.32
     },
     {
      "t": "in",
      "s": 64.32,
      "e": 64.62
     },
     {
      "t": "ass,",
      "s": 64.62,
      "e": 64.82
     },
     {
      "t": "ulterior",
      "s": 64.84,
      "e": 65.16
     },
     {
      "t": "dances",
      "s": 65.16,
      "e": 65.66
     },
     {
      "t": "of",
      "s": 65.66,
      "e": 65.98
     },
     {
      "t": "the",
      "s": 65.98,
      "e": 66.18
     },
     {
      "t": "trail",
      "s": 66.18,
      "e": 66.44
     }
    ],
    "phrase": 0
   },
   {
    "start": 66.44,
    "end": 74.36,
    "text": "no black zone cause this hell can be scale, primamateria, no succunder, no wonder this originates not from the run -up",
    "words": [
     {
      "t": "no",
      "s": 66.44,
      "e": 66.72
     },
     {
      "t": "black",
      "s": 66.72,
      "e": 66.98
     },
     {
      "t": "zone",
      "s": 66.98,
      "e": 67.34
     },
     {
      "t": "cause",
      "s": 67.34,
      "e": 67.56
     },
     {
      "t": "this",
      "s": 67.56,
      "e": 67.78
     },
     {
      "t": "hell",
      "s": 67.78,
      "e": 67.98
     },
     {
      "t": "can",
      "s": 67.98,
      "e": 68.12
     },
     {
      "t": "be",
      "s": 68.12,
      "e": 68.34
     },
     {
      "t": "scale,",
      "s": 68.34,
      "e": 68.72
     },
     {
      "t": "primamateria,",
      "s": 68.76,
      "e": 70.08
     },
     {
      "t": "no",
      "s": 70.16,
      "e": 70.4
     },
     {
      "t": "succunder,",
      "s": 70.4,
      "e": 71.06
     },
     {
      "t": "no",
      "s": 71.2,
      "e": 71.32
     },
     {
      "t": "wonder",
      "s": 71.32,
      "e": 71.8
     },
     {
      "t": "this",
      "s": 71.8,
      "e": 72.2
     },
     {
      "t": "originates",
      "s": 72.2,
      "e": 73.08
     },
     {
      "t": "not",
      "s": 73.08,
      "e": 73.32
     },
     {
      "t": "from",
      "s": 73.32,
      "e": 73.52
     },
     {
      "t": "the",
      "s": 73.52,
      "e": 73.7
     },
     {
      "t": "run",
      "s": 73.7,
      "e": 74.02
     },
     {
      "t": "-up",
      "s": 74.02,
      "e": 74.36
     }
    ],
    "phrase": 0
   },
   {
    "start": 74.36,
    "end": 79.1,
    "text": "from the cacophonous waves of thunder that bring this consciousness to sundown",
    "words": [
     {
      "t": "from",
      "s": 74.36,
      "e": 74.7
     },
     {
      "t": "the",
      "s": 74.7,
      "e": 74.94
     },
     {
      "t": "cacophonous",
      "s": 74.94,
      "e": 75.72
     },
     {
      "t": "waves",
      "s": 75.72,
      "e": 75.94
     },
     {
      "t": "of",
      "s": 75.94,
      "e": 76.16
     },
     {
      "t": "thunder",
      "s": 76.16,
      "e": 76.6
     },
     {
      "t": "that",
      "s": 76.6,
      "e": 76.94
     },
     {
      "t": "bring",
      "s": 76.94,
      "e": 77.14
     },
     {
      "t": "this",
      "s": 77.14,
      "e": 77.34
     },
     {
      "t": "consciousness",
      "s": 77.34,
      "e": 78.04
     },
     {
      "t": "to",
      "s": 78.04,
      "e": 78.52
     },
     {
      "t": "sundown",
      "s": 78.52,
      "e": 79.1
     }
    ],
    "phrase": 0
   },
   {
    "start": 79.1,
    "end": 85.68,
    "text": "zombie, careful, get on yo wit sweet on the hustle, craving brins like what's your aim?",
    "words": [
     {
      "t": "zombie,",
      "s": 79.1,
      "e": 79.7
     },
     {
      "t": "careful,",
      "s": 79.82,
      "e": 80.3
     },
     {
      "t": "get",
      "s": 80.72,
      "e": 80.98
     },
     {
      "t": "on",
      "s": 80.98,
      "e": 81.36
     },
     {
      "t": "yo",
      "s": 81.36,
      "e": 81.58
     },
     {
      "t": "wit",
      "s": 81.58,
      "e": 81.8
     },
     {
      "t": "sweet",
      "s": 81.8,
      "e": 82.12
     },
     {
      "t": "on",
      "s": 82.12,
      "e": 82.58
     },
     {
      "t": "the",
      "s": 82.58,
      "e": 82.8
     },
     {
      "t": "hustle,",
      "s": 82.8,
      "e": 83.34
     },
     {
      "t": "craving",
      "s": 83.42,
      "e": 83.84
     },
     {
      "t": "brins",
      "s": 83.84,
      "e": 84.32
     },
     {
      "t": "like",
      "s": 84.32,
      "e": 84.58
     },
     {
      "t": "what's",
      "s": 84.58,
      "e": 84.96
     },
     {
      "t": "your",
      "s": 84.96,
      "e": 85.14
     },
     {
      "t": "aim?",
      "s": 85.14,
      "e": 85.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 85.68,
    "end": 90.62,
    "text": "no more jimmy's left for the rustle, no more jimmy's left for the rustle",
    "words": [
     {
      "t": "no",
      "s": 85.68,
      "e": 86.04
     },
     {
      "t": "more",
      "s": 86.04,
      "e": 86.36
     },
     {
      "t": "jimmy's",
      "s": 86.36,
      "e": 86.84
     },
     {
      "t": "left",
      "s": 86.84,
      "e": 87.02
     },
     {
      "t": "for",
      "s": 87.02,
      "e": 87.38
     },
     {
      "t": "the",
      "s": 87.38,
      "e": 87.56
     },
     {
      "t": "rustle,",
      "s": 87.56,
      "e": 88.22
     },
     {
      "t": "no",
      "s": 88.24,
      "e": 88.46
     },
     {
      "t": "more",
      "s": 88.46,
      "e": 88.78
     },
     {
      "t": "jimmy's",
      "s": 88.78,
      "e": 89.22
     },
     {
      "t": "left",
      "s": 89.22,
      "e": 89.42
     },
     {
      "t": "for",
      "s": 89.42,
      "e": 89.78
     },
     {
      "t": "the",
      "s": 89.78,
      "e": 89.94
     },
     {
      "t": "rustle",
      "s": 89.94,
      "e": 90.62
     }
    ],
    "phrase": 0
   },
   {
    "start": 90.62,
    "end": 95.46,
    "text": "they go again with that old tussle man, let it be no more jimmy's left,",
    "words": [
     {
      "t": "they",
      "s": 90.62,
      "e": 90.76
     },
     {
      "t": "go",
      "s": 90.76,
      "e": 91.02
     },
     {
      "t": "again",
      "s": 91.02,
      "e": 91.4
     },
     {
      "t": "with",
      "s": 91.4,
      "e": 91.74
     },
     {
      "t": "that",
      "s": 91.74,
      "e": 92.04
     },
     {
      "t": "old",
      "s": 92.04,
      "e": 92.24
     },
     {
      "t": "tussle",
      "s": 92.24,
      "e": 92.96
     },
     {
      "t": "man,",
      "s": 92.96,
      "e": 93.18
     },
     {
      "t": "let",
      "s": 93.2,
      "e": 93.36
     },
     {
      "t": "it",
      "s": 93.36,
      "e": 93.42
     },
     {
      "t": "be",
      "s": 93.42,
      "e": 93.6
     },
     {
      "t": "no",
      "s": 93.6,
      "e": 93.88
     },
     {
      "t": "more",
      "s": 93.88,
      "e": 94.12
     },
     {
      "t": "jimmy's",
      "s": 94.12,
      "e": 95.26
     },
     {
      "t": "left,",
      "s": 95.26,
      "e": 95.46
     }
    ],
    "phrase": 0
   },
   {
    "start": 95.76,
    "end": 97.84,
    "text": "left, left, left for the rustle",
    "words": [
     {
      "t": "left,",
      "s": 95.76,
      "e": 95.76
     },
     {
      "t": "left,",
      "s": 95.78,
      "e": 96.24
     },
     {
      "t": "left",
      "s": 96.24,
      "e": 96.62
     },
     {
      "t": "for",
      "s": 96.62,
      "e": 96.98
     },
     {
      "t": "the",
      "s": 96.98,
      "e": 97.16
     },
     {
      "t": "rustle",
      "s": 97.16,
      "e": 97.84
     }
    ],
    "phrase": 0
   },
   {
    "start": 97.84,
    "end": 102.32,
    "text": "the ego games, we know fame but hey, there ain't no shame to see your claims stay",
    "words": [
     {
      "t": "the",
      "s": 97.84,
      "e": 98.02
     },
     {
      "t": "ego",
      "s": 98.02,
      "e": 98.3
     },
     {
      "t": "games,",
      "s": 98.3,
      "e": 98.74
     },
     {
      "t": "we",
      "s": 98.84,
      "e": 98.94
     },
     {
      "t": "know",
      "s": 98.94,
      "e": 99.16
     },
     {
      "t": "fame",
      "s": 99.16,
      "e": 99.42
     },
     {
      "t": "but",
      "s": 99.42,
      "e": 99.68
     },
     {
      "t": "hey,",
      "s": 99.68,
      "e": 99.92
     },
     {
      "t": "there",
      "s": 100.04,
      "e": 100.16
     },
     {
      "t": "ain't",
      "s": 100.16,
      "e": 100.38
     },
     {
      "t": "no",
      "s": 100.38,
      "e": 100.58
     },
     {
      "t": "shame",
      "s": 100.58,
      "e": 100.92
     },
     {
      "t": "to",
      "s": 100.92,
      "e": 101.12
     },
     {
      "t": "see",
      "s": 101.12,
      "e": 101.36
     },
     {
      "t": "your",
      "s": 101.36,
      "e": 101.56
     },
     {
      "t": "claims",
      "s": 101.56,
      "e": 101.92
     },
     {
      "t": "stay",
      "s": 101.92,
      "e": 102.32
     }
    ],
    "phrase": 0
   },
   {
    "start": 102.32,
    "end": 106.86,
    "text": "in your lane, another main highway is a lane out to itself of the same any fine day",
    "words": [
     {
      "t": "in",
      "s": 102.32,
      "e": 102.78
     },
     {
      "t": "your",
      "s": 102.78,
      "e": 102.96
     },
     {
      "t": "lane,",
      "s": 102.96,
      "e": 103.3
     },
     {
      "t": "another",
      "s": 103.36,
      "e": 103.6
     },
     {
      "t": "main",
      "s": 103.6,
      "e": 103.9
     },
     {
      "t": "highway",
      "s": 103.9,
      "e": 104.4
     },
     {
      "t": "is",
      "s": 104.4,
      "e": 104.72
     },
     {
      "t": "a",
      "s": 104.72,
      "e": 104.84
     },
     {
      "t": "lane",
      "s": 104.84,
      "e": 104.98
     },
     {
      "t": "out",
      "s": 104.98,
      "e": 105.2
     },
     {
      "t": "to",
      "s": 105.2,
      "e": 105.32
     },
     {
      "t": "itself",
      "s": 105.32,
      "e": 105.58
     },
     {
      "t": "of",
      "s": 105.58,
      "e": 105.72
     },
     {
      "t": "the",
      "s": 105.72,
      "e": 105.8
     },
     {
      "t": "same",
      "s": 105.8,
      "e": 105.96
     },
     {
      "t": "any",
      "s": 105.96,
      "e": 106.16
     },
     {
      "t": "fine",
      "s": 106.16,
      "e": 106.44
     },
     {
      "t": "day",
      "s": 106.44,
      "e": 106.86
     }
    ],
    "phrase": 0
   },
   {
    "start": 106.86,
    "end": 111.76,
    "text": "my brain's been resonating with the recollection and that I'm in the middle of reverberating and projection",
    "words": [
     {
      "t": "my",
      "s": 106.86,
      "e": 107.18
     },
     {
      "t": "brain's",
      "s": 107.18,
      "e": 107.44
     },
     {
      "t": "been",
      "s": 107.44,
      "e": 107.54
     },
     {
      "t": "resonating",
      "s": 107.54,
      "e": 108.2
     },
     {
      "t": "with",
      "s": 108.2,
      "e": 108.5
     },
     {
      "t": "the",
      "s": 108.5,
      "e": 108.62
     },
     {
      "t": "recollection",
      "s": 108.62,
      "e": 109.28
     },
     {
      "t": "and",
      "s": 109.28,
      "e": 109.58
     },
     {
      "t": "that",
      "s": 109.58,
      "e": 109.7
     },
     {
      "t": "I'm",
      "s": 109.7,
      "e": 109.84
     },
     {
      "t": "in",
      "s": 109.84,
      "e": 109.96
     },
     {
      "t": "the",
      "s": 109.96,
      "e": 110.16
     },
     {
      "t": "middle",
      "s": 110.16,
      "e": 110.2
     },
     {
      "t": "of",
      "s": 110.2,
      "e": 110.32
     },
     {
      "t": "reverberating",
      "s": 110.32,
      "e": 111.04
     },
     {
      "t": "and",
      "s": 111.04,
      "e": 111.36
     },
     {
      "t": "projection",
      "s": 111.36,
      "e": 111.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 111.76,
    "end": 117.78,
    "text": "conjecture reckoned and considered in perspective, bi -e -sion wise and when that collective sweep",
    "words": [
     {
      "t": "conjecture",
      "s": 111.76,
      "e": 112.46
     },
     {
      "t": "reckoned",
      "s": 112.46,
      "e": 113.02
     },
     {
      "t": "and",
      "s": 113.02,
      "e": 113.14
     },
     {
      "t": "considered",
      "s": 113.14,
      "e": 113.64
     },
     {
      "t": "in",
      "s": 113.64,
      "e": 113.96
     },
     {
      "t": "perspective,",
      "s": 113.96,
      "e": 114.56
     },
     {
      "t": "bi",
      "s": 114.9,
      "e": 115.16
     },
     {
      "t": "-e",
      "s": 115.16,
      "e": 115.38
     },
     {
      "t": "-sion",
      "s": 115.38,
      "e": 115.54
     },
     {
      "t": "wise",
      "s": 115.54,
      "e": 115.78
     },
     {
      "t": "and",
      "s": 115.78,
      "e": 116.02
     },
     {
      "t": "when",
      "s": 116.02,
      "e": 116.32
     },
     {
      "t": "that",
      "s": 116.32,
      "e": 116.62
     },
     {
      "t": "collective",
      "s": 116.62,
      "e": 117.42
     },
     {
      "t": "sweep",
      "s": 117.42,
      "e": 117.78
     }
    ],
    "phrase": 0
   },
   {
    "start": 117.78,
    "end": 122.04,
    "text": "so watch what the influence injected through by -product, as well as Jewish infected",
    "words": [
     {
      "t": "so",
      "s": 117.78,
      "e": 118.14
     },
     {
      "t": "watch",
      "s": 118.14,
      "e": 118.36
     },
     {
      "t": "what",
      "s": 118.36,
      "e": 118.5
     },
     {
      "t": "the",
      "s": 118.5,
      "e": 118.62
     },
     {
      "t": "influence",
      "s": 118.62,
      "e": 119.0
     },
     {
      "t": "injected",
      "s": 119.0,
      "e": 119.56
     },
     {
      "t": "through",
      "s": 119.56,
      "e": 119.92
     },
     {
      "t": "by",
      "s": 119.92,
      "e": 120.16
     },
     {
      "t": "-product,",
      "s": 120.16,
      "e": 120.46
     },
     {
      "t": "as",
      "s": 120.66,
      "e": 120.74
     },
     {
      "t": "well",
      "s": 120.74,
      "e": 120.96
     },
     {
      "t": "as",
      "s": 120.96,
      "e": 121.16
     },
     {
      "t": "Jewish",
      "s": 121.16,
      "e": 121.42
     },
     {
      "t": "infected",
      "s": 121.42,
      "e": 122.04
     }
    ],
    "phrase": 0
   },
   {
    "start": 122.04,
    "end": 126.74,
    "text": "with the inflammation of an awareness infected, are you really truly not interested?",
    "words": [
     {
      "t": "with",
      "s": 122.04,
      "e": 122.28
     },
     {
      "t": "the",
      "s": 122.28,
      "e": 122.42
     },
     {
      "t": "inflammation",
      "s": 122.42,
      "e": 123.0
     },
     {
      "t": "of",
      "s": 123.0,
      "e": 123.32
     },
     {
      "t": "an",
      "s": 123.32,
      "e": 123.42
     },
     {
      "t": "awareness",
      "s": 123.42,
      "e": 123.88
     },
     {
      "t": "infected,",
      "s": 123.88,
      "e": 124.66
     },
     {
      "t": "are",
      "s": 124.82,
      "e": 124.98
     },
     {
      "t": "you",
      "s": 124.98,
      "e": 125.22
     },
     {
      "t": "really",
      "s": 125.22,
      "e": 125.48
     },
     {
      "t": "truly",
      "s": 125.48,
      "e": 125.8
     },
     {
      "t": "not",
      "s": 125.8,
      "e": 126.18
     },
     {
      "t": "interested?",
      "s": 126.18,
      "e": 126.74
     }
    ],
    "phrase": 0
   },
   {
    "start": 127.24,
    "end": 131.88,
    "text": "the indecision, but I don't need your salvation in pure profession",
    "words": [
     {
      "t": "the",
      "s": 127.24,
      "e": 127.34
     },
     {
      "t": "indecision,",
      "s": 127.34,
      "e": 128.18
     },
     {
      "t": "but",
      "s": 128.62,
      "e": 128.7
     },
     {
      "t": "I",
      "s": 128.7,
      "e": 128.82
     },
     {
      "t": "don't",
      "s": 128.82,
      "e": 129.02
     },
     {
      "t": "need",
      "s": 129.02,
      "e": 129.16
     },
     {
      "t": "your",
      "s": 129.16,
      "e": 129.34
     },
     {
      "t": "salvation",
      "s": 129.34,
      "e": 130.0
     },
     {
      "t": "in",
      "s": 130.0,
      "e": 130.64
     },
     {
      "t": "pure",
      "s": 130.64,
      "e": 131.02
     },
     {
      "t": "profession",
      "s": 131.02,
      "e": 131.88
     }
    ],
    "phrase": 0
   },
   {
    "start": 131.88,
    "end": 139.52,
    "text": "I proceed to always win I ride them in the wave, take all the neutral in the day",
    "words": [
     {
      "t": "I",
      "s": 131.88,
      "e": 132.4
     },
     {
      "t": "proceed",
      "s": 132.4,
      "e": 132.84
     },
     {
      "t": "to",
      "s": 132.84,
      "e": 133.24
     },
     {
      "t": "always",
      "s": 133.24,
      "e": 134.18
     },
     {
      "t": "win",
      "s": 134.18,
      "e": 135.42
     },
     {
      "t": "I",
      "s": 135.42,
      "e": 136.12
     },
     {
      "t": "ride",
      "s": 136.12,
      "e": 136.44
     },
     {
      "t": "them",
      "s": 136.44,
      "e": 136.82
     },
     {
      "t": "in",
      "s": 136.82,
      "e": 136.98
     },
     {
      "t": "the",
      "s": 136.98,
      "e": 137.18
     },
     {
      "t": "wave,",
      "s": 137.18,
      "e": 137.42
     },
     {
      "t": "take",
      "s": 137.62,
      "e": 137.82
     },
     {
      "t": "all",
      "s": 137.82,
      "e": 138.22
     },
     {
      "t": "the",
      "s": 138.22,
      "e": 138.36
     },
     {
      "t": "neutral",
      "s": 138.36,
      "e": 138.74
     },
     {
      "t": "in",
      "s": 138.74,
      "e": 139.02
     },
     {
      "t": "the",
      "s": 139.02,
      "e": 139.16
     },
     {
      "t": "day",
      "s": 139.16,
      "e": 139.52
     }
    ],
    "phrase": 0
   },
   {
    "start": 139.52,
    "end": 141.82,
    "text": "may all who see the path find their way",
    "words": [
     {
      "t": "may",
      "s": 139.52,
      "e": 139.84
     },
     {
      "t": "all",
      "s": 139.84,
      "e": 140.14
     },
     {
      "t": "who",
      "s": 140.14,
      "e": 140.34
     },
     {
      "t": "see",
      "s": 140.34,
      "e": 140.52
     },
     {
      "t": "the",
      "s": 140.52,
      "e": 140.74
     },
     {
      "t": "path",
      "s": 140.74,
      "e": 141.02
     },
     {
      "t": "find",
      "s": 141.02,
      "e": 141.4
     },
     {
      "t": "their",
      "s": 141.4,
      "e": 141.58
     },
     {
      "t": "way",
      "s": 141.58,
      "e": 141.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 141.82,
    "end": 144.3,
    "text": "may all who see the path find their way",
    "words": [
     {
      "t": "may",
      "s": 141.82,
      "e": 142.24
     },
     {
      "t": "all",
      "s": 142.24,
      "e": 142.52
     },
     {
      "t": "who",
      "s": 142.52,
      "e": 142.76
     },
     {
      "t": "see",
      "s": 142.76,
      "e": 142.92
     },
     {
      "t": "the",
      "s": 142.92,
      "e": 143.12
     },
     {
      "t": "path",
      "s": 143.12,
      "e": 143.42
     },
     {
      "t": "find",
      "s": 143.42,
      "e": 143.78
     },
     {
      "t": "their",
      "s": 143.78,
      "e": 143.96
     },
     {
      "t": "way",
      "s": 143.96,
      "e": 144.3
     }
    ],
    "phrase": 0
   },
   {
    "start": 149.7,
    "end": 155.22,
    "text": "this breed has zombie shuffle get on your wit, sway on the hustle",
    "words": [
     {
      "t": "this",
      "s": 149.7,
      "e": 150.3
     },
     {
      "t": "breed",
      "s": 150.3,
      "e": 150.9
     },
     {
      "t": "has",
      "s": 150.9,
      "e": 151.18
     },
     {
      "t": "zombie",
      "s": 151.18,
      "e": 151.66
     },
     {
      "t": "shuffle",
      "s": 151.66,
      "e": 152.3
     },
     {
      "t": "get",
      "s": 152.3,
      "e": 152.94
     },
     {
      "t": "on",
      "s": 152.94,
      "e": 153.32
     },
     {
      "t": "your",
      "s": 153.32,
      "e": 153.54
     },
     {
      "t": "wit,",
      "s": 153.54,
      "e": 153.8
     },
     {
      "t": "sway",
      "s": 153.88,
      "e": 154.08
     },
     {
      "t": "on",
      "s": 154.08,
      "e": 154.56
     },
     {
      "t": "the",
      "s": 154.56,
      "e": 154.78
     },
     {
      "t": "hustle",
      "s": 154.78,
      "e": 155.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 155.22,
    "end": 157.7,
    "text": "brave and brains like what's your games",
    "words": [
     {
      "t": "brave",
      "s": 155.22,
      "e": 155.66
     },
     {
      "t": "and",
      "s": 155.66,
      "e": 155.98
     },
     {
      "t": "brains",
      "s": 155.98,
      "e": 156.22
     },
     {
      "t": "like",
      "s": 156.22,
      "e": 156.56
     },
     {
      "t": "what's",
      "s": 156.56,
      "e": 157.0
     },
     {
      "t": "your",
      "s": 157.0,
      "e": 157.14
     },
     {
      "t": "games",
      "s": 157.14,
      "e": 157.7
     }
    ],
    "phrase": 1
   },
   {
    "start": 157.7,
    "end": 160.22,
    "text": "no more jimmy's left for the rustle",
    "words": [
     {
      "t": "no",
      "s": 157.7,
      "e": 158.02
     },
     {
      "t": "more",
      "s": 158.02,
      "e": 158.32
     },
     {
      "t": "jimmy's",
      "s": 158.32,
      "e": 158.84
     },
     {
      "t": "left",
      "s": 158.84,
      "e": 159.02
     },
     {
      "t": "for",
      "s": 159.02,
      "e": 159.38
     },
     {
      "t": "the",
      "s": 159.38,
      "e": 159.56
     },
     {
      "t": "rustle",
      "s": 159.56,
      "e": 160.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 160.22,
    "end": 162.54,
    "text": "no more jimmy's left for the rustle",
    "words": [
     {
      "t": "no",
      "s": 160.22,
      "e": 160.54
     },
     {
      "t": "more",
      "s": 160.54,
      "e": 160.72
     },
     {
      "t": "jimmy's",
      "s": 160.72,
      "e": 161.22
     },
     {
      "t": "left",
      "s": 161.22,
      "e": 161.42
     },
     {
      "t": "for",
      "s": 161.42,
      "e": 161.74
     },
     {
      "t": "the",
      "s": 161.74,
      "e": 161.94
     },
     {
      "t": "rustle",
      "s": 161.94,
      "e": 162.54
     }
    ],
    "phrase": 1
   },
   {
    "start": 162.54,
    "end": 165.2,
    "text": "here we go again with that old tussle man",
    "words": [
     {
      "t": "here",
      "s": 162.54,
      "e": 162.72
     },
     {
      "t": "we",
      "s": 162.72,
      "e": 162.84
     },
     {
      "t": "go",
      "s": 162.84,
      "e": 163.02
     },
     {
      "t": "again",
      "s": 163.02,
      "e": 163.44
     },
     {
      "t": "with",
      "s": 163.44,
      "e": 163.76
     },
     {
      "t": "that",
      "s": 163.76,
      "e": 164.02
     },
     {
      "t": "old",
      "s": 164.02,
      "e": 164.22
     },
     {
      "t": "tussle",
      "s": 164.22,
      "e": 164.94
     },
     {
      "t": "man",
      "s": 164.94,
      "e": 165.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 165.2,
    "end": 169.39,
    "text": "no more jimmy's left, for the rustle",
    "words": [
     {
      "t": "no",
      "s": 165.2,
      "e": 165.8
     },
     {
      "t": "more",
      "s": 165.8,
      "e": 166.7
     },
     {
      "t": "jimmy's",
      "s": 166.7,
      "e": 167.26
     },
     {
      "t": "left,",
      "s": 167.26,
      "e": 167.42
     },
     {
      "t": "for",
      "s": 167.48,
      "e": 168.54
     },
     {
      "t": "the",
      "s": 168.54,
      "e": 169.12
     },
     {
      "t": "rustle",
      "s": 169.12,
      "e": 169.39
     }
    ],
    "phrase": 1
   },
   {
    "start": 169.74,
    "end": 173.12,
    "text": "I ride them in the wave, take all the neutral in the day",
    "words": [
     {
      "t": "I",
      "s": 169.74,
      "e": 169.84
     },
     {
      "t": "ride",
      "s": 169.84,
      "e": 170.04
     },
     {
      "t": "them",
      "s": 170.04,
      "e": 170.36
     },
     {
      "t": "in",
      "s": 170.36,
      "e": 170.58
     },
     {
      "t": "the",
      "s": 170.58,
      "e": 170.8
     },
     {
      "t": "wave,",
      "s": 170.8,
      "e": 170.98
     },
     {
      "t": "take",
      "s": 171.18,
      "e": 171.38
     },
     {
      "t": "all",
      "s": 171.38,
      "e": 171.8
     },
     {
      "t": "the",
      "s": 171.8,
      "e": 171.9
     },
     {
      "t": "neutral",
      "s": 171.9,
      "e": 172.24
     },
     {
      "t": "in",
      "s": 172.24,
      "e": 172.62
     },
     {
      "t": "the",
      "s": 172.62,
      "e": 172.74
     },
     {
      "t": "day",
      "s": 172.74,
      "e": 173.12
     }
    ],
    "phrase": 1
   },
   {
    "start": 173.12,
    "end": 175.52,
    "text": "may all who see the path find their way",
    "words": [
     {
      "t": "may",
      "s": 173.12,
      "e": 173.44
     },
     {
      "t": "all",
      "s": 173.44,
      "e": 173.74
     },
     {
      "t": "who",
      "s": 173.74,
      "e": 173.96
     },
     {
      "t": "see",
      "s": 173.96,
      "e": 174.12
     },
     {
      "t": "the",
      "s": 174.12,
      "e": 174.34
     },
     {
      "t": "path",
      "s": 174.34,
      "e": 174.6
     },
     {
      "t": "find",
      "s": 174.6,
      "e": 175.02
     },
     {
      "t": "their",
      "s": 175.02,
      "e": 175.18
     },
     {
      "t": "way",
      "s": 175.18,
      "e": 175.52
     }
    ],
    "phrase": 1
   },
   {
    "start": 177.62,
    "end": 182.52,
    "text": "may all who see the h -e -e -s -p -i -r -ou - dressing",
    "words": [
     {
      "t": "may",
      "s": 177.62,
      "e": 178.16
     },
     {
      "t": "all",
      "s": 178.16,
      "e": 178.56
     },
     {
      "t": "who",
      "s": 178.56,
      "e": 178.84
     },
     {
      "t": "see",
      "s": 178.84,
      "e": 178.96
     },
     {
      "t": "the",
      "s": 178.96,
      "e": 179.22
     },
     {
      "t": "h",
      "s": 179.22,
      "e": 179.42
     },
     {
      "t": "-e",
      "s": 179.42,
      "e": 179.68
     },
     {
      "t": "-e",
      "s": 179.68,
      "e": 179.68
     },
     {
      "t": "-s",
      "s": 179.68,
      "e": 179.96
     },
     {
      "t": "-p",
      "s": 179.96,
      "e": 180.22
     },
     {
      "t": "-i",
      "s": 180.22,
      "e": 180.42
     },
     {
      "t": "-r",
      "s": 180.42,
      "e": 181.04
     },
     {
      "t": "-ou",
      "s": 181.04,
      "e": 181.34
     },
     {
      "t": "-",
      "s": 181.34,
      "e": 181.6
     },
     {
      "t": "dressing",
      "s": 181.6,
      "e": 182.52
     }
    ],
    "phrase": 2
   },
   {
    "start": 183.52,
    "end": 187.52,
    "text": "I ride them in the wave, take all the neutral in the day",
    "words": [
     {
      "t": "I",
      "s": 183.52,
      "e": 184.06
     },
     {
      "t": "ride",
      "s": 184.06,
      "e": 184.42
     },
     {
      "t": "them",
      "s": 184.42,
      "e": 184.76
     },
     {
      "t": "in",
      "s": 184.76,
      "e": 185.0
     },
     {
      "t": "the",
      "s": 185.0,
      "e": 185.18
     },
     {
      "t": "wave,",
      "s": 185.18,
      "e": 185.4
     },
     {
      "t": "take",
      "s": 185.66,
      "e": 185.76
     },
     {
      "t": "all",
      "s": 185.76,
      "e": 186.2
     },
     {
      "t": "the",
      "s": 186.2,
      "e": 186.3
     },
     {
      "t": "neutral",
      "s": 186.3,
      "e": 186.68
     },
     {
      "t": "in",
      "s": 186.68,
      "e": 187.04
     },
     {
      "t": "the",
      "s": 187.04,
      "e": 187.18
     },
     {
      "t": "day",
      "s": 187.18,
      "e": 187.52
     }
    ],
    "phrase": 2
   },
   {
    "start": 187.52,
    "end": 189.9,
    "text": "may all who see the path find their way",
    "words": [
     {
      "t": "may",
      "s": 187.52,
      "e": 187.84
     },
     {
      "t": "all",
      "s": 187.84,
      "e": 188.14
     },
     {
      "t": "who",
      "s": 188.14,
      "e": 188.36
     },
     {
      "t": "see",
      "s": 188.36,
      "e": 188.54
     },
     {
      "t": "the",
      "s": 188.54,
      "e": 188.78
     },
     {
      "t": "path",
      "s": 188.78,
      "e": 189.08
     },
     {
      "t": "find",
      "s": 189.08,
      "e": 189.4
     },
     {
      "t": "their",
      "s": 189.4,
      "e": 189.58
     },
     {
      "t": "way",
      "s": 189.58,
      "e": 189.9
     }
    ],
    "phrase": 2
   },
   {
    "start": 280.18,
    "end": 282.6,
    "text": "Craving brings like what's your aims?",
    "words": [
     {
      "t": "Craving",
      "s": 280.18,
      "e": 280.78
     },
     {
      "t": "brings",
      "s": 280.78,
      "e": 281.14
     },
     {
      "t": "like",
      "s": 281.14,
      "e": 281.5
     },
     {
      "t": "what's",
      "s": 281.5,
      "e": 281.96
     },
     {
      "t": "your",
      "s": 281.96,
      "e": 282.1
     },
     {
      "t": "aims?",
      "s": 282.1,
      "e": 282.6
     }
    ],
    "phrase": 3
   },
   {
    "start": 282.78,
    "end": 285.02,
    "text": "No more jimmies left for the Russell",
    "words": [
     {
      "t": "No",
      "s": 282.78,
      "e": 282.98
     },
     {
      "t": "more",
      "s": 282.98,
      "e": 283.28
     },
     {
      "t": "jimmies",
      "s": 283.28,
      "e": 283.68
     },
     {
      "t": "left",
      "s": 283.68,
      "e": 283.96
     },
     {
      "t": "for",
      "s": 283.96,
      "e": 284.32
     },
     {
      "t": "the",
      "s": 284.32,
      "e": 284.56
     },
     {
      "t": "Russell",
      "s": 284.56,
      "e": 285.02
     }
    ],
    "phrase": 3
   },
   {
    "start": 285.02,
    "end": 287.44,
    "text": "Little no more jimmies left for the Russell",
    "words": [
     {
      "t": "Little",
      "s": 285.02,
      "e": 285.34
     },
     {
      "t": "no",
      "s": 285.34,
      "e": 285.56
     },
     {
      "t": "more",
      "s": 285.56,
      "e": 285.76
     },
     {
      "t": "jimmies",
      "s": 285.76,
      "e": 286.12
     },
     {
      "t": "left",
      "s": 286.12,
      "e": 286.4
     },
     {
      "t": "for",
      "s": 286.4,
      "e": 286.68
     },
     {
      "t": "the",
      "s": 286.68,
      "e": 286.92
     },
     {
      "t": "Russell",
      "s": 286.92,
      "e": 287.44
     }
    ],
    "phrase": 3
   },
   {
    "start": 287.44,
    "end": 290.22,
    "text": "We go again with that old tussle man",
    "words": [
     {
      "t": "We",
      "s": 287.44,
      "e": 287.82
     },
     {
      "t": "go",
      "s": 287.82,
      "e": 287.98
     },
     {
      "t": "again",
      "s": 287.98,
      "e": 288.5
     },
     {
      "t": "with",
      "s": 288.5,
      "e": 288.76
     },
     {
      "t": "that",
      "s": 288.76,
      "e": 289.08
     },
     {
      "t": "old",
      "s": 289.08,
      "e": 289.28
     },
     {
      "t": "tussle",
      "s": 289.28,
      "e": 289.96
     },
     {
      "t": "man",
      "s": 289.96,
      "e": 290.22
     }
    ],
    "phrase": 3
   },
   {
    "start": 290.22,
    "end": 292.5,
    "text": "No more, no more jimmies left",
    "words": [
     {
      "t": "No",
      "s": 290.22,
      "e": 290.88
     },
     {
      "t": "more,",
      "s": 290.88,
      "e": 291.16
     },
     {
      "t": "no",
      "s": 291.16,
      "e": 291.46
     },
     {
      "t": "more",
      "s": 291.46,
      "e": 291.72
     },
     {
      "t": "jimmies",
      "s": 291.72,
      "e": 292.24
     },
     {
      "t": "left",
      "s": 292.24,
      "e": 292.5
     }
    ],
    "phrase": 3
   },
   {
    "start": 292.5,
    "end": 294.64,
    "text": "Left, left, left for the Russell",
    "words": [
     {
      "t": "Left,",
      "s": 292.5,
      "e": 292.86
     },
     {
      "t": "left,",
      "s": 292.86,
      "e": 293.36
     },
     {
      "t": "left",
      "s": 293.36,
      "e": 293.7
     },
     {
      "t": "for",
      "s": 293.7,
      "e": 294.02
     },
     {
      "t": "the",
      "s": 294.02,
      "e": 294.22
     },
     {
      "t": "Russell",
      "s": 294.22,
      "e": 294.64
     }
    ],
    "phrase": 3
   },
   {
    "start": 294.64,
    "end": 297.98,
    "text": "I ride that middle wave, chaotic neutral any day",
    "words": [
     {
      "t": "I",
      "s": 294.64,
      "e": 294.96
     },
     {
      "t": "ride",
      "s": 294.96,
      "e": 295.14
     },
     {
      "t": "that",
      "s": 295.14,
      "e": 295.42
     },
     {
      "t": "middle",
      "s": 295.42,
      "e": 295.76
     },
     {
      "t": "wave,",
      "s": 295.76,
      "e": 296.1
     },
     {
      "t": "chaotic",
      "s": 296.12,
      "e": 296.66
     },
     {
      "t": "neutral",
      "s": 296.66,
      "e": 297.2
     },
     {
      "t": "any",
      "s": 297.2,
      "e": 297.56
     },
     {
      "t": "day",
      "s": 297.56,
      "e": 297.98
     }
    ],
    "phrase": 3
   },
   {
    "start": 297.98,
    "end": 300.66,
    "text": "May all who seek the path find their way",
    "words": [
     {
      "t": "May",
      "s": 297.98,
      "e": 298.56
     },
     {
      "t": "all",
      "s": 298.56,
      "e": 298.84
     },
     {
      "t": "who",
      "s": 298.84,
      "e": 299.1
     },
     {
      "t": "seek",
      "s": 299.1,
      "e": 299.28
     },
     {
      "t": "the",
      "s": 299.28,
      "e": 299.52
     },
     {
      "t": "path",
      "s": 299.52,
      "e": 299.76
     },
     {
      "t": "find",
      "s": 299.76,
      "e": 300.18
     },
     {
      "t": "their",
      "s": 300.18,
      "e": 300.34
     },
     {
      "t": "way",
      "s": 300.34,
      "e": 300.66
     }
    ],
    "phrase": 3
   },
   {
    "start": 300.66,
    "end": 303.04,
    "text": "May all who seek the path find their way",
    "words": [
     {
      "t": "May",
      "s": 300.66,
      "e": 301.02
     },
     {
      "t": "all",
      "s": 301.02,
      "e": 301.22
     },
     {
      "t": "who",
      "s": 301.22,
      "e": 301.48
     },
     {
      "t": "seek",
      "s": 301.48,
      "e": 301.7
     },
     {
      "t": "the",
      "s": 301.7,
      "e": 301.92
     },
     {
      "t": "path",
      "s": 301.92,
      "e": 302.2
     },
     {
      "t": "find",
      "s": 302.2,
      "e": 302.58
     },
     {
      "t": "their",
      "s": 302.58,
      "e": 302.78
     },
     {
      "t": "way",
      "s": 302.78,
      "e": 303.04
     }
    ],
    "phrase": 3
   },
   {
    "start": 303.04,
    "end": 307.72,
    "text": "May all who seek the ass find what to say",
    "words": [
     {
      "t": "May",
      "s": 303.04,
      "e": 303.42
     },
     {
      "t": "all",
      "s": 303.42,
      "e": 303.7
     },
     {
      "t": "who",
      "s": 303.7,
      "e": 303.96
     },
     {
      "t": "seek",
      "s": 303.96,
      "e": 304.12
     },
     {
      "t": "the",
      "s": 304.12,
      "e": 304.36
     },
     {
      "t": "ass",
      "s": 304.36,
      "e": 304.66
     },
     {
      "t": "find",
      "s": 304.66,
      "e": 305.6
     },
     {
      "t": "what",
      "s": 305.6,
      "e": 306.38
     },
     {
      "t": "to",
      "s": 306.38,
      "e": 307.26
     },
     {
      "t": "say",
      "s": 307.26,
      "e": 307.72
     }
    ],
    "phrase": 3
   },
   {
    "start": 307.72,
    "end": 312.58,
    "text": "I ride that middle wave, chaotic neutral any day",
    "words": [
     {
      "t": "I",
      "s": 307.72,
      "e": 308.64
     },
     {
      "t": "ride",
      "s": 308.64,
      "e": 309.7
     },
     {
      "t": "that",
      "s": 309.7,
      "e": 310.06
     },
     {
      "t": "middle",
      "s": 310.06,
      "e": 310.36
     },
     {
      "t": "wave,",
      "s": 310.36,
      "e": 310.74
     },
     {
      "t": "chaotic",
      "s": 310.74,
      "e": 311.28
     },
     {
      "t": "neutral",
      "s": 311.28,
      "e": 311.84
     },
     {
      "t": "any",
      "s": 311.84,
      "e": 312.18
     },
     {
      "t": "day",
      "s": 312.18,
      "e": 312.58
     }
    ],
    "phrase": 3
   },
   {
    "start": 312.58,
    "end": 315.28,
    "text": "May all who seek the path find their way",
    "words": [
     {
      "t": "May",
      "s": 312.58,
      "e": 313.16
     },
     {
      "t": "all",
      "s": 313.16,
      "e": 313.44
     },
     {
      "t": "who",
      "s": 313.44,
      "e": 313.66
     },
     {
      "t": "seek",
      "s": 313.66,
      "e": 313.86
     },
     {
      "t": "the",
      "s": 313.86,
      "e": 314.08
     },
     {
      "t": "path",
      "s": 314.08,
      "e": 314.32
     },
     {
      "t": "find",
      "s": 314.32,
      "e": 314.78
     },
     {
      "t": "their",
      "s": 314.78,
      "e": 314.92
     },
     {
      "t": "way",
      "s": 314.92,
      "e": 315.28
     }
    ],
    "phrase": 3
   },
   {
    "start": 315.28,
    "end": 317.68,
    "text": "May all who seek the path find their way",
    "words": [
     {
      "t": "May",
      "s": 315.28,
      "e": 315.56
     },
     {
      "t": "all",
      "s": 315.56,
      "e": 315.84
     },
     {
      "t": "who",
      "s": 315.84,
      "e": 316.08
     },
     {
      "t": "seek",
      "s": 316.08,
      "e": 316.26
     },
     {
      "t": "the",
      "s": 316.26,
      "e": 316.5
     },
     {
      "t": "path",
      "s": 316.5,
      "e": 316.78
     },
     {
      "t": "find",
      "s": 316.78,
      "e": 317.14
     },
     {
      "t": "their",
      "s": 317.14,
      "e": 317.36
     },
     {
      "t": "way",
      "s": 317.36,
      "e": 317.68
     }
    ],
    "phrase": 3
   },
   {
    "start": 320.36,
    "end": 322.32,
    "text": "What to say?",
    "words": [
     {
      "t": "What",
      "s": 320.36,
      "e": 321.08
     },
     {
      "t": "to",
      "s": 321.08,
      "e": 321.8
     },
     {
      "t": "say?",
      "s": 321.8,
      "e": 322.32
     }
    ],
    "phrase": 4
   },
   {
    "start": 324.44,
    "end": 327.36,
    "text": "Who seek the path find their way",
    "words": [
     {
      "t": "Who",
      "s": 324.44,
      "e": 325.16
     },
     {
      "t": "seek",
      "s": 325.16,
      "e": 325.4
     },
     {
      "t": "the",
      "s": 325.4,
      "e": 325.8
     },
     {
      "t": "path",
      "s": 325.8,
      "e": 326.08
     },
     {
      "t": "find",
      "s": 326.08,
      "e": 326.9
     },
     {
      "t": "their",
      "s": 326.9,
      "e": 327.06
     },
     {
      "t": "way",
      "s": 327.06,
      "e": 327.36
     }
    ],
    "phrase": 5
   },
   {
    "start": 327.36,
    "end": 333.22,
    "text": "Who seek the path find their way",
    "words": [
     {
      "t": "Who",
      "s": 327.36,
      "e": 328.48
     },
     {
      "t": "seek",
      "s": 328.48,
      "e": 330.2
     },
     {
      "t": "the",
      "s": 330.2,
      "e": 330.72
     },
     {
      "t": "path",
      "s": 330.72,
      "e": 330.98
     },
     {
      "t": "find",
      "s": 330.98,
      "e": 331.7
     },
     {
      "t": "their",
      "s": 331.7,
      "e": 331.92
     },
     {
      "t": "way",
      "s": 331.92,
      "e": 333.22
     }
    ],
    "phrase": 5
   },
   {
    "start": 333.22,
    "end": 338.44,
    "text": "Let's be that zombie shuffle Get on your wits, we on the hustle",
    "words": [
     {
      "t": "Let's",
      "s": 333.22,
      "e": 333.84
     },
     {
      "t": "be",
      "s": 333.84,
      "e": 334.02
     },
     {
      "t": "that",
      "s": 334.02,
      "e": 334.32
     },
     {
      "t": "zombie",
      "s": 334.32,
      "e": 334.84
     },
     {
      "t": "shuffle",
      "s": 334.84,
      "e": 335.5
     },
     {
      "t": "Get",
      "s": 335.5,
      "e": 336.16
     },
     {
      "t": "on",
      "s": 336.16,
      "e": 336.58
     },
     {
      "t": "your",
      "s": 336.58,
      "e": 336.78
     },
     {
      "t": "wits,",
      "s": 336.78,
      "e": 337.12
     },
     {
      "t": "we",
      "s": 337.26,
      "e": 337.42
     },
     {
      "t": "on",
      "s": 337.42,
      "e": 337.74
     },
     {
      "t": "the",
      "s": 337.74,
      "e": 338.0
     },
     {
      "t": "hustle",
      "s": 338.0,
      "e": 338.44
     }
    ],
    "phrase": 5
   },
   {
    "start": 338.44,
    "end": 340.84,
    "text": "Craving brains like rush your aims",
    "words": [
     {
      "t": "Craving",
      "s": 338.44,
      "e": 339.1
     },
     {
      "t": "brains",
      "s": 339.1,
      "e": 339.5
     },
     {
      "t": "like",
      "s": 339.5,
      "e": 339.84
     },
     {
      "t": "rush",
      "s": 339.84,
      "e": 340.16
     },
     {
      "t": "your",
      "s": 340.16,
      "e": 340.44
     },
     {
      "t": "aims",
      "s": 340.44,
      "e": 340.84
     }
    ],
    "phrase": 5
   },
   {
    "start": 340.84,
    "end": 343.34,
    "text": "No more jimmies left for the Russell",
    "words": [
     {
      "t": "No",
      "s": 340.84,
      "e": 341.3
     },
     {
      "t": "more",
      "s": 341.3,
      "e": 341.68
     },
     {
      "t": "jimmies",
      "s": 341.68,
      "e": 342.04
     },
     {
      "t": "left",
      "s": 342.04,
      "e": 342.32
     },
     {
      "t": "for",
      "s": 342.32,
      "e": 342.66
     },
     {
      "t": "the",
      "s": 342.66,
      "e": 342.88
     },
     {
      "t": "Russell",
      "s": 342.88,
      "e": 343.34
     }
    ],
    "phrase": 5
   },
   {
    "start": 343.34,
    "end": 345.9,
    "text": "No more jimmies left for the Russell",
    "words": [
     {
      "t": "No",
      "s": 343.34,
      "e": 343.66
     },
     {
      "t": "more",
      "s": 343.66,
      "e": 344.08
     },
     {
      "t": "jimmies",
      "s": 344.08,
      "e": 344.46
     },
     {
      "t": "left",
      "s": 344.46,
      "e": 344.74
     },
     {
      "t": "for",
      "s": 344.74,
      "e": 345.08
     },
     {
      "t": "the",
      "s": 345.08,
      "e": 345.26
     },
     {
      "t": "Russell",
      "s": 345.26,
      "e": 345.9
     }
    ],
    "phrase": 5
   },
   {
    "start": 345.9,
    "end": 348.42,
    "text": "Here we go again with that old dozen man",
    "words": [
     {
      "t": "Here",
      "s": 345.9,
      "e": 346.1
     },
     {
      "t": "we",
      "s": 346.1,
      "e": 346.2
     },
     {
      "t": "go",
      "s": 346.2,
      "e": 346.32
     },
     {
      "t": "again",
      "s": 346.32,
      "e": 346.58
     },
     {
      "t": "with",
      "s": 346.58,
      "e": 346.94
     },
     {
      "t": "that",
      "s": 346.94,
      "e": 347.16
     },
     {
      "t": "old",
      "s": 347.16,
      "e": 347.58
     },
     {
      "t": "dozen",
      "s": 347.58,
      "e": 348.06
     },
     {
      "t": "man",
      "s": 348.06,
      "e": 348.42
     }
    ],
    "phrase": 5
   },
   {
    "start": 348.42,
    "end": 353.2,
    "text": "No more jimmies left, left, left, left for the Russell",
    "words": [
     {
      "t": "No",
      "s": 348.42,
      "e": 348.74
     },
     {
      "t": "more",
      "s": 348.74,
      "e": 349.3
     },
     {
      "t": "jimmies",
      "s": 349.3,
      "e": 350.56
     },
     {
      "t": "left,",
      "s": 350.56,
      "e": 350.86
     },
     {
      "t": "left,",
      "s": 351.1,
      "e": 351.28
     },
     {
      "t": "left,",
      "s": 351.3,
      "e": 351.8
     },
     {
      "t": "left",
      "s": 351.82,
      "e": 352.04
     },
     {
      "t": "for",
      "s": 352.04,
      "e": 352.42
     },
     {
      "t": "the",
      "s": 352.42,
      "e": 352.64
     },
     {
      "t": "Russell",
      "s": 352.64,
      "e": 353.2
     }
    ],
    "phrase": 5
   },
   {
    "start": 353.2,
    "end": 355.5,
    "text": "Here we go again with that old spigot",
    "words": [
     {
      "t": "Here",
      "s": 353.2,
      "e": 353.4
     },
     {
      "t": "we",
      "s": 353.4,
      "e": 353.52
     },
     {
      "t": "go",
      "s": 353.52,
      "e": 353.64
     },
     {
      "t": "again",
      "s": 353.64,
      "e": 354.02
     },
     {
      "t": "with",
      "s": 354.02,
      "e": 354.28
     },
     {
      "t": "that",
      "s": 354.28,
      "e": 354.5
     },
     {
      "t": "old",
      "s": 354.5,
      "e": 354.72
     },
     {
      "t": "spigot",
      "s": 354.72,
      "e": 355.5
     }
    ],
    "phrase": 5
   },
   {
    "start": 355.5,
    "end": 360.18,
    "text": "Steam of consciousness, autistic pivot Till I can force it, don't let make a divot",
    "words": [
     {
      "t": "Steam",
      "s": 355.5,
      "e": 355.86
     },
     {
      "t": "of",
      "s": 355.86,
      "e": 356.1
     },
     {
      "t": "consciousness,",
      "s": 356.1,
      "e": 356.54
     },
     {
      "t": "autistic",
      "s": 356.76,
      "e": 357.2
     },
     {
      "t": "pivot",
      "s": 357.2,
      "e": 357.64
     },
     {
      "t": "Till",
      "s": 357.64,
      "e": 358.14
     },
     {
      "t": "I",
      "s": 358.14,
      "e": 358.32
     },
     {
      "t": "can",
      "s": 358.32,
      "e": 358.48
     },
     {
      "t": "force",
      "s": 358.48,
      "e": 358.76
     },
     {
      "t": "it,",
      "s": 358.76,
      "e": 358.96
     },
     {
      "t": "don't",
      "s": 359.02,
      "e": 359.2
     },
     {
      "t": "let",
      "s": 359.2,
      "e": 359.32
     },
     {
      "t": "make",
      "s": 359.32,
      "e": 359.6
     },
     {
      "t": "a",
      "s": 359.6,
      "e": 359.78
     },
     {
      "t": "divot",
      "s": 359.78,
      "e": 360.18
     }
    ],
    "phrase": 5
   },
   {
    "start": 360.18,
    "end": 362.8,
    "text": "In your soul, let mine do not forget it",
    "words": [
     {
      "t": "In",
      "s": 360.18,
      "e": 360.38
     },
     {
      "t": "your",
      "s": 360.38,
      "e": 360.52
     },
     {
      "t": "soul,",
      "s": 360.52,
      "e": 360.84
     },
     {
      "t": "let",
      "s": 360.86,
      "e": 361.14
     },
     {
      "t": "mine",
      "s": 361.14,
      "e": 361.46
     },
     {
      "t": "do",
      "s": 361.46,
      "e": 361.72
     },
     {
      "t": "not",
      "s": 361.72,
      "e": 362.0
     },
     {
      "t": "forget",
      "s": 362.0,
      "e": 362.52
     },
     {
      "t": "it",
      "s": 362.52,
      "e": 362.8
     }
    ],
    "phrase": 5
   },
   {
    "start": 362.8,
    "end": 365.16,
    "text": "Get it quick, forget it anyway",
    "words": [
     {
      "t": "Get",
      "s": 362.8,
      "e": 363.22
     },
     {
      "t": "it",
      "s": 363.22,
      "e": 363.4
     },
     {
      "t": "quick,",
      "s": 363.4,
      "e": 363.78
     },
     {
      "t": "forget",
      "s": 363.88,
      "e": 364.3
     },
     {
      "t": "it",
      "s": 364.3,
      "e": 364.64
     },
     {
      "t": "anyway",
      "s": 364.64,
      "e": 365.16
     }
    ],
    "phrase": 5
   },
   {
    "start": 365.16,
    "end": 368.16,
    "text": "Hey, maybe it ain't worth the space in your brain",
    "words": [
     {
      "t": "Hey,",
      "s": 365.16,
      "e": 365.74
     },
     {
      "t": "maybe",
      "s": 366.04,
      "e": 366.24
     },
     {
      "t": "it",
      "s": 366.24,
      "e": 366.44
     },
     {
      "t": "ain't",
      "s": 366.44,
      "e": 366.64
     },
     {
      "t": "worth",
      "s": 366.64,
      "e": 366.82
     },
     {
      "t": "the",
      "s": 366.82,
      "e": 367.0
     },
     {
      "t": "space",
      "s": 367.0,
      "e": 367.22
     },
     {
      "t": "in",
      "s": 367.22,
      "e": 367.5
     },
     {
      "t": "your",
      "s": 367.5,
      "e": 367.68
     },
     {
      "t": "brain",
      "s": 367.68,
      "e": 368.16
     }
    ],
    "phrase": 5
   },
   {
    "start": 368.16,
    "end": 370.66,
    "text": "But maybe I keep out all that tough rain",
    "words": [
     {
      "t": "But",
      "s": 368.16,
      "e": 368.4
     },
     {
      "t": "maybe",
      "s": 368.4,
      "e": 368.66
     },
     {
      "t": "I",
      "s": 368.66,
      "e": 368.88
     },
     {
      "t": "keep",
      "s": 368.88,
      "e": 369.26
     },
     {
      "t": "out",
      "s": 369.26,
      "e": 369.48
     },
     {
      "t": "all",
      "s": 369.48,
      "e": 369.72
     },
     {
      "t": "that",
      "s": 369.72,
      "e": 369.88
     },
     {
      "t": "tough",
      "s": 369.88,
      "e": 370.1
     },
     {
      "t": "rain",
      "s": 370.1,
      "e": 370.66
     }
    ],
    "phrase": 5
   },
   {
    "start": 371.18,
    "end": 373.02,
    "text": "Unafforded to those lost in vain",
    "words": [
     {
      "t": "Unafforded",
      "s": 371.18,
      "e": 371.68
     },
     {
      "t": "to",
      "s": 371.68,
      "e": 371.88
     },
     {
      "t": "those",
      "s": 371.88,
      "e": 372.12
     },
     {
      "t": "lost",
      "s": 372.12,
      "e": 372.36
     },
     {
      "t": "in",
      "s": 372.36,
      "e": 372.52
     },
     {
      "t": "vain",
      "s": 372.52,
      "e": 373.02
     }
    ],
    "phrase": 5
   },
   {
    "start": 373.02,
    "end": 375.4,
    "text": "Attempts to conjure up some pain",
    "words": [
     {
      "t": "Attempts",
      "s": 373.02,
      "e": 373.76
     },
     {
      "t": "to",
      "s": 373.76,
      "e": 373.94
     },
     {
      "t": "conjure",
      "s": 373.94,
      "e": 374.52
     },
     {
      "t": "up",
      "s": 374.52,
      "e": 374.76
     },
     {
      "t": "some",
      "s": 374.76,
      "e": 374.92
     },
     {
      "t": "pain",
      "s": 374.92,
      "e": 375.4
     }
    ],
    "phrase": 5
   },
   {
    "start": 375.4,
    "end": 377.76,
    "text": "As if suffering could be such a game",
    "words": [
     {
      "t": "As",
      "s": 375.4,
      "e": 375.56
     },
     {
      "t": "if",
      "s": 375.56,
      "e": 375.74
     },
     {
      "t": "suffering",
      "s": 375.74,
      "e": 376.16
     },
     {
      "t": "could",
      "s": 376.16,
      "e": 376.54
     },
     {
      "t": "be",
      "s": 376.54,
      "e": 376.92
     },
     {
      "t": "such",
      "s": 376.92,
      "e": 377.18
     },
     {
      "t": "a",
      "s": 377.18,
      "e": 377.58
     },
     {
      "t": "game",
      "s": 377.58,
      "e": 377.76
     }
    ],
    "phrase": 5
   },
   {
    "start": 377.76,
    "end": 380.22,
    "text": "So desirable, lost to be such to attain",
    "words": [
     {
      "t": "So",
      "s": 377.76,
      "e": 377.94
     },
     {
      "t": "desirable,",
      "s": 377.94,
      "e": 378.48
     },
     {
      "t": "lost",
      "s": 378.48,
      "e": 379.0
     },
     {
      "t": "to",
      "s": 379.0,
      "e": 379.18
     },
     {
      "t": "be",
      "s": 379.18,
      "e": 379.34
     },
     {
      "t": "such",
      "s": 379.34,
      "e": 379.54
     },
     {
      "t": "to",
      "s": 379.54,
      "e": 379.76
     },
     {
      "t": "attain",
      "s": 379.76,
      "e": 380.22
     }
    ],
    "phrase": 5
   },
   {
    "start": 380.22,
    "end": 382.16,
    "text": "When you lost in the dust and the grain",
    "words": [
     {
      "t": "When",
      "s": 380.22,
      "e": 380.38
     },
     {
      "t": "you",
      "s": 380.38,
      "e": 380.56
     },
     {
      "t": "lost",
      "s": 380.56,
      "e": 380.82
     },
     {
      "t": "in",
      "s": 380.82,
      "e": 381.06
     },
     {
      "t": "the",
      "s": 381.06,
      "e": 381.2
     },
     {
      "t": "dust",
      "s": 381.2,
      "e": 381.4
     },
     {
      "t": "and",
      "s": 381.4,
      "e": 381.66
     },
     {
      "t": "the",
      "s": 381.66,
      "e": 381.92
     },
     {
      "t": "grain",
      "s": 381.92,
      "e": 382.16
     }
    ],
    "phrase": 5
   },
   {
    "start": 382.16,
    "end": 384.54,
    "text": "Never got no game, got a mold of a hill",
    "words": [
     {
      "t": "Never",
      "s": 382.16,
      "e": 382.44
     },
     {
      "t": "got",
      "s": 382.44,
      "e": 382.64
     },
     {
      "t": "no",
      "s": 382.64,
      "e": 382.86
     },
     {
      "t": "game,",
      "s": 382.86,
      "e": 383.16
     },
     {
      "t": "got",
      "s": 383.16,
      "e": 383.48
     },
     {
      "t": "a",
      "s": 383.48,
      "e": 383.64
     },
     {
      "t": "mold",
      "s": 383.64,
      "e": 383.82
     },
     {
      "t": "of",
      "s": 383.82,
      "e": 384.1
     },
     {
      "t": "a",
      "s": 384.1,
      "e": 384.3
     },
     {
      "t": "hill",
      "s": 384.3,
      "e": 384.54
     }
    ],
    "phrase": 5
   },
   {
    "start": 384.54,
    "end": 386.38,
    "text": "To make a mountain with words",
    "words": [
     {
      "t": "To",
      "s": 384.54,
      "e": 384.84
     },
     {
      "t": "make",
      "s": 384.84,
      "e": 385.08
     },
     {
      "t": "a",
      "s": 385.08,
      "e": 385.28
     },
     {
      "t": "mountain",
      "s": 385.28,
      "e": 385.44
     },
     {
      "t": "with",
      "s": 385.44,
      "e": 385.9
     },
     {
      "t": "words",
      "s": 385.9,
      "e": 386.38
     }
    ],
    "phrase": 5
   },
   {
    "start": 386.38,
    "end": 388.6,
    "text": "I feel that peace be reading your canvas",
    "words": [
     {
      "t": "I",
      "s": 386.38,
      "e": 386.68
     },
     {
      "t": "feel",
      "s": 386.68,
      "e": 386.98
     },
     {
      "t": "that",
      "s": 386.98,
      "e": 387.3
     },
     {
      "t": "peace",
      "s": 387.3,
      "e": 387.48
     },
     {
      "t": "be",
      "s": 387.48,
      "e": 387.68
     },
     {
      "t": "reading",
      "s": 387.68,
      "e": 387.98
     },
     {
      "t": "your",
      "s": 387.98,
      "e": 388.26
     },
     {
      "t": "canvas",
      "s": 388.26,
      "e": 388.6
     }
    ],
    "phrase": 5
   },
   {
    "start": 388.6,
    "end": 391.8,
    "text": "With until it burst, right on out the till",
    "words": [
     {
      "t": "With",
      "s": 388.6,
      "e": 388.9
     },
     {
      "t": "until",
      "s": 388.9,
      "e": 389.2
     },
     {
      "t": "it",
      "s": 389.2,
      "e": 389.72
     },
     {
      "t": "burst,",
      "s": 389.72,
      "e": 390.04
     },
     {
      "t": "right",
      "s": 390.2,
      "e": 390.56
     },
     {
      "t": "on",
      "s": 390.56,
      "e": 390.96
     },
     {
      "t": "out",
      "s": 390.96,
      "e": 391.26
     },
     {
      "t": "the",
      "s": 391.26,
      "e": 391.56
     },
     {
      "t": "till",
      "s": 391.56,
      "e": 391.8
     }
    ],
    "phrase": 5
   },
   {
    "start": 391.8,
    "end": 394.88,
    "text": "Heal thyself, no, thyself, be thyself still",
    "words": [
     {
      "t": "Heal",
      "s": 391.8,
      "e": 392.52
     },
     {
      "t": "thyself,",
      "s": 392.52,
      "e": 393.12
     },
     {
      "t": "no,",
      "s": 393.2,
      "e": 393.34
     },
     {
      "t": "thyself,",
      "s": 393.42,
      "e": 393.98
     },
     {
      "t": "be",
      "s": 394.04,
      "e": 394.16
     },
     {
      "t": "thyself",
      "s": 394.16,
      "e": 394.56
     },
     {
      "t": "still",
      "s": 394.56,
      "e": 394.88
     }
    ],
    "phrase": 5
   },
   {
    "start": 394.88,
    "end": 397.12,
    "text": "And let thy ego know the state of kill",
    "words": [
     {
      "t": "And",
      "s": 394.88,
      "e": 395.18
     },
     {
      "t": "let",
      "s": 395.18,
      "e": 395.4
     },
     {
      "t": "thy",
      "s": 395.4,
      "e": 395.58
     },
     {
      "t": "ego",
      "s": 395.58,
      "e": 395.86
     },
     {
      "t": "know",
      "s": 395.86,
      "e": 396.18
     },
     {
      "t": "the",
      "s": 396.18,
      "e": 396.38
     },
     {
      "t": "state",
      "s": 396.38,
      "e": 396.58
     },
     {
      "t": "of",
      "s": 396.58,
      "e": 396.8
     },
     {
      "t": "kill",
      "s": 396.8,
      "e": 397.12
     }
    ],
    "phrase": 5
   },
   {
    "start": 397.12,
    "end": 399.86,
    "text": "I deal in necessary dances of betrayal",
    "words": [
     {
      "t": "I",
      "s": 397.12,
      "e": 397.44
     },
     {
      "t": "deal",
      "s": 397.44,
      "e": 397.74
     },
     {
      "t": "in",
      "s": 397.74,
      "e": 398.04
     },
     {
      "t": "necessary",
      "s": 398.04,
      "e": 398.36
     },
     {
      "t": "dances",
      "s": 398.36,
      "e": 399.12
     },
     {
      "t": "of",
      "s": 399.12,
      "e": 399.48
     },
     {
      "t": "betrayal",
      "s": 399.48,
      "e": 399.86
     }
    ],
    "phrase": 5
   },
   {
    "start": 399.86,
    "end": 402.28,
    "text": "No plex, zone, cause this all can be skilled",
    "words": [
     {
      "t": "No",
      "s": 399.86,
      "e": 400.26
     },
     {
      "t": "plex,",
      "s": 400.26,
      "e": 400.5
     },
     {
      "t": "zone,",
      "s": 400.54,
      "e": 400.86
     },
     {
      "t": "cause",
      "s": 400.94,
      "e": 401.06
     },
     {
      "t": "this",
      "s": 401.06,
      "e": 401.3
     },
     {
      "t": "all",
      "s": 401.3,
      "e": 401.48
     },
     {
      "t": "can",
      "s": 401.48,
      "e": 401.66
     },
     {
      "t": "be",
      "s": 401.66,
      "e": 401.84
     },
     {
      "t": "skilled",
      "s": 401.84,
      "e": 402.28
     }
    ],
    "phrase": 5
   },
   {
    "start": 402.28,
    "end": 404.98,
    "text": "Prima, material, no circumna, no wonder",
    "words": [
     {
      "t": "Prima,",
      "s": 402.28,
      "e": 402.78
     },
     {
      "t": "material,",
      "s": 403.36,
      "e": 403.36
     },
     {
      "t": "no",
      "s": 403.74,
      "e": 403.84
     },
     {
      "t": "circumna,",
      "s": 403.84,
      "e": 404.46
     },
     {
      "t": "no",
      "s": 404.54,
      "e": 404.74
     },
     {
      "t": "wonder",
      "s": 404.74,
      "e": 404.98
     }
    ],
    "phrase": 5
   },
   {
    "start": 404.98,
    "end": 406.98,
    "text": "This originates not from the render",
    "words": [
     {
      "t": "This",
      "s": 404.98,
      "e": 405.36
     },
     {
      "t": "originates",
      "s": 405.36,
      "e": 406.1
     },
     {
      "t": "not",
      "s": 406.1,
      "e": 406.32
     },
     {
      "t": "from",
      "s": 406.32,
      "e": 406.5
     },
     {
      "t": "the",
      "s": 406.5,
      "e": 406.7
     },
     {
      "t": "render",
      "s": 406.7,
      "e": 406.98
     }
    ],
    "phrase": 5
   },
   {
    "start": 406.98,
    "end": 411.96,
    "text": "But from the cacophonous waves A thunder that brings this consciousness to sundown",
    "words": [
     {
      "t": "But",
      "s": 406.98,
      "e": 407.26
     },
     {
      "t": "from",
      "s": 407.26,
      "e": 407.52
     },
     {
      "t": "the",
      "s": 407.52,
      "e": 407.74
     },
     {
      "t": "cacophonous",
      "s": 407.74,
      "e": 408.52
     },
     {
      "t": "waves",
      "s": 408.52,
      "e": 408.82
     },
     {
      "t": "A",
      "s": 408.82,
      "e": 409.14
     },
     {
      "t": "thunder",
      "s": 409.14,
      "e": 409.44
     },
     {
      "t": "that",
      "s": 409.44,
      "e": 409.74
     },
     {
      "t": "brings",
      "s": 409.74,
      "e": 410.0
     },
     {
      "t": "this",
      "s": 410.0,
      "e": 410.36
     },
     {
      "t": "consciousness",
      "s": 410.36,
      "e": 411.02
     },
     {
      "t": "to",
      "s": 411.02,
      "e": 411.52
     },
     {
      "t": "sundown",
      "s": 411.52,
      "e": 411.96
     }
    ],
    "phrase": 5
   },
   {
    "start": 411.96,
    "end": 414.5,
    "text": "Is this beat, that zombie shuffle?",
    "words": [
     {
      "t": "Is",
      "s": 411.96,
      "e": 412.16
     },
     {
      "t": "this",
      "s": 412.16,
      "e": 412.38
     },
     {
      "t": "beat,",
      "s": 412.38,
      "e": 412.8
     },
     {
      "t": "that",
      "s": 413.06,
      "e": 413.24
     },
     {
      "t": "zombie",
      "s": 413.24,
      "e": 413.86
     },
     {
      "t": "shuffle?",
      "s": 413.86,
      "e": 414.5
     }
    ],
    "phrase": 5
   },
   {
    "start": 414.96,
    "end": 417.52,
    "text": "Get on your wits, we are the hustle",
    "words": [
     {
      "t": "Get",
      "s": 414.96,
      "e": 415.18
     },
     {
      "t": "on",
      "s": 415.18,
      "e": 415.62
     },
     {
      "t": "your",
      "s": 415.62,
      "e": 415.8
     },
     {
      "t": "wits,",
      "s": 415.8,
      "e": 416.08
     },
     {
      "t": "we",
      "s": 416.3,
      "e": 416.46
     },
     {
      "t": "are",
      "s": 416.46,
      "e": 416.72
     },
     {
      "t": "the",
      "s": 416.72,
      "e": 417.02
     },
     {
      "t": "hustle",
      "s": 417.02,
      "e": 417.52
     }
    ],
    "phrase": 5
   },
   {
    "start": 417.52,
    "end": 422.34,
    "text": "Craving brains like the shopping No more jimmies left for the Russell",
    "words": [
     {
      "t": "Craving",
      "s": 417.52,
      "e": 418.12
     },
     {
      "t": "brains",
      "s": 418.12,
      "e": 418.46
     },
     {
      "t": "like",
      "s": 418.46,
      "e": 418.86
     },
     {
      "t": "the",
      "s": 418.86,
      "e": 419.04
     },
     {
      "t": "shopping",
      "s": 419.04,
      "e": 419.52
     },
     {
      "t": "No",
      "s": 419.52,
      "e": 420.32
     },
     {
      "t": "more",
      "s": 420.32,
      "e": 420.66
     },
     {
      "t": "jimmies",
      "s": 420.66,
      "e": 421.06
     },
     {
      "t": "left",
      "s": 421.06,
      "e": 421.28
     },
     {
      "t": "for",
      "s": 421.28,
      "e": 421.64
     },
     {
      "t": "the",
      "s": 421.64,
      "e": 421.84
     },
     {
      "t": "Russell",
      "s": 421.84,
      "e": 422.34
     }
    ],
    "phrase": 5
   },
   {
    "start": 422.34,
    "end": 424.66,
    "text": "No, no, no more jimmies left for the Russell",
    "words": [
     {
      "t": "No,",
      "s": 422.34,
      "e": 422.66
     },
     {
      "t": "no,",
      "s": 422.7,
      "e": 422.78
     },
     {
      "t": "no",
      "s": 422.78,
      "e": 422.86
     },
     {
      "t": "more",
      "s": 422.86,
      "e": 423.1
     },
     {
      "t": "jimmies",
      "s": 423.1,
      "e": 423.46
     },
     {
      "t": "left",
      "s": 423.46,
      "e": 423.72
     },
     {
      "t": "for",
      "s": 423.72,
      "e": 424.1
     },
     {
      "t": "the",
      "s": 424.1,
      "e": 424.3
     },
     {
      "t": "Russell",
      "s": 424.3,
      "e": 424.66
     }
    ],
    "phrase": 5
   },
   {
    "start": 424.66,
    "end": 427.4,
    "text": "Here we go again with that old tussle man",
    "words": [
     {
      "t": "Here",
      "s": 424.66,
      "e": 424.9
     },
     {
      "t": "we",
      "s": 424.9,
      "e": 425.1
     },
     {
      "t": "go",
      "s": 425.1,
      "e": 425.32
     },
     {
      "t": "again",
      "s": 425.32,
      "e": 425.76
     },
     {
      "t": "with",
      "s": 425.76,
      "e": 426.1
     },
     {
      "t": "that",
      "s": 426.1,
      "e": 426.38
     },
     {
      "t": "old",
      "s": 426.38,
      "e": 426.6
     },
     {
      "t": "tussle",
      "s": 426.6,
      "e": 427.14
     },
     {
      "t": "man",
      "s": 427.14,
      "e": 427.4
     }
    ],
    "phrase": 5
   },
   {
    "start": 427.4,
    "end": 432.16,
    "text": "No, no, no more jimmies left, left, left for the Russell",
    "words": [
     {
      "t": "No,",
      "s": 427.4,
      "e": 427.74
     },
     {
      "t": "no,",
      "s": 427.76,
      "e": 427.86
     },
     {
      "t": "no",
      "s": 427.88,
      "e": 428.02
     },
     {
      "t": "more",
      "s": 428.02,
      "e": 428.36
     },
     {
      "t": "jimmies",
      "s": 428.36,
      "e": 429.62
     },
     {
      "t": "left,",
      "s": 429.62,
      "e": 430.08
     },
     {
      "t": "left,",
      "s": 430.26,
      "e": 430.44
     },
     {
      "t": "left",
      "s": 430.44,
      "e": 431.02
     },
     {
      "t": "for",
      "s": 431.02,
      "e": 431.4
     },
     {
      "t": "the",
      "s": 431.4,
      "e": 431.6
     },
     {
      "t": "Russell",
      "s": 431.6,
      "e": 432.16
     }
    ],
    "phrase": 5
   },
   {
    "start": 432.16,
    "end": 433.96,
    "text": "Here we go again with that old speed",
    "words": [
     {
      "t": "Here",
      "s": 432.16,
      "e": 432.38
     },
     {
      "t": "we",
      "s": 432.38,
      "e": 432.52
     },
     {
      "t": "go",
      "s": 432.52,
      "e": 432.64
     },
     {
      "t": "again",
      "s": 432.64,
      "e": 433.02
     },
     {
      "t": "with",
      "s": 433.02,
      "e": 433.2
     },
     {
      "t": "that",
      "s": 433.2,
      "e": 433.48
     },
     {
      "t": "old",
      "s": 433.48,
      "e": 433.72
     },
     {
      "t": "speed",
      "s": 433.72,
      "e": 433.96
     }
    ],
    "phrase": 5
   },
   {
    "start": 433.96,
    "end": 436.1,
    "text": "Get this theme of consciousness artistic",
    "words": [
     {
      "t": "Get",
      "s": 433.96,
      "e": 434.3
     },
     {
      "t": "this",
      "s": 434.3,
      "e": 434.68
     },
     {
      "t": "theme",
      "s": 434.68,
      "e": 434.92
     },
     {
      "t": "of",
      "s": 434.92,
      "e": 435.06
     },
     {
      "t": "consciousness",
      "s": 435.06,
      "e": 435.54
     },
     {
      "t": "artistic",
      "s": 435.54,
      "e": 436.1
     }
    ],
    "phrase": 5
   },
   {
    "start": 436.1,
    "end": 438.14,
    "text": "Give it to luck and force it down",
    "words": [
     {
      "t": "Give",
      "s": 436.1,
      "e": 436.7
     },
     {
      "t": "it",
      "s": 436.7,
      "e": 436.92
     },
     {
      "t": "to",
      "s": 436.92,
      "e": 437.12
     },
     {
      "t": "luck",
      "s": 437.12,
      "e": 437.34
     },
     {
      "t": "and",
      "s": 437.34,
      "e": 437.48
     },
     {
      "t": "force",
      "s": 437.48,
      "e": 437.74
     },
     {
      "t": "it",
      "s": 437.74,
      "e": 437.96
     },
     {
      "t": "down",
      "s": 437.96,
      "e": 438.14
     }
    ],
    "phrase": 5
   },
   {
    "start": 438.14,
    "end": 439.88,
    "text": "And make a divot in your soul",
    "words": [
     {
      "t": "And",
      "s": 438.14,
      "e": 438.32
     },
     {
      "t": "make",
      "s": 438.32,
      "e": 438.56
     },
     {
      "t": "a",
      "s": 438.56,
      "e": 438.74
     },
     {
      "t": "divot",
      "s": 438.74,
      "e": 439.14
     },
     {
      "t": "in",
      "s": 439.14,
      "e": 439.38
     },
     {
      "t": "your",
      "s": 439.38,
      "e": 439.5
     },
     {
      "t": "soul",
      "s": 439.5,
      "e": 439.88
     }
    ],
    "phrase": 5
   },
   {
    "start": 439.88,
    "end": 441.8,
    "text": "Of mine to not forget it",
    "words": [
     {
      "t": "Of",
      "s": 439.88,
      "e": 440.12
     },
     {
      "t": "mine",
      "s": 440.12,
      "e": 440.44
     },
     {
      "t": "to",
      "s": 440.44,
      "e": 440.74
     },
     {
      "t": "not",
      "s": 440.74,
      "e": 440.98
     },
     {
      "t": "forget",
      "s": 440.98,
      "e": 441.5
     },
     {
      "t": "it",
      "s": 441.5,
      "e": 441.8
     }
    ],
    "phrase": 5
   },
   {
    "start": 441.8,
    "end": 444.12,
    "text": "Did it quick, forget it anyway",
    "words": [
     {
      "t": "Did",
      "s": 441.8,
      "e": 442.2
     },
     {
      "t": "it",
      "s": 442.2,
      "e": 442.48
     },
     {
      "t": "quick,",
      "s": 442.48,
      "e": 442.76
     },
     {
      "t": "forget",
      "s": 442.94,
      "e": 443.36
     },
     {
      "t": "it",
      "s": 443.36,
      "e": 443.6
     },
     {
      "t": "anyway",
      "s": 443.6,
      "e": 444.12
     }
    ],
    "phrase": 5
   },
   {
    "start": 444.12,
    "end": 446.96,
    "text": "Hey, maybe it ain't worth the space in your brain",
    "words": [
     {
      "t": "Hey,",
      "s": 444.12,
      "e": 444.66
     },
     {
      "t": "maybe",
      "s": 444.8,
      "e": 445.02
     },
     {
      "t": "it",
      "s": 445.02,
      "e": 445.26
     },
     {
      "t": "ain't",
      "s": 445.26,
      "e": 445.52
     },
     {
      "t": "worth",
      "s": 445.52,
      "e": 445.8
     },
     {
      "t": "the",
      "s": 445.8,
      "e": 446.0
     },
     {
      "t": "space",
      "s": 446.0,
      "e": 446.2
     },
     {
      "t": "in",
      "s": 446.2,
      "e": 446.48
     },
     {
      "t": "your",
      "s": 446.48,
      "e": 446.64
     },
     {
      "t": "brain",
      "s": 446.64,
      "e": 446.96
     }
    ],
    "phrase": 5
   },
   {
    "start": 446.96,
    "end": 449.26,
    "text": "But maybe I keep out all that terrain",
    "words": [
     {
      "t": "But",
      "s": 446.96,
      "e": 447.24
     },
     {
      "t": "maybe",
      "s": 447.24,
      "e": 447.54
     },
     {
      "t": "I",
      "s": 447.54,
      "e": 447.86
     },
     {
      "t": "keep",
      "s": 447.86,
      "e": 448.24
     },
     {
      "t": "out",
      "s": 448.24,
      "e": 448.46
     },
     {
      "t": "all",
      "s": 448.46,
      "e": 448.68
     },
     {
      "t": "that",
      "s": 448.68,
      "e": 448.88
     },
     {
      "t": "terrain",
      "s": 448.88,
      "e": 449.26
     }
    ],
    "phrase": 5
   },
   {
    "start": 449.26,
    "end": 451.78,
    "text": "Unafforded to those lost in vain",
    "words": [
     {
      "t": "Unafforded",
      "s": 449.26,
      "e": 450.3
     },
     {
      "t": "to",
      "s": 450.3,
      "e": 450.52
     },
     {
      "t": "those",
      "s": 450.52,
      "e": 450.78
     },
     {
      "t": "lost",
      "s": 450.78,
      "e": 451.28
     },
     {
      "t": "in",
      "s": 451.28,
      "e": 451.56
     },
     {
      "t": "vain",
      "s": 451.56,
      "e": 451.78
     }
    ],
    "phrase": 5
   },
   {
    "start": 451.78,
    "end": 453.84,
    "text": "My tempest that conjure up some pain",
    "words": [
     {
      "t": "My",
      "s": 451.78,
      "e": 452.14
     },
     {
      "t": "tempest",
      "s": 452.14,
      "e": 452.6
     },
     {
      "t": "that",
      "s": 452.6,
      "e": 452.76
     },
     {
      "t": "conjure",
      "s": 452.76,
      "e": 453.12
     },
     {
      "t": "up",
      "s": 453.12,
      "e": 453.38
     },
     {
      "t": "some",
      "s": 453.38,
      "e": 453.54
     },
     {
      "t": "pain",
      "s": 453.54,
      "e": 453.84
     }
    ],
    "phrase": 5
   },
   {
    "start": 453.84,
    "end": 456.3,
    "text": "As if suffering could be such a game",
    "words": [
     {
      "t": "As",
      "s": 453.84,
      "e": 454.22
     },
     {
      "t": "if",
      "s": 454.22,
      "e": 454.36
     },
     {
      "t": "suffering",
      "s": 454.36,
      "e": 454.78
     },
     {
      "t": "could",
      "s": 454.78,
      "e": 455.18
     },
     {
      "t": "be",
      "s": 455.18,
      "e": 455.42
     },
     {
      "t": "such",
      "s": 455.42,
      "e": 455.8
     },
     {
      "t": "a",
      "s": 455.8,
      "e": 455.98
     },
     {
      "t": "game",
      "s": 455.98,
      "e": 456.3
     }
    ],
    "phrase": 5
   },
   {
    "start": 456.3,
    "end": 459.1,
    "text": "So desirable, less to be such to attain",
    "words": [
     {
      "t": "So",
      "s": 456.3,
      "e": 456.58
     },
     {
      "t": "desirable,",
      "s": 456.58,
      "e": 457.1
     },
     {
      "t": "less",
      "s": 457.1,
      "e": 457.64
     },
     {
      "t": "to",
      "s": 457.64,
      "e": 457.82
     },
     {
      "t": "be",
      "s": 457.82,
      "e": 458.02
     },
     {
      "t": "such",
      "s": 458.02,
      "e": 458.28
     },
     {
      "t": "to",
      "s": 458.28,
      "e": 458.68
     },
     {
      "t": "attain",
      "s": 458.68,
      "e": 459.1
     }
    ],
    "phrase": 5
   },
   {
    "start": 459.1,
    "end": 461.12,
    "text": "When you lost in the dust and the grain",
    "words": [
     {
      "t": "When",
      "s": 459.1,
      "e": 459.46
     },
     {
      "t": "you",
      "s": 459.46,
      "e": 459.62
     },
     {
      "t": "lost",
      "s": 459.62,
      "e": 459.9
     },
     {
      "t": "in",
      "s": 459.9,
      "e": 460.14
     },
     {
      "t": "the",
      "s": 460.14,
      "e": 460.28
     },
     {
      "t": "dust",
      "s": 460.28,
      "e": 460.46
     },
     {
      "t": "and",
      "s": 460.46,
      "e": 460.74
     },
     {
      "t": "the",
      "s": 460.74,
      "e": 460.9
     },
     {
      "t": "grain",
      "s": 460.9,
      "e": 461.12
     }
    ],
    "phrase": 5
   },
   {
    "start": 461.12,
    "end": 463.62,
    "text": "I forgot your game, got them all over here",
    "words": [
     {
      "t": "I",
      "s": 461.12,
      "e": 461.28
     },
     {
      "t": "forgot",
      "s": 461.28,
      "e": 461.62
     },
     {
      "t": "your",
      "s": 461.62,
      "e": 461.9
     },
     {
      "t": "game,",
      "s": 461.9,
      "e": 462.22
     },
     {
      "t": "got",
      "s": 462.22,
      "e": 462.56
     },
     {
      "t": "them",
      "s": 462.56,
      "e": 462.78
     },
     {
      "t": "all",
      "s": 462.78,
      "e": 463.0
     },
     {
      "t": "over",
      "s": 463.0,
      "e": 463.24
     },
     {
      "t": "here",
      "s": 463.24,
      "e": 463.62
     }
    ],
    "phrase": 5
   },
   {
    "start": 463.62,
    "end": 465.46,
    "text": "To make them out and with the words",
    "words": [
     {
      "t": "To",
      "s": 463.62,
      "e": 463.9
     },
     {
      "t": "make",
      "s": 463.9,
      "e": 464.18
     },
     {
      "t": "them",
      "s": 464.18,
      "e": 464.38
     },
     {
      "t": "out",
      "s": 464.38,
      "e": 464.58
     },
     {
      "t": "and",
      "s": 464.58,
      "e": 464.76
     },
     {
      "t": "with",
      "s": 464.76,
      "e": 464.98
     },
     {
      "t": "the",
      "s": 464.98,
      "e": 465.14
     },
     {
      "t": "words",
      "s": 465.14,
      "e": 465.46
     }
    ],
    "phrase": 5
   },
   {
    "start": 465.46,
    "end": 467.72,
    "text": "I feel that it's buried in your canvas",
    "words": [
     {
      "t": "I",
      "s": 465.46,
      "e": 465.78
     },
     {
      "t": "feel",
      "s": 465.78,
      "e": 466.12
     },
     {
      "t": "that",
      "s": 466.12,
      "e": 466.38
     },
     {
      "t": "it's",
      "s": 466.38,
      "e": 466.64
     },
     {
      "t": "buried",
      "s": 466.64,
      "e": 466.84
     },
     {
      "t": "in",
      "s": 466.84,
      "e": 467.2
     },
     {
      "t": "your",
      "s": 467.2,
      "e": 467.38
     },
     {
      "t": "canvas",
      "s": 467.38,
      "e": 467.72
     }
    ],
    "phrase": 5
   },
   {
    "start": 467.72,
    "end": 471.0,
    "text": "With until it burst, right on out the till",
    "words": [
     {
      "t": "With",
      "s": 467.72,
      "e": 468.04
     },
     {
      "t": "until",
      "s": 468.04,
      "e": 468.4
     },
     {
      "t": "it",
      "s": 468.4,
      "e": 468.84
     },
     {
      "t": "burst,",
      "s": 468.84,
      "e": 469.14
     },
     {
      "t": "right",
      "s": 469.38,
      "e": 469.66
     },
     {
      "t": "on",
      "s": 469.66,
      "e": 469.88
     },
     {
      "t": "out",
      "s": 469.88,
      "e": 470.34
     },
     {
      "t": "the",
      "s": 470.34,
      "e": 470.68
     },
     {
      "t": "till",
      "s": 470.68,
      "e": 471.0
     }
    ],
    "phrase": 5
   },
   {
    "start": 471.0,
    "end": 475.34,
    "text": "Heal thyself, know thyself Be thyself still and let thy ego know",
    "words": [
     {
      "t": "Heal",
      "s": 471.0,
      "e": 471.68
     },
     {
      "t": "thyself,",
      "s": 471.68,
      "e": 472.2
     },
     {
      "t": "know",
      "s": 472.38,
      "e": 472.5
     },
     {
      "t": "thyself",
      "s": 472.5,
      "e": 473.08
     },
     {
      "t": "Be",
      "s": 473.08,
      "e": 473.3
     },
     {
      "t": "thyself",
      "s": 473.3,
      "e": 473.7
     },
     {
      "t": "still",
      "s": 473.7,
      "e": 474.06
     },
     {
      "t": "and",
      "s": 474.06,
      "e": 474.36
     },
     {
      "t": "let",
      "s": 474.36,
      "e": 474.54
     },
     {
      "t": "thy",
      "s": 474.54,
      "e": 474.74
     },
     {
      "t": "ego",
      "s": 474.74,
      "e": 475.04
     },
     {
      "t": "know",
      "s": 475.04,
      "e": 475.34
     }
    ],
    "phrase": 5
   },
   {
    "start": 475.34,
    "end": 478.86,
    "text": "To stake a kill, I deal in esoteric dances of the chill",
    "words": [
     {
      "t": "To",
      "s": 475.34,
      "e": 475.5
     },
     {
      "t": "stake",
      "s": 475.5,
      "e": 475.74
     },
     {
      "t": "a",
      "s": 475.74,
      "e": 475.98
     },
     {
      "t": "kill,",
      "s": 475.98,
      "e": 476.24
     },
     {
      "t": "I",
      "s": 476.28,
      "e": 476.6
     },
     {
      "t": "deal",
      "s": 476.6,
      "e": 476.78
     },
     {
      "t": "in",
      "s": 476.78,
      "e": 477.06
     },
     {
      "t": "esoteric",
      "s": 477.06,
      "e": 477.8
     },
     {
      "t": "dances",
      "s": 477.8,
      "e": 478.1
     },
     {
      "t": "of",
      "s": 478.1,
      "e": 478.42
     },
     {
      "t": "the",
      "s": 478.42,
      "e": 478.6
     },
     {
      "t": "chill",
      "s": 478.6,
      "e": 478.86
     }
    ],
    "phrase": 5
   }
  ]
 },
 {
  "id": "04143c91-183e-42f1-9501-fba3828761b1",
  "title": "methamphetamime",
  "youtubeId": "KfREdU5z0Oo",
  "playlist": "deffo",
  "duration": 140.774,
  "lines": [
   {
    "start": 0.0,
    "end": 9.68,
    "text": "this song is confusing, this song is reducing stimulin' aloja inducing behavioral patterns traducing",
    "words": [
     {
      "t": "this",
      "s": 0.0,
      "e": 1.38
     },
     {
      "t": "song",
      "s": 1.38,
      "e": 1.92
     },
     {
      "t": "is",
      "s": 1.92,
      "e": 2.16
     },
     {
      "t": "confusing,",
      "s": 2.16,
      "e": 2.78
     },
     {
      "t": "this",
      "s": 2.8,
      "e": 3.28
     },
     {
      "t": "song",
      "s": 3.28,
      "e": 3.64
     },
     {
      "t": "is",
      "s": 3.64,
      "e": 3.88
     },
     {
      "t": "reducing",
      "s": 3.88,
      "e": 4.5
     },
     {
      "t": "stimulin'",
      "s": 4.5,
      "e": 5.44
     },
     {
      "t": "aloja",
      "s": 5.62,
      "e": 6.14
     },
     {
      "t": "inducing",
      "s": 6.14,
      "e": 7.08
     },
     {
      "t": "behavioral",
      "s": 7.08,
      "e": 7.76
     },
     {
      "t": "patterns",
      "s": 7.76,
      "e": 8.58
     },
     {
      "t": "traducing",
      "s": 8.58,
      "e": 9.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 9.68,
    "end": 18.82,
    "text": "the poverty so precluding of speech patterns resuming instead into a more staggered climb",
    "words": [
     {
      "t": "the",
      "s": 9.68,
      "e": 10.4
     },
     {
      "t": "poverty",
      "s": 10.4,
      "e": 10.94
     },
     {
      "t": "so",
      "s": 10.94,
      "e": 11.34
     },
     {
      "t": "precluding",
      "s": 11.34,
      "e": 12.04
     },
     {
      "t": "of",
      "s": 12.04,
      "e": 12.86
     },
     {
      "t": "speech",
      "s": 12.86,
      "e": 13.18
     },
     {
      "t": "patterns",
      "s": 13.18,
      "e": 13.76
     },
     {
      "t": "resuming",
      "s": 13.76,
      "e": 14.7
     },
     {
      "t": "instead",
      "s": 14.7,
      "e": 16.1
     },
     {
      "t": "into",
      "s": 16.1,
      "e": 16.6
     },
     {
      "t": "a",
      "s": 16.6,
      "e": 16.9
     },
     {
      "t": "more",
      "s": 16.9,
      "e": 17.2
     },
     {
      "t": "staggered",
      "s": 17.2,
      "e": 18.24
     },
     {
      "t": "climb",
      "s": 18.24,
      "e": 18.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 18.82,
    "end": 22.08,
    "text": "hello, my name is methamphetamime",
    "words": [
     {
      "t": "hello,",
      "s": 18.82,
      "e": 19.46
     },
     {
      "t": "my",
      "s": 19.58,
      "e": 19.76
     },
     {
      "t": "name",
      "s": 19.76,
      "e": 19.98
     },
     {
      "t": "is",
      "s": 19.98,
      "e": 20.18
     },
     {
      "t": "methamphetamime",
      "s": 20.18,
      "e": 22.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 34.96,
    "end": 42.52,
    "text": "it starts at the tip at the point conveying the rush one wishes to anoint oneself under with sacrament of sweat",
    "words": [
     {
      "t": "it",
      "s": 34.96,
      "e": 35.7
     },
     {
      "t": "starts",
      "s": 35.7,
      "e": 36.06
     },
     {
      "t": "at",
      "s": 36.06,
      "e": 36.4
     },
     {
      "t": "the",
      "s": 36.4,
      "e": 36.58
     },
     {
      "t": "tip",
      "s": 36.58,
      "e": 36.88
     },
     {
      "t": "at",
      "s": 36.88,
      "e": 37.24
     },
     {
      "t": "the",
      "s": 37.24,
      "e": 37.42
     },
     {
      "t": "point",
      "s": 37.42,
      "e": 37.74
     },
     {
      "t": "conveying",
      "s": 37.74,
      "e": 38.6
     },
     {
      "t": "the",
      "s": 38.6,
      "e": 38.74
     },
     {
      "t": "rush",
      "s": 38.74,
      "e": 38.92
     },
     {
      "t": "one",
      "s": 38.92,
      "e": 39.1
     },
     {
      "t": "wishes",
      "s": 39.1,
      "e": 39.38
     },
     {
      "t": "to",
      "s": 39.38,
      "e": 39.7
     },
     {
      "t": "anoint",
      "s": 39.7,
      "e": 40.18
     },
     {
      "t": "oneself",
      "s": 40.18,
      "e": 40.7
     },
     {
      "t": "under",
      "s": 40.7,
      "e": 41.12
     },
     {
      "t": "with",
      "s": 41.12,
      "e": 41.38
     },
     {
      "t": "sacrament",
      "s": 41.38,
      "e": 41.9
     },
     {
      "t": "of",
      "s": 41.9,
      "e": 42.24
     },
     {
      "t": "sweat",
      "s": 42.24,
      "e": 42.52
     }
    ],
    "phrase": 1
   },
   {
    "start": 42.52,
    "end": 52.34,
    "text": "and the proceeding lack past breath of verbal expressivity, loquacious bereft as it infiltrates the venous pathways with deft agility,",
    "words": [
     {
      "t": "and",
      "s": 42.52,
      "e": 42.96
     },
     {
      "t": "the",
      "s": 42.96,
      "e": 43.1
     },
     {
      "t": "proceeding",
      "s": 43.1,
      "e": 43.62
     },
     {
      "t": "lack",
      "s": 43.62,
      "e": 44.04
     },
     {
      "t": "past",
      "s": 44.04,
      "e": 44.4
     },
     {
      "t": "breath",
      "s": 44.4,
      "e": 44.7
     },
     {
      "t": "of",
      "s": 44.7,
      "e": 45.06
     },
     {
      "t": "verbal",
      "s": 45.06,
      "e": 45.4
     },
     {
      "t": "expressivity,",
      "s": 45.4,
      "e": 46.38
     },
     {
      "t": "loquacious",
      "s": 46.5,
      "e": 47.1
     },
     {
      "t": "bereft",
      "s": 47.1,
      "e": 48.0
     },
     {
      "t": "as",
      "s": 48.0,
      "e": 49.06
     },
     {
      "t": "it",
      "s": 49.06,
      "e": 49.28
     },
     {
      "t": "infiltrates",
      "s": 49.28,
      "e": 49.84
     },
     {
      "t": "the",
      "s": 49.84,
      "e": 50.08
     },
     {
      "t": "venous",
      "s": 50.08,
      "e": 50.48
     },
     {
      "t": "pathways",
      "s": 50.48,
      "e": 50.88
     },
     {
      "t": "with",
      "s": 50.88,
      "e": 51.48
     },
     {
      "t": "deft",
      "s": 51.48,
      "e": 51.9
     },
     {
      "t": "agility,",
      "s": 51.9,
      "e": 52.34
     }
    ],
    "phrase": 1
   },
   {
    "start": 52.72,
    "end": 61.5,
    "text": "antagonizing at taar1 synaptic clefts rendering fragility catalyzing the express notion of an inability and realizing best",
    "words": [
     {
      "t": "antagonizing",
      "s": 52.72,
      "e": 53.22
     },
     {
      "t": "at",
      "s": 53.22,
      "e": 53.44
     },
     {
      "t": "taar1",
      "s": 53.44,
      "e": 53.88
     },
     {
      "t": "synaptic",
      "s": 53.88,
      "e": 54.78
     },
     {
      "t": "clefts",
      "s": 54.78,
      "e": 55.32
     },
     {
      "t": "rendering",
      "s": 55.32,
      "e": 55.86
     },
     {
      "t": "fragility",
      "s": 55.86,
      "e": 56.46
     },
     {
      "t": "catalyzing",
      "s": 56.46,
      "e": 57.24
     },
     {
      "t": "the",
      "s": 57.24,
      "e": 57.48
     },
     {
      "t": "express",
      "s": 57.48,
      "e": 57.9
     },
     {
      "t": "notion",
      "s": 57.9,
      "e": 58.3
     },
     {
      "t": "of",
      "s": 58.3,
      "e": 58.72
     },
     {
      "t": "an",
      "s": 58.72,
      "e": 58.9
     },
     {
      "t": "inability",
      "s": 58.9,
      "e": 59.54
     },
     {
      "t": "and",
      "s": 59.54,
      "e": 60.1
     },
     {
      "t": "realizing",
      "s": 60.1,
      "e": 60.64
     },
     {
      "t": "best",
      "s": 60.64,
      "e": 61.5
     }
    ],
    "phrase": 1
   },
   {
    "start": 61.5,
    "end": 72.28,
    "text": "configuration of linguistic tokens impressed for the intent to speak may arise, yes but oft only stammering is found to be at behest so",
    "words": [
     {
      "t": "configuration",
      "s": 61.5,
      "e": 62.52
     },
     {
      "t": "of",
      "s": 62.52,
      "e": 63.28
     },
     {
      "t": "linguistic",
      "s": 63.28,
      "e": 63.66
     },
     {
      "t": "tokens",
      "s": 63.66,
      "e": 64.28
     },
     {
      "t": "impressed",
      "s": 64.28,
      "e": 65.0
     },
     {
      "t": "for",
      "s": 65.0,
      "e": 65.58
     },
     {
      "t": "the",
      "s": 65.58,
      "e": 65.82
     },
     {
      "t": "intent",
      "s": 65.82,
      "e": 66.16
     },
     {
      "t": "to",
      "s": 66.16,
      "e": 66.42
     },
     {
      "t": "speak",
      "s": 66.42,
      "e": 66.66
     },
     {
      "t": "may",
      "s": 66.66,
      "e": 67.12
     },
     {
      "t": "arise,",
      "s": 67.12,
      "e": 67.54
     },
     {
      "t": "yes",
      "s": 67.8,
      "e": 68.06
     },
     {
      "t": "but",
      "s": 68.06,
      "e": 68.62
     },
     {
      "t": "oft",
      "s": 68.62,
      "e": 68.86
     },
     {
      "t": "only",
      "s": 68.86,
      "e": 69.26
     },
     {
      "t": "stammering",
      "s": 69.26,
      "e": 70.04
     },
     {
      "t": "is",
      "s": 70.04,
      "e": 70.2
     },
     {
      "t": "found",
      "s": 70.2,
      "e": 70.5
     },
     {
      "t": "to",
      "s": 70.5,
      "e": 70.84
     },
     {
      "t": "be",
      "s": 70.84,
      "e": 71.14
     },
     {
      "t": "at",
      "s": 71.14,
      "e": 71.36
     },
     {
      "t": "behest",
      "s": 71.36,
      "e": 71.9
     },
     {
      "t": "so",
      "s": 71.9,
      "e": 72.28
     }
    ],
    "phrase": 1
   },
   {
    "start": 72.28,
    "end": 75.32,
    "text": "indeed it becomes akin to a damn quest",
    "words": [
     {
      "t": "indeed",
      "s": 72.28,
      "e": 72.48
     },
     {
      "t": "it",
      "s": 72.48,
      "e": 72.72
     },
     {
      "t": "becomes",
      "s": 72.72,
      "e": 72.96
     },
     {
      "t": "akin",
      "s": 72.96,
      "e": 73.4
     },
     {
      "t": "to",
      "s": 73.4,
      "e": 73.86
     },
     {
      "t": "a",
      "s": 73.86,
      "e": 74.08
     },
     {
      "t": "damn",
      "s": 74.08,
      "e": 74.32
     },
     {
      "t": "quest",
      "s": 74.32,
      "e": 75.32
     }
    ],
    "phrase": 1
   },
   {
    "start": 75.32,
    "end": 84.7,
    "text": "in somnambulist adjacent modalities to arrest the iniquity of the enmity towards a guess at anything resembling coherent words to bless",
    "words": [
     {
      "t": "in",
      "s": 75.32,
      "e": 75.74
     },
     {
      "t": "somnambulist",
      "s": 75.74,
      "e": 76.66
     },
     {
      "t": "adjacent",
      "s": 76.66,
      "e": 77.02
     },
     {
      "t": "modalities",
      "s": 77.02,
      "e": 77.96
     },
     {
      "t": "to",
      "s": 77.96,
      "e": 78.3
     },
     {
      "t": "arrest",
      "s": 78.3,
      "e": 78.74
     },
     {
      "t": "the",
      "s": 78.74,
      "e": 79.1
     },
     {
      "t": "iniquity",
      "s": 79.1,
      "e": 79.48
     },
     {
      "t": "of",
      "s": 79.48,
      "e": 79.76
     },
     {
      "t": "the",
      "s": 79.76,
      "e": 79.9
     },
     {
      "t": "enmity",
      "s": 79.9,
      "e": 80.3
     },
     {
      "t": "towards",
      "s": 80.3,
      "e": 80.88
     },
     {
      "t": "a",
      "s": 80.88,
      "e": 81.08
     },
     {
      "t": "guess",
      "s": 81.08,
      "e": 81.4
     },
     {
      "t": "at",
      "s": 81.4,
      "e": 81.78
     },
     {
      "t": "anything",
      "s": 81.78,
      "e": 82.14
     },
     {
      "t": "resembling",
      "s": 82.14,
      "e": 82.96
     },
     {
      "t": "coherent",
      "s": 82.96,
      "e": 83.58
     },
     {
      "t": "words",
      "s": 83.58,
      "e": 84.18
     },
     {
      "t": "to",
      "s": 84.18,
      "e": 84.46
     },
     {
      "t": "bless",
      "s": 84.46,
      "e": 84.7
     }
    ],
    "phrase": 1
   },
   {
    "start": 84.7,
    "end": 96.82,
    "text": "the moment, it sure happens all the time, oh lordy me, it sure does seem that I'm yet again playing methamphetamime",
    "words": [
     {
      "t": "the",
      "s": 84.7,
      "e": 85.08
     },
     {
      "t": "moment,",
      "s": 85.08,
      "e": 85.48
     },
     {
      "t": "it",
      "s": 85.78,
      "e": 86.02
     },
     {
      "t": "sure",
      "s": 86.02,
      "e": 86.34
     },
     {
      "t": "happens",
      "s": 86.34,
      "e": 86.86
     },
     {
      "t": "all",
      "s": 86.86,
      "e": 87.18
     },
     {
      "t": "the",
      "s": 87.18,
      "e": 87.32
     },
     {
      "t": "time,",
      "s": 87.32,
      "e": 87.9
     },
     {
      "t": "oh",
      "s": 88.1,
      "e": 88.28
     },
     {
      "t": "lordy",
      "s": 88.28,
      "e": 88.68
     },
     {
      "t": "me,",
      "s": 88.68,
      "e": 88.98
     },
     {
      "t": "it",
      "s": 89.38,
      "e": 89.6
     },
     {
      "t": "sure",
      "s": 89.6,
      "e": 89.8
     },
     {
      "t": "does",
      "s": 89.8,
      "e": 89.94
     },
     {
      "t": "seem",
      "s": 89.94,
      "e": 90.38
     },
     {
      "t": "that",
      "s": 90.38,
      "e": 90.76
     },
     {
      "t": "I'm",
      "s": 90.76,
      "e": 92.16
     },
     {
      "t": "yet",
      "s": 92.16,
      "e": 92.5
     },
     {
      "t": "again",
      "s": 92.5,
      "e": 93.3
     },
     {
      "t": "playing",
      "s": 93.3,
      "e": 94.78
     },
     {
      "t": "methamphetamime",
      "s": 94.78,
      "e": 96.82
     }
    ],
    "phrase": 1
   },
   {
    "start": 96.82,
    "end": 109.24,
    "text": "or at least I would be if pursuing intravenous administration consuming instead of merely just construing the phenomenon in recollection ensuing",
    "words": [
     {
      "t": "or",
      "s": 96.82,
      "e": 97.72
     },
     {
      "t": "at",
      "s": 97.72,
      "e": 97.96
     },
     {
      "t": "least",
      "s": 97.96,
      "e": 98.16
     },
     {
      "t": "I",
      "s": 98.16,
      "e": 98.56
     },
     {
      "t": "would",
      "s": 98.56,
      "e": 98.72
     },
     {
      "t": "be",
      "s": 98.72,
      "e": 99.04
     },
     {
      "t": "if",
      "s": 99.04,
      "e": 99.42
     },
     {
      "t": "pursuing",
      "s": 99.42,
      "e": 99.9
     },
     {
      "t": "intravenous",
      "s": 99.9,
      "e": 101.26
     },
     {
      "t": "administration",
      "s": 101.26,
      "e": 102.02
     },
     {
      "t": "consuming",
      "s": 102.02,
      "e": 103.28
     },
     {
      "t": "instead",
      "s": 103.28,
      "e": 103.94
     },
     {
      "t": "of",
      "s": 103.94,
      "e": 104.26
     },
     {
      "t": "merely",
      "s": 104.26,
      "e": 104.5
     },
     {
      "t": "just",
      "s": 104.5,
      "e": 105.0
     },
     {
      "t": "construing",
      "s": 105.0,
      "e": 106.14
     },
     {
      "t": "the",
      "s": 106.14,
      "e": 106.72
     },
     {
      "t": "phenomenon",
      "s": 106.72,
      "e": 107.08
     },
     {
      "t": "in",
      "s": 107.08,
      "e": 107.68
     },
     {
      "t": "recollection",
      "s": 107.68,
      "e": 108.34
     },
     {
      "t": "ensuing",
      "s": 108.34,
      "e": 109.24
     }
    ],
    "phrase": 1
   },
   {
    "start": 109.24,
    "end": 116.04,
    "text": "now it seems I have clarity assigned and I'm merely describing the methamphetamime",
    "words": [
     {
      "t": "now",
      "s": 109.24,
      "e": 110.3
     },
     {
      "t": "it",
      "s": 110.3,
      "e": 110.52
     },
     {
      "t": "seems",
      "s": 110.52,
      "e": 110.74
     },
     {
      "t": "I",
      "s": 110.74,
      "e": 111.02
     },
     {
      "t": "have",
      "s": 111.02,
      "e": 111.26
     },
     {
      "t": "clarity",
      "s": 111.26,
      "e": 111.72
     },
     {
      "t": "assigned",
      "s": 111.72,
      "e": 112.54
     },
     {
      "t": "and",
      "s": 112.54,
      "e": 112.9
     },
     {
      "t": "I'm",
      "s": 112.9,
      "e": 113.12
     },
     {
      "t": "merely",
      "s": 113.12,
      "e": 113.42
     },
     {
      "t": "describing",
      "s": 113.42,
      "e": 114.3
     },
     {
      "t": "the",
      "s": 114.3,
      "e": 114.74
     },
     {
      "t": "methamphetamime",
      "s": 114.74,
      "e": 116.04
     }
    ],
    "phrase": 1
   },
   {
    "start": 116.04,
    "end": 124.24,
    "text": "not to get too mad at wither eyes but one could not trust such to the methamphetamime",
    "words": [
     {
      "t": "not",
      "s": 116.04,
      "e": 116.64
     },
     {
      "t": "to",
      "s": 116.64,
      "e": 116.84
     },
     {
      "t": "get",
      "s": 116.84,
      "e": 117.04
     },
     {
      "t": "too",
      "s": 117.04,
      "e": 117.26
     },
     {
      "t": "mad",
      "s": 117.26,
      "e": 117.52
     },
     {
      "t": "at",
      "s": 117.52,
      "e": 117.7
     },
     {
      "t": "wither",
      "s": 117.7,
      "e": 118.22
     },
     {
      "t": "eyes",
      "s": 118.22,
      "e": 118.68
     },
     {
      "t": "but",
      "s": 118.68,
      "e": 119.02
     },
     {
      "t": "one",
      "s": 119.02,
      "e": 119.28
     },
     {
      "t": "could",
      "s": 119.28,
      "e": 119.48
     },
     {
      "t": "not",
      "s": 119.48,
      "e": 119.82
     },
     {
      "t": "trust",
      "s": 119.82,
      "e": 120.42
     },
     {
      "t": "such",
      "s": 120.42,
      "e": 121.88
     },
     {
      "t": "to",
      "s": 121.88,
      "e": 122.2
     },
     {
      "t": "the",
      "s": 122.2,
      "e": 122.44
     },
     {
      "t": "methamphetamime",
      "s": 122.44,
      "e": 124.24
     }
    ],
    "phrase": 1
   },
   {
    "start": 139.24,
    "end": 139.72,
    "text": ".",
    "words": [
     {
      "t": ".",
      "s": 139.24,
      "e": 139.72
     }
    ],
    "phrase": 2
   }
  ]
 },
 {
  "id": "998e53fc-672a-4c99-b8e9-309caa4e5420",
  "title": "no sense in senselessness",
  "youtubeId": "wxOj98cFnN8",
  "playlist": "retro",
  "duration": 210.374,
  "lines": [
   {
    "start": 14.34,
    "end": 22.74,
    "text": "no sense in senseless missives for everyone already new and knows what there is to be known within",
    "words": [
     {
      "t": "no",
      "s": 14.34,
      "e": 15.16
     },
     {
      "t": "sense",
      "s": 15.16,
      "e": 15.98
     },
     {
      "t": "in",
      "s": 15.98,
      "e": 16.22
     },
     {
      "t": "senseless",
      "s": 16.22,
      "e": 16.72
     },
     {
      "t": "missives",
      "s": 16.72,
      "e": 17.42
     },
     {
      "t": "for",
      "s": 17.42,
      "e": 18.42
     },
     {
      "t": "everyone",
      "s": 18.42,
      "e": 18.92
     },
     {
      "t": "already",
      "s": 18.92,
      "e": 19.52
     },
     {
      "t": "new",
      "s": 19.52,
      "e": 19.96
     },
     {
      "t": "and",
      "s": 19.96,
      "e": 20.16
     },
     {
      "t": "knows",
      "s": 20.16,
      "e": 20.42
     },
     {
      "t": "what",
      "s": 20.42,
      "e": 20.68
     },
     {
      "t": "there",
      "s": 20.68,
      "e": 20.94
     },
     {
      "t": "is",
      "s": 20.94,
      "e": 21.46
     },
     {
      "t": "to",
      "s": 21.46,
      "e": 21.84
     },
     {
      "t": "be",
      "s": 21.84,
      "e": 22.08
     },
     {
      "t": "known",
      "s": 22.08,
      "e": 22.36
     },
     {
      "t": "within",
      "s": 22.36,
      "e": 22.74
     }
    ],
    "phrase": 0
   },
   {
    "start": 22.74,
    "end": 31.34,
    "text": "this bullshit you got me fucked up just a little bit on some groundhog day shit like I come through",
    "words": [
     {
      "t": "this",
      "s": 22.74,
      "e": 23.04
     },
     {
      "t": "bullshit",
      "s": 23.04,
      "e": 23.78
     },
     {
      "t": "you",
      "s": 23.78,
      "e": 24.18
     },
     {
      "t": "got",
      "s": 24.18,
      "e": 24.42
     },
     {
      "t": "me",
      "s": 24.42,
      "e": 24.6
     },
     {
      "t": "fucked",
      "s": 24.6,
      "e": 25.08
     },
     {
      "t": "up",
      "s": 25.08,
      "e": 25.48
     },
     {
      "t": "just",
      "s": 25.48,
      "e": 25.84
     },
     {
      "t": "a",
      "s": 25.84,
      "e": 26.1
     },
     {
      "t": "little",
      "s": 26.1,
      "e": 26.5
     },
     {
      "t": "bit",
      "s": 26.5,
      "e": 26.98
     },
     {
      "t": "on",
      "s": 26.98,
      "e": 27.3
     },
     {
      "t": "some",
      "s": 27.3,
      "e": 27.52
     },
     {
      "t": "groundhog",
      "s": 27.52,
      "e": 28.42
     },
     {
      "t": "day",
      "s": 28.42,
      "e": 28.88
     },
     {
      "t": "shit",
      "s": 28.88,
      "e": 29.28
     },
     {
      "t": "like",
      "s": 29.28,
      "e": 30.64
     },
     {
      "t": "I",
      "s": 30.64,
      "e": 30.82
     },
     {
      "t": "come",
      "s": 30.82,
      "e": 31.06
     },
     {
      "t": "through",
      "s": 31.06,
      "e": 31.34
     }
    ],
    "phrase": 0
   },
   {
    "start": 31.34,
    "end": 35.76,
    "text": "and yet again it's just some true or false reminder but it ain't that serious so I'm just",
    "words": [
     {
      "t": "and",
      "s": 31.34,
      "e": 31.52
     },
     {
      "t": "yet",
      "s": 31.52,
      "e": 31.68
     },
     {
      "t": "again",
      "s": 31.68,
      "e": 32.12
     },
     {
      "t": "it's",
      "s": 32.12,
      "e": 32.54
     },
     {
      "t": "just",
      "s": 32.54,
      "e": 32.64
     },
     {
      "t": "some",
      "s": 32.64,
      "e": 32.84
     },
     {
      "t": "true",
      "s": 32.84,
      "e": 33.06
     },
     {
      "t": "or",
      "s": 33.06,
      "e": 33.2
     },
     {
      "t": "false",
      "s": 33.2,
      "e": 33.42
     },
     {
      "t": "reminder",
      "s": 33.42,
      "e": 33.86
     },
     {
      "t": "but",
      "s": 33.86,
      "e": 34.1
     },
     {
      "t": "it",
      "s": 34.1,
      "e": 34.22
     },
     {
      "t": "ain't",
      "s": 34.22,
      "e": 34.4
     },
     {
      "t": "that",
      "s": 34.4,
      "e": 34.56
     },
     {
      "t": "serious",
      "s": 34.56,
      "e": 35.02
     },
     {
      "t": "so",
      "s": 35.02,
      "e": 35.36
     },
     {
      "t": "I'm",
      "s": 35.36,
      "e": 35.56
     },
     {
      "t": "just",
      "s": 35.56,
      "e": 35.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 35.76,
    "end": 40.92,
    "text": "gonna construe all these calls to be a sign for something like an opportunity and if you",
    "words": [
     {
      "t": "gonna",
      "s": 35.76,
      "e": 36.22
     },
     {
      "t": "construe",
      "s": 36.22,
      "e": 36.8
     },
     {
      "t": "all",
      "s": 36.8,
      "e": 37.1
     },
     {
      "t": "these",
      "s": 37.1,
      "e": 37.26
     },
     {
      "t": "calls",
      "s": 37.26,
      "e": 37.54
     },
     {
      "t": "to",
      "s": 37.54,
      "e": 37.78
     },
     {
      "t": "be",
      "s": 37.78,
      "e": 37.94
     },
     {
      "t": "a",
      "s": 37.94,
      "e": 38.16
     },
     {
      "t": "sign",
      "s": 38.16,
      "e": 38.36
     },
     {
      "t": "for",
      "s": 38.36,
      "e": 38.6
     },
     {
      "t": "something",
      "s": 38.6,
      "e": 38.88
     },
     {
      "t": "like",
      "s": 38.88,
      "e": 39.22
     },
     {
      "t": "an",
      "s": 39.22,
      "e": 39.4
     },
     {
      "t": "opportunity",
      "s": 39.4,
      "e": 40.02
     },
     {
      "t": "and",
      "s": 40.02,
      "e": 40.64
     },
     {
      "t": "if",
      "s": 40.64,
      "e": 40.8
     },
     {
      "t": "you",
      "s": 40.8,
      "e": 40.92
     }
    ],
    "phrase": 0
   },
   {
    "start": 40.92,
    "end": 46.74,
    "text": "knock your impunity is lost to the chronological methodical I hope you understand that this",
    "words": [
     {
      "t": "knock",
      "s": 40.92,
      "e": 41.18
     },
     {
      "t": "your",
      "s": 41.18,
      "e": 41.44
     },
     {
      "t": "impunity",
      "s": 41.44,
      "e": 41.94
     },
     {
      "t": "is",
      "s": 41.94,
      "e": 42.24
     },
     {
      "t": "lost",
      "s": 42.24,
      "e": 42.54
     },
     {
      "t": "to",
      "s": 42.54,
      "e": 42.92
     },
     {
      "t": "the",
      "s": 42.92,
      "e": 43.02
     },
     {
      "t": "chronological",
      "s": 43.02,
      "e": 43.72
     },
     {
      "t": "methodical",
      "s": 43.72,
      "e": 44.7
     },
     {
      "t": "I",
      "s": 44.7,
      "e": 45.1
     },
     {
      "t": "hope",
      "s": 45.1,
      "e": 45.26
     },
     {
      "t": "you",
      "s": 45.26,
      "e": 45.42
     },
     {
      "t": "understand",
      "s": 45.42,
      "e": 45.92
     },
     {
      "t": "that",
      "s": 45.92,
      "e": 46.38
     },
     {
      "t": "this",
      "s": 46.38,
      "e": 46.74
     }
    ],
    "phrase": 0
   },
   {
    "start": 46.74,
    "end": 52.52,
    "text": "is not just some silly ontological tar pit but you can get trapped if you ain't careful with the",
    "words": [
     {
      "t": "is",
      "s": 46.74,
      "e": 46.84
     },
     {
      "t": "not",
      "s": 46.84,
      "e": 47.06
     },
     {
      "t": "just",
      "s": 47.06,
      "e": 47.3
     },
     {
      "t": "some",
      "s": 47.3,
      "e": 47.56
     },
     {
      "t": "silly",
      "s": 47.56,
      "e": 47.9
     },
     {
      "t": "ontological",
      "s": 47.9,
      "e": 48.72
     },
     {
      "t": "tar",
      "s": 48.72,
      "e": 49.22
     },
     {
      "t": "pit",
      "s": 49.22,
      "e": 49.64
     },
     {
      "t": "but",
      "s": 49.64,
      "e": 50.16
     },
     {
      "t": "you",
      "s": 50.16,
      "e": 50.34
     },
     {
      "t": "can",
      "s": 50.34,
      "e": 50.48
     },
     {
      "t": "get",
      "s": 50.48,
      "e": 50.68
     },
     {
      "t": "trapped",
      "s": 50.68,
      "e": 51.1
     },
     {
      "t": "if",
      "s": 51.1,
      "e": 51.48
     },
     {
      "t": "you",
      "s": 51.48,
      "e": 51.62
     },
     {
      "t": "ain't",
      "s": 51.62,
      "e": 51.78
     },
     {
      "t": "careful",
      "s": 51.78,
      "e": 52.16
     },
     {
      "t": "with",
      "s": 52.16,
      "e": 52.4
     },
     {
      "t": "the",
      "s": 52.4,
      "e": 52.52
     }
    ],
    "phrase": 0
   },
   {
    "start": 52.52,
    "end": 58.28,
    "text": "star split and casting itself down to earth guess it's kinda like an apocalyptic marvelous hard",
    "words": [
     {
      "t": "star",
      "s": 52.52,
      "e": 52.82
     },
     {
      "t": "split",
      "s": 52.82,
      "e": 53.26
     },
     {
      "t": "and",
      "s": 53.26,
      "e": 53.7
     },
     {
      "t": "casting",
      "s": 53.7,
      "e": 54.06
     },
     {
      "t": "itself",
      "s": 54.06,
      "e": 54.46
     },
     {
      "t": "down",
      "s": 54.46,
      "e": 54.82
     },
     {
      "t": "to",
      "s": 54.82,
      "e": 55.02
     },
     {
      "t": "earth",
      "s": 55.02,
      "e": 55.26
     },
     {
      "t": "guess",
      "s": 55.26,
      "e": 55.7
     },
     {
      "t": "it's",
      "s": 55.7,
      "e": 55.92
     },
     {
      "t": "kinda",
      "s": 55.92,
      "e": 56.18
     },
     {
      "t": "like",
      "s": 56.18,
      "e": 56.42
     },
     {
      "t": "an",
      "s": 56.42,
      "e": 56.56
     },
     {
      "t": "apocalyptic",
      "s": 56.56,
      "e": 57.12
     },
     {
      "t": "marvelous",
      "s": 57.12,
      "e": 57.68
     },
     {
      "t": "hard",
      "s": 57.68,
      "e": 58.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 58.28,
    "end": 63.62,
    "text": "hit it ain't the same but all I got is a guitar pick and it ain't quite what you might think of",
    "words": [
     {
      "t": "hit",
      "s": 58.28,
      "e": 58.56
     },
     {
      "t": "it",
      "s": 58.56,
      "e": 58.96
     },
     {
      "t": "ain't",
      "s": 58.96,
      "e": 59.08
     },
     {
      "t": "the",
      "s": 59.08,
      "e": 59.24
     },
     {
      "t": "same",
      "s": 59.24,
      "e": 59.56
     },
     {
      "t": "but",
      "s": 59.56,
      "e": 59.74
     },
     {
      "t": "all",
      "s": 59.74,
      "e": 59.86
     },
     {
      "t": "I",
      "s": 59.86,
      "e": 59.96
     },
     {
      "t": "got",
      "s": 59.96,
      "e": 60.12
     },
     {
      "t": "is",
      "s": 60.12,
      "e": 60.36
     },
     {
      "t": "a",
      "s": 60.36,
      "e": 60.46
     },
     {
      "t": "guitar",
      "s": 60.46,
      "e": 60.82
     },
     {
      "t": "pick",
      "s": 60.82,
      "e": 61.24
     },
     {
      "t": "and",
      "s": 61.24,
      "e": 61.68
     },
     {
      "t": "it",
      "s": 61.68,
      "e": 61.78
     },
     {
      "t": "ain't",
      "s": 61.78,
      "e": 61.94
     },
     {
      "t": "quite",
      "s": 61.94,
      "e": 62.18
     },
     {
      "t": "what",
      "s": 62.18,
      "e": 62.42
     },
     {
      "t": "you",
      "s": 62.42,
      "e": 62.58
     },
     {
      "t": "might",
      "s": 62.58,
      "e": 62.78
     },
     {
      "t": "think",
      "s": 62.78,
      "e": 63.22
     },
     {
      "t": "of",
      "s": 63.22,
      "e": 63.62
     }
    ],
    "phrase": 0
   },
   {
    "start": 63.62,
    "end": 70.16,
    "text": "as Kevlar equipped but nothing is bulletproof anyway so gimme your best shot and I'll shit",
    "words": [
     {
      "t": "as",
      "s": 63.62,
      "e": 63.98
     },
     {
      "t": "Kevlar",
      "s": 63.98,
      "e": 64.54
     },
     {
      "t": "equipped",
      "s": 64.54,
      "e": 65.02
     },
     {
      "t": "but",
      "s": 65.02,
      "e": 65.54
     },
     {
      "t": "nothing",
      "s": 65.54,
      "e": 65.9
     },
     {
      "t": "is",
      "s": 65.9,
      "e": 66.12
     },
     {
      "t": "bulletproof",
      "s": 66.12,
      "e": 66.78
     },
     {
      "t": "anyway",
      "s": 66.78,
      "e": 67.3
     },
     {
      "t": "so",
      "s": 67.3,
      "e": 67.88
     },
     {
      "t": "gimme",
      "s": 67.88,
      "e": 68.14
     },
     {
      "t": "your",
      "s": 68.14,
      "e": 68.38
     },
     {
      "t": "best",
      "s": 68.38,
      "e": 68.68
     },
     {
      "t": "shot",
      "s": 68.68,
      "e": 69.12
     },
     {
      "t": "and",
      "s": 69.12,
      "e": 69.72
     },
     {
      "t": "I'll",
      "s": 69.72,
      "e": 69.9
     },
     {
      "t": "shit",
      "s": 69.9,
      "e": 70.16
     }
    ],
    "phrase": 0
   },
   {
    "start": 70.16,
    "end": 75.6,
    "text": "out the spot till all that's left is fecal matter deposited in every last nuke and cranny",
    "words": [
     {
      "t": "out",
      "s": 70.16,
      "e": 70.34
     },
     {
      "t": "the",
      "s": 70.34,
      "e": 70.54
     },
     {
      "t": "spot",
      "s": 70.54,
      "e": 70.98
     },
     {
      "t": "till",
      "s": 70.98,
      "e": 71.46
     },
     {
      "t": "all",
      "s": 71.46,
      "e": 71.64
     },
     {
      "t": "that's",
      "s": 71.64,
      "e": 71.86
     },
     {
      "t": "left",
      "s": 71.86,
      "e": 72.08
     },
     {
      "t": "is",
      "s": 72.08,
      "e": 72.3
     },
     {
      "t": "fecal",
      "s": 72.3,
      "e": 72.7
     },
     {
      "t": "matter",
      "s": 72.7,
      "e": 73.0
     },
     {
      "t": "deposited",
      "s": 73.0,
      "e": 73.66
     },
     {
      "t": "in",
      "s": 73.66,
      "e": 73.92
     },
     {
      "t": "every",
      "s": 73.92,
      "e": 74.16
     },
     {
      "t": "last",
      "s": 74.16,
      "e": 74.54
     },
     {
      "t": "nuke",
      "s": 74.54,
      "e": 74.94
     },
     {
      "t": "and",
      "s": 74.94,
      "e": 75.08
     },
     {
      "t": "cranny",
      "s": 75.08,
      "e": 75.6
     }
    ],
    "phrase": 0
   },
   {
    "start": 76.68,
    "end": 84.52,
    "text": "after you think you got me figured but I'm not exactly what I present myself and how it is",
    "words": [
     {
      "t": "after",
      "s": 76.68,
      "e": 77.2
     },
     {
      "t": "you",
      "s": 77.2,
      "e": 77.38
     },
     {
      "t": "think",
      "s": 77.38,
      "e": 77.58
     },
     {
      "t": "you",
      "s": 77.58,
      "e": 77.74
     },
     {
      "t": "got",
      "s": 77.74,
      "e": 78.0
     },
     {
      "t": "me",
      "s": 78.0,
      "e": 78.2
     },
     {
      "t": "figured",
      "s": 78.2,
      "e": 78.72
     },
     {
      "t": "but",
      "s": 78.72,
      "e": 80.46
     },
     {
      "t": "I'm",
      "s": 80.46,
      "e": 80.64
     },
     {
      "t": "not",
      "s": 80.64,
      "e": 80.82
     },
     {
      "t": "exactly",
      "s": 80.82,
      "e": 81.42
     },
     {
      "t": "what",
      "s": 81.42,
      "e": 81.62
     },
     {
      "t": "I",
      "s": 81.62,
      "e": 81.76
     },
     {
      "t": "present",
      "s": 81.76,
      "e": 82.18
     },
     {
      "t": "myself",
      "s": 82.18,
      "e": 82.94
     },
     {
      "t": "and",
      "s": 82.94,
      "e": 83.56
     },
     {
      "t": "how",
      "s": 83.56,
      "e": 83.9
     },
     {
      "t": "it",
      "s": 83.9,
      "e": 84.1
     },
     {
      "t": "is",
      "s": 84.1,
      "e": 84.52
     }
    ],
    "phrase": 0
   },
   {
    "start": 85.2,
    "end": 86.44,
    "text": "that is configured",
    "words": [
     {
      "t": "that",
      "s": 85.2,
      "e": 85.46
     },
     {
      "t": "is",
      "s": 85.46,
      "e": 85.7
     },
     {
      "t": "configured",
      "s": 85.7,
      "e": 86.44
     }
    ],
    "phrase": 0
   },
   {
    "start": 93.12,
    "end": 99.1,
    "text": "yeah bitch please I get them all they need and then I walk away as I please because I don't",
    "words": [
     {
      "t": "yeah",
      "s": 93.12,
      "e": 93.64
     },
     {
      "t": "bitch",
      "s": 93.64,
      "e": 94.16
     },
     {
      "t": "please",
      "s": 94.16,
      "e": 94.8
     },
     {
      "t": "I",
      "s": 94.8,
      "e": 95.32
     },
     {
      "t": "get",
      "s": 95.32,
      "e": 95.52
     },
     {
      "t": "them",
      "s": 95.52,
      "e": 95.66
     },
     {
      "t": "all",
      "s": 95.66,
      "e": 95.84
     },
     {
      "t": "they",
      "s": 95.84,
      "e": 96.06
     },
     {
      "t": "need",
      "s": 96.06,
      "e": 96.42
     },
     {
      "t": "and",
      "s": 96.42,
      "e": 96.64
     },
     {
      "t": "then",
      "s": 96.64,
      "e": 96.78
     },
     {
      "t": "I",
      "s": 96.78,
      "e": 96.9
     },
     {
      "t": "walk",
      "s": 96.9,
      "e": 97.16
     },
     {
      "t": "away",
      "s": 97.16,
      "e": 97.46
     },
     {
      "t": "as",
      "s": 97.46,
      "e": 97.88
     },
     {
      "t": "I",
      "s": 97.88,
      "e": 98.04
     },
     {
      "t": "please",
      "s": 98.04,
      "e": 98.34
     },
     {
      "t": "because",
      "s": 98.34,
      "e": 98.68
     },
     {
      "t": "I",
      "s": 98.68,
      "e": 98.84
     },
     {
      "t": "don't",
      "s": 98.84,
      "e": 99.1
     }
    ],
    "phrase": 1
   },
   {
    "start": 101.42,
    "end": 105.38,
    "text": "want to know what it's like I doubt that but we'll see he'll be the artistic one that",
    "words": [
     {
      "t": "want",
      "s": 101.42,
      "e": 101.82
     },
     {
      "t": "to",
      "s": 101.82,
      "e": 102.22
     },
     {
      "t": "know",
      "s": 102.22,
      "e": 102.88
     },
     {
      "t": "what",
      "s": 102.88,
      "e": 103.02
     },
     {
      "t": "it's",
      "s": 103.02,
      "e": 103.18
     },
     {
      "t": "like",
      "s": 103.18,
      "e": 103.3
     },
     {
      "t": "I",
      "s": 103.3,
      "e": 103.52
     },
     {
      "t": "doubt",
      "s": 103.52,
      "e": 103.66
     },
     {
      "t": "that",
      "s": 103.66,
      "e": 103.88
     },
     {
      "t": "but",
      "s": 103.88,
      "e": 104.0
     },
     {
      "t": "we'll",
      "s": 104.0,
      "e": 104.12
     },
     {
      "t": "see",
      "s": 104.12,
      "e": 104.28
     },
     {
      "t": "he'll",
      "s": 104.28,
      "e": 104.5
     },
     {
      "t": "be",
      "s": 104.5,
      "e": 104.6
     },
     {
      "t": "the",
      "s": 104.6,
      "e": 104.74
     },
     {
      "t": "artistic",
      "s": 104.74,
      "e": 105.02
     },
     {
      "t": "one",
      "s": 105.02,
      "e": 105.22
     },
     {
      "t": "that",
      "s": 105.22,
      "e": 105.38
     }
    ],
    "phrase": 2
   },
   {
    "start": 105.38,
    "end": 108.76,
    "text": "can maybe never deceive except for every time the mouth opens up to even breathe even it seems",
    "words": [
     {
      "t": "can",
      "s": 105.38,
      "e": 105.46
     },
     {
      "t": "maybe",
      "s": 105.46,
      "e": 105.64
     },
     {
      "t": "never",
      "s": 105.64,
      "e": 105.88
     },
     {
      "t": "deceive",
      "s": 105.88,
      "e": 106.24
     },
     {
      "t": "except",
      "s": 106.24,
      "e": 106.54
     },
     {
      "t": "for",
      "s": 106.54,
      "e": 106.72
     },
     {
      "t": "every",
      "s": 106.72,
      "e": 106.9
     },
     {
      "t": "time",
      "s": 106.9,
      "e": 107.08
     },
     {
      "t": "the",
      "s": 107.08,
      "e": 107.16
     },
     {
      "t": "mouth",
      "s": 107.16,
      "e": 107.34
     },
     {
      "t": "opens",
      "s": 107.34,
      "e": 107.54
     },
     {
      "t": "up",
      "s": 107.54,
      "e": 107.7
     },
     {
      "t": "to",
      "s": 107.7,
      "e": 107.82
     },
     {
      "t": "even",
      "s": 107.82,
      "e": 108.04
     },
     {
      "t": "breathe",
      "s": 108.04,
      "e": 108.24
     },
     {
      "t": "even",
      "s": 108.24,
      "e": 108.54
     },
     {
      "t": "it",
      "s": 108.54,
      "e": 108.68
     },
     {
      "t": "seems",
      "s": 108.68,
      "e": 108.76
     }
    ],
    "phrase": 2
   },
   {
    "start": 108.76,
    "end": 112.84,
    "text": "that this is just another trap trap trap trap trap I'm smoking my hair while making that heat",
    "words": [
     {
      "t": "that",
      "s": 108.76,
      "e": 108.92
     },
     {
      "t": "this",
      "s": 108.92,
      "e": 109.06
     },
     {
      "t": "is",
      "s": 109.06,
      "e": 109.14
     },
     {
      "t": "just",
      "s": 109.14,
      "e": 109.3
     },
     {
      "t": "another",
      "s": 109.3,
      "e": 109.56
     },
     {
      "t": "trap",
      "s": 109.56,
      "e": 109.84
     },
     {
      "t": "trap",
      "s": 109.84,
      "e": 110.14
     },
     {
      "t": "trap",
      "s": 110.14,
      "e": 110.42
     },
     {
      "t": "trap",
      "s": 110.42,
      "e": 110.7
     },
     {
      "t": "trap",
      "s": 110.7,
      "e": 110.82
     },
     {
      "t": "I'm",
      "s": 110.82,
      "e": 111.08
     },
     {
      "t": "smoking",
      "s": 111.08,
      "e": 111.3
     },
     {
      "t": "my",
      "s": 111.3,
      "e": 111.58
     },
     {
      "t": "hair",
      "s": 111.58,
      "e": 111.84
     },
     {
      "t": "while",
      "s": 111.84,
      "e": 112.02
     },
     {
      "t": "making",
      "s": 112.02,
      "e": 112.28
     },
     {
      "t": "that",
      "s": 112.28,
      "e": 112.54
     },
     {
      "t": "heat",
      "s": 112.54,
      "e": 112.84
     }
    ],
    "phrase": 2
   },
   {
    "start": 112.84,
    "end": 117.76,
    "text": "escape that's why it's always so cold honestly no cat I'm a sad I ain't heard of that in fact",
    "words": [
     {
      "t": "escape",
      "s": 112.84,
      "e": 113.18
     },
     {
      "t": "that's",
      "s": 113.18,
      "e": 113.88
     },
     {
      "t": "why",
      "s": 113.88,
      "e": 113.98
     },
     {
      "t": "it's",
      "s": 113.98,
      "e": 114.14
     },
     {
      "t": "always",
      "s": 114.14,
      "e": 114.26
     },
     {
      "t": "so",
      "s": 114.26,
      "e": 114.5
     },
     {
      "t": "cold",
      "s": 114.5,
      "e": 114.8
     },
     {
      "t": "honestly",
      "s": 114.8,
      "e": 115.14
     },
     {
      "t": "no",
      "s": 115.14,
      "e": 115.48
     },
     {
      "t": "cat",
      "s": 115.48,
      "e": 115.74
     },
     {
      "t": "I'm",
      "s": 115.74,
      "e": 115.94
     },
     {
      "t": "a",
      "s": 115.94,
      "e": 116.06
     },
     {
      "t": "sad",
      "s": 116.06,
      "e": 116.26
     },
     {
      "t": "I",
      "s": 116.26,
      "e": 116.44
     },
     {
      "t": "ain't",
      "s": 116.44,
      "e": 116.58
     },
     {
      "t": "heard",
      "s": 116.58,
      "e": 116.76
     },
     {
      "t": "of",
      "s": 116.76,
      "e": 116.96
     },
     {
      "t": "that",
      "s": 116.96,
      "e": 117.26
     },
     {
      "t": "in",
      "s": 117.26,
      "e": 117.46
     },
     {
      "t": "fact",
      "s": 117.46,
      "e": 117.76
     }
    ],
    "phrase": 2
   },
   {
    "start": 117.76,
    "end": 121.22,
    "text": "why can't you see think I don't understand but the only thing that follows is the master",
    "words": [
     {
      "t": "why",
      "s": 117.76,
      "e": 118.22
     },
     {
      "t": "can't",
      "s": 118.22,
      "e": 118.42
     },
     {
      "t": "you",
      "s": 118.42,
      "e": 118.42
     },
     {
      "t": "see",
      "s": 118.42,
      "e": 118.58
     },
     {
      "t": "think",
      "s": 118.58,
      "e": 118.76
     },
     {
      "t": "I",
      "s": 118.76,
      "e": 118.88
     },
     {
      "t": "don't",
      "s": 118.88,
      "e": 119.02
     },
     {
      "t": "understand",
      "s": 119.02,
      "e": 119.56
     },
     {
      "t": "but",
      "s": 119.56,
      "e": 119.86
     },
     {
      "t": "the",
      "s": 119.86,
      "e": 119.96
     },
     {
      "t": "only",
      "s": 119.96,
      "e": 120.14
     },
     {
      "t": "thing",
      "s": 120.14,
      "e": 120.32
     },
     {
      "t": "that",
      "s": 120.32,
      "e": 120.46
     },
     {
      "t": "follows",
      "s": 120.46,
      "e": 120.68
     },
     {
      "t": "is",
      "s": 120.68,
      "e": 120.86
     },
     {
      "t": "the",
      "s": 120.86,
      "e": 120.98
     },
     {
      "t": "master",
      "s": 120.98,
      "e": 121.22
     }
    ],
    "phrase": 2
   },
   {
    "start": 121.22,
    "end": 126.8,
    "text": "plan follow with the north because walk them insects man but also it's really just",
    "words": [
     {
      "t": "plan",
      "s": 121.22,
      "e": 121.68
     },
     {
      "t": "follow",
      "s": 121.68,
      "e": 122.12
     },
     {
      "t": "with",
      "s": 122.12,
      "e": 122.34
     },
     {
      "t": "the",
      "s": 122.34,
      "e": 122.46
     },
     {
      "t": "north",
      "s": 122.46,
      "e": 122.62
     },
     {
      "t": "because",
      "s": 122.62,
      "e": 122.88
     },
     {
      "t": "walk",
      "s": 122.88,
      "e": 123.14
     },
     {
      "t": "them",
      "s": 123.14,
      "e": 123.38
     },
     {
      "t": "insects",
      "s": 123.38,
      "e": 123.78
     },
     {
      "t": "man",
      "s": 123.78,
      "e": 124.2
     },
     {
      "t": "but",
      "s": 124.2,
      "e": 125.34
     },
     {
      "t": "also",
      "s": 125.34,
      "e": 125.8
     },
     {
      "t": "it's",
      "s": 125.8,
      "e": 126.18
     },
     {
      "t": "really",
      "s": 126.18,
      "e": 126.4
     },
     {
      "t": "just",
      "s": 126.4,
      "e": 126.8
     }
    ],
    "phrase": 2
   },
   {
    "start": 126.8,
    "end": 132.58,
    "text": "maturation or scratch that damn just masturbation endlessly that I excel at",
    "words": [
     {
      "t": "maturation",
      "s": 126.8,
      "e": 127.5
     },
     {
      "t": "or",
      "s": 127.5,
      "e": 127.74
     },
     {
      "t": "scratch",
      "s": 127.74,
      "e": 128.1
     },
     {
      "t": "that",
      "s": 128.1,
      "e": 128.64
     },
     {
      "t": "damn",
      "s": 128.64,
      "e": 129.26
     },
     {
      "t": "just",
      "s": 129.26,
      "e": 129.76
     },
     {
      "t": "masturbation",
      "s": 129.76,
      "e": 130.48
     },
     {
      "t": "endlessly",
      "s": 130.48,
      "e": 130.94
     },
     {
      "t": "that",
      "s": 130.94,
      "e": 131.42
     },
     {
      "t": "I",
      "s": 131.42,
      "e": 131.56
     },
     {
      "t": "excel",
      "s": 131.56,
      "e": 132.02
     },
     {
      "t": "at",
      "s": 132.02,
      "e": 132.58
     }
    ],
    "phrase": 2
   },
   {
    "start": 132.58,
    "end": 138.26,
    "text": "damn so come test come try and I might come yes if I don't die or fail to reach confirmation",
    "words": [
     {
      "t": "damn",
      "s": 132.58,
      "e": 133.2
     },
     {
      "t": "so",
      "s": 133.2,
      "e": 133.66
     },
     {
      "t": "come",
      "s": 133.66,
      "e": 133.92
     },
     {
      "t": "test",
      "s": 133.92,
      "e": 134.18
     },
     {
      "t": "come",
      "s": 134.18,
      "e": 134.42
     },
     {
      "t": "try",
      "s": 134.42,
      "e": 134.68
     },
     {
      "t": "and",
      "s": 134.68,
      "e": 134.9
     },
     {
      "t": "I",
      "s": 134.9,
      "e": 135.0
     },
     {
      "t": "might",
      "s": 135.0,
      "e": 135.16
     },
     {
      "t": "come",
      "s": 135.16,
      "e": 135.4
     },
     {
      "t": "yes",
      "s": 135.4,
      "e": 135.66
     },
     {
      "t": "if",
      "s": 135.66,
      "e": 135.86
     },
     {
      "t": "I",
      "s": 135.86,
      "e": 135.98
     },
     {
      "t": "don't",
      "s": 135.98,
      "e": 136.18
     },
     {
      "t": "die",
      "s": 136.18,
      "e": 136.48
     },
     {
      "t": "or",
      "s": 136.48,
      "e": 136.86
     },
     {
      "t": "fail",
      "s": 136.86,
      "e": 137.12
     },
     {
      "t": "to",
      "s": 137.12,
      "e": 137.32
     },
     {
      "t": "reach",
      "s": 137.32,
      "e": 137.62
     },
     {
      "t": "confirmation",
      "s": 137.62,
      "e": 138.26
     }
    ],
    "phrase": 2
   },
   {
    "start": 138.26,
    "end": 145.32,
    "text": "of whatever it is I might find as my current pet but fuck that dude fuck that guy that's just me",
    "words": [
     {
      "t": "of",
      "s": 138.26,
      "e": 138.86
     },
     {
      "t": "whatever",
      "s": 138.86,
      "e": 139.26
     },
     {
      "t": "it",
      "s": 139.26,
      "e": 139.62
     },
     {
      "t": "is",
      "s": 139.62,
      "e": 139.92
     },
     {
      "t": "I",
      "s": 139.92,
      "e": 140.06
     },
     {
      "t": "might",
      "s": 140.06,
      "e": 140.32
     },
     {
      "t": "find",
      "s": 140.32,
      "e": 141.02
     },
     {
      "t": "as",
      "s": 141.02,
      "e": 141.34
     },
     {
      "t": "my",
      "s": 141.34,
      "e": 141.54
     },
     {
      "t": "current",
      "s": 141.54,
      "e": 141.96
     },
     {
      "t": "pet",
      "s": 141.96,
      "e": 142.3
     },
     {
      "t": "but",
      "s": 142.3,
      "e": 142.54
     },
     {
      "t": "fuck",
      "s": 142.54,
      "e": 142.8
     },
     {
      "t": "that",
      "s": 142.8,
      "e": 143.04
     },
     {
      "t": "dude",
      "s": 143.04,
      "e": 143.32
     },
     {
      "t": "fuck",
      "s": 143.32,
      "e": 143.74
     },
     {
      "t": "that",
      "s": 143.74,
      "e": 144.04
     },
     {
      "t": "guy",
      "s": 144.04,
      "e": 144.34
     },
     {
      "t": "that's",
      "s": 144.34,
      "e": 144.86
     },
     {
      "t": "just",
      "s": 144.86,
      "e": 144.98
     },
     {
      "t": "me",
      "s": 144.98,
      "e": 145.32
     }
    ],
    "phrase": 2
   },
   {
    "start": 145.32,
    "end": 152.0,
    "text": "echoing the reminder of a lie it's what you want me to think that I am",
    "words": [
     {
      "t": "echoing",
      "s": 145.32,
      "e": 146.26
     },
     {
      "t": "the",
      "s": 146.26,
      "e": 146.52
     },
     {
      "t": "reminder",
      "s": 146.52,
      "e": 146.86
     },
     {
      "t": "of",
      "s": 146.86,
      "e": 147.58
     },
     {
      "t": "a",
      "s": 147.58,
      "e": 147.76
     },
     {
      "t": "lie",
      "s": 147.76,
      "e": 148.7
     },
     {
      "t": "it's",
      "s": 148.7,
      "e": 150.3
     },
     {
      "t": "what",
      "s": 150.3,
      "e": 150.42
     },
     {
      "t": "you",
      "s": 150.42,
      "e": 150.56
     },
     {
      "t": "want",
      "s": 150.56,
      "e": 150.78
     },
     {
      "t": "me",
      "s": 150.78,
      "e": 150.92
     },
     {
      "t": "to",
      "s": 150.92,
      "e": 151.06
     },
     {
      "t": "think",
      "s": 151.06,
      "e": 151.28
     },
     {
      "t": "that",
      "s": 151.28,
      "e": 151.48
     },
     {
      "t": "I",
      "s": 151.48,
      "e": 151.74
     },
     {
      "t": "am",
      "s": 151.74,
      "e": 152.0
     }
    ],
    "phrase": 2
   },
   {
    "start": 153.72,
    "end": 160.58,
    "text": "that it's all I ever have been so well damn you want me to embody the traits that I hate",
    "words": [
     {
      "t": "that",
      "s": 153.72,
      "e": 154.24
     },
     {
      "t": "it's",
      "s": 154.24,
      "e": 154.46
     },
     {
      "t": "all",
      "s": 154.46,
      "e": 154.64
     },
     {
      "t": "I",
      "s": 154.64,
      "e": 154.82
     },
     {
      "t": "ever",
      "s": 154.82,
      "e": 155.02
     },
     {
      "t": "have",
      "s": 155.02,
      "e": 155.38
     },
     {
      "t": "been",
      "s": 155.38,
      "e": 155.6
     },
     {
      "t": "so",
      "s": 155.6,
      "e": 155.92
     },
     {
      "t": "well",
      "s": 155.92,
      "e": 156.22
     },
     {
      "t": "damn",
      "s": 156.22,
      "e": 156.74
     },
     {
      "t": "you",
      "s": 156.74,
      "e": 158.16
     },
     {
      "t": "want",
      "s": 158.16,
      "e": 158.36
     },
     {
      "t": "me",
      "s": 158.36,
      "e": 158.48
     },
     {
      "t": "to",
      "s": 158.48,
      "e": 158.64
     },
     {
      "t": "embody",
      "s": 158.64,
      "e": 159.04
     },
     {
      "t": "the",
      "s": 159.04,
      "e": 159.3
     },
     {
      "t": "traits",
      "s": 159.3,
      "e": 159.7
     },
     {
      "t": "that",
      "s": 159.7,
      "e": 159.94
     },
     {
      "t": "I",
      "s": 159.94,
      "e": 160.12
     },
     {
      "t": "hate",
      "s": 160.12,
      "e": 160.58
     }
    ],
    "phrase": 3
   },
   {
    "start": 161.58,
    "end": 168.36,
    "text": "all y 'all got me fucked the fuck up and I can't wait to find another chance to attempt to free my",
    "words": [
     {
      "t": "all",
      "s": 161.58,
      "e": 162.1
     },
     {
      "t": "y",
      "s": 162.1,
      "e": 162.22
     },
     {
      "t": "'all",
      "s": 162.22,
      "e": 162.3
     },
     {
      "t": "got",
      "s": 162.3,
      "e": 162.48
     },
     {
      "t": "me",
      "s": 162.48,
      "e": 162.64
     },
     {
      "t": "fucked",
      "s": 162.64,
      "e": 163.02
     },
     {
      "t": "the",
      "s": 163.02,
      "e": 163.2
     },
     {
      "t": "fuck",
      "s": 163.2,
      "e": 163.5
     },
     {
      "t": "up",
      "s": 163.5,
      "e": 163.78
     },
     {
      "t": "and",
      "s": 163.78,
      "e": 163.94
     },
     {
      "t": "I",
      "s": 163.94,
      "e": 164.06
     },
     {
      "t": "can't",
      "s": 164.06,
      "e": 164.56
     },
     {
      "t": "wait",
      "s": 164.56,
      "e": 164.82
     },
     {
      "t": "to",
      "s": 164.82,
      "e": 166.1
     },
     {
      "t": "find",
      "s": 166.1,
      "e": 166.36
     },
     {
      "t": "another",
      "s": 166.36,
      "e": 166.68
     },
     {
      "t": "chance",
      "s": 166.68,
      "e": 167.04
     },
     {
      "t": "to",
      "s": 167.04,
      "e": 167.3
     },
     {
      "t": "attempt",
      "s": 167.3,
      "e": 167.66
     },
     {
      "t": "to",
      "s": 167.66,
      "e": 167.9
     },
     {
      "t": "free",
      "s": 167.9,
      "e": 168.1
     },
     {
      "t": "my",
      "s": 168.1,
      "e": 168.36
     }
    ],
    "phrase": 3
   },
   {
    "start": 168.36,
    "end": 176.06,
    "text": "hate free my fate from your bullshit clutches and such but really it's all too much work and I",
    "words": [
     {
      "t": "hate",
      "s": 168.36,
      "e": 168.78
     },
     {
      "t": "free",
      "s": 168.78,
      "e": 170.14
     },
     {
      "t": "my",
      "s": 170.14,
      "e": 170.38
     },
     {
      "t": "fate",
      "s": 170.38,
      "e": 170.68
     },
     {
      "t": "from",
      "s": 170.68,
      "e": 170.92
     },
     {
      "t": "your",
      "s": 170.92,
      "e": 171.08
     },
     {
      "t": "bullshit",
      "s": 171.08,
      "e": 171.6
     },
     {
      "t": "clutches",
      "s": 171.6,
      "e": 172.2
     },
     {
      "t": "and",
      "s": 172.2,
      "e": 172.42
     },
     {
      "t": "such",
      "s": 172.42,
      "e": 172.8
     },
     {
      "t": "but",
      "s": 172.8,
      "e": 173.96
     },
     {
      "t": "really",
      "s": 173.96,
      "e": 174.28
     },
     {
      "t": "it's",
      "s": 174.28,
      "e": 174.68
     },
     {
      "t": "all",
      "s": 174.68,
      "e": 174.82
     },
     {
      "t": "too",
      "s": 174.82,
      "e": 175.08
     },
     {
      "t": "much",
      "s": 175.08,
      "e": 175.38
     },
     {
      "t": "work",
      "s": 175.38,
      "e": 175.78
     },
     {
      "t": "and",
      "s": 175.78,
      "e": 175.94
     },
     {
      "t": "I",
      "s": 175.94,
      "e": 176.06
     }
    ],
    "phrase": 3
   },
   {
    "start": 176.06,
    "end": 185.84,
    "text": "don't give a fuck enough if I shit other than to blow up a toilet don't forget I keeps it",
    "words": [
     {
      "t": "don't",
      "s": 176.06,
      "e": 176.48
     },
     {
      "t": "give",
      "s": 176.48,
      "e": 176.62
     },
     {
      "t": "a",
      "s": 176.62,
      "e": 176.78
     },
     {
      "t": "fuck",
      "s": 176.78,
      "e": 177.1
     },
     {
      "t": "enough",
      "s": 177.1,
      "e": 181.06
     },
     {
      "t": "if",
      "s": 181.06,
      "e": 181.44
     },
     {
      "t": "I",
      "s": 181.44,
      "e": 181.66
     },
     {
      "t": "shit",
      "s": 181.66,
      "e": 181.9
     },
     {
      "t": "other",
      "s": 181.9,
      "e": 182.26
     },
     {
      "t": "than",
      "s": 182.26,
      "e": 182.62
     },
     {
      "t": "to",
      "s": 182.62,
      "e": 182.84
     },
     {
      "t": "blow",
      "s": 182.84,
      "e": 183.12
     },
     {
      "t": "up",
      "s": 183.12,
      "e": 183.44
     },
     {
      "t": "a",
      "s": 183.44,
      "e": 183.62
     },
     {
      "t": "toilet",
      "s": 183.62,
      "e": 183.98
     },
     {
      "t": "don't",
      "s": 183.98,
      "e": 184.38
     },
     {
      "t": "forget",
      "s": 184.38,
      "e": 184.86
     },
     {
      "t": "I",
      "s": 184.86,
      "e": 185.34
     },
     {
      "t": "keeps",
      "s": 185.34,
      "e": 185.64
     },
     {
      "t": "it",
      "s": 185.64,
      "e": 185.84
     }
    ],
    "phrase": 3
   },
   {
    "start": 185.84,
    "end": 192.26,
    "text": "legit I'm in with the quick and pain so please come through and introduce me to the stainless",
    "words": [
     {
      "t": "legit",
      "s": 185.84,
      "e": 186.22
     },
     {
      "t": "I'm",
      "s": 186.22,
      "e": 186.68
     },
     {
      "t": "in",
      "s": 186.68,
      "e": 186.76
     },
     {
      "t": "with",
      "s": 186.76,
      "e": 187.1
     },
     {
      "t": "the",
      "s": 187.1,
      "e": 187.28
     },
     {
      "t": "quick",
      "s": 187.28,
      "e": 187.56
     },
     {
      "t": "and",
      "s": 187.56,
      "e": 187.82
     },
     {
      "t": "pain",
      "s": 187.82,
      "e": 188.18
     },
     {
      "t": "so",
      "s": 188.18,
      "e": 188.88
     },
     {
      "t": "please",
      "s": 188.88,
      "e": 189.52
     },
     {
      "t": "come",
      "s": 189.52,
      "e": 189.74
     },
     {
      "t": "through",
      "s": 189.74,
      "e": 190.04
     },
     {
      "t": "and",
      "s": 190.04,
      "e": 190.28
     },
     {
      "t": "introduce",
      "s": 190.28,
      "e": 190.7
     },
     {
      "t": "me",
      "s": 190.7,
      "e": 191.2
     },
     {
      "t": "to",
      "s": 191.2,
      "e": 191.46
     },
     {
      "t": "the",
      "s": 191.46,
      "e": 191.64
     },
     {
      "t": "stainless",
      "s": 191.64,
      "e": 192.26
     }
    ],
    "phrase": 3
   },
   {
    "start": 192.94,
    "end": 206.04,
    "text": "it's not what you think it will be when I'm at the edge but give me a push to a",
    "words": [
     {
      "t": "it's",
      "s": 192.94,
      "e": 193.3
     },
     {
      "t": "not",
      "s": 193.3,
      "e": 193.44
     },
     {
      "t": "what",
      "s": 193.44,
      "e": 193.68
     },
     {
      "t": "you",
      "s": 193.68,
      "e": 193.9
     },
     {
      "t": "think",
      "s": 193.9,
      "e": 194.16
     },
     {
      "t": "it",
      "s": 194.16,
      "e": 194.44
     },
     {
      "t": "will",
      "s": 194.44,
      "e": 194.64
     },
     {
      "t": "be",
      "s": 194.64,
      "e": 194.92
     },
     {
      "t": "when",
      "s": 194.92,
      "e": 195.1
     },
     {
      "t": "I'm",
      "s": 195.1,
      "e": 195.32
     },
     {
      "t": "at",
      "s": 195.32,
      "e": 195.46
     },
     {
      "t": "the",
      "s": 195.46,
      "e": 195.64
     },
     {
      "t": "edge",
      "s": 195.64,
      "e": 196.2
     },
     {
      "t": "but",
      "s": 196.2,
      "e": 196.62
     },
     {
      "t": "give",
      "s": 196.62,
      "e": 196.84
     },
     {
      "t": "me",
      "s": 196.84,
      "e": 196.98
     },
     {
      "t": "a",
      "s": 196.98,
      "e": 197.16
     },
     {
      "t": "push",
      "s": 197.16,
      "e": 197.38
     },
     {
      "t": "to",
      "s": 197.38,
      "e": 206.02
     },
     {
      "t": "a",
      "s": 206.02,
      "e": 206.04
     }
    ],
    "phrase": 3
   },
   {
    "start": 208.94,
    "end": 210.34,
    "text": "you",
    "words": [
     {
      "t": "you",
      "s": 208.94,
      "e": 210.34
     }
    ],
    "phrase": 4
   }
  ]
 },
 {
  "id": "06c1bb44-9bb9-4e04-9cf8-aa6da95ccad3",
  "title": "OC#12: eigenstate",
  "youtubeId": "9_1zBlNhs7w",
  "playlist": "deffo",
  "duration": 298.613,
  "lines": [
   {
    "start": 0.0,
    "end": 14.52,
    "text": "closer I look further it goes the more I observe the less it flows unless I pin it down the rest shows more uncertainty",
    "words": [
     {
      "t": "closer",
      "s": 0.0,
      "e": 1.66
     },
     {
      "t": "I",
      "s": 1.66,
      "e": 1.92
     },
     {
      "t": "look",
      "s": 1.92,
      "e": 2.26
     },
     {
      "t": "further",
      "s": 2.26,
      "e": 2.82
     },
     {
      "t": "it",
      "s": 2.82,
      "e": 3.24
     },
     {
      "t": "goes",
      "s": 3.24,
      "e": 3.94
     },
     {
      "t": "the",
      "s": 3.94,
      "e": 4.58
     },
     {
      "t": "more",
      "s": 4.58,
      "e": 4.84
     },
     {
      "t": "I",
      "s": 4.84,
      "e": 5.1
     },
     {
      "t": "observe",
      "s": 5.1,
      "e": 5.58
     },
     {
      "t": "the",
      "s": 5.58,
      "e": 5.92
     },
     {
      "t": "less",
      "s": 5.92,
      "e": 6.24
     },
     {
      "t": "it",
      "s": 6.24,
      "e": 6.46
     },
     {
      "t": "flows",
      "s": 6.46,
      "e": 7.12
     },
     {
      "t": "unless",
      "s": 7.12,
      "e": 8.06
     },
     {
      "t": "I",
      "s": 8.06,
      "e": 8.52
     },
     {
      "t": "pin",
      "s": 8.52,
      "e": 8.9
     },
     {
      "t": "it",
      "s": 8.9,
      "e": 9.1
     },
     {
      "t": "down",
      "s": 9.1,
      "e": 9.46
     },
     {
      "t": "the",
      "s": 9.46,
      "e": 9.72
     },
     {
      "t": "rest",
      "s": 9.72,
      "e": 10.3
     },
     {
      "t": "shows",
      "s": 10.3,
      "e": 11.14
     },
     {
      "t": "more",
      "s": 11.14,
      "e": 12.76
     },
     {
      "t": "uncertainty",
      "s": 12.76,
      "e": 14.52
     }
    ],
    "phrase": 0
   },
   {
    "start": 14.52,
    "end": 22.0,
    "text": "at the end of my nose",
    "words": [
     {
      "t": "at",
      "s": 14.52,
      "e": 17.08
     },
     {
      "t": "the",
      "s": 17.08,
      "e": 17.44
     },
     {
      "t": "end",
      "s": 17.44,
      "e": 18.16
     },
     {
      "t": "of",
      "s": 18.16,
      "e": 18.98
     },
     {
      "t": "my",
      "s": 18.98,
      "e": 19.64
     },
     {
      "t": "nose",
      "s": 19.64,
      "e": 22.0
     }
    ],
    "phrase": 0
   },
   {
    "start": 22.0,
    "end": 30.4,
    "text": "myself as I know it the evidence could I show it the internal proponents behind external components",
    "words": [
     {
      "t": "myself",
      "s": 22.0,
      "e": 22.68
     },
     {
      "t": "as",
      "s": 22.68,
      "e": 23.02
     },
     {
      "t": "I",
      "s": 23.02,
      "e": 23.16
     },
     {
      "t": "know",
      "s": 23.16,
      "e": 23.34
     },
     {
      "t": "it",
      "s": 23.34,
      "e": 23.54
     },
     {
      "t": "the",
      "s": 23.54,
      "e": 23.76
     },
     {
      "t": "evidence",
      "s": 23.76,
      "e": 24.26
     },
     {
      "t": "could",
      "s": 24.26,
      "e": 24.56
     },
     {
      "t": "I",
      "s": 24.56,
      "e": 24.74
     },
     {
      "t": "show",
      "s": 24.74,
      "e": 25.06
     },
     {
      "t": "it",
      "s": 25.06,
      "e": 25.54
     },
     {
      "t": "the",
      "s": 25.54,
      "e": 25.92
     },
     {
      "t": "internal",
      "s": 25.92,
      "e": 26.44
     },
     {
      "t": "proponents",
      "s": 26.44,
      "e": 27.44
     },
     {
      "t": "behind",
      "s": 27.44,
      "e": 28.16
     },
     {
      "t": "external",
      "s": 28.16,
      "e": 29.1
     },
     {
      "t": "components",
      "s": 29.1,
      "e": 30.4
     }
    ],
    "phrase": 0
   },
   {
    "start": 30.98,
    "end": 38.4,
    "text": "I told you I turned the mirror back on the mirror I keep dear intact intact without cracks or shatters the self left in",
    "words": [
     {
      "t": "I",
      "s": 30.98,
      "e": 31.32
     },
     {
      "t": "told",
      "s": 31.32,
      "e": 31.48
     },
     {
      "t": "you",
      "s": 31.48,
      "e": 31.66
     },
     {
      "t": "I",
      "s": 31.66,
      "e": 31.78
     },
     {
      "t": "turned",
      "s": 31.78,
      "e": 32.04
     },
     {
      "t": "the",
      "s": 32.04,
      "e": 32.3
     },
     {
      "t": "mirror",
      "s": 32.3,
      "e": 32.6
     },
     {
      "t": "back",
      "s": 32.6,
      "e": 33.02
     },
     {
      "t": "on",
      "s": 33.02,
      "e": 33.42
     },
     {
      "t": "the",
      "s": 33.42,
      "e": 33.58
     },
     {
      "t": "mirror",
      "s": 33.58,
      "e": 33.82
     },
     {
      "t": "I",
      "s": 33.82,
      "e": 34.06
     },
     {
      "t": "keep",
      "s": 34.06,
      "e": 34.24
     },
     {
      "t": "dear",
      "s": 34.24,
      "e": 34.46
     },
     {
      "t": "intact",
      "s": 34.46,
      "e": 35.06
     },
     {
      "t": "intact",
      "s": 35.06,
      "e": 35.52
     },
     {
      "t": "without",
      "s": 35.52,
      "e": 36.0
     },
     {
      "t": "cracks",
      "s": 36.0,
      "e": 36.28
     },
     {
      "t": "or",
      "s": 36.28,
      "e": 36.56
     },
     {
      "t": "shatters",
      "s": 36.56,
      "e": 37.2
     },
     {
      "t": "the",
      "s": 37.2,
      "e": 37.6
     },
     {
      "t": "self",
      "s": 37.6,
      "e": 37.86
     },
     {
      "t": "left",
      "s": 37.86,
      "e": 38.2
     },
     {
      "t": "in",
      "s": 38.2,
      "e": 38.4
     }
    ],
    "phrase": 0
   },
   {
    "start": 38.4,
    "end": 43.98,
    "text": "the after after the afters eigenstate! eigenstate!",
    "words": [
     {
      "t": "the",
      "s": 38.4,
      "e": 38.56
     },
     {
      "t": "after",
      "s": 38.56,
      "e": 38.94
     },
     {
      "t": "after",
      "s": 38.94,
      "e": 39.58
     },
     {
      "t": "the",
      "s": 39.58,
      "e": 40.32
     },
     {
      "t": "afters",
      "s": 40.32,
      "e": 42.22
     },
     {
      "t": "eigenstate!",
      "s": 42.22,
      "e": 43.02
     },
     {
      "t": "eigenstate!",
      "s": 43.6,
      "e": 43.98
     }
    ],
    "phrase": 0
   },
   {
    "start": 43.98,
    "end": 52.78,
    "text": "my mind can make an awareness into fate a hate into a violated promise I debated and I future abated eigenstate!",
    "words": [
     {
      "t": "my",
      "s": 43.98,
      "e": 44.34
     },
     {
      "t": "mind",
      "s": 44.34,
      "e": 44.5
     },
     {
      "t": "can",
      "s": 44.5,
      "e": 44.66
     },
     {
      "t": "make",
      "s": 44.66,
      "e": 45.0
     },
     {
      "t": "an",
      "s": 45.0,
      "e": 45.18
     },
     {
      "t": "awareness",
      "s": 45.18,
      "e": 45.58
     },
     {
      "t": "into",
      "s": 45.58,
      "e": 46.34
     },
     {
      "t": "fate",
      "s": 46.34,
      "e": 46.88
     },
     {
      "t": "a",
      "s": 46.88,
      "e": 47.14
     },
     {
      "t": "hate",
      "s": 47.14,
      "e": 47.32
     },
     {
      "t": "into",
      "s": 47.32,
      "e": 47.56
     },
     {
      "t": "a",
      "s": 47.56,
      "e": 47.72
     },
     {
      "t": "violated",
      "s": 47.72,
      "e": 48.2
     },
     {
      "t": "promise",
      "s": 48.2,
      "e": 48.56
     },
     {
      "t": "I",
      "s": 48.56,
      "e": 48.82
     },
     {
      "t": "debated",
      "s": 48.82,
      "e": 49.18
     },
     {
      "t": "and",
      "s": 49.18,
      "e": 49.48
     },
     {
      "t": "I",
      "s": 49.48,
      "e": 49.78
     },
     {
      "t": "future",
      "s": 49.78,
      "e": 50.24
     },
     {
      "t": "abated",
      "s": 50.24,
      "e": 51.58
     },
     {
      "t": "eigenstate!",
      "s": 51.58,
      "e": 52.78
     }
    ],
    "phrase": 0
   },
   {
    "start": 53.22,
    "end": 62.62,
    "text": "eigenstate! can I pin down the weight? eigenstate! eigenstate! interior to exterior weight! eigenstate!",
    "words": [
     {
      "t": "eigenstate!",
      "s": 53.22,
      "e": 53.78
     },
     {
      "t": "can",
      "s": 53.96,
      "e": 54.16
     },
     {
      "t": "I",
      "s": 54.16,
      "e": 54.4
     },
     {
      "t": "pin",
      "s": 54.4,
      "e": 54.76
     },
     {
      "t": "down",
      "s": 54.76,
      "e": 55.22
     },
     {
      "t": "the",
      "s": 55.22,
      "e": 55.6
     },
     {
      "t": "weight?",
      "s": 55.6,
      "e": 56.08
     },
     {
      "t": "eigenstate!",
      "s": 57.02,
      "e": 57.7
     },
     {
      "t": "eigenstate!",
      "s": 57.98,
      "e": 58.62
     },
     {
      "t": "interior",
      "s": 58.98,
      "e": 59.52
     },
     {
      "t": "to",
      "s": 59.52,
      "e": 59.8
     },
     {
      "t": "exterior",
      "s": 59.8,
      "e": 60.24
     },
     {
      "t": "weight!",
      "s": 60.24,
      "e": 61.08
     },
     {
      "t": "eigenstate!",
      "s": 61.94,
      "e": 62.62
     }
    ],
    "phrase": 0
   },
   {
    "start": 63.14,
    "end": 69.96,
    "text": "eigenstate! the rest uncertain but this one thing I claim the more I try to look at it the harder it becomes to see",
    "words": [
     {
      "t": "eigenstate!",
      "s": 63.14,
      "e": 63.5
     },
     {
      "t": "the",
      "s": 63.56,
      "e": 63.62
     },
     {
      "t": "rest",
      "s": 63.62,
      "e": 63.94
     },
     {
      "t": "uncertain",
      "s": 63.94,
      "e": 64.36
     },
     {
      "t": "but",
      "s": 64.36,
      "e": 65.08
     },
     {
      "t": "this",
      "s": 65.08,
      "e": 65.42
     },
     {
      "t": "one",
      "s": 65.42,
      "e": 65.8
     },
     {
      "t": "thing",
      "s": 65.8,
      "e": 66.26
     },
     {
      "t": "I",
      "s": 66.26,
      "e": 66.6
     },
     {
      "t": "claim",
      "s": 66.6,
      "e": 67.0
     },
     {
      "t": "the",
      "s": 67.0,
      "e": 67.58
     },
     {
      "t": "more",
      "s": 67.58,
      "e": 67.76
     },
     {
      "t": "I",
      "s": 67.76,
      "e": 67.92
     },
     {
      "t": "try",
      "s": 67.92,
      "e": 68.06
     },
     {
      "t": "to",
      "s": 68.06,
      "e": 68.22
     },
     {
      "t": "look",
      "s": 68.22,
      "e": 68.42
     },
     {
      "t": "at",
      "s": 68.42,
      "e": 68.6
     },
     {
      "t": "it",
      "s": 68.6,
      "e": 68.72
     },
     {
      "t": "the",
      "s": 68.72,
      "e": 68.84
     },
     {
      "t": "harder",
      "s": 68.84,
      "e": 69.04
     },
     {
      "t": "it",
      "s": 69.04,
      "e": 69.3
     },
     {
      "t": "becomes",
      "s": 69.3,
      "e": 69.58
     },
     {
      "t": "to",
      "s": 69.58,
      "e": 69.76
     },
     {
      "t": "see",
      "s": 69.76,
      "e": 69.96
     }
    ],
    "phrase": 0
   },
   {
    "start": 69.96,
    "end": 77.36,
    "text": "blind spots where I can't perceive confining me to second order means and higher degrees of analyses just to calculate the self I articulate",
    "words": [
     {
      "t": "blind",
      "s": 69.96,
      "e": 70.24
     },
     {
      "t": "spots",
      "s": 70.24,
      "e": 70.52
     },
     {
      "t": "where",
      "s": 70.52,
      "e": 70.82
     },
     {
      "t": "I",
      "s": 70.82,
      "e": 71.0
     },
     {
      "t": "can't",
      "s": 71.0,
      "e": 71.32
     },
     {
      "t": "perceive",
      "s": 71.32,
      "e": 71.64
     },
     {
      "t": "confining",
      "s": 71.64,
      "e": 72.16
     },
     {
      "t": "me",
      "s": 72.16,
      "e": 72.38
     },
     {
      "t": "to",
      "s": 72.38,
      "e": 72.5
     },
     {
      "t": "second",
      "s": 72.5,
      "e": 72.74
     },
     {
      "t": "order",
      "s": 72.74,
      "e": 73.04
     },
     {
      "t": "means",
      "s": 73.04,
      "e": 73.28
     },
     {
      "t": "and",
      "s": 73.28,
      "e": 73.44
     },
     {
      "t": "higher",
      "s": 73.44,
      "e": 73.62
     },
     {
      "t": "degrees",
      "s": 73.62,
      "e": 74.12
     },
     {
      "t": "of",
      "s": 74.12,
      "e": 74.42
     },
     {
      "t": "analyses",
      "s": 74.42,
      "e": 74.84
     },
     {
      "t": "just",
      "s": 74.84,
      "e": 75.14
     },
     {
      "t": "to",
      "s": 75.14,
      "e": 75.28
     },
     {
      "t": "calculate",
      "s": 75.28,
      "e": 75.66
     },
     {
      "t": "the",
      "s": 75.66,
      "e": 76.36
     },
     {
      "t": "self",
      "s": 76.36,
      "e": 76.72
     },
     {
      "t": "I",
      "s": 76.72,
      "e": 77.0
     },
     {
      "t": "articulate",
      "s": 77.0,
      "e": 77.36
     }
    ],
    "phrase": 0
   },
   {
    "start": 77.36,
    "end": 81.32,
    "text": "that it might not decohere into matter particulate argg!",
    "words": [
     {
      "t": "that",
      "s": 77.36,
      "e": 77.9
     },
     {
      "t": "it",
      "s": 77.9,
      "e": 78.04
     },
     {
      "t": "might",
      "s": 78.04,
      "e": 78.16
     },
     {
      "t": "not",
      "s": 78.16,
      "e": 78.3
     },
     {
      "t": "decohere",
      "s": 78.3,
      "e": 78.84
     },
     {
      "t": "into",
      "s": 78.84,
      "e": 79.18
     },
     {
      "t": "matter",
      "s": 79.18,
      "e": 79.48
     },
     {
      "t": "particulate",
      "s": 79.48,
      "e": 80.3
     },
     {
      "t": "argg!",
      "s": 80.3,
      "e": 81.32
     }
    ],
    "phrase": 0
   },
   {
    "start": 81.32,
    "end": 88.76,
    "text": "am I who I believe me to in fact ultimately be? how do I resolve the divide that exists between my mind and the",
    "words": [
     {
      "t": "am",
      "s": 81.32,
      "e": 81.46
     },
     {
      "t": "I",
      "s": 81.46,
      "e": 81.6
     },
     {
      "t": "who",
      "s": 81.6,
      "e": 81.76
     },
     {
      "t": "I",
      "s": 81.76,
      "e": 81.88
     },
     {
      "t": "believe",
      "s": 81.88,
      "e": 82.14
     },
     {
      "t": "me",
      "s": 82.14,
      "e": 82.6
     },
     {
      "t": "to",
      "s": 82.6,
      "e": 83.06
     },
     {
      "t": "in",
      "s": 83.06,
      "e": 83.24
     },
     {
      "t": "fact",
      "s": 83.24,
      "e": 83.52
     },
     {
      "t": "ultimately",
      "s": 83.52,
      "e": 84.3
     },
     {
      "t": "be?",
      "s": 84.3,
      "e": 85.08
     },
     {
      "t": "how",
      "s": 85.72,
      "e": 85.86
     },
     {
      "t": "do",
      "s": 85.86,
      "e": 85.98
     },
     {
      "t": "I",
      "s": 85.98,
      "e": 86.16
     },
     {
      "t": "resolve",
      "s": 86.16,
      "e": 86.44
     },
     {
      "t": "the",
      "s": 86.44,
      "e": 86.76
     },
     {
      "t": "divide",
      "s": 86.76,
      "e": 87.18
     },
     {
      "t": "that",
      "s": 87.18,
      "e": 87.4
     },
     {
      "t": "exists",
      "s": 87.4,
      "e": 87.6
     },
     {
      "t": "between",
      "s": 87.6,
      "e": 87.94
     },
     {
      "t": "my",
      "s": 87.94,
      "e": 88.12
     },
     {
      "t": "mind",
      "s": 88.12,
      "e": 88.46
     },
     {
      "t": "and",
      "s": 88.46,
      "e": 88.6
     },
     {
      "t": "the",
      "s": 88.6,
      "e": 88.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 88.76,
    "end": 96.06,
    "text": "character I present outside? a greater method I hope to find nail down what you can define and let the rest be uncertainly aligned",
    "words": [
     {
      "t": "character",
      "s": 88.76,
      "e": 88.98
     },
     {
      "t": "I",
      "s": 88.98,
      "e": 89.34
     },
     {
      "t": "present",
      "s": 89.34,
      "e": 89.58
     },
     {
      "t": "outside?",
      "s": 89.58,
      "e": 90.22
     },
     {
      "t": "a",
      "s": 90.22,
      "e": 90.62
     },
     {
      "t": "greater",
      "s": 90.62,
      "e": 90.78
     },
     {
      "t": "method",
      "s": 90.78,
      "e": 91.14
     },
     {
      "t": "I",
      "s": 91.14,
      "e": 91.42
     },
     {
      "t": "hope",
      "s": 91.42,
      "e": 91.6
     },
     {
      "t": "to",
      "s": 91.6,
      "e": 91.8
     },
     {
      "t": "find",
      "s": 91.8,
      "e": 92.06
     },
     {
      "t": "nail",
      "s": 92.06,
      "e": 92.36
     },
     {
      "t": "down",
      "s": 92.36,
      "e": 92.64
     },
     {
      "t": "what",
      "s": 92.64,
      "e": 92.88
     },
     {
      "t": "you",
      "s": 92.88,
      "e": 93.0
     },
     {
      "t": "can",
      "s": 93.0,
      "e": 93.28
     },
     {
      "t": "define",
      "s": 93.28,
      "e": 93.74
     },
     {
      "t": "and",
      "s": 93.74,
      "e": 93.98
     },
     {
      "t": "let",
      "s": 93.98,
      "e": 94.1
     },
     {
      "t": "the",
      "s": 94.1,
      "e": 94.26
     },
     {
      "t": "rest",
      "s": 94.26,
      "e": 94.5
     },
     {
      "t": "be",
      "s": 94.5,
      "e": 94.74
     },
     {
      "t": "uncertainly",
      "s": 94.74,
      "e": 95.36
     },
     {
      "t": "aligned",
      "s": 95.36,
      "e": 96.06
     }
    ],
    "phrase": 0
   },
   {
    "start": 96.06,
    "end": 101.28,
    "text": "no you can know and let the rest continue to flow",
    "words": [
     {
      "t": "no",
      "s": 96.06,
      "e": 97.06
     },
     {
      "t": "you",
      "s": 97.06,
      "e": 98.1
     },
     {
      "t": "can",
      "s": 98.1,
      "e": 98.44
     },
     {
      "t": "know",
      "s": 98.44,
      "e": 99.08
     },
     {
      "t": "and",
      "s": 99.08,
      "e": 99.48
     },
     {
      "t": "let",
      "s": 99.48,
      "e": 99.62
     },
     {
      "t": "the",
      "s": 99.62,
      "e": 99.8
     },
     {
      "t": "rest",
      "s": 99.8,
      "e": 100.04
     },
     {
      "t": "continue",
      "s": 100.04,
      "e": 100.6
     },
     {
      "t": "to",
      "s": 100.6,
      "e": 100.86
     },
     {
      "t": "flow",
      "s": 100.86,
      "e": 101.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 131.28,
    "end": 139.6,
    "text": "eigenstate! until it reveals to make a mechanism to design! eigenstate! eigenstate! let it grow or let it burn!",
    "words": [
     {
      "t": "eigenstate!",
      "s": 131.28,
      "e": 131.76
     },
     {
      "t": "until",
      "s": 131.96,
      "e": 132.18
     },
     {
      "t": "it",
      "s": 132.18,
      "e": 132.56
     },
     {
      "t": "reveals",
      "s": 132.56,
      "e": 133.02
     },
     {
      "t": "to",
      "s": 133.02,
      "e": 133.28
     },
     {
      "t": "make",
      "s": 133.28,
      "e": 133.54
     },
     {
      "t": "a",
      "s": 133.54,
      "e": 133.78
     },
     {
      "t": "mechanism",
      "s": 133.78,
      "e": 134.14
     },
     {
      "t": "to",
      "s": 134.14,
      "e": 134.52
     },
     {
      "t": "design!",
      "s": 134.52,
      "e": 134.98
     },
     {
      "t": "eigenstate!",
      "s": 135.38,
      "e": 136.08
     },
     {
      "t": "eigenstate!",
      "s": 136.58,
      "e": 137.3
     },
     {
      "t": "let",
      "s": 137.48,
      "e": 137.62
     },
     {
      "t": "it",
      "s": 137.62,
      "e": 137.72
     },
     {
      "t": "grow",
      "s": 137.72,
      "e": 138.06
     },
     {
      "t": "or",
      "s": 138.06,
      "e": 138.34
     },
     {
      "t": "let",
      "s": 138.34,
      "e": 138.58
     },
     {
      "t": "it",
      "s": 138.58,
      "e": 138.82
     },
     {
      "t": "burn!",
      "s": 138.82,
      "e": 139.6
     }
    ],
    "phrase": 1
   },
   {
    "start": 140.22,
    "end": 150.72,
    "text": "eigenstate! eigenstate! my mind can make an awareness into fate a hate into a violated promise I debated and I future abated eigenstate!",
    "words": [
     {
      "t": "eigenstate!",
      "s": 140.22,
      "e": 140.94
     },
     {
      "t": "eigenstate!",
      "s": 141.54,
      "e": 141.9
     },
     {
      "t": "my",
      "s": 142.14,
      "e": 142.32
     },
     {
      "t": "mind",
      "s": 142.32,
      "e": 142.46
     },
     {
      "t": "can",
      "s": 142.46,
      "e": 142.62
     },
     {
      "t": "make",
      "s": 142.62,
      "e": 142.96
     },
     {
      "t": "an",
      "s": 142.96,
      "e": 143.16
     },
     {
      "t": "awareness",
      "s": 143.16,
      "e": 143.52
     },
     {
      "t": "into",
      "s": 143.52,
      "e": 144.3
     },
     {
      "t": "fate",
      "s": 144.3,
      "e": 144.82
     },
     {
      "t": "a",
      "s": 144.82,
      "e": 145.1
     },
     {
      "t": "hate",
      "s": 145.1,
      "e": 145.24
     },
     {
      "t": "into",
      "s": 145.24,
      "e": 145.46
     },
     {
      "t": "a",
      "s": 145.46,
      "e": 145.7
     },
     {
      "t": "violated",
      "s": 145.7,
      "e": 146.16
     },
     {
      "t": "promise",
      "s": 146.16,
      "e": 146.52
     },
     {
      "t": "I",
      "s": 146.52,
      "e": 146.78
     },
     {
      "t": "debated",
      "s": 146.78,
      "e": 147.16
     },
     {
      "t": "and",
      "s": 147.16,
      "e": 147.42
     },
     {
      "t": "I",
      "s": 147.42,
      "e": 147.72
     },
     {
      "t": "future",
      "s": 147.72,
      "e": 148.14
     },
     {
      "t": "abated",
      "s": 148.14,
      "e": 149.5
     },
     {
      "t": "eigenstate!",
      "s": 149.5,
      "e": 150.72
     }
    ],
    "phrase": 1
   },
   {
    "start": 151.26,
    "end": 160.52,
    "text": "eigenstate! can I pin down the weight? eigenstate! eigenstate! interior to exterior weight! eigenstate!",
    "words": [
     {
      "t": "eigenstate!",
      "s": 151.26,
      "e": 151.68
     },
     {
      "t": "can",
      "s": 151.94,
      "e": 152.16
     },
     {
      "t": "I",
      "s": 152.16,
      "e": 152.38
     },
     {
      "t": "pin",
      "s": 152.38,
      "e": 152.7
     },
     {
      "t": "down",
      "s": 152.7,
      "e": 153.22
     },
     {
      "t": "the",
      "s": 153.22,
      "e": 153.58
     },
     {
      "t": "weight?",
      "s": 153.58,
      "e": 154.14
     },
     {
      "t": "eigenstate!",
      "s": 154.9,
      "e": 155.62
     },
     {
      "t": "eigenstate!",
      "s": 155.88,
      "e": 156.54
     },
     {
      "t": "interior",
      "s": 156.9,
      "e": 157.5
     },
     {
      "t": "to",
      "s": 157.5,
      "e": 157.78
     },
     {
      "t": "exterior",
      "s": 157.78,
      "e": 158.18
     },
     {
      "t": "weight!",
      "s": 158.18,
      "e": 159.14
     },
     {
      "t": "eigenstate!",
      "s": 159.8,
      "e": 160.52
     }
    ],
    "phrase": 1
   },
   {
    "start": 161.1,
    "end": 165.02,
    "text": "the rest uncertain but this one thing I claim",
    "words": [
     {
      "t": "the",
      "s": 161.1,
      "e": 161.62
     },
     {
      "t": "rest",
      "s": 161.62,
      "e": 161.92
     },
     {
      "t": "uncertain",
      "s": 161.92,
      "e": 162.5
     },
     {
      "t": "but",
      "s": 162.5,
      "e": 163.04
     },
     {
      "t": "this",
      "s": 163.04,
      "e": 163.42
     },
     {
      "t": "one",
      "s": 163.42,
      "e": 163.76
     },
     {
      "t": "thing",
      "s": 163.76,
      "e": 164.22
     },
     {
      "t": "I",
      "s": 164.22,
      "e": 164.58
     },
     {
      "t": "claim",
      "s": 164.58,
      "e": 165.02
     }
    ],
    "phrase": 1
   },
   {
    "start": 165.02,
    "end": 169.26,
    "text": "you also let me take a quick guess of the question you might profess",
    "words": [
     {
      "t": "you",
      "s": 165.02,
      "e": 165.64
     },
     {
      "t": "also",
      "s": 165.64,
      "e": 165.82
     },
     {
      "t": "let",
      "s": 165.82,
      "e": 166.06
     },
     {
      "t": "me",
      "s": 166.06,
      "e": 166.16
     },
     {
      "t": "take",
      "s": 166.16,
      "e": 166.38
     },
     {
      "t": "a",
      "s": 166.38,
      "e": 166.52
     },
     {
      "t": "quick",
      "s": 166.52,
      "e": 166.68
     },
     {
      "t": "guess",
      "s": 166.68,
      "e": 167.22
     },
     {
      "t": "of",
      "s": 167.22,
      "e": 167.6
     },
     {
      "t": "the",
      "s": 167.6,
      "e": 167.74
     },
     {
      "t": "question",
      "s": 167.74,
      "e": 168.06
     },
     {
      "t": "you",
      "s": 168.06,
      "e": 168.38
     },
     {
      "t": "might",
      "s": 168.38,
      "e": 168.7
     },
     {
      "t": "profess",
      "s": 168.7,
      "e": 169.26
     }
    ],
    "phrase": 1
   },
   {
    "start": 169.26,
    "end": 174.18,
    "text": "what the fuck do you intend to express using quantum mechanics to press",
    "words": [
     {
      "t": "what",
      "s": 169.26,
      "e": 170.02
     },
     {
      "t": "the",
      "s": 170.02,
      "e": 170.18
     },
     {
      "t": "fuck",
      "s": 170.18,
      "e": 170.34
     },
     {
      "t": "do",
      "s": 170.34,
      "e": 170.48
     },
     {
      "t": "you",
      "s": 170.48,
      "e": 170.64
     },
     {
      "t": "intend",
      "s": 170.64,
      "e": 170.92
     },
     {
      "t": "to",
      "s": 170.92,
      "e": 171.28
     },
     {
      "t": "express",
      "s": 171.28,
      "e": 171.8
     },
     {
      "t": "using",
      "s": 171.8,
      "e": 172.4
     },
     {
      "t": "quantum",
      "s": 172.4,
      "e": 172.96
     },
     {
      "t": "mechanics",
      "s": 172.96,
      "e": 173.62
     },
     {
      "t": "to",
      "s": 173.62,
      "e": 173.86
     },
     {
      "t": "press",
      "s": 173.86,
      "e": 174.18
     }
    ],
    "phrase": 1
   },
   {
    "start": 174.18,
    "end": 181.6,
    "text": "some arbitrary concept into being is it even clear what it is your meaning? well if it ain't awareness if it's all the same",
    "words": [
     {
      "t": "some",
      "s": 174.18,
      "e": 174.52
     },
     {
      "t": "arbitrary",
      "s": 174.52,
      "e": 174.82
     },
     {
      "t": "concept",
      "s": 174.82,
      "e": 175.46
     },
     {
      "t": "into",
      "s": 175.46,
      "e": 176.08
     },
     {
      "t": "being",
      "s": 176.08,
      "e": 176.58
     },
     {
      "t": "is",
      "s": 176.58,
      "e": 176.82
     },
     {
      "t": "it",
      "s": 176.82,
      "e": 176.96
     },
     {
      "t": "even",
      "s": 176.96,
      "e": 177.16
     },
     {
      "t": "clear",
      "s": 177.16,
      "e": 177.44
     },
     {
      "t": "what",
      "s": 177.44,
      "e": 177.72
     },
     {
      "t": "it",
      "s": 177.72,
      "e": 177.92
     },
     {
      "t": "is",
      "s": 177.92,
      "e": 178.28
     },
     {
      "t": "your",
      "s": 178.28,
      "e": 178.5
     },
     {
      "t": "meaning?",
      "s": 178.5,
      "e": 178.82
     },
     {
      "t": "well",
      "s": 179.08,
      "e": 179.08
     },
     {
      "t": "if",
      "s": 179.08,
      "e": 179.22
     },
     {
      "t": "it",
      "s": 179.22,
      "e": 179.44
     },
     {
      "t": "ain't",
      "s": 179.44,
      "e": 179.7
     },
     {
      "t": "awareness",
      "s": 179.7,
      "e": 180.2
     },
     {
      "t": "if",
      "s": 180.2,
      "e": 180.46
     },
     {
      "t": "it's",
      "s": 180.46,
      "e": 180.7
     },
     {
      "t": "all",
      "s": 180.7,
      "e": 180.9
     },
     {
      "t": "the",
      "s": 180.9,
      "e": 181.12
     },
     {
      "t": "same",
      "s": 181.12,
      "e": 181.6
     }
    ],
    "phrase": 1
   },
   {
    "start": 181.6,
    "end": 187.8,
    "text": "is the intention I got here to gain to impress upon the folds of your brain deep entanglement between the folds in yours and",
    "words": [
     {
      "t": "is",
      "s": 181.6,
      "e": 181.98
     },
     {
      "t": "the",
      "s": 181.98,
      "e": 182.14
     },
     {
      "t": "intention",
      "s": 182.14,
      "e": 182.62
     },
     {
      "t": "I",
      "s": 182.62,
      "e": 182.92
     },
     {
      "t": "got",
      "s": 182.92,
      "e": 183.08
     },
     {
      "t": "here",
      "s": 183.08,
      "e": 183.42
     },
     {
      "t": "to",
      "s": 183.42,
      "e": 183.64
     },
     {
      "t": "gain",
      "s": 183.64,
      "e": 183.92
     },
     {
      "t": "to",
      "s": 183.92,
      "e": 184.14
     },
     {
      "t": "impress",
      "s": 184.14,
      "e": 184.4
     },
     {
      "t": "upon",
      "s": 184.4,
      "e": 184.66
     },
     {
      "t": "the",
      "s": 184.66,
      "e": 184.88
     },
     {
      "t": "folds",
      "s": 184.88,
      "e": 185.12
     },
     {
      "t": "of",
      "s": 185.12,
      "e": 185.34
     },
     {
      "t": "your",
      "s": 185.34,
      "e": 185.46
     },
     {
      "t": "brain",
      "s": 185.46,
      "e": 185.74
     },
     {
      "t": "deep",
      "s": 185.74,
      "e": 185.98
     },
     {
      "t": "entanglement",
      "s": 185.98,
      "e": 186.42
     },
     {
      "t": "between",
      "s": 186.42,
      "e": 186.84
     },
     {
      "t": "the",
      "s": 186.84,
      "e": 187.02
     },
     {
      "t": "folds",
      "s": 187.02,
      "e": 187.18
     },
     {
      "t": "in",
      "s": 187.18,
      "e": 187.38
     },
     {
      "t": "yours",
      "s": 187.38,
      "e": 187.6
     },
     {
      "t": "and",
      "s": 187.6,
      "e": 187.8
     }
    ],
    "phrase": 1
   },
   {
    "start": 187.8,
    "end": 189.22,
    "text": "the words I have thus told",
    "words": [
     {
      "t": "the",
      "s": 187.8,
      "e": 187.94
     },
     {
      "t": "words",
      "s": 187.94,
      "e": 188.18
     },
     {
      "t": "I",
      "s": 188.18,
      "e": 188.42
     },
     {
      "t": "have",
      "s": 188.42,
      "e": 188.66
     },
     {
      "t": "thus",
      "s": 188.66,
      "e": 188.96
     },
     {
      "t": "told",
      "s": 188.96,
      "e": 189.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 189.22,
    "end": 195.94,
    "text": "until it's a superposition of understanding that I hope I might collapse if I'm planning properly into some sense of comprehension",
    "words": [
     {
      "t": "until",
      "s": 189.22,
      "e": 189.58
     },
     {
      "t": "it's",
      "s": 189.58,
      "e": 189.86
     },
     {
      "t": "a",
      "s": 189.86,
      "e": 189.92
     },
     {
      "t": "superposition",
      "s": 189.92,
      "e": 190.58
     },
     {
      "t": "of",
      "s": 190.58,
      "e": 190.9
     },
     {
      "t": "understanding",
      "s": 190.9,
      "e": 191.46
     },
     {
      "t": "that",
      "s": 191.46,
      "e": 191.8
     },
     {
      "t": "I",
      "s": 191.8,
      "e": 191.94
     },
     {
      "t": "hope",
      "s": 191.94,
      "e": 192.1
     },
     {
      "t": "I",
      "s": 192.1,
      "e": 192.22
     },
     {
      "t": "might",
      "s": 192.22,
      "e": 192.36
     },
     {
      "t": "collapse",
      "s": 192.36,
      "e": 192.84
     },
     {
      "t": "if",
      "s": 192.84,
      "e": 193.16
     },
     {
      "t": "I'm",
      "s": 193.16,
      "e": 193.42
     },
     {
      "t": "planning",
      "s": 193.42,
      "e": 193.88
     },
     {
      "t": "properly",
      "s": 193.88,
      "e": 194.32
     },
     {
      "t": "into",
      "s": 194.32,
      "e": 194.74
     },
     {
      "t": "some",
      "s": 194.74,
      "e": 194.96
     },
     {
      "t": "sense",
      "s": 194.96,
      "e": 195.16
     },
     {
      "t": "of",
      "s": 195.16,
      "e": 195.3
     },
     {
      "t": "comprehension",
      "s": 195.3,
      "e": 195.94
     }
    ],
    "phrase": 1
   },
   {
    "start": 195.94,
    "end": 202.92,
    "text": "no condescension if it fails to hit I'm the one who takes the blame and shit I can always be perfect certainly true",
    "words": [
     {
      "t": "no",
      "s": 195.94,
      "e": 196.48
     },
     {
      "t": "condescension",
      "s": 196.48,
      "e": 197.34
     },
     {
      "t": "if",
      "s": 197.34,
      "e": 197.6
     },
     {
      "t": "it",
      "s": 197.6,
      "e": 197.72
     },
     {
      "t": "fails",
      "s": 197.72,
      "e": 198.0
     },
     {
      "t": "to",
      "s": 198.0,
      "e": 198.22
     },
     {
      "t": "hit",
      "s": 198.22,
      "e": 198.42
     },
     {
      "t": "I'm",
      "s": 198.42,
      "e": 198.84
     },
     {
      "t": "the",
      "s": 198.84,
      "e": 198.94
     },
     {
      "t": "one",
      "s": 198.94,
      "e": 199.14
     },
     {
      "t": "who",
      "s": 199.14,
      "e": 199.24
     },
     {
      "t": "takes",
      "s": 199.24,
      "e": 199.4
     },
     {
      "t": "the",
      "s": 199.4,
      "e": 199.56
     },
     {
      "t": "blame",
      "s": 199.56,
      "e": 199.84
     },
     {
      "t": "and",
      "s": 199.84,
      "e": 200.1
     },
     {
      "t": "shit",
      "s": 200.1,
      "e": 200.36
     },
     {
      "t": "I",
      "s": 200.36,
      "e": 200.64
     },
     {
      "t": "can",
      "s": 200.64,
      "e": 200.78
     },
     {
      "t": "always",
      "s": 200.78,
      "e": 201.04
     },
     {
      "t": "be",
      "s": 201.04,
      "e": 201.28
     },
     {
      "t": "perfect",
      "s": 201.28,
      "e": 201.8
     },
     {
      "t": "certainly",
      "s": 201.8,
      "e": 202.4
     },
     {
      "t": "true",
      "s": 202.4,
      "e": 202.92
     }
    ],
    "phrase": 1
   },
   {
    "start": 202.92,
    "end": 210.62,
    "text": "I try to keep this this in mind and not construe my perspective is the unethical authority on the sum total of reality's story",
    "words": [
     {
      "t": "I",
      "s": 202.92,
      "e": 203.54
     },
     {
      "t": "try",
      "s": 203.54,
      "e": 203.7
     },
     {
      "t": "to",
      "s": 203.7,
      "e": 203.82
     },
     {
      "t": "keep",
      "s": 203.82,
      "e": 204.0
     },
     {
      "t": "this",
      "s": 204.0,
      "e": 204.18
     },
     {
      "t": "this",
      "s": 204.18,
      "e": 204.34
     },
     {
      "t": "in",
      "s": 204.34,
      "e": 204.48
     },
     {
      "t": "mind",
      "s": 204.48,
      "e": 204.78
     },
     {
      "t": "and",
      "s": 204.78,
      "e": 205.0
     },
     {
      "t": "not",
      "s": 205.0,
      "e": 205.36
     },
     {
      "t": "construe",
      "s": 205.36,
      "e": 205.88
     },
     {
      "t": "my",
      "s": 205.88,
      "e": 206.14
     },
     {
      "t": "perspective",
      "s": 206.14,
      "e": 206.48
     },
     {
      "t": "is",
      "s": 206.48,
      "e": 206.8
     },
     {
      "t": "the",
      "s": 206.8,
      "e": 206.96
     },
     {
      "t": "unethical",
      "s": 206.96,
      "e": 207.38
     },
     {
      "t": "authority",
      "s": 207.38,
      "e": 207.86
     },
     {
      "t": "on",
      "s": 207.86,
      "e": 208.64
     },
     {
      "t": "the",
      "s": 208.64,
      "e": 208.74
     },
     {
      "t": "sum",
      "s": 208.74,
      "e": 208.98
     },
     {
      "t": "total",
      "s": 208.98,
      "e": 209.3
     },
     {
      "t": "of",
      "s": 209.3,
      "e": 209.56
     },
     {
      "t": "reality's",
      "s": 209.56,
      "e": 210.28
     },
     {
      "t": "story",
      "s": 210.28,
      "e": 210.62
     }
    ],
    "phrase": 1
   },
   {
    "start": 210.62,
    "end": 217.86,
    "text": "I can only know what I know that I know even as it expands the unknowns grow at a rate beyond proportional to the",
    "words": [
     {
      "t": "I",
      "s": 210.62,
      "e": 211.06
     },
     {
      "t": "can",
      "s": 211.06,
      "e": 211.22
     },
     {
      "t": "only",
      "s": 211.22,
      "e": 211.44
     },
     {
      "t": "know",
      "s": 211.44,
      "e": 211.72
     },
     {
      "t": "what",
      "s": 211.72,
      "e": 212.02
     },
     {
      "t": "I",
      "s": 212.02,
      "e": 212.14
     },
     {
      "t": "know",
      "s": 212.14,
      "e": 212.4
     },
     {
      "t": "that",
      "s": 212.4,
      "e": 212.6
     },
     {
      "t": "I",
      "s": 212.6,
      "e": 212.78
     },
     {
      "t": "know",
      "s": 212.78,
      "e": 213.0
     },
     {
      "t": "even",
      "s": 213.0,
      "e": 213.3
     },
     {
      "t": "as",
      "s": 213.3,
      "e": 213.56
     },
     {
      "t": "it",
      "s": 213.56,
      "e": 213.7
     },
     {
      "t": "expands",
      "s": 213.7,
      "e": 214.2
     },
     {
      "t": "the",
      "s": 214.2,
      "e": 214.62
     },
     {
      "t": "unknowns",
      "s": 214.62,
      "e": 215.14
     },
     {
      "t": "grow",
      "s": 215.14,
      "e": 215.74
     },
     {
      "t": "at",
      "s": 215.74,
      "e": 216.02
     },
     {
      "t": "a",
      "s": 216.02,
      "e": 216.14
     },
     {
      "t": "rate",
      "s": 216.14,
      "e": 216.26
     },
     {
      "t": "beyond",
      "s": 216.26,
      "e": 216.54
     },
     {
      "t": "proportional",
      "s": 216.54,
      "e": 216.86
     },
     {
      "t": "to",
      "s": 216.86,
      "e": 217.52
     },
     {
      "t": "the",
      "s": 217.52,
      "e": 217.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 217.86,
    "end": 224.08,
    "text": "soul and your expansion of my own internal flow I just try to stay modest and humble as best as I can last a",
    "words": [
     {
      "t": "soul",
      "s": 217.86,
      "e": 218.22
     },
     {
      "t": "and",
      "s": 218.22,
      "e": 218.46
     },
     {
      "t": "your",
      "s": 218.46,
      "e": 218.66
     },
     {
      "t": "expansion",
      "s": 218.66,
      "e": 219.08
     },
     {
      "t": "of",
      "s": 219.08,
      "e": 219.34
     },
     {
      "t": "my",
      "s": 219.34,
      "e": 219.5
     },
     {
      "t": "own",
      "s": 219.5,
      "e": 219.66
     },
     {
      "t": "internal",
      "s": 219.66,
      "e": 220.1
     },
     {
      "t": "flow",
      "s": 220.1,
      "e": 220.6
     },
     {
      "t": "I",
      "s": 220.6,
      "e": 220.88
     },
     {
      "t": "just",
      "s": 220.88,
      "e": 221.02
     },
     {
      "t": "try",
      "s": 221.02,
      "e": 221.16
     },
     {
      "t": "to",
      "s": 221.16,
      "e": 221.28
     },
     {
      "t": "stay",
      "s": 221.28,
      "e": 221.46
     },
     {
      "t": "modest",
      "s": 221.46,
      "e": 221.98
     },
     {
      "t": "and",
      "s": 221.98,
      "e": 222.26
     },
     {
      "t": "humble",
      "s": 222.26,
      "e": 222.54
     },
     {
      "t": "as",
      "s": 222.54,
      "e": 222.86
     },
     {
      "t": "best",
      "s": 222.86,
      "e": 223.16
     },
     {
      "t": "as",
      "s": 223.16,
      "e": 223.48
     },
     {
      "t": "I",
      "s": 223.48,
      "e": 223.64
     },
     {
      "t": "can",
      "s": 223.64,
      "e": 223.78
     },
     {
      "t": "last",
      "s": 223.78,
      "e": 223.92
     },
     {
      "t": "a",
      "s": 223.92,
      "e": 224.08
     }
    ],
    "phrase": 1
   },
   {
    "start": 224.08,
    "end": 228.1,
    "text": "moment coming to rest my capacity to have any hope to express",
    "words": [
     {
      "t": "moment",
      "s": 224.08,
      "e": 224.44
     },
     {
      "t": "coming",
      "s": 224.44,
      "e": 224.96
     },
     {
      "t": "to",
      "s": 224.96,
      "e": 225.34
     },
     {
      "t": "rest",
      "s": 225.34,
      "e": 225.54
     },
     {
      "t": "my",
      "s": 225.54,
      "e": 225.74
     },
     {
      "t": "capacity",
      "s": 225.74,
      "e": 226.2
     },
     {
      "t": "to",
      "s": 226.2,
      "e": 226.5
     },
     {
      "t": "have",
      "s": 226.5,
      "e": 226.72
     },
     {
      "t": "any",
      "s": 226.72,
      "e": 226.92
     },
     {
      "t": "hope",
      "s": 226.92,
      "e": 227.18
     },
     {
      "t": "to",
      "s": 227.18,
      "e": 227.44
     },
     {
      "t": "express",
      "s": 227.44,
      "e": 228.1
     }
    ],
    "phrase": 1
   },
   {
    "start": 228.1,
    "end": 232.86,
    "text": "freaking from the record for thinking I'm the best when I know I'm just the next",
    "words": [
     {
      "t": "freaking",
      "s": 228.1,
      "e": 228.56
     },
     {
      "t": "from",
      "s": 228.56,
      "e": 228.78
     },
     {
      "t": "the",
      "s": 228.78,
      "e": 228.98
     },
     {
      "t": "record",
      "s": 228.98,
      "e": 229.16
     },
     {
      "t": "for",
      "s": 229.16,
      "e": 229.42
     },
     {
      "t": "thinking",
      "s": 229.42,
      "e": 229.74
     },
     {
      "t": "I'm",
      "s": 229.74,
      "e": 230.06
     },
     {
      "t": "the",
      "s": 230.06,
      "e": 230.16
     },
     {
      "t": "best",
      "s": 230.16,
      "e": 230.46
     },
     {
      "t": "when",
      "s": 230.46,
      "e": 230.64
     },
     {
      "t": "I",
      "s": 230.64,
      "e": 230.8
     },
     {
      "t": "know",
      "s": 230.8,
      "e": 231.04
     },
     {
      "t": "I'm",
      "s": 231.04,
      "e": 231.4
     },
     {
      "t": "just",
      "s": 231.4,
      "e": 231.62
     },
     {
      "t": "the",
      "s": 231.62,
      "e": 231.94
     },
     {
      "t": "next",
      "s": 231.94,
      "e": 232.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 234.1,
    "end": 238.14,
    "text": "just as we all are to face the test",
    "words": [
     {
      "t": "just",
      "s": 234.1,
      "e": 234.66
     },
     {
      "t": "as",
      "s": 234.66,
      "e": 235.04
     },
     {
      "t": "we",
      "s": 235.04,
      "e": 235.32
     },
     {
      "t": "all",
      "s": 235.32,
      "e": 235.88
     },
     {
      "t": "are",
      "s": 235.88,
      "e": 236.48
     },
     {
      "t": "to",
      "s": 236.48,
      "e": 236.76
     },
     {
      "t": "face",
      "s": 236.76,
      "e": 237.26
     },
     {
      "t": "the",
      "s": 237.26,
      "e": 237.74
     },
     {
      "t": "test",
      "s": 237.74,
      "e": 238.14
     }
    ],
    "phrase": 1
   },
   {
    "start": 266.26,
    "end": 267.72,
    "text": "I I",
    "words": [
     {
      "t": "I",
      "s": 266.26,
      "e": 267.58
     },
     {
      "t": "I",
      "s": 267.58,
      "e": 267.72
     }
    ],
    "phrase": 2
   },
   {
    "start": 269.68,
    "end": 273.44,
    "text": "I I I I I I",
    "words": [
     {
      "t": "I",
      "s": 269.68,
      "e": 271.0
     },
     {
      "t": "I",
      "s": 271.0,
      "e": 271.3
     },
     {
      "t": "I",
      "s": 271.3,
      "e": 271.54
     },
     {
      "t": "I",
      "s": 271.54,
      "e": 272.32
     },
     {
      "t": "I",
      "s": 272.32,
      "e": 272.64
     },
     {
      "t": "I",
      "s": 272.64,
      "e": 273.44
     }
    ],
    "phrase": 3
   },
   {
    "start": 273.44,
    "end": 274.1,
    "text": "I",
    "words": [
     {
      "t": "I",
      "s": 273.44,
      "e": 274.1
     }
    ],
    "phrase": 3
   },
   {
    "start": 276.54,
    "end": 278.82,
    "text": "I I I I I I",
    "words": [
     {
      "t": "I",
      "s": 276.54,
      "e": 277.5
     },
     {
      "t": "I",
      "s": 277.5,
      "e": 277.98
     },
     {
      "t": "I",
      "s": 277.98,
      "e": 278.62
     },
     {
      "t": "I",
      "s": 278.62,
      "e": 278.74
     },
     {
      "t": "I",
      "s": 278.74,
      "e": 278.78
     },
     {
      "t": "I",
      "s": 278.78,
      "e": 278.82
     }
    ],
    "phrase": 4
   },
   {
    "start": 278.82,
    "end": 279.5,
    "text": "I I I",
    "words": [
     {
      "t": "I",
      "s": 278.82,
      "e": 278.86
     },
     {
      "t": "I",
      "s": 278.86,
      "e": 278.98
     },
     {
      "t": "I",
      "s": 278.98,
      "e": 279.5
     }
    ],
    "phrase": 4
   },
   {
    "start": 282.28,
    "end": 284.82,
    "text": "I I I I I I",
    "words": [
     {
      "t": "I",
      "s": 282.28,
      "e": 283.24
     },
     {
      "t": "I",
      "s": 283.24,
      "e": 283.76
     },
     {
      "t": "I",
      "s": 283.76,
      "e": 284.1
     },
     {
      "t": "I",
      "s": 284.1,
      "e": 284.36
     },
     {
      "t": "I",
      "s": 284.36,
      "e": 284.42
     },
     {
      "t": "I",
      "s": 284.42,
      "e": 284.82
     }
    ],
    "phrase": 5
   },
   {
    "start": 284.82,
    "end": 284.86,
    "text": "I",
    "words": [
     {
      "t": "I",
      "s": 284.82,
      "e": 284.86
     }
    ],
    "phrase": 5
   },
   {
    "start": 286.76,
    "end": 290.84,
    "text": "I I I I I I",
    "words": [
     {
      "t": "I",
      "s": 286.76,
      "e": 287.44
     },
     {
      "t": "I",
      "s": 287.44,
      "e": 288.04
     },
     {
      "t": "I",
      "s": 288.04,
      "e": 288.08
     },
     {
      "t": "I",
      "s": 288.08,
      "e": 288.86
     },
     {
      "t": "I",
      "s": 289.94,
      "e": 290.62
     },
     {
      "t": "I",
      "s": 290.62,
      "e": 290.84
     }
    ],
    "phrase": 6
   },
   {
    "start": 291.88,
    "end": 293.58,
    "text": "I I I I I",
    "words": [
     {
      "t": "I",
      "s": 291.88,
      "e": 292.6
     },
     {
      "t": "I",
      "s": 292.6,
      "e": 292.68
     },
     {
      "t": "I",
      "s": 292.68,
      "e": 292.84
     },
     {
      "t": "I",
      "s": 292.84,
      "e": 293.32
     },
     {
      "t": "I",
      "s": 293.32,
      "e": 293.58
     }
    ],
    "phrase": 6
   },
   {
    "start": 297.24,
    "end": 298.58,
    "text": "I I I",
    "words": [
     {
      "t": "I",
      "s": 297.24,
      "e": 297.96
     },
     {
      "t": "I",
      "s": 297.96,
      "e": 298.42
     },
     {
      "t": "I",
      "s": 298.42,
      "e": 298.58
     }
    ],
    "phrase": 7
   }
  ]
 },
 {
  "id": "6e759f22-7e45-42a8-ae61-a5005da0970c",
  "title": "OC#14: ex post facto",
  "youtubeId": "okx-PKZQxwQ",
  "playlist": "deffo",
  "duration": 244.413,
  "lines": [
   {
    "start": 0.0,
    "end": 14.2,
    "text": "are commodalities to grasp through potentialities as I pass through spiritual realities and at last",
    "words": [
     {
      "t": "are",
      "s": 0.0,
      "e": 1.94
     },
     {
      "t": "commodalities",
      "s": 1.94,
      "e": 3.96
     },
     {
      "t": "to",
      "s": 3.96,
      "e": 4.74
     },
     {
      "t": "grasp",
      "s": 4.74,
      "e": 5.24
     },
     {
      "t": "through",
      "s": 5.24,
      "e": 5.82
     },
     {
      "t": "potentialities",
      "s": 5.82,
      "e": 8.42
     },
     {
      "t": "as",
      "s": 8.42,
      "e": 8.86
     },
     {
      "t": "I",
      "s": 8.86,
      "e": 9.06
     },
     {
      "t": "pass",
      "s": 9.06,
      "e": 9.74
     },
     {
      "t": "through",
      "s": 9.74,
      "e": 10.52
     },
     {
      "t": "spiritual",
      "s": 10.52,
      "e": 11.38
     },
     {
      "t": "realities",
      "s": 11.38,
      "e": 12.54
     },
     {
      "t": "and",
      "s": 12.54,
      "e": 13.22
     },
     {
      "t": "at",
      "s": 13.22,
      "e": 13.5
     },
     {
      "t": "last",
      "s": 13.5,
      "e": 14.2
     }
    ],
    "phrase": 0
   },
   {
    "start": 14.2,
    "end": 29.28,
    "text": "truth in eternal formalities reveals itself after the fact what's the matter with tact?",
    "words": [
     {
      "t": "truth",
      "s": 14.2,
      "e": 14.88
     },
     {
      "t": "in",
      "s": 14.88,
      "e": 15.34
     },
     {
      "t": "eternal",
      "s": 15.34,
      "e": 15.94
     },
     {
      "t": "formalities",
      "s": 15.94,
      "e": 17.76
     },
     {
      "t": "reveals",
      "s": 17.76,
      "e": 19.2
     },
     {
      "t": "itself",
      "s": 19.2,
      "e": 20.4
     },
     {
      "t": "after",
      "s": 20.4,
      "e": 22.18
     },
     {
      "t": "the",
      "s": 22.18,
      "e": 22.6
     },
     {
      "t": "fact",
      "s": 22.6,
      "e": 23.52
     },
     {
      "t": "what's",
      "s": 23.52,
      "e": 27.88
     },
     {
      "t": "the",
      "s": 27.88,
      "e": 28.0
     },
     {
      "t": "matter",
      "s": 28.0,
      "e": 28.36
     },
     {
      "t": "with",
      "s": 28.36,
      "e": 28.84
     },
     {
      "t": "tact?",
      "s": 28.84,
      "e": 29.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 29.28,
    "end": 34.72,
    "text": "after the fact, after recognition you go faster in cognition before the burst, before the light",
    "words": [
     {
      "t": "after",
      "s": 29.28,
      "e": 29.64
     },
     {
      "t": "the",
      "s": 29.64,
      "e": 29.82
     },
     {
      "t": "fact,",
      "s": 29.82,
      "e": 30.12
     },
     {
      "t": "after",
      "s": 30.22,
      "e": 30.34
     },
     {
      "t": "recognition",
      "s": 30.34,
      "e": 30.88
     },
     {
      "t": "you",
      "s": 30.88,
      "e": 31.4
     },
     {
      "t": "go",
      "s": 31.4,
      "e": 31.64
     },
     {
      "t": "faster",
      "s": 31.64,
      "e": 32.0
     },
     {
      "t": "in",
      "s": 32.0,
      "e": 32.34
     },
     {
      "t": "cognition",
      "s": 32.34,
      "e": 32.86
     },
     {
      "t": "before",
      "s": 32.86,
      "e": 33.2
     },
     {
      "t": "the",
      "s": 33.2,
      "e": 33.44
     },
     {
      "t": "burst,",
      "s": 33.44,
      "e": 33.8
     },
     {
      "t": "before",
      "s": 33.94,
      "e": 34.12
     },
     {
      "t": "the",
      "s": 34.12,
      "e": 34.32
     },
     {
      "t": "light",
      "s": 34.32,
      "e": 34.72
     }
    ],
    "phrase": 0
   },
   {
    "start": 34.72,
    "end": 40.48,
    "text": "the bulb that shines so bright within the moment, we attend hindsight is always 20 turn",
    "words": [
     {
      "t": "the",
      "s": 34.72,
      "e": 35.22
     },
     {
      "t": "bulb",
      "s": 35.22,
      "e": 35.46
     },
     {
      "t": "that",
      "s": 35.46,
      "e": 35.68
     },
     {
      "t": "shines",
      "s": 35.68,
      "e": 35.86
     },
     {
      "t": "so",
      "s": 35.86,
      "e": 36.12
     },
     {
      "t": "bright",
      "s": 36.12,
      "e": 36.36
     },
     {
      "t": "within",
      "s": 36.36,
      "e": 36.7
     },
     {
      "t": "the",
      "s": 36.7,
      "e": 37.02
     },
     {
      "t": "moment,",
      "s": 37.02,
      "e": 37.36
     },
     {
      "t": "we",
      "s": 37.48,
      "e": 37.74
     },
     {
      "t": "attend",
      "s": 37.74,
      "e": 38.02
     },
     {
      "t": "hindsight",
      "s": 38.02,
      "e": 38.58
     },
     {
      "t": "is",
      "s": 38.58,
      "e": 38.92
     },
     {
      "t": "always",
      "s": 38.92,
      "e": 39.26
     },
     {
      "t": "20",
      "s": 39.26,
      "e": 39.62
     },
     {
      "t": "turn",
      "s": 39.62,
      "e": 40.48
     }
    ],
    "phrase": 0
   },
   {
    "start": 40.48,
    "end": 45.58,
    "text": "ex post facto, materia non contracto veritas patefacto",
    "words": [
     {
      "t": "ex",
      "s": 40.48,
      "e": 41.0
     },
     {
      "t": "post",
      "s": 41.0,
      "e": 41.44
     },
     {
      "t": "facto,",
      "s": 41.44,
      "e": 41.88
     },
     {
      "t": "materia",
      "s": 42.14,
      "e": 42.5
     },
     {
      "t": "non",
      "s": 42.5,
      "e": 43.02
     },
     {
      "t": "contracto",
      "s": 43.02,
      "e": 43.86
     },
     {
      "t": "veritas",
      "s": 43.86,
      "e": 44.56
     },
     {
      "t": "patefacto",
      "s": 44.56,
      "e": 45.58
     }
    ],
    "phrase": 0
   },
   {
    "start": 45.58,
    "end": 51.0,
    "text": "spiritus in totum exacto ex post facto, materia non contracto",
    "words": [
     {
      "t": "spiritus",
      "s": 45.58,
      "e": 46.3
     },
     {
      "t": "in",
      "s": 46.3,
      "e": 46.48
     },
     {
      "t": "totum",
      "s": 46.48,
      "e": 47.16
     },
     {
      "t": "exacto",
      "s": 47.16,
      "e": 47.84
     },
     {
      "t": "ex",
      "s": 47.84,
      "e": 48.1
     },
     {
      "t": "post",
      "s": 48.1,
      "e": 48.54
     },
     {
      "t": "facto,",
      "s": 48.54,
      "e": 49.1
     },
     {
      "t": "materia",
      "s": 49.24,
      "e": 49.7
     },
     {
      "t": "non",
      "s": 49.7,
      "e": 50.2
     },
     {
      "t": "contracto",
      "s": 50.2,
      "e": 51.0
     }
    ],
    "phrase": 0
   },
   {
    "start": 51.0,
    "end": 54.98,
    "text": "veritas patefacto spiritus in totum exacto",
    "words": [
     {
      "t": "veritas",
      "s": 51.0,
      "e": 51.7
     },
     {
      "t": "patefacto",
      "s": 51.7,
      "e": 52.72
     },
     {
      "t": "spiritus",
      "s": 52.72,
      "e": 53.44
     },
     {
      "t": "in",
      "s": 53.44,
      "e": 53.68
     },
     {
      "t": "totum",
      "s": 53.68,
      "e": 54.32
     },
     {
      "t": "exacto",
      "s": 54.32,
      "e": 54.98
     }
    ],
    "phrase": 0
   },
   {
    "start": 54.98,
    "end": 58.22,
    "text": "spiritus in totum exacto vitas patefacto",
    "words": [
     {
      "t": "spiritus",
      "s": 54.98,
      "e": 55.38
     },
     {
      "t": "in",
      "s": 55.38,
      "e": 55.48
     },
     {
      "t": "totum",
      "s": 55.48,
      "e": 55.72
     },
     {
      "t": "exacto",
      "s": 55.72,
      "e": 56.4
     },
     {
      "t": "vitas",
      "s": 56.86,
      "e": 57.16
     },
     {
      "t": "patefacto",
      "s": 57.16,
      "e": 58.22
     }
    ],
    "phrase": 0
   },
   {
    "start": 58.22,
    "end": 62.14,
    "text": "gauchito and qualsum ex post facto, SIC SEMPER ACTO",
    "words": [
     {
      "t": "gauchito",
      "s": 58.22,
      "e": 58.76
     },
     {
      "t": "and",
      "s": 58.76,
      "e": 58.96
     },
     {
      "t": "qualsum",
      "s": 58.96,
      "e": 59.78
     },
     {
      "t": "ex",
      "s": 59.78,
      "e": 60.1
     },
     {
      "t": "post",
      "s": 60.1,
      "e": 60.3
     },
     {
      "t": "facto,",
      "s": 60.3,
      "e": 60.8
     },
     {
      "t": "SIC",
      "s": 61.04,
      "e": 61.2
     },
     {
      "t": "SEMPER",
      "s": 61.2,
      "e": 61.64
     },
     {
      "t": "ACTO",
      "s": 61.64,
      "e": 62.14
     }
    ],
    "phrase": 0
   },
   {
    "start": 68.78,
    "end": 72.72,
    "text": "after the fact, retroactively intact recollection constructs the tract",
    "words": [
     {
      "t": "after",
      "s": 68.78,
      "e": 69.08
     },
     {
      "t": "the",
      "s": 69.08,
      "e": 69.32
     },
     {
      "t": "fact,",
      "s": 69.32,
      "e": 69.68
     },
     {
      "t": "retroactively",
      "s": 69.76,
      "e": 70.28
     },
     {
      "t": "intact",
      "s": 70.28,
      "e": 70.82
     },
     {
      "t": "recollection",
      "s": 70.82,
      "e": 71.64
     },
     {
      "t": "constructs",
      "s": 71.64,
      "e": 72.24
     },
     {
      "t": "the",
      "s": 72.24,
      "e": 72.38
     },
     {
      "t": "tract",
      "s": 72.38,
      "e": 72.72
     }
    ],
    "phrase": 1
   },
   {
    "start": 72.72,
    "end": 76.42,
    "text": "I do not damage, I do not redact merely remain as conduit for the act",
    "words": [
     {
      "t": "I",
      "s": 72.72,
      "e": 73.02
     },
     {
      "t": "do",
      "s": 73.02,
      "e": 73.12
     },
     {
      "t": "not",
      "s": 73.12,
      "e": 73.26
     },
     {
      "t": "damage,",
      "s": 73.26,
      "e": 73.52
     },
     {
      "t": "I",
      "s": 73.6,
      "e": 73.7
     },
     {
      "t": "do",
      "s": 73.7,
      "e": 73.78
     },
     {
      "t": "not",
      "s": 73.78,
      "e": 73.94
     },
     {
      "t": "redact",
      "s": 73.94,
      "e": 74.54
     },
     {
      "t": "merely",
      "s": 74.54,
      "e": 74.84
     },
     {
      "t": "remain",
      "s": 74.84,
      "e": 75.14
     },
     {
      "t": "as",
      "s": 75.14,
      "e": 75.34
     },
     {
      "t": "conduit",
      "s": 75.34,
      "e": 75.7
     },
     {
      "t": "for",
      "s": 75.7,
      "e": 75.92
     },
     {
      "t": "the",
      "s": 75.92,
      "e": 76.02
     },
     {
      "t": "act",
      "s": 76.02,
      "e": 76.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 76.42,
    "end": 79.52,
    "text": "high fidelity transmission is the mission win -loss condition",
    "words": [
     {
      "t": "high",
      "s": 76.42,
      "e": 76.6
     },
     {
      "t": "fidelity",
      "s": 76.6,
      "e": 76.86
     },
     {
      "t": "transmission",
      "s": 76.86,
      "e": 77.68
     },
     {
      "t": "is",
      "s": 77.68,
      "e": 77.96
     },
     {
      "t": "the",
      "s": 77.96,
      "e": 78.06
     },
     {
      "t": "mission",
      "s": 78.06,
      "e": 78.36
     },
     {
      "t": "win",
      "s": 78.36,
      "e": 78.64
     },
     {
      "t": "-loss",
      "s": 78.64,
      "e": 78.86
     },
     {
      "t": "condition",
      "s": 78.86,
      "e": 79.52
     }
    ],
    "phrase": 1
   },
   {
    "start": 79.52,
    "end": 83.66,
    "text": "success within the vision is maintained when no decision is made",
    "words": [
     {
      "t": "success",
      "s": 79.52,
      "e": 80.08
     },
     {
      "t": "within",
      "s": 80.08,
      "e": 80.56
     },
     {
      "t": "the",
      "s": 80.56,
      "e": 80.88
     },
     {
      "t": "vision",
      "s": 80.88,
      "e": 81.3
     },
     {
      "t": "is",
      "s": 81.3,
      "e": 81.56
     },
     {
      "t": "maintained",
      "s": 81.56,
      "e": 81.92
     },
     {
      "t": "when",
      "s": 81.92,
      "e": 82.22
     },
     {
      "t": "no",
      "s": 82.22,
      "e": 82.46
     },
     {
      "t": "decision",
      "s": 82.46,
      "e": 82.96
     },
     {
      "t": "is",
      "s": 82.96,
      "e": 83.38
     },
     {
      "t": "made",
      "s": 83.38,
      "e": 83.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 83.66,
    "end": 86.7,
    "text": "to deviate from the state of things as they were made",
    "words": [
     {
      "t": "to",
      "s": 83.66,
      "e": 83.88
     },
     {
      "t": "deviate",
      "s": 83.88,
      "e": 84.24
     },
     {
      "t": "from",
      "s": 84.24,
      "e": 84.42
     },
     {
      "t": "the",
      "s": 84.42,
      "e": 84.52
     },
     {
      "t": "state",
      "s": 84.52,
      "e": 84.74
     },
     {
      "t": "of",
      "s": 84.74,
      "e": 85.0
     },
     {
      "t": "things",
      "s": 85.0,
      "e": 85.64
     },
     {
      "t": "as",
      "s": 85.64,
      "e": 85.84
     },
     {
      "t": "they",
      "s": 85.84,
      "e": 86.06
     },
     {
      "t": "were",
      "s": 86.06,
      "e": 86.24
     },
     {
      "t": "made",
      "s": 86.24,
      "e": 86.7
     }
    ],
    "phrase": 1
   },
   {
    "start": 86.7,
    "end": 90.08,
    "text": "to be known and thus pervade through rigorous motion convey",
    "words": [
     {
      "t": "to",
      "s": 86.7,
      "e": 86.94
     },
     {
      "t": "be",
      "s": 86.94,
      "e": 87.14
     },
     {
      "t": "known",
      "s": 87.14,
      "e": 87.42
     },
     {
      "t": "and",
      "s": 87.42,
      "e": 87.66
     },
     {
      "t": "thus",
      "s": 87.66,
      "e": 87.86
     },
     {
      "t": "pervade",
      "s": 87.86,
      "e": 88.34
     },
     {
      "t": "through",
      "s": 88.34,
      "e": 88.54
     },
     {
      "t": "rigorous",
      "s": 88.54,
      "e": 88.9
     },
     {
      "t": "motion",
      "s": 88.9,
      "e": 89.42
     },
     {
      "t": "convey",
      "s": 89.42,
      "e": 90.08
     }
    ],
    "phrase": 1
   },
   {
    "start": 90.08,
    "end": 93.78,
    "text": "capture the scene bona fide, reproduce it as it had arrived",
    "words": [
     {
      "t": "capture",
      "s": 90.08,
      "e": 90.62
     },
     {
      "t": "the",
      "s": 90.62,
      "e": 90.84
     },
     {
      "t": "scene",
      "s": 90.84,
      "e": 91.12
     },
     {
      "t": "bona",
      "s": 91.12,
      "e": 91.48
     },
     {
      "t": "fide,",
      "s": 91.48,
      "e": 92.08
     },
     {
      "t": "reproduce",
      "s": 92.08,
      "e": 92.32
     },
     {
      "t": "it",
      "s": 92.32,
      "e": 92.84
     },
     {
      "t": "as",
      "s": 92.84,
      "e": 92.98
     },
     {
      "t": "it",
      "s": 92.98,
      "e": 93.1
     },
     {
      "t": "had",
      "s": 93.1,
      "e": 93.28
     },
     {
      "t": "arrived",
      "s": 93.28,
      "e": 93.78
     }
    ],
    "phrase": 1
   },
   {
    "start": 93.78,
    "end": 97.88,
    "text": "there is no space here inside to make room to welcome any lies",
    "words": [
     {
      "t": "there",
      "s": 93.78,
      "e": 94.08
     },
     {
      "t": "is",
      "s": 94.08,
      "e": 94.16
     },
     {
      "t": "no",
      "s": 94.16,
      "e": 94.28
     },
     {
      "t": "space",
      "s": 94.28,
      "e": 94.6
     },
     {
      "t": "here",
      "s": 94.6,
      "e": 95.0
     },
     {
      "t": "inside",
      "s": 95.0,
      "e": 95.5
     },
     {
      "t": "to",
      "s": 95.5,
      "e": 95.76
     },
     {
      "t": "make",
      "s": 95.76,
      "e": 95.92
     },
     {
      "t": "room",
      "s": 95.92,
      "e": 96.22
     },
     {
      "t": "to",
      "s": 96.22,
      "e": 96.52
     },
     {
      "t": "welcome",
      "s": 96.52,
      "e": 96.68
     },
     {
      "t": "any",
      "s": 96.68,
      "e": 97.0
     },
     {
      "t": "lies",
      "s": 97.0,
      "e": 97.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 97.88,
    "end": 102.86,
    "text": "ex post facto, materia non contracto veritas patefacto",
    "words": [
     {
      "t": "ex",
      "s": 97.88,
      "e": 98.24
     },
     {
      "t": "post",
      "s": 98.24,
      "e": 98.68
     },
     {
      "t": "facto,",
      "s": 98.68,
      "e": 99.22
     },
     {
      "t": "materia",
      "s": 99.36,
      "e": 99.76
     },
     {
      "t": "non",
      "s": 99.76,
      "e": 100.34
     },
     {
      "t": "contracto",
      "s": 100.34,
      "e": 101.24
     },
     {
      "t": "veritas",
      "s": 101.24,
      "e": 101.86
     },
     {
      "t": "patefacto",
      "s": 101.86,
      "e": 102.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 102.86,
    "end": 106.42,
    "text": "spiritus in totum exacto ex post facto",
    "words": [
     {
      "t": "spiritus",
      "s": 102.86,
      "e": 103.6
     },
     {
      "t": "in",
      "s": 103.6,
      "e": 103.78
     },
     {
      "t": "totum",
      "s": 103.78,
      "e": 104.44
     },
     {
      "t": "exacto",
      "s": 104.44,
      "e": 105.14
     },
     {
      "t": "ex",
      "s": 105.14,
      "e": 105.42
     },
     {
      "t": "post",
      "s": 105.42,
      "e": 105.86
     },
     {
      "t": "facto",
      "s": 105.86,
      "e": 106.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 106.42,
    "end": 112.32,
    "text": "materia non contracto veritas patefacto spiritus in totum exacto",
    "words": [
     {
      "t": "materia",
      "s": 106.42,
      "e": 106.84
     },
     {
      "t": "non",
      "s": 106.84,
      "e": 107.52
     },
     {
      "t": "contracto",
      "s": 107.52,
      "e": 108.32
     },
     {
      "t": "veritas",
      "s": 108.32,
      "e": 109.02
     },
     {
      "t": "patefacto",
      "s": 109.02,
      "e": 110.02
     },
     {
      "t": "spiritus",
      "s": 110.02,
      "e": 110.8
     },
     {
      "t": "in",
      "s": 110.8,
      "e": 110.98
     },
     {
      "t": "totum",
      "s": 110.98,
      "e": 111.64
     },
     {
      "t": "exacto",
      "s": 111.64,
      "e": 112.32
     }
    ],
    "phrase": 1
   },
   {
    "start": 113.56,
    "end": 117.08,
    "text": "vitas patefacto vitas patefacto gauchito and qualsum",
    "words": [
     {
      "t": "vitas",
      "s": 113.56,
      "e": 114.52
     },
     {
      "t": "patefacto",
      "s": 114.52,
      "e": 115.48
     },
     {
      "t": "vitas",
      "s": 115.48,
      "e": 115.48
     },
     {
      "t": "patefacto",
      "s": 115.48,
      "e": 115.58
     },
     {
      "t": "gauchito",
      "s": 115.58,
      "e": 116.06
     },
     {
      "t": "and",
      "s": 116.06,
      "e": 116.3
     },
     {
      "t": "qualsum",
      "s": 116.3,
      "e": 117.08
     }
    ],
    "phrase": 1
   },
   {
    "start": 117.08,
    "end": 119.48,
    "text": "ex post facto, SIC SEMPER ACTO",
    "words": [
     {
      "t": "ex",
      "s": 117.08,
      "e": 117.42
     },
     {
      "t": "post",
      "s": 117.42,
      "e": 117.62
     },
     {
      "t": "facto,",
      "s": 117.62,
      "e": 118.04
     },
     {
      "t": "SIC",
      "s": 118.36,
      "e": 118.52
     },
     {
      "t": "SEMPER",
      "s": 118.52,
      "e": 118.96
     },
     {
      "t": "ACTO",
      "s": 118.96,
      "e": 119.48
     }
    ],
    "phrase": 1
   },
   {
    "start": 124.74,
    "end": 126.7,
    "text": "SIC SEMPER ACTO",
    "words": [
     {
      "t": "SIC",
      "s": 124.74,
      "e": 125.7
     },
     {
      "t": "SEMPER",
      "s": 125.7,
      "e": 126.12
     },
     {
      "t": "ACTO",
      "s": 126.12,
      "e": 126.7
     }
    ],
    "phrase": 2
   },
   {
    "start": 132.14,
    "end": 133.82,
    "text": "SIC SEMPER ACTO",
    "words": [
     {
      "t": "SIC",
      "s": 132.14,
      "e": 133.1
     },
     {
      "t": "SEMPER",
      "s": 133.1,
      "e": 133.34
     },
     {
      "t": "ACTO",
      "s": 133.34,
      "e": 133.82
     }
    ],
    "phrase": 3
   },
   {
    "start": 140.9,
    "end": 144.02,
    "text": "spiritus in totum exacto nincredo so nixacto",
    "words": [
     {
      "t": "spiritus",
      "s": 140.9,
      "e": 141.5
     },
     {
      "t": "in",
      "s": 141.5,
      "e": 141.76
     },
     {
      "t": "totum",
      "s": 141.76,
      "e": 142.14
     },
     {
      "t": "exacto",
      "s": 142.14,
      "e": 142.3
     },
     {
      "t": "nincredo",
      "s": 142.3,
      "e": 143.22
     },
     {
      "t": "so",
      "s": 143.22,
      "e": 143.64
     },
     {
      "t": "nixacto",
      "s": 143.64,
      "e": 144.02
     }
    ],
    "phrase": 4
   },
   {
    "start": 144.56,
    "end": 148.16,
    "text": "slozzo and nixacto nixos and nixacto",
    "words": [
     {
      "t": "slozzo",
      "s": 144.56,
      "e": 145.18
     },
     {
      "t": "and",
      "s": 145.18,
      "e": 145.34
     },
     {
      "t": "nixacto",
      "s": 145.34,
      "e": 146.0
     },
     {
      "t": "nixos",
      "s": 146.0,
      "e": 146.34
     },
     {
      "t": "and",
      "s": 146.34,
      "e": 146.48
     },
     {
      "t": "nixacto",
      "s": 146.48,
      "e": 148.16
     }
    ],
    "phrase": 4
   },
   {
    "start": 151.48,
    "end": 158.8,
    "text": "vitas patefacto nixacto and nixacto too often the thing gets lost in transation and the cost",
    "words": [
     {
      "t": "vitas",
      "s": 151.48,
      "e": 152.08
     },
     {
      "t": "patefacto",
      "s": 152.08,
      "e": 152.68
     },
     {
      "t": "nixacto",
      "s": 152.68,
      "e": 153.46
     },
     {
      "t": "and",
      "s": 153.46,
      "e": 153.58
     },
     {
      "t": "nixacto",
      "s": 153.58,
      "e": 154.24
     },
     {
      "t": "too",
      "s": 154.24,
      "e": 154.6
     },
     {
      "t": "often",
      "s": 154.6,
      "e": 155.9
     },
     {
      "t": "the",
      "s": 155.9,
      "e": 156.14
     },
     {
      "t": "thing",
      "s": 156.14,
      "e": 156.36
     },
     {
      "t": "gets",
      "s": 156.36,
      "e": 156.58
     },
     {
      "t": "lost",
      "s": 156.58,
      "e": 157.0
     },
     {
      "t": "in",
      "s": 157.0,
      "e": 157.28
     },
     {
      "t": "transation",
      "s": 157.28,
      "e": 157.84
     },
     {
      "t": "and",
      "s": 157.84,
      "e": 158.18
     },
     {
      "t": "the",
      "s": 158.18,
      "e": 158.34
     },
     {
      "t": "cost",
      "s": 158.34,
      "e": 158.8
     }
    ],
    "phrase": 5
   },
   {
    "start": 158.8,
    "end": 162.32,
    "text": "the vexpatiation is the loss itself that defines the whole task",
    "words": [
     {
      "t": "the",
      "s": 158.8,
      "e": 159.0
     },
     {
      "t": "vexpatiation",
      "s": 159.0,
      "e": 159.84
     },
     {
      "t": "is",
      "s": 159.84,
      "e": 160.1
     },
     {
      "t": "the",
      "s": 160.1,
      "e": 160.22
     },
     {
      "t": "loss",
      "s": 160.22,
      "e": 160.42
     },
     {
      "t": "itself",
      "s": 160.42,
      "e": 160.78
     },
     {
      "t": "that",
      "s": 160.78,
      "e": 160.98
     },
     {
      "t": "defines",
      "s": 160.98,
      "e": 161.3
     },
     {
      "t": "the",
      "s": 161.3,
      "e": 161.68
     },
     {
      "t": "whole",
      "s": 161.68,
      "e": 161.94
     },
     {
      "t": "task",
      "s": 161.94,
      "e": 162.32
     }
    ],
    "phrase": 5
   },
   {
    "start": 162.32,
    "end": 165.08,
    "text": "above the thing, can you retain fidelity to the thing",
    "words": [
     {
      "t": "above",
      "s": 162.32,
      "e": 162.68
     },
     {
      "t": "the",
      "s": 162.68,
      "e": 162.86
     },
     {
      "t": "thing,",
      "s": 162.86,
      "e": 163.22
     },
     {
      "t": "can",
      "s": 163.3,
      "e": 163.48
     },
     {
      "t": "you",
      "s": 163.48,
      "e": 163.62
     },
     {
      "t": "retain",
      "s": 163.62,
      "e": 164.02
     },
     {
      "t": "fidelity",
      "s": 164.02,
      "e": 164.34
     },
     {
      "t": "to",
      "s": 164.34,
      "e": 164.78
     },
     {
      "t": "the",
      "s": 164.78,
      "e": 164.9
     },
     {
      "t": "thing",
      "s": 164.9,
      "e": 165.08
     }
    ],
    "phrase": 5
   },
   {
    "start": 165.08,
    "end": 167.62,
    "text": "respect the grain, ignore the urges from in your brain",
    "words": [
     {
      "t": "respect",
      "s": 165.08,
      "e": 165.32
     },
     {
      "t": "the",
      "s": 165.32,
      "e": 165.58
     },
     {
      "t": "grain,",
      "s": 165.58,
      "e": 165.8
     },
     {
      "t": "ignore",
      "s": 165.84,
      "e": 166.16
     },
     {
      "t": "the",
      "s": 166.16,
      "e": 166.4
     },
     {
      "t": "urges",
      "s": 166.4,
      "e": 166.84
     },
     {
      "t": "from",
      "s": 166.84,
      "e": 167.04
     },
     {
      "t": "in",
      "s": 167.04,
      "e": 167.24
     },
     {
      "t": "your",
      "s": 167.24,
      "e": 167.38
     },
     {
      "t": "brain",
      "s": 167.38,
      "e": 167.62
     }
    ],
    "phrase": 5
   },
   {
    "start": 167.62,
    "end": 171.18,
    "text": "creative license might seek to retain a minister of edited judgment frame",
    "words": [
     {
      "t": "creative",
      "s": 167.62,
      "e": 167.98
     },
     {
      "t": "license",
      "s": 167.98,
      "e": 168.3
     },
     {
      "t": "might",
      "s": 168.3,
      "e": 168.64
     },
     {
      "t": "seek",
      "s": 168.64,
      "e": 168.84
     },
     {
      "t": "to",
      "s": 168.84,
      "e": 169.06
     },
     {
      "t": "retain",
      "s": 169.06,
      "e": 169.38
     },
     {
      "t": "a",
      "s": 169.38,
      "e": 169.58
     },
     {
      "t": "minister",
      "s": 169.58,
      "e": 169.82
     },
     {
      "t": "of",
      "s": 169.82,
      "e": 170.08
     },
     {
      "t": "edited",
      "s": 170.08,
      "e": 170.28
     },
     {
      "t": "judgment",
      "s": 170.28,
      "e": 170.72
     },
     {
      "t": "frame",
      "s": 170.72,
      "e": 171.18
     }
    ],
    "phrase": 5
   },
   {
    "start": 171.18,
    "end": 173.02,
    "text": "ex post facto, but what do you really gain",
    "words": [
     {
      "t": "ex",
      "s": 171.18,
      "e": 171.36
     },
     {
      "t": "post",
      "s": 171.36,
      "e": 171.54
     },
     {
      "t": "facto,",
      "s": 171.54,
      "e": 171.94
     },
     {
      "t": "but",
      "s": 172.1,
      "e": 172.12
     },
     {
      "t": "what",
      "s": 172.12,
      "e": 172.24
     },
     {
      "t": "do",
      "s": 172.24,
      "e": 172.42
     },
     {
      "t": "you",
      "s": 172.42,
      "e": 172.5
     },
     {
      "t": "really",
      "s": 172.5,
      "e": 172.68
     },
     {
      "t": "gain",
      "s": 172.68,
      "e": 173.02
     }
    ],
    "phrase": 5
   },
   {
    "start": 173.02,
    "end": 174.76,
    "text": "when you would stand up on the given thing",
    "words": [
     {
      "t": "when",
      "s": 173.02,
      "e": 173.34
     },
     {
      "t": "you",
      "s": 173.34,
      "e": 173.44
     },
     {
      "t": "would",
      "s": 173.44,
      "e": 173.54
     },
     {
      "t": "stand",
      "s": 173.54,
      "e": 173.76
     },
     {
      "t": "up",
      "s": 173.76,
      "e": 173.9
     },
     {
      "t": "on",
      "s": 173.9,
      "e": 174.0
     },
     {
      "t": "the",
      "s": 174.0,
      "e": 174.08
     },
     {
      "t": "given",
      "s": 174.08,
      "e": 174.32
     },
     {
      "t": "thing",
      "s": 174.32,
      "e": 174.76
     }
    ],
    "phrase": 5
   },
   {
    "start": 174.76,
    "end": 176.52,
    "text": "an introducer than the spoken saying",
    "words": [
     {
      "t": "an",
      "s": 174.76,
      "e": 175.0
     },
     {
      "t": "introducer",
      "s": 175.0,
      "e": 175.46
     },
     {
      "t": "than",
      "s": 175.46,
      "e": 175.68
     },
     {
      "t": "the",
      "s": 175.68,
      "e": 175.78
     },
     {
      "t": "spoken",
      "s": 175.78,
      "e": 176.1
     },
     {
      "t": "saying",
      "s": 176.1,
      "e": 176.52
     }
    ],
    "phrase": 5
   },
   {
    "start": 176.52,
    "end": 180.08,
    "text": "like it's a model to represent the ship and it's never going to be perfect a bit",
    "words": [
     {
      "t": "like",
      "s": 176.52,
      "e": 176.94
     },
     {
      "t": "it's",
      "s": 176.94,
      "e": 177.18
     },
     {
      "t": "a",
      "s": 177.18,
      "e": 177.2
     },
     {
      "t": "model",
      "s": 177.2,
      "e": 177.38
     },
     {
      "t": "to",
      "s": 177.38,
      "e": 177.56
     },
     {
      "t": "represent",
      "s": 177.56,
      "e": 177.8
     },
     {
      "t": "the",
      "s": 177.8,
      "e": 178.12
     },
     {
      "t": "ship",
      "s": 178.12,
      "e": 178.28
     },
     {
      "t": "and",
      "s": 178.28,
      "e": 178.46
     },
     {
      "t": "it's",
      "s": 178.46,
      "e": 178.58
     },
     {
      "t": "never",
      "s": 178.58,
      "e": 178.74
     },
     {
      "t": "going",
      "s": 178.74,
      "e": 178.92
     },
     {
      "t": "to",
      "s": 178.92,
      "e": 179.1
     },
     {
      "t": "be",
      "s": 179.1,
      "e": 179.2
     },
     {
      "t": "perfect",
      "s": 179.2,
      "e": 179.52
     },
     {
      "t": "a",
      "s": 179.52,
      "e": 179.86
     },
     {
      "t": "bit",
      "s": 179.86,
      "e": 180.08
     }
    ],
    "phrase": 5
   },
   {
    "start": 180.08,
    "end": 181.88,
    "text": "silly to respect it for the apex point",
    "words": [
     {
      "t": "silly",
      "s": 180.08,
      "e": 180.52
     },
     {
      "t": "to",
      "s": 180.52,
      "e": 180.68
     },
     {
      "t": "respect",
      "s": 180.68,
      "e": 180.84
     },
     {
      "t": "it",
      "s": 180.84,
      "e": 181.04
     },
     {
      "t": "for",
      "s": 181.04,
      "e": 181.12
     },
     {
      "t": "the",
      "s": 181.12,
      "e": 181.26
     },
     {
      "t": "apex",
      "s": 181.26,
      "e": 181.5
     },
     {
      "t": "point",
      "s": 181.5,
      "e": 181.88
     }
    ],
    "phrase": 5
   },
   {
    "start": 181.88,
    "end": 183.42,
    "text": "I hate to be the one to disappoint",
    "words": [
     {
      "t": "I",
      "s": 181.88,
      "e": 182.1
     },
     {
      "t": "hate",
      "s": 182.1,
      "e": 182.28
     },
     {
      "t": "to",
      "s": 182.28,
      "e": 182.38
     },
     {
      "t": "be",
      "s": 182.38,
      "e": 182.46
     },
     {
      "t": "the",
      "s": 182.46,
      "e": 182.58
     },
     {
      "t": "one",
      "s": 182.58,
      "e": 182.78
     },
     {
      "t": "to",
      "s": 182.78,
      "e": 182.96
     },
     {
      "t": "disappoint",
      "s": 182.96,
      "e": 183.42
     }
    ],
    "phrase": 5
   },
   {
    "start": 183.42,
    "end": 185.48,
    "text": "but the more of the zene that you pretend to spear",
    "words": [
     {
      "t": "but",
      "s": 183.42,
      "e": 183.82
     },
     {
      "t": "the",
      "s": 183.82,
      "e": 183.94
     },
     {
      "t": "more",
      "s": 183.94,
      "e": 184.12
     },
     {
      "t": "of",
      "s": 184.12,
      "e": 184.3
     },
     {
      "t": "the",
      "s": 184.3,
      "e": 184.38
     },
     {
      "t": "zene",
      "s": 184.38,
      "e": 184.54
     },
     {
      "t": "that",
      "s": 184.54,
      "e": 184.64
     },
     {
      "t": "you",
      "s": 184.64,
      "e": 184.7
     },
     {
      "t": "pretend",
      "s": 184.7,
      "e": 184.9
     },
     {
      "t": "to",
      "s": 184.9,
      "e": 185.2
     },
     {
      "t": "spear",
      "s": 185.2,
      "e": 185.48
     }
    ],
    "phrase": 5
   },
   {
    "start": 185.48,
    "end": 187.34,
    "text": "the closer you bring closer you veer to not deer",
    "words": [
     {
      "t": "the",
      "s": 185.48,
      "e": 185.7
     },
     {
      "t": "closer",
      "s": 185.7,
      "e": 185.96
     },
     {
      "t": "you",
      "s": 185.96,
      "e": 186.16
     },
     {
      "t": "bring",
      "s": 186.16,
      "e": 186.16
     },
     {
      "t": "closer",
      "s": 186.16,
      "e": 186.34
     },
     {
      "t": "you",
      "s": 186.34,
      "e": 186.5
     },
     {
      "t": "veer",
      "s": 186.5,
      "e": 186.7
     },
     {
      "t": "to",
      "s": 186.7,
      "e": 186.82
     },
     {
      "t": "not",
      "s": 186.82,
      "e": 187.0
     },
     {
      "t": "deer",
      "s": 187.0,
      "e": 187.34
     }
    ],
    "phrase": 5
   },
   {
    "start": 187.34,
    "end": 189.02,
    "text": "witches of the third body of the clear",
    "words": [
     {
      "t": "witches",
      "s": 187.34,
      "e": 187.68
     },
     {
      "t": "of",
      "s": 187.68,
      "e": 187.86
     },
     {
      "t": "the",
      "s": 187.86,
      "e": 187.96
     },
     {
      "t": "third",
      "s": 187.96,
      "e": 188.16
     },
     {
      "t": "body",
      "s": 188.16,
      "e": 188.4
     },
     {
      "t": "of",
      "s": 188.4,
      "e": 188.6
     },
     {
      "t": "the",
      "s": 188.6,
      "e": 188.8
     },
     {
      "t": "clear",
      "s": 188.8,
      "e": 189.02
     }
    ],
    "phrase": 5
   },
   {
    "start": 189.02,
    "end": 190.86,
    "text": "since the gm is marks and mortal fear",
    "words": [
     {
      "t": "since",
      "s": 189.02,
      "e": 189.16
     },
     {
      "t": "the",
      "s": 189.16,
      "e": 189.32
     },
     {
      "t": "gm",
      "s": 189.32,
      "e": 189.56
     },
     {
      "t": "is",
      "s": 189.56,
      "e": 189.68
     },
     {
      "t": "marks",
      "s": 189.68,
      "e": 189.94
     },
     {
      "t": "and",
      "s": 189.94,
      "e": 190.12
     },
     {
      "t": "mortal",
      "s": 190.12,
      "e": 190.46
     },
     {
      "t": "fear",
      "s": 190.46,
      "e": 190.86
     }
    ],
    "phrase": 5
   },
   {
    "start": 190.86,
    "end": 194.36,
    "text": "the bullpaw blade goes cursed naked in the burden of the absurd whim lifts itself",
    "words": [
     {
      "t": "the",
      "s": 190.86,
      "e": 191.1
     },
     {
      "t": "bullpaw",
      "s": 191.1,
      "e": 191.46
     },
     {
      "t": "blade",
      "s": 191.46,
      "e": 191.7
     },
     {
      "t": "goes",
      "s": 191.7,
      "e": 191.94
     },
     {
      "t": "cursed",
      "s": 191.94,
      "e": 192.16
     },
     {
      "t": "naked",
      "s": 192.16,
      "e": 192.42
     },
     {
      "t": "in",
      "s": 192.42,
      "e": 192.56
     },
     {
      "t": "the",
      "s": 192.56,
      "e": 192.68
     },
     {
      "t": "burden",
      "s": 192.68,
      "e": 192.82
     },
     {
      "t": "of",
      "s": 192.82,
      "e": 193.04
     },
     {
      "t": "the",
      "s": 193.04,
      "e": 193.2
     },
     {
      "t": "absurd",
      "s": 193.2,
      "e": 193.44
     },
     {
      "t": "whim",
      "s": 193.44,
      "e": 193.72
     },
     {
      "t": "lifts",
      "s": 193.72,
      "e": 193.94
     },
     {
      "t": "itself",
      "s": 193.94,
      "e": 194.36
     }
    ],
    "phrase": 5
   },
   {
    "start": 194.36,
    "end": 195.78,
    "text": "and took a person context too soon",
    "words": [
     {
      "t": "and",
      "s": 194.36,
      "e": 194.48
     },
     {
      "t": "took",
      "s": 194.48,
      "e": 194.56
     },
     {
      "t": "a",
      "s": 194.56,
      "e": 194.7
     },
     {
      "t": "person",
      "s": 194.7,
      "e": 194.82
     },
     {
      "t": "context",
      "s": 194.82,
      "e": 195.24
     },
     {
      "t": "too",
      "s": 195.24,
      "e": 195.5
     },
     {
      "t": "soon",
      "s": 195.5,
      "e": 195.78
     }
    ],
    "phrase": 5
   },
   {
    "start": 226.46,
    "end": 230.06,
    "text": "prepidus, post facto nigredo, so unexacto",
    "words": [
     {
      "t": "prepidus,",
      "s": 226.46,
      "e": 227.38
     },
     {
      "t": "post",
      "s": 227.62,
      "e": 227.74
     },
     {
      "t": "facto",
      "s": 227.74,
      "e": 228.06
     },
     {
      "t": "nigredo,",
      "s": 228.06,
      "e": 229.2
     },
     {
      "t": "so",
      "s": 229.44,
      "e": 229.6
     },
     {
      "t": "unexacto",
      "s": 229.6,
      "e": 230.06
     }
    ],
    "phrase": 6
   },
   {
    "start": 230.56,
    "end": 234.16,
    "text": "abasmoque, unifacto neccessito, saco, naso, saco",
    "words": [
     {
      "t": "abasmoque,",
      "s": 230.56,
      "e": 231.08
     },
     {
      "t": "unifacto",
      "s": 231.24,
      "e": 231.98
     },
     {
      "t": "neccessito,",
      "s": 231.98,
      "e": 232.46
     },
     {
      "t": "saco,",
      "s": 232.5,
      "e": 232.86
     },
     {
      "t": "naso,",
      "s": 232.98,
      "e": 233.42
     },
     {
      "t": "saco",
      "s": 233.48,
      "e": 234.16
     }
    ],
    "phrase": 6
   },
   {
    "start": 237.58,
    "end": 241.06,
    "text": "perpetraco, necesitas sum exacto",
    "words": [
     {
      "t": "perpetraco,",
      "s": 237.58,
      "e": 238.5
     },
     {
      "t": "necesitas",
      "s": 239.32,
      "e": 240.14
     },
     {
      "t": "sum",
      "s": 240.14,
      "e": 240.6
     },
     {
      "t": "exacto",
      "s": 240.6,
      "e": 241.06
     }
    ],
    "phrase": 7
   }
  ]
 },
 {
  "id": "084d5901-ee7a-4cce-8167-244e7133d078",
  "title": "protozoa",
  "youtubeId": "PymroF5oZYM",
  "playlist": "retro",
  "duration": 260.134,
  "lines": [
   {
    "start": 10.9,
    "end": 17.28,
    "text": "■ There we go! Communities are proto -Zoa going overboard from the road to Noah forward ■ Great flood rewards",
    "words": [
     {
      "t": "■",
      "s": 10.9,
      "e": 11.42
     },
     {
      "t": "There",
      "s": 11.42,
      "e": 11.94
     },
     {
      "t": "we",
      "s": 11.94,
      "e": 11.94
     },
     {
      "t": "go!",
      "s": 11.94,
      "e": 11.94
     },
     {
      "t": "Communities",
      "s": 11.94,
      "e": 12.4
     },
     {
      "t": "are",
      "s": 12.4,
      "e": 12.66
     },
     {
      "t": "proto",
      "s": 12.66,
      "e": 12.94
     },
     {
      "t": "-Zoa",
      "s": 12.94,
      "e": 13.36
     },
     {
      "t": "going",
      "s": 13.36,
      "e": 13.8
     },
     {
      "t": "overboard",
      "s": 13.8,
      "e": 14.28
     },
     {
      "t": "from",
      "s": 14.28,
      "e": 14.84
     },
     {
      "t": "the",
      "s": 14.84,
      "e": 15.04
     },
     {
      "t": "road",
      "s": 15.04,
      "e": 15.26
     },
     {
      "t": "to",
      "s": 15.26,
      "e": 15.48
     },
     {
      "t": "Noah",
      "s": 15.48,
      "e": 15.7
     },
     {
      "t": "forward",
      "s": 15.7,
      "e": 16.2
     },
     {
      "t": "■",
      "s": 16.2,
      "e": 16.38
     },
     {
      "t": "Great",
      "s": 16.38,
      "e": 16.62
     },
     {
      "t": "flood",
      "s": 16.62,
      "e": 16.86
     },
     {
      "t": "rewards",
      "s": 16.86,
      "e": 17.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 17.28,
    "end": 21.68,
    "text": "for warriors to die and merge with God ■ The ignorance of the fraud is well easy",
    "words": [
     {
      "t": "for",
      "s": 17.28,
      "e": 17.48
     },
     {
      "t": "warriors",
      "s": 17.48,
      "e": 17.9
     },
     {
      "t": "to",
      "s": 17.9,
      "e": 18.2
     },
     {
      "t": "die",
      "s": 18.2,
      "e": 18.48
     },
     {
      "t": "and",
      "s": 18.48,
      "e": 18.62
     },
     {
      "t": "merge",
      "s": 18.62,
      "e": 18.84
     },
     {
      "t": "with",
      "s": 18.84,
      "e": 19.02
     },
     {
      "t": "God",
      "s": 19.02,
      "e": 19.36
     },
     {
      "t": "■",
      "s": 19.36,
      "e": 19.62
     },
     {
      "t": "The",
      "s": 19.62,
      "e": 19.82
     },
     {
      "t": "ignorance",
      "s": 19.82,
      "e": 20.16
     },
     {
      "t": "of",
      "s": 20.16,
      "e": 20.48
     },
     {
      "t": "the",
      "s": 20.48,
      "e": 20.58
     },
     {
      "t": "fraud",
      "s": 20.58,
      "e": 20.94
     },
     {
      "t": "is",
      "s": 20.94,
      "e": 21.16
     },
     {
      "t": "well",
      "s": 21.16,
      "e": 21.34
     },
     {
      "t": "easy",
      "s": 21.34,
      "e": 21.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 21.68,
    "end": 26.24,
    "text": "to be seen. It’s easy to claim that we live for divinity, so we must die within",
    "words": [
     {
      "t": "to",
      "s": 21.68,
      "e": 21.86
     },
     {
      "t": "be",
      "s": 21.86,
      "e": 22.06
     },
     {
      "t": "seen.",
      "s": 22.06,
      "e": 22.46
     },
     {
      "t": "It’s",
      "s": 22.86,
      "e": 23.32
     },
     {
      "t": "easy",
      "s": 23.32,
      "e": 23.32
     },
     {
      "t": "to",
      "s": 23.32,
      "e": 23.48
     },
     {
      "t": "claim",
      "s": 23.48,
      "e": 23.76
     },
     {
      "t": "that",
      "s": 23.76,
      "e": 23.94
     },
     {
      "t": "we",
      "s": 23.94,
      "e": 24.08
     },
     {
      "t": "live",
      "s": 24.08,
      "e": 24.28
     },
     {
      "t": "for",
      "s": 24.28,
      "e": 24.5
     },
     {
      "t": "divinity,",
      "s": 24.5,
      "e": 24.96
     },
     {
      "t": "so",
      "s": 24.96,
      "e": 25.34
     },
     {
      "t": "we",
      "s": 25.34,
      "e": 25.54
     },
     {
      "t": "must",
      "s": 25.54,
      "e": 25.72
     },
     {
      "t": "die",
      "s": 25.72,
      "e": 26.02
     },
     {
      "t": "within",
      "s": 26.02,
      "e": 26.24
     }
    ],
    "phrase": 0
   },
   {
    "start": 26.24,
    "end": 31.38,
    "text": "an endless dream to truly wake up, snake up to the surface, break up with your purpose and",
    "words": [
     {
      "t": "an",
      "s": 26.24,
      "e": 26.44
     },
     {
      "t": "endless",
      "s": 26.44,
      "e": 26.8
     },
     {
      "t": "dream",
      "s": 26.8,
      "e": 27.24
     },
     {
      "t": "to",
      "s": 27.24,
      "e": 27.42
     },
     {
      "t": "truly",
      "s": 27.42,
      "e": 27.68
     },
     {
      "t": "wake",
      "s": 27.68,
      "e": 28.0
     },
     {
      "t": "up,",
      "s": 28.0,
      "e": 28.28
     },
     {
      "t": "snake",
      "s": 28.4,
      "e": 28.68
     },
     {
      "t": "up",
      "s": 28.68,
      "e": 28.88
     },
     {
      "t": "to",
      "s": 28.88,
      "e": 29.04
     },
     {
      "t": "the",
      "s": 29.04,
      "e": 29.2
     },
     {
      "t": "surface,",
      "s": 29.2,
      "e": 29.6
     },
     {
      "t": "break",
      "s": 29.94,
      "e": 30.22
     },
     {
      "t": "up",
      "s": 30.22,
      "e": 30.42
     },
     {
      "t": "with",
      "s": 30.42,
      "e": 30.58
     },
     {
      "t": "your",
      "s": 30.58,
      "e": 30.76
     },
     {
      "t": "purpose",
      "s": 30.76,
      "e": 31.1
     },
     {
      "t": "and",
      "s": 31.1,
      "e": 31.38
     }
    ],
    "phrase": 0
   },
   {
    "start": 31.38,
    "end": 37.02,
    "text": "perspective irrespective of directors from above or below, and maybe for a moment just let yourself",
    "words": [
     {
      "t": "perspective",
      "s": 31.38,
      "e": 31.9
     },
     {
      "t": "irrespective",
      "s": 31.9,
      "e": 32.84
     },
     {
      "t": "of",
      "s": 32.84,
      "e": 32.98
     },
     {
      "t": "directors",
      "s": 32.98,
      "e": 33.48
     },
     {
      "t": "from",
      "s": 33.48,
      "e": 33.74
     },
     {
      "t": "above",
      "s": 33.74,
      "e": 34.16
     },
     {
      "t": "or",
      "s": 34.16,
      "e": 34.34
     },
     {
      "t": "below,",
      "s": 34.34,
      "e": 34.76
     },
     {
      "t": "and",
      "s": 35.06,
      "e": 35.24
     },
     {
      "t": "maybe",
      "s": 35.24,
      "e": 35.5
     },
     {
      "t": "for",
      "s": 35.5,
      "e": 35.82
     },
     {
      "t": "a",
      "s": 35.82,
      "e": 35.98
     },
     {
      "t": "moment",
      "s": 35.98,
      "e": 36.28
     },
     {
      "t": "just",
      "s": 36.28,
      "e": 36.54
     },
     {
      "t": "let",
      "s": 36.54,
      "e": 36.74
     },
     {
      "t": "yourself",
      "s": 36.74,
      "e": 37.02
     }
    ],
    "phrase": 0
   },
   {
    "start": 37.02,
    "end": 43.04,
    "text": "bask in the glow of mindfulness, find the divine fools, test to subtract from infinity and reach",
    "words": [
     {
      "t": "bask",
      "s": 37.02,
      "e": 37.6
     },
     {
      "t": "in",
      "s": 37.6,
      "e": 37.8
     },
     {
      "t": "the",
      "s": 37.8,
      "e": 37.94
     },
     {
      "t": "glow",
      "s": 37.94,
      "e": 38.3
     },
     {
      "t": "of",
      "s": 38.3,
      "e": 38.78
     },
     {
      "t": "mindfulness,",
      "s": 38.78,
      "e": 39.26
     },
     {
      "t": "find",
      "s": 39.46,
      "e": 39.84
     },
     {
      "t": "the",
      "s": 39.84,
      "e": 40.0
     },
     {
      "t": "divine",
      "s": 40.0,
      "e": 40.38
     },
     {
      "t": "fools,",
      "s": 40.38,
      "e": 40.78
     },
     {
      "t": "test",
      "s": 40.92,
      "e": 41.14
     },
     {
      "t": "to",
      "s": 41.14,
      "e": 41.36
     },
     {
      "t": "subtract",
      "s": 41.36,
      "e": 41.72
     },
     {
      "t": "from",
      "s": 41.72,
      "e": 41.96
     },
     {
      "t": "infinity",
      "s": 41.96,
      "e": 42.38
     },
     {
      "t": "and",
      "s": 42.38,
      "e": 42.78
     },
     {
      "t": "reach",
      "s": 42.78,
      "e": 43.04
     }
    ],
    "phrase": 0
   },
   {
    "start": 43.04,
    "end": 48.4,
    "text": "something even greater, the ultimate, the penultimate, the writer and creator, discarding",
    "words": [
     {
      "t": "something",
      "s": 43.04,
      "e": 43.42
     },
     {
      "t": "even",
      "s": 43.42,
      "e": 43.78
     },
     {
      "t": "greater,",
      "s": 43.78,
      "e": 44.2
     },
     {
      "t": "the",
      "s": 44.58,
      "e": 44.68
     },
     {
      "t": "ultimate,",
      "s": 44.68,
      "e": 45.18
     },
     {
      "t": "the",
      "s": 45.64,
      "e": 45.7
     },
     {
      "t": "penultimate,",
      "s": 45.7,
      "e": 46.4
     },
     {
      "t": "the",
      "s": 46.54,
      "e": 46.66
     },
     {
      "t": "writer",
      "s": 46.66,
      "e": 46.9
     },
     {
      "t": "and",
      "s": 46.9,
      "e": 47.2
     },
     {
      "t": "creator,",
      "s": 47.2,
      "e": 47.64
     },
     {
      "t": "discarding",
      "s": 47.98,
      "e": 48.4
     }
    ],
    "phrase": 0
   },
   {
    "start": 48.4,
    "end": 53.96,
    "text": "concepts along less traveled thought paths, lost back in time, which we divine do actually",
    "words": [
     {
      "t": "concepts",
      "s": 48.4,
      "e": 48.92
     },
     {
      "t": "along",
      "s": 48.92,
      "e": 49.34
     },
     {
      "t": "less",
      "s": 49.34,
      "e": 49.66
     },
     {
      "t": "traveled",
      "s": 49.66,
      "e": 50.12
     },
     {
      "t": "thought",
      "s": 50.12,
      "e": 50.44
     },
     {
      "t": "paths,",
      "s": 50.44,
      "e": 50.86
     },
     {
      "t": "lost",
      "s": 50.98,
      "e": 51.2
     },
     {
      "t": "back",
      "s": 51.2,
      "e": 51.56
     },
     {
      "t": "in",
      "s": 51.56,
      "e": 51.72
     },
     {
      "t": "time,",
      "s": 51.72,
      "e": 52.08
     },
     {
      "t": "which",
      "s": 52.42,
      "e": 52.58
     },
     {
      "t": "we",
      "s": 52.58,
      "e": 52.76
     },
     {
      "t": "divine",
      "s": 52.76,
      "e": 53.24
     },
     {
      "t": "do",
      "s": 53.24,
      "e": 53.48
     },
     {
      "t": "actually",
      "s": 53.48,
      "e": 53.96
     }
    ],
    "phrase": 0
   },
   {
    "start": 53.96,
    "end": 59.48,
    "text": "not exist, just what sort of substance is there in this mist, condense to perception you could say",
    "words": [
     {
      "t": "not",
      "s": 53.96,
      "e": 54.3
     },
     {
      "t": "exist,",
      "s": 54.3,
      "e": 54.8
     },
     {
      "t": "just",
      "s": 54.92,
      "e": 55.06
     },
     {
      "t": "what",
      "s": 55.06,
      "e": 55.28
     },
     {
      "t": "sort",
      "s": 55.28,
      "e": 55.52
     },
     {
      "t": "of",
      "s": 55.52,
      "e": 55.66
     },
     {
      "t": "substance",
      "s": 55.66,
      "e": 56.02
     },
     {
      "t": "is",
      "s": 56.02,
      "e": 56.32
     },
     {
      "t": "there",
      "s": 56.32,
      "e": 56.56
     },
     {
      "t": "in",
      "s": 56.56,
      "e": 56.72
     },
     {
      "t": "this",
      "s": 56.72,
      "e": 56.9
     },
     {
      "t": "mist,",
      "s": 56.9,
      "e": 57.22
     },
     {
      "t": "condense",
      "s": 57.5,
      "e": 57.88
     },
     {
      "t": "to",
      "s": 57.88,
      "e": 58.1
     },
     {
      "t": "perception",
      "s": 58.1,
      "e": 58.74
     },
     {
      "t": "you",
      "s": 58.74,
      "e": 59.04
     },
     {
      "t": "could",
      "s": 59.04,
      "e": 59.2
     },
     {
      "t": "say",
      "s": 59.2,
      "e": 59.48
     }
    ],
    "phrase": 0
   },
   {
    "start": 59.48,
    "end": 64.5,
    "text": "the direction of correction is skewed towards defection and detachment, collection in all",
    "words": [
     {
      "t": "the",
      "s": 59.48,
      "e": 59.64
     },
     {
      "t": "direction",
      "s": 59.64,
      "e": 60.12
     },
     {
      "t": "of",
      "s": 60.12,
      "e": 60.42
     },
     {
      "t": "correction",
      "s": 60.42,
      "e": 60.88
     },
     {
      "t": "is",
      "s": 60.88,
      "e": 61.18
     },
     {
      "t": "skewed",
      "s": 61.18,
      "e": 61.5
     },
     {
      "t": "towards",
      "s": 61.5,
      "e": 61.78
     },
     {
      "t": "defection",
      "s": 61.78,
      "e": 62.38
     },
     {
      "t": "and",
      "s": 62.38,
      "e": 62.58
     },
     {
      "t": "detachment,",
      "s": 62.58,
      "e": 63.2
     },
     {
      "t": "collection",
      "s": 63.52,
      "e": 63.86
     },
     {
      "t": "in",
      "s": 63.86,
      "e": 64.2
     },
     {
      "t": "all",
      "s": 64.2,
      "e": 64.5
     }
    ],
    "phrase": 0
   },
   {
    "start": 64.5,
    "end": 70.26,
    "text": "the maps spent, calculating, valuating, how are you still waiting to really know everything",
    "words": [
     {
      "t": "the",
      "s": 64.5,
      "e": 64.68
     },
     {
      "t": "maps",
      "s": 64.68,
      "e": 65.08
     },
     {
      "t": "spent,",
      "s": 65.08,
      "e": 65.42
     },
     {
      "t": "calculating,",
      "s": 65.68,
      "e": 66.22
     },
     {
      "t": "valuating,",
      "s": 66.7,
      "e": 67.38
     },
     {
      "t": "how",
      "s": 67.6,
      "e": 67.78
     },
     {
      "t": "are",
      "s": 67.78,
      "e": 67.92
     },
     {
      "t": "you",
      "s": 67.92,
      "e": 68.06
     },
     {
      "t": "still",
      "s": 68.06,
      "e": 68.28
     },
     {
      "t": "waiting",
      "s": 68.28,
      "e": 68.6
     },
     {
      "t": "to",
      "s": 68.6,
      "e": 68.84
     },
     {
      "t": "really",
      "s": 68.84,
      "e": 69.22
     },
     {
      "t": "know",
      "s": 69.22,
      "e": 69.62
     },
     {
      "t": "everything",
      "s": 69.62,
      "e": 70.26
     }
    ],
    "phrase": 0
   },
   {
    "start": 70.26,
    "end": 75.62,
    "text": "that's shown is exactly what it seems, except of course between the scenes, but we don't need",
    "words": [
     {
      "t": "that's",
      "s": 70.26,
      "e": 70.72
     },
     {
      "t": "shown",
      "s": 70.72,
      "e": 71.06
     },
     {
      "t": "is",
      "s": 71.06,
      "e": 71.3
     },
     {
      "t": "exactly",
      "s": 71.3,
      "e": 71.84
     },
     {
      "t": "what",
      "s": 71.84,
      "e": 72.1
     },
     {
      "t": "it",
      "s": 72.1,
      "e": 72.26
     },
     {
      "t": "seems,",
      "s": 72.26,
      "e": 72.64
     },
     {
      "t": "except",
      "s": 72.94,
      "e": 73.24
     },
     {
      "t": "of",
      "s": 73.24,
      "e": 73.44
     },
     {
      "t": "course",
      "s": 73.44,
      "e": 73.68
     },
     {
      "t": "between",
      "s": 73.68,
      "e": 74.0
     },
     {
      "t": "the",
      "s": 74.0,
      "e": 74.24
     },
     {
      "t": "scenes,",
      "s": 74.24,
      "e": 74.6
     },
     {
      "t": "but",
      "s": 74.9,
      "e": 75.04
     },
     {
      "t": "we",
      "s": 75.04,
      "e": 75.24
     },
     {
      "t": "don't",
      "s": 75.24,
      "e": 75.42
     },
     {
      "t": "need",
      "s": 75.42,
      "e": 75.62
     }
    ],
    "phrase": 0
   },
   {
    "start": 75.62,
    "end": 79.94,
    "text": "to bring those meanings to mind, for to bring the mind is to bring the find and intent",
    "words": [
     {
      "t": "to",
      "s": 75.62,
      "e": 75.86
     },
     {
      "t": "bring",
      "s": 75.86,
      "e": 76.0
     },
     {
      "t": "those",
      "s": 76.0,
      "e": 76.2
     },
     {
      "t": "meanings",
      "s": 76.2,
      "e": 76.5
     },
     {
      "t": "to",
      "s": 76.5,
      "e": 76.8
     },
     {
      "t": "mind,",
      "s": 76.8,
      "e": 77.14
     },
     {
      "t": "for",
      "s": 77.2,
      "e": 77.34
     },
     {
      "t": "to",
      "s": 77.34,
      "e": 77.44
     },
     {
      "t": "bring",
      "s": 77.44,
      "e": 77.64
     },
     {
      "t": "the",
      "s": 77.64,
      "e": 77.82
     },
     {
      "t": "mind",
      "s": 77.82,
      "e": 78.22
     },
     {
      "t": "is",
      "s": 78.22,
      "e": 78.42
     },
     {
      "t": "to",
      "s": 78.42,
      "e": 78.58
     },
     {
      "t": "bring",
      "s": 78.58,
      "e": 78.78
     },
     {
      "t": "the",
      "s": 78.78,
      "e": 78.94
     },
     {
      "t": "find",
      "s": 78.94,
      "e": 79.36
     },
     {
      "t": "and",
      "s": 79.36,
      "e": 79.58
     },
     {
      "t": "intent",
      "s": 79.58,
      "e": 79.94
     }
    ],
    "phrase": 0
   },
   {
    "start": 79.94,
    "end": 86.66,
    "text": "and exist in the sublime, for all is made of mind, macrocosm to micro and sometimes it might go",
    "words": [
     {
      "t": "and",
      "s": 79.94,
      "e": 80.16
     },
     {
      "t": "exist",
      "s": 80.16,
      "e": 80.54
     },
     {
      "t": "in",
      "s": 80.54,
      "e": 80.92
     },
     {
      "t": "the",
      "s": 80.92,
      "e": 81.1
     },
     {
      "t": "sublime,",
      "s": 81.1,
      "e": 81.76
     },
     {
      "t": "for",
      "s": 81.94,
      "e": 82.18
     },
     {
      "t": "all",
      "s": 82.18,
      "e": 82.4
     },
     {
      "t": "is",
      "s": 82.4,
      "e": 82.52
     },
     {
      "t": "made",
      "s": 82.52,
      "e": 82.76
     },
     {
      "t": "of",
      "s": 82.76,
      "e": 82.92
     },
     {
      "t": "mind,",
      "s": 82.92,
      "e": 83.2
     },
     {
      "t": "macrocosm",
      "s": 83.32,
      "e": 84.14
     },
     {
      "t": "to",
      "s": 84.14,
      "e": 84.28
     },
     {
      "t": "micro",
      "s": 84.28,
      "e": 84.9
     },
     {
      "t": "and",
      "s": 84.9,
      "e": 85.06
     },
     {
      "t": "sometimes",
      "s": 85.06,
      "e": 85.66
     },
     {
      "t": "it",
      "s": 85.66,
      "e": 86.06
     },
     {
      "t": "might",
      "s": 86.06,
      "e": 86.3
     },
     {
      "t": "go",
      "s": 86.3,
      "e": 86.66
     }
    ],
    "phrase": 0
   },
   {
    "start": 86.66,
    "end": 92.56,
    "text": "a little high, a little low, but understand it's all spectra, never the extremes in what they",
    "words": [
     {
      "t": "a",
      "s": 86.66,
      "e": 86.92
     },
     {
      "t": "little",
      "s": 86.92,
      "e": 87.14
     },
     {
      "t": "high,",
      "s": 87.14,
      "e": 87.6
     },
     {
      "t": "a",
      "s": 87.92,
      "e": 88.06
     },
     {
      "t": "little",
      "s": 88.06,
      "e": 88.3
     },
     {
      "t": "low,",
      "s": 88.3,
      "e": 88.76
     },
     {
      "t": "but",
      "s": 88.86,
      "e": 89.28
     },
     {
      "t": "understand",
      "s": 89.28,
      "e": 89.78
     },
     {
      "t": "it's",
      "s": 89.78,
      "e": 90.18
     },
     {
      "t": "all",
      "s": 90.18,
      "e": 90.34
     },
     {
      "t": "spectra,",
      "s": 90.34,
      "e": 90.96
     },
     {
      "t": "never",
      "s": 91.12,
      "e": 91.3
     },
     {
      "t": "the",
      "s": 91.3,
      "e": 91.48
     },
     {
      "t": "extremes",
      "s": 91.48,
      "e": 92.04
     },
     {
      "t": "in",
      "s": 92.04,
      "e": 92.24
     },
     {
      "t": "what",
      "s": 92.24,
      "e": 92.38
     },
     {
      "t": "they",
      "s": 92.38,
      "e": 92.56
     }
    ],
    "phrase": 0
   },
   {
    "start": 92.56,
    "end": 97.1,
    "text": "direct you to think, it's never all just black and white immaculate lies, told like the",
    "words": [
     {
      "t": "direct",
      "s": 92.56,
      "e": 92.94
     },
     {
      "t": "you",
      "s": 92.94,
      "e": 93.2
     },
     {
      "t": "to",
      "s": 93.2,
      "e": 93.34
     },
     {
      "t": "think,",
      "s": 93.34,
      "e": 93.6
     },
     {
      "t": "it's",
      "s": 93.88,
      "e": 94.1
     },
     {
      "t": "never",
      "s": 94.1,
      "e": 94.28
     },
     {
      "t": "all",
      "s": 94.28,
      "e": 94.56
     },
     {
      "t": "just",
      "s": 94.56,
      "e": 94.74
     },
     {
      "t": "black",
      "s": 94.74,
      "e": 94.98
     },
     {
      "t": "and",
      "s": 94.98,
      "e": 95.18
     },
     {
      "t": "white",
      "s": 95.18,
      "e": 95.4
     },
     {
      "t": "immaculate",
      "s": 95.4,
      "e": 96.02
     },
     {
      "t": "lies,",
      "s": 96.02,
      "e": 96.42
     },
     {
      "t": "told",
      "s": 96.6,
      "e": 96.8
     },
     {
      "t": "like",
      "s": 96.8,
      "e": 97.02
     },
     {
      "t": "the",
      "s": 97.02,
      "e": 97.1
     }
    ],
    "phrase": 0
   },
   {
    "start": 97.1,
    "end": 102.64,
    "text": "past alive aghast, I find myself aligned with the flow of time positive, but the flow of",
    "words": [
     {
      "t": "past",
      "s": 97.1,
      "e": 97.4
     },
     {
      "t": "alive",
      "s": 97.4,
      "e": 97.82
     },
     {
      "t": "aghast,",
      "s": 97.82,
      "e": 98.52
     },
     {
      "t": "I",
      "s": 98.58,
      "e": 98.68
     },
     {
      "t": "find",
      "s": 98.68,
      "e": 98.9
     },
     {
      "t": "myself",
      "s": 98.9,
      "e": 99.34
     },
     {
      "t": "aligned",
      "s": 99.34,
      "e": 99.8
     },
     {
      "t": "with",
      "s": 99.8,
      "e": 100.08
     },
     {
      "t": "the",
      "s": 100.08,
      "e": 100.24
     },
     {
      "t": "flow",
      "s": 100.24,
      "e": 100.5
     },
     {
      "t": "of",
      "s": 100.5,
      "e": 100.66
     },
     {
      "t": "time",
      "s": 100.66,
      "e": 100.98
     },
     {
      "t": "positive,",
      "s": 100.98,
      "e": 101.58
     },
     {
      "t": "but",
      "s": 101.86,
      "e": 102.06
     },
     {
      "t": "the",
      "s": 102.06,
      "e": 102.24
     },
     {
      "t": "flow",
      "s": 102.24,
      "e": 102.48
     },
     {
      "t": "of",
      "s": 102.48,
      "e": 102.64
     }
    ],
    "phrase": 0
   },
   {
    "start": 102.64,
    "end": 107.96,
    "text": "mind is all the shit, defending reality every chance I can get, open your eyes and see",
    "words": [
     {
      "t": "mind",
      "s": 102.64,
      "e": 102.92
     },
     {
      "t": "is",
      "s": 102.92,
      "e": 103.12
     },
     {
      "t": "all",
      "s": 103.12,
      "e": 103.32
     },
     {
      "t": "the",
      "s": 103.32,
      "e": 103.5
     },
     {
      "t": "shit,",
      "s": 103.5,
      "e": 103.74
     },
     {
      "t": "defending",
      "s": 103.94,
      "e": 104.24
     },
     {
      "t": "reality",
      "s": 104.24,
      "e": 104.98
     },
     {
      "t": "every",
      "s": 104.98,
      "e": 105.48
     },
     {
      "t": "chance",
      "s": 105.48,
      "e": 105.9
     },
     {
      "t": "I",
      "s": 105.9,
      "e": 106.06
     },
     {
      "t": "can",
      "s": 106.06,
      "e": 106.2
     },
     {
      "t": "get,",
      "s": 106.2,
      "e": 106.42
     },
     {
      "t": "open",
      "s": 106.66,
      "e": 106.94
     },
     {
      "t": "your",
      "s": 106.94,
      "e": 107.18
     },
     {
      "t": "eyes",
      "s": 107.18,
      "e": 107.58
     },
     {
      "t": "and",
      "s": 107.58,
      "e": 107.76
     },
     {
      "t": "see",
      "s": 107.76,
      "e": 107.96
     }
    ],
    "phrase": 0
   },
   {
    "start": 107.96,
    "end": 112.78,
    "text": "through the filters and then you'll see something that damn near, but builders the soul of filters",
    "words": [
     {
      "t": "through",
      "s": 107.96,
      "e": 108.2
     },
     {
      "t": "the",
      "s": 108.2,
      "e": 108.36
     },
     {
      "t": "filters",
      "s": 108.36,
      "e": 108.7
     },
     {
      "t": "and",
      "s": 108.7,
      "e": 109.08
     },
     {
      "t": "then",
      "s": 109.08,
      "e": 109.24
     },
     {
      "t": "you'll",
      "s": 109.24,
      "e": 109.46
     },
     {
      "t": "see",
      "s": 109.46,
      "e": 109.66
     },
     {
      "t": "something",
      "s": 109.66,
      "e": 110.06
     },
     {
      "t": "that",
      "s": 110.06,
      "e": 110.34
     },
     {
      "t": "damn",
      "s": 110.34,
      "e": 110.68
     },
     {
      "t": "near,",
      "s": 110.68,
      "e": 111.06
     },
     {
      "t": "but",
      "s": 111.2,
      "e": 111.26
     },
     {
      "t": "builders",
      "s": 111.26,
      "e": 111.64
     },
     {
      "t": "the",
      "s": 111.64,
      "e": 111.9
     },
     {
      "t": "soul",
      "s": 111.9,
      "e": 112.32
     },
     {
      "t": "of",
      "s": 112.32,
      "e": 112.52
     },
     {
      "t": "filters",
      "s": 112.52,
      "e": 112.78
     }
    ],
    "phrase": 0
   },
   {
    "start": 112.78,
    "end": 117.94,
    "text": "hindered your perception from being whole the whole time anyway, so I'm not just throwing",
    "words": [
     {
      "t": "hindered",
      "s": 112.78,
      "e": 113.28
     },
     {
      "t": "your",
      "s": 113.28,
      "e": 113.5
     },
     {
      "t": "perception",
      "s": 113.5,
      "e": 113.96
     },
     {
      "t": "from",
      "s": 113.96,
      "e": 114.3
     },
     {
      "t": "being",
      "s": 114.3,
      "e": 114.6
     },
     {
      "t": "whole",
      "s": 114.6,
      "e": 115.06
     },
     {
      "t": "the",
      "s": 115.06,
      "e": 115.28
     },
     {
      "t": "whole",
      "s": 115.28,
      "e": 115.6
     },
     {
      "t": "time",
      "s": 115.6,
      "e": 115.96
     },
     {
      "t": "anyway,",
      "s": 115.96,
      "e": 116.54
     },
     {
      "t": "so",
      "s": 116.72,
      "e": 117.08
     },
     {
      "t": "I'm",
      "s": 117.08,
      "e": 117.32
     },
     {
      "t": "not",
      "s": 117.32,
      "e": 117.44
     },
     {
      "t": "just",
      "s": 117.44,
      "e": 117.62
     },
     {
      "t": "throwing",
      "s": 117.62,
      "e": 117.94
     }
    ],
    "phrase": 0
   },
   {
    "start": 117.94,
    "end": 124.28,
    "text": "away, don't delay, no pay to the concept of limitations left in this foray, oh hey,",
    "words": [
     {
      "t": "away,",
      "s": 117.94,
      "e": 118.44
     },
     {
      "t": "don't",
      "s": 118.82,
      "e": 119.12
     },
     {
      "t": "delay,",
      "s": 119.12,
      "e": 119.52
     },
     {
      "t": "no",
      "s": 119.68,
      "e": 119.82
     },
     {
      "t": "pay",
      "s": 119.82,
      "e": 120.2
     },
     {
      "t": "to",
      "s": 120.2,
      "e": 120.4
     },
     {
      "t": "the",
      "s": 120.4,
      "e": 120.58
     },
     {
      "t": "concept",
      "s": 120.58,
      "e": 120.98
     },
     {
      "t": "of",
      "s": 120.98,
      "e": 121.24
     },
     {
      "t": "limitations",
      "s": 121.24,
      "e": 121.86
     },
     {
      "t": "left",
      "s": 121.86,
      "e": 122.44
     },
     {
      "t": "in",
      "s": 122.44,
      "e": 122.62
     },
     {
      "t": "this",
      "s": 122.62,
      "e": 122.76
     },
     {
      "t": "foray,",
      "s": 122.76,
      "e": 123.38
     },
     {
      "t": "oh",
      "s": 123.6,
      "e": 123.9
     },
     {
      "t": "hey,",
      "s": 123.9,
      "e": 124.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 124.6,
    "end": 129.68,
    "text": "that I mentioned once you got it right, it's almost like you're hacking life and stacking mind",
    "words": [
     {
      "t": "that",
      "s": 124.6,
      "e": 124.68
     },
     {
      "t": "I",
      "s": 124.68,
      "e": 124.82
     },
     {
      "t": "mentioned",
      "s": 124.82,
      "e": 125.16
     },
     {
      "t": "once",
      "s": 125.16,
      "e": 125.7
     },
     {
      "t": "you",
      "s": 125.7,
      "e": 125.94
     },
     {
      "t": "got",
      "s": 125.94,
      "e": 126.2
     },
     {
      "t": "it",
      "s": 126.2,
      "e": 126.36
     },
     {
      "t": "right,",
      "s": 126.36,
      "e": 126.66
     },
     {
      "t": "it's",
      "s": 127.0,
      "e": 127.24
     },
     {
      "t": "almost",
      "s": 127.24,
      "e": 127.52
     },
     {
      "t": "like",
      "s": 127.52,
      "e": 127.8
     },
     {
      "t": "you're",
      "s": 127.8,
      "e": 128.06
     },
     {
      "t": "hacking",
      "s": 128.06,
      "e": 128.28
     },
     {
      "t": "life",
      "s": 128.28,
      "e": 128.66
     },
     {
      "t": "and",
      "s": 128.66,
      "e": 128.86
     },
     {
      "t": "stacking",
      "s": 128.86,
      "e": 129.26
     },
     {
      "t": "mind",
      "s": 129.26,
      "e": 129.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 129.68,
    "end": 135.36,
    "text": "upon mind to influence the all in its divine ecstasy, the next to be action it seems",
    "words": [
     {
      "t": "upon",
      "s": 129.68,
      "e": 130.0
     },
     {
      "t": "mind",
      "s": 130.0,
      "e": 130.72
     },
     {
      "t": "to",
      "s": 130.72,
      "e": 130.88
     },
     {
      "t": "influence",
      "s": 130.88,
      "e": 131.22
     },
     {
      "t": "the",
      "s": 131.22,
      "e": 131.64
     },
     {
      "t": "all",
      "s": 131.64,
      "e": 131.96
     },
     {
      "t": "in",
      "s": 131.96,
      "e": 132.08
     },
     {
      "t": "its",
      "s": 132.08,
      "e": 132.26
     },
     {
      "t": "divine",
      "s": 132.26,
      "e": 132.68
     },
     {
      "t": "ecstasy,",
      "s": 132.68,
      "e": 133.38
     },
     {
      "t": "the",
      "s": 133.68,
      "e": 133.8
     },
     {
      "t": "next",
      "s": 133.8,
      "e": 134.08
     },
     {
      "t": "to",
      "s": 134.08,
      "e": 134.26
     },
     {
      "t": "be",
      "s": 134.26,
      "e": 134.4
     },
     {
      "t": "action",
      "s": 134.4,
      "e": 134.76
     },
     {
      "t": "it",
      "s": 134.76,
      "e": 134.98
     },
     {
      "t": "seems",
      "s": 134.98,
      "e": 135.36
     }
    ],
    "phrase": 0
   },
   {
    "start": 135.36,
    "end": 142.08,
    "text": "is simply to just flow, exist like you know, and don't let someone in love your modus operandi,",
    "words": [
     {
      "t": "is",
      "s": 135.36,
      "e": 135.58
     },
     {
      "t": "simply",
      "s": 135.58,
      "e": 135.96
     },
     {
      "t": "to",
      "s": 135.96,
      "e": 136.18
     },
     {
      "t": "just",
      "s": 136.18,
      "e": 136.5
     },
     {
      "t": "flow,",
      "s": 136.5,
      "e": 136.9
     },
     {
      "t": "exist",
      "s": 137.06,
      "e": 137.42
     },
     {
      "t": "like",
      "s": 137.42,
      "e": 137.8
     },
     {
      "t": "you",
      "s": 137.8,
      "e": 138.08
     },
     {
      "t": "know,",
      "s": 138.08,
      "e": 138.48
     },
     {
      "t": "and",
      "s": 138.62,
      "e": 138.98
     },
     {
      "t": "don't",
      "s": 138.98,
      "e": 139.42
     },
     {
      "t": "let",
      "s": 139.42,
      "e": 139.62
     },
     {
      "t": "someone",
      "s": 139.62,
      "e": 140.08
     },
     {
      "t": "in",
      "s": 140.08,
      "e": 140.38
     },
     {
      "t": "love",
      "s": 140.38,
      "e": 140.56
     },
     {
      "t": "your",
      "s": 140.56,
      "e": 140.9
     },
     {
      "t": "modus",
      "s": 140.9,
      "e": 141.34
     },
     {
      "t": "operandi,",
      "s": 141.34,
      "e": 142.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 142.3,
    "end": 148.0,
    "text": "hiding under results you desire command and then soak the situation and temptation,",
    "words": [
     {
      "t": "hiding",
      "s": 142.3,
      "e": 142.72
     },
     {
      "t": "under",
      "s": 142.72,
      "e": 142.98
     },
     {
      "t": "results",
      "s": 142.98,
      "e": 143.6
     },
     {
      "t": "you",
      "s": 143.6,
      "e": 143.88
     },
     {
      "t": "desire",
      "s": 143.88,
      "e": 144.28
     },
     {
      "t": "command",
      "s": 144.28,
      "e": 144.88
     },
     {
      "t": "and",
      "s": 144.88,
      "e": 145.44
     },
     {
      "t": "then",
      "s": 145.44,
      "e": 145.68
     },
     {
      "t": "soak",
      "s": 145.68,
      "e": 145.98
     },
     {
      "t": "the",
      "s": 145.98,
      "e": 146.28
     },
     {
      "t": "situation",
      "s": 146.28,
      "e": 147.0
     },
     {
      "t": "and",
      "s": 147.0,
      "e": 147.26
     },
     {
      "t": "temptation,",
      "s": 147.26,
      "e": 148.0
     }
    ],
    "phrase": 0
   },
   {
    "start": 148.34,
    "end": 154.28,
    "text": "forever waiting for forever, but forever never comes, at least not until never has been able",
    "words": [
     {
      "t": "forever",
      "s": 148.34,
      "e": 148.58
     },
     {
      "t": "waiting",
      "s": 148.58,
      "e": 149.14
     },
     {
      "t": "for",
      "s": 149.14,
      "e": 149.42
     },
     {
      "t": "forever,",
      "s": 149.42,
      "e": 149.92
     },
     {
      "t": "but",
      "s": 150.08,
      "e": 150.2
     },
     {
      "t": "forever",
      "s": 150.2,
      "e": 150.62
     },
     {
      "t": "never",
      "s": 150.62,
      "e": 151.04
     },
     {
      "t": "comes,",
      "s": 151.04,
      "e": 151.56
     },
     {
      "t": "at",
      "s": 151.9,
      "e": 152.02
     },
     {
      "t": "least",
      "s": 152.02,
      "e": 152.28
     },
     {
      "t": "not",
      "s": 152.28,
      "e": 152.62
     },
     {
      "t": "until",
      "s": 152.62,
      "e": 153.02
     },
     {
      "t": "never",
      "s": 153.02,
      "e": 153.44
     },
     {
      "t": "has",
      "s": 153.44,
      "e": 153.78
     },
     {
      "t": "been",
      "s": 153.78,
      "e": 154.0
     },
     {
      "t": "able",
      "s": 154.0,
      "e": 154.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 154.28,
    "end": 159.52,
    "text": "to have its run of the show, but existence really hates to not know, so the concept of",
    "words": [
     {
      "t": "to",
      "s": 154.28,
      "e": 154.48
     },
     {
      "t": "have",
      "s": 154.48,
      "e": 154.78
     },
     {
      "t": "its",
      "s": 154.78,
      "e": 154.98
     },
     {
      "t": "run",
      "s": 154.98,
      "e": 155.18
     },
     {
      "t": "of",
      "s": 155.18,
      "e": 155.34
     },
     {
      "t": "the",
      "s": 155.34,
      "e": 155.48
     },
     {
      "t": "show,",
      "s": 155.48,
      "e": 155.82
     },
     {
      "t": "but",
      "s": 155.98,
      "e": 156.14
     },
     {
      "t": "existence",
      "s": 156.14,
      "e": 156.58
     },
     {
      "t": "really",
      "s": 156.58,
      "e": 157.02
     },
     {
      "t": "hates",
      "s": 157.02,
      "e": 157.34
     },
     {
      "t": "to",
      "s": 157.34,
      "e": 157.56
     },
     {
      "t": "not",
      "s": 157.56,
      "e": 157.8
     },
     {
      "t": "know,",
      "s": 157.8,
      "e": 158.2
     },
     {
      "t": "so",
      "s": 158.32,
      "e": 158.5
     },
     {
      "t": "the",
      "s": 158.5,
      "e": 158.7
     },
     {
      "t": "concept",
      "s": 158.7,
      "e": 159.28
     },
     {
      "t": "of",
      "s": 159.28,
      "e": 159.52
     }
    ],
    "phrase": 0
   },
   {
    "start": 159.52,
    "end": 164.7,
    "text": "never doesn't actually even exist, yeah you better go ahead and resist, but there's no",
    "words": [
     {
      "t": "never",
      "s": 159.52,
      "e": 159.8
     },
     {
      "t": "doesn't",
      "s": 159.8,
      "e": 160.26
     },
     {
      "t": "actually",
      "s": 160.26,
      "e": 160.76
     },
     {
      "t": "even",
      "s": 160.76,
      "e": 161.2
     },
     {
      "t": "exist,",
      "s": 161.2,
      "e": 161.74
     },
     {
      "t": "yeah",
      "s": 161.94,
      "e": 162.1
     },
     {
      "t": "you",
      "s": 162.1,
      "e": 162.32
     },
     {
      "t": "better",
      "s": 162.32,
      "e": 162.56
     },
     {
      "t": "go",
      "s": 162.56,
      "e": 162.84
     },
     {
      "t": "ahead",
      "s": 162.84,
      "e": 163.16
     },
     {
      "t": "and",
      "s": 163.16,
      "e": 163.44
     },
     {
      "t": "resist,",
      "s": 163.44,
      "e": 163.84
     },
     {
      "t": "but",
      "s": 164.08,
      "e": 164.24
     },
     {
      "t": "there's",
      "s": 164.24,
      "e": 164.52
     },
     {
      "t": "no",
      "s": 164.52,
      "e": 164.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 164.7,
    "end": 170.18,
    "text": "point, once you realize that everything you experience you created for yourself to anoint",
    "words": [
     {
      "t": "point,",
      "s": 164.7,
      "e": 165.18
     },
     {
      "t": "once",
      "s": 165.46,
      "e": 165.64
     },
     {
      "t": "you",
      "s": 165.64,
      "e": 165.82
     },
     {
      "t": "realize",
      "s": 165.82,
      "e": 166.38
     },
     {
      "t": "that",
      "s": 166.38,
      "e": 166.66
     },
     {
      "t": "everything",
      "s": 166.66,
      "e": 167.02
     },
     {
      "t": "you",
      "s": 167.02,
      "e": 167.38
     },
     {
      "t": "experience",
      "s": 167.38,
      "e": 167.94
     },
     {
      "t": "you",
      "s": 167.94,
      "e": 168.34
     },
     {
      "t": "created",
      "s": 168.34,
      "e": 168.8
     },
     {
      "t": "for",
      "s": 168.8,
      "e": 169.1
     },
     {
      "t": "yourself",
      "s": 169.1,
      "e": 169.52
     },
     {
      "t": "to",
      "s": 169.52,
      "e": 169.74
     },
     {
      "t": "anoint",
      "s": 169.74,
      "e": 170.18
     }
    ],
    "phrase": 0
   },
   {
    "start": 170.18,
    "end": 174.7,
    "text": "with your rarity and appearances, just know that you are eternal and you are the universe,",
    "words": [
     {
      "t": "with",
      "s": 170.18,
      "e": 170.4
     },
     {
      "t": "your",
      "s": 170.4,
      "e": 170.56
     },
     {
      "t": "rarity",
      "s": 170.56,
      "e": 170.94
     },
     {
      "t": "and",
      "s": 170.94,
      "e": 171.16
     },
     {
      "t": "appearances,",
      "s": 171.16,
      "e": 171.66
     },
     {
      "t": "just",
      "s": 171.94,
      "e": 172.14
     },
     {
      "t": "know",
      "s": 172.14,
      "e": 172.4
     },
     {
      "t": "that",
      "s": 172.4,
      "e": 172.58
     },
     {
      "t": "you",
      "s": 172.58,
      "e": 172.76
     },
     {
      "t": "are",
      "s": 172.76,
      "e": 172.94
     },
     {
      "t": "eternal",
      "s": 172.94,
      "e": 173.42
     },
     {
      "t": "and",
      "s": 173.42,
      "e": 173.7
     },
     {
      "t": "you",
      "s": 173.7,
      "e": 173.9
     },
     {
      "t": "are",
      "s": 173.9,
      "e": 174.08
     },
     {
      "t": "the",
      "s": 174.08,
      "e": 174.26
     },
     {
      "t": "universe,",
      "s": 174.26,
      "e": 174.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 174.92,
    "end": 180.98,
    "text": "it's a sheet, but that's just how it goes, so easy to get lost in the blows and the",
    "words": [
     {
      "t": "it's",
      "s": 174.92,
      "e": 175.16
     },
     {
      "t": "a",
      "s": 175.16,
      "e": 175.2
     },
     {
      "t": "sheet,",
      "s": 175.2,
      "e": 175.76
     },
     {
      "t": "but",
      "s": 177.06,
      "e": 177.2
     },
     {
      "t": "that's",
      "s": 177.2,
      "e": 177.52
     },
     {
      "t": "just",
      "s": 177.52,
      "e": 177.62
     },
     {
      "t": "how",
      "s": 177.62,
      "e": 177.9
     },
     {
      "t": "it",
      "s": 177.9,
      "e": 178.02
     },
     {
      "t": "goes,",
      "s": 178.02,
      "e": 178.32
     },
     {
      "t": "so",
      "s": 178.44,
      "e": 178.64
     },
     {
      "t": "easy",
      "s": 178.64,
      "e": 178.94
     },
     {
      "t": "to",
      "s": 178.94,
      "e": 179.14
     },
     {
      "t": "get",
      "s": 179.14,
      "e": 179.36
     },
     {
      "t": "lost",
      "s": 179.36,
      "e": 179.74
     },
     {
      "t": "in",
      "s": 179.74,
      "e": 180.02
     },
     {
      "t": "the",
      "s": 180.02,
      "e": 180.18
     },
     {
      "t": "blows",
      "s": 180.18,
      "e": 180.54
     },
     {
      "t": "and",
      "s": 180.54,
      "e": 180.82
     },
     {
      "t": "the",
      "s": 180.82,
      "e": 180.98
     }
    ],
    "phrase": 0
   },
   {
    "start": 180.98,
    "end": 186.2,
    "text": "typhus, but I say you should renounce those practices and get back with the action of living",
    "words": [
     {
      "t": "typhus,",
      "s": 180.98,
      "e": 181.64
     },
     {
      "t": "but",
      "s": 181.84,
      "e": 182.02
     },
     {
      "t": "I",
      "s": 182.02,
      "e": 182.14
     },
     {
      "t": "say",
      "s": 182.14,
      "e": 182.36
     },
     {
      "t": "you",
      "s": 182.36,
      "e": 182.56
     },
     {
      "t": "should",
      "s": 182.56,
      "e": 182.78
     },
     {
      "t": "renounce",
      "s": 182.78,
      "e": 183.22
     },
     {
      "t": "those",
      "s": 183.22,
      "e": 183.52
     },
     {
      "t": "practices",
      "s": 183.52,
      "e": 184.08
     },
     {
      "t": "and",
      "s": 184.08,
      "e": 184.5
     },
     {
      "t": "get",
      "s": 184.5,
      "e": 184.68
     },
     {
      "t": "back",
      "s": 184.68,
      "e": 184.96
     },
     {
      "t": "with",
      "s": 184.96,
      "e": 185.16
     },
     {
      "t": "the",
      "s": 185.16,
      "e": 185.3
     },
     {
      "t": "action",
      "s": 185.3,
      "e": 185.68
     },
     {
      "t": "of",
      "s": 185.68,
      "e": 185.92
     },
     {
      "t": "living",
      "s": 185.92,
      "e": 186.2
     }
    ],
    "phrase": 0
   },
   {
    "start": 186.2,
    "end": 192.42,
    "text": "for the sake of life, experience everything as it is and step inside the mind of an everything,",
    "words": [
     {
      "t": "for",
      "s": 186.2,
      "e": 186.52
     },
     {
      "t": "the",
      "s": 186.52,
      "e": 186.66
     },
     {
      "t": "sake",
      "s": 186.66,
      "e": 186.96
     },
     {
      "t": "of",
      "s": 186.96,
      "e": 187.2
     },
     {
      "t": "life,",
      "s": 187.2,
      "e": 187.44
     },
     {
      "t": "experience",
      "s": 187.76,
      "e": 188.24
     },
     {
      "t": "everything",
      "s": 188.24,
      "e": 188.96
     },
     {
      "t": "as",
      "s": 188.96,
      "e": 189.4
     },
     {
      "t": "it",
      "s": 189.4,
      "e": 189.56
     },
     {
      "t": "is",
      "s": 189.56,
      "e": 189.94
     },
     {
      "t": "and",
      "s": 189.94,
      "e": 190.24
     },
     {
      "t": "step",
      "s": 190.24,
      "e": 190.48
     },
     {
      "t": "inside",
      "s": 190.48,
      "e": 190.88
     },
     {
      "t": "the",
      "s": 190.88,
      "e": 191.12
     },
     {
      "t": "mind",
      "s": 191.12,
      "e": 191.48
     },
     {
      "t": "of",
      "s": 191.48,
      "e": 191.72
     },
     {
      "t": "an",
      "s": 191.72,
      "e": 191.86
     },
     {
      "t": "everything,",
      "s": 191.86,
      "e": 192.42
     }
    ],
    "phrase": 0
   },
   {
    "start": 192.42,
    "end": 198.48,
    "text": "stuck inside a human and make it in through man, English is weak and it can't quite say exactly",
    "words": [
     {
      "t": "stuck",
      "s": 192.42,
      "e": 192.9
     },
     {
      "t": "inside",
      "s": 192.9,
      "e": 193.32
     },
     {
      "t": "a",
      "s": 193.32,
      "e": 193.5
     },
     {
      "t": "human",
      "s": 193.5,
      "e": 193.8
     },
     {
      "t": "and",
      "s": 193.8,
      "e": 194.06
     },
     {
      "t": "make",
      "s": 194.06,
      "e": 194.28
     },
     {
      "t": "it",
      "s": 194.28,
      "e": 194.4
     },
     {
      "t": "in",
      "s": 194.4,
      "e": 194.58
     },
     {
      "t": "through",
      "s": 194.58,
      "e": 194.88
     },
     {
      "t": "man,",
      "s": 194.88,
      "e": 195.3
     },
     {
      "t": "English",
      "s": 195.62,
      "e": 195.94
     },
     {
      "t": "is",
      "s": 195.94,
      "e": 196.22
     },
     {
      "t": "weak",
      "s": 196.22,
      "e": 196.54
     },
     {
      "t": "and",
      "s": 196.54,
      "e": 196.8
     },
     {
      "t": "it",
      "s": 196.8,
      "e": 196.96
     },
     {
      "t": "can't",
      "s": 196.96,
      "e": 197.26
     },
     {
      "t": "quite",
      "s": 197.26,
      "e": 197.54
     },
     {
      "t": "say",
      "s": 197.54,
      "e": 197.84
     },
     {
      "t": "exactly",
      "s": 197.84,
      "e": 198.48
     }
    ],
    "phrase": 0
   },
   {
    "start": 198.48,
    "end": 203.3,
    "text": "what I may need to express in this way, but if you're blessed and you already see the",
    "words": [
     {
      "t": "what",
      "s": 198.48,
      "e": 198.8
     },
     {
      "t": "I",
      "s": 198.8,
      "e": 198.94
     },
     {
      "t": "may",
      "s": 198.94,
      "e": 199.08
     },
     {
      "t": "need",
      "s": 199.08,
      "e": 199.42
     },
     {
      "t": "to",
      "s": 199.42,
      "e": 199.6
     },
     {
      "t": "express",
      "s": 199.6,
      "e": 200.02
     },
     {
      "t": "in",
      "s": 200.02,
      "e": 200.26
     },
     {
      "t": "this",
      "s": 200.26,
      "e": 200.44
     },
     {
      "t": "way,",
      "s": 200.44,
      "e": 200.76
     },
     {
      "t": "but",
      "s": 200.88,
      "e": 201.02
     },
     {
      "t": "if",
      "s": 201.02,
      "e": 201.2
     },
     {
      "t": "you're",
      "s": 201.2,
      "e": 201.46
     },
     {
      "t": "blessed",
      "s": 201.46,
      "e": 201.76
     },
     {
      "t": "and",
      "s": 201.76,
      "e": 202.0
     },
     {
      "t": "you",
      "s": 202.0,
      "e": 202.1
     },
     {
      "t": "already",
      "s": 202.1,
      "e": 202.5
     },
     {
      "t": "see",
      "s": 202.5,
      "e": 203.02
     },
     {
      "t": "the",
      "s": 203.02,
      "e": 203.3
     }
    ],
    "phrase": 0
   },
   {
    "start": 203.3,
    "end": 208.8,
    "text": "rhythm and the strings connecting everything together like a machine, flowing through eternity",
    "words": [
     {
      "t": "rhythm",
      "s": 203.3,
      "e": 203.6
     },
     {
      "t": "and",
      "s": 203.6,
      "e": 203.88
     },
     {
      "t": "the",
      "s": 203.88,
      "e": 204.04
     },
     {
      "t": "strings",
      "s": 204.04,
      "e": 204.38
     },
     {
      "t": "connecting",
      "s": 204.38,
      "e": 205.2
     },
     {
      "t": "everything",
      "s": 205.2,
      "e": 205.72
     },
     {
      "t": "together",
      "s": 205.72,
      "e": 206.28
     },
     {
      "t": "like",
      "s": 206.28,
      "e": 206.64
     },
     {
      "t": "a",
      "s": 206.64,
      "e": 206.84
     },
     {
      "t": "machine,",
      "s": 206.84,
      "e": 207.36
     },
     {
      "t": "flowing",
      "s": 207.58,
      "e": 208.0
     },
     {
      "t": "through",
      "s": 208.0,
      "e": 208.26
     },
     {
      "t": "eternity",
      "s": 208.26,
      "e": 208.8
     }
    ],
    "phrase": 0
   },
   {
    "start": 208.8,
    "end": 215.06,
    "text": "is not a freedom of dream, it's just reality is my truth, so why not find you some fine truth,",
    "words": [
     {
      "t": "is",
      "s": 208.8,
      "e": 209.24
     },
     {
      "t": "not",
      "s": 209.24,
      "e": 209.46
     },
     {
      "t": "a",
      "s": 209.46,
      "e": 209.52
     },
     {
      "t": "freedom",
      "s": 209.52,
      "e": 209.88
     },
     {
      "t": "of",
      "s": 209.88,
      "e": 210.2
     },
     {
      "t": "dream,",
      "s": 210.2,
      "e": 210.54
     },
     {
      "t": "it's",
      "s": 210.66,
      "e": 210.9
     },
     {
      "t": "just",
      "s": 210.9,
      "e": 211.04
     },
     {
      "t": "reality",
      "s": 211.04,
      "e": 211.58
     },
     {
      "t": "is",
      "s": 211.58,
      "e": 211.96
     },
     {
      "t": "my",
      "s": 211.96,
      "e": 212.2
     },
     {
      "t": "truth,",
      "s": 212.2,
      "e": 212.66
     },
     {
      "t": "so",
      "s": 212.78,
      "e": 213.14
     },
     {
      "t": "why",
      "s": 213.14,
      "e": 213.34
     },
     {
      "t": "not",
      "s": 213.34,
      "e": 213.5
     },
     {
      "t": "find",
      "s": 213.5,
      "e": 213.84
     },
     {
      "t": "you",
      "s": 213.84,
      "e": 214.08
     },
     {
      "t": "some",
      "s": 214.08,
      "e": 214.3
     },
     {
      "t": "fine",
      "s": 214.3,
      "e": 214.68
     },
     {
      "t": "truth,",
      "s": 214.68,
      "e": 215.06
     }
    ],
    "phrase": 0
   },
   {
    "start": 215.42,
    "end": 220.94,
    "text": "to go and abolish, since truth is really just a perspective, not carrying any actual",
    "words": [
     {
      "t": "to",
      "s": 215.42,
      "e": 215.58
     },
     {
      "t": "go",
      "s": 215.58,
      "e": 215.78
     },
     {
      "t": "and",
      "s": 215.78,
      "e": 215.9
     },
     {
      "t": "abolish,",
      "s": 215.9,
      "e": 216.5
     },
     {
      "t": "since",
      "s": 216.84,
      "e": 217.0
     },
     {
      "t": "truth",
      "s": 217.0,
      "e": 217.34
     },
     {
      "t": "is",
      "s": 217.34,
      "e": 217.58
     },
     {
      "t": "really",
      "s": 217.58,
      "e": 217.86
     },
     {
      "t": "just",
      "s": 217.86,
      "e": 218.12
     },
     {
      "t": "a",
      "s": 218.12,
      "e": 218.3
     },
     {
      "t": "perspective,",
      "s": 218.3,
      "e": 218.84
     },
     {
      "t": "not",
      "s": 219.18,
      "e": 219.4
     },
     {
      "t": "carrying",
      "s": 219.4,
      "e": 219.98
     },
     {
      "t": "any",
      "s": 219.98,
      "e": 220.36
     },
     {
      "t": "actual",
      "s": 220.36,
      "e": 220.94
     }
    ],
    "phrase": 0
   },
   {
    "start": 220.94,
    "end": 225.66,
    "text": "semantic information, relative to the condition of the mission, you play your",
    "words": [
     {
      "t": "semantic",
      "s": 220.94,
      "e": 221.56
     },
     {
      "t": "information,",
      "s": 221.56,
      "e": 222.46
     },
     {
      "t": "relative",
      "s": 222.56,
      "e": 223.12
     },
     {
      "t": "to",
      "s": 223.12,
      "e": 223.46
     },
     {
      "t": "the",
      "s": 223.46,
      "e": 223.6
     },
     {
      "t": "condition",
      "s": 223.6,
      "e": 224.18
     },
     {
      "t": "of",
      "s": 224.18,
      "e": 224.44
     },
     {
      "t": "the",
      "s": 224.44,
      "e": 224.62
     },
     {
      "t": "mission,",
      "s": 224.62,
      "e": 224.92
     },
     {
      "t": "you",
      "s": 225.12,
      "e": 225.22
     },
     {
      "t": "play",
      "s": 225.22,
      "e": 225.42
     },
     {
      "t": "your",
      "s": 225.42,
      "e": 225.66
     }
    ],
    "phrase": 0
   },
   {
    "start": 225.66,
    "end": 231.28,
    "text": "vision, bringing that in the together and schism, a prism of infinite probability awaits in your",
    "words": [
     {
      "t": "vision,",
      "s": 225.66,
      "e": 225.92
     },
     {
      "t": "bringing",
      "s": 225.92,
      "e": 226.3
     },
     {
      "t": "that",
      "s": 226.3,
      "e": 226.64
     },
     {
      "t": "in",
      "s": 226.64,
      "e": 226.84
     },
     {
      "t": "the",
      "s": 226.84,
      "e": 226.98
     },
     {
      "t": "together",
      "s": 226.98,
      "e": 227.38
     },
     {
      "t": "and",
      "s": 227.38,
      "e": 227.74
     },
     {
      "t": "schism,",
      "s": 227.74,
      "e": 228.12
     },
     {
      "t": "a",
      "s": 228.12,
      "e": 228.34
     },
     {
      "t": "prism",
      "s": 228.34,
      "e": 228.74
     },
     {
      "t": "of",
      "s": 228.74,
      "e": 229.0
     },
     {
      "t": "infinite",
      "s": 229.0,
      "e": 229.42
     },
     {
      "t": "probability",
      "s": 229.42,
      "e": 230.18
     },
     {
      "t": "awaits",
      "s": 230.18,
      "e": 230.94
     },
     {
      "t": "in",
      "s": 230.94,
      "e": 231.18
     },
     {
      "t": "your",
      "s": 231.18,
      "e": 231.28
     }
    ],
    "phrase": 0
   },
   {
    "start": 231.28,
    "end": 236.24,
    "text": "mind, just waiting for you to define and design just how it will manifest into your",
    "words": [
     {
      "t": "mind,",
      "s": 231.28,
      "e": 231.64
     },
     {
      "t": "just",
      "s": 231.64,
      "e": 231.92
     },
     {
      "t": "waiting",
      "s": 231.92,
      "e": 232.24
     },
     {
      "t": "for",
      "s": 232.24,
      "e": 232.5
     },
     {
      "t": "you",
      "s": 232.5,
      "e": 232.74
     },
     {
      "t": "to",
      "s": 232.74,
      "e": 232.88
     },
     {
      "t": "define",
      "s": 232.88,
      "e": 233.4
     },
     {
      "t": "and",
      "s": 233.4,
      "e": 233.66
     },
     {
      "t": "design",
      "s": 233.66,
      "e": 234.04
     },
     {
      "t": "just",
      "s": 234.04,
      "e": 234.34
     },
     {
      "t": "how",
      "s": 234.34,
      "e": 234.6
     },
     {
      "t": "it",
      "s": 234.6,
      "e": 234.76
     },
     {
      "t": "will",
      "s": 234.76,
      "e": 234.86
     },
     {
      "t": "manifest",
      "s": 234.86,
      "e": 235.52
     },
     {
      "t": "into",
      "s": 235.52,
      "e": 235.96
     },
     {
      "t": "your",
      "s": 235.96,
      "e": 236.24
     }
    ],
    "phrase": 0
   },
   {
    "start": 236.24,
    "end": 240.42,
    "text": "perception, just remember that you're next when it's your turn",
    "words": [
     {
      "t": "perception,",
      "s": 236.24,
      "e": 236.84
     },
     {
      "t": "just",
      "s": 237.14,
      "e": 237.46
     },
     {
      "t": "remember",
      "s": 237.46,
      "e": 237.88
     },
     {
      "t": "that",
      "s": 237.88,
      "e": 238.22
     },
     {
      "t": "you're",
      "s": 238.22,
      "e": 238.5
     },
     {
      "t": "next",
      "s": 238.5,
      "e": 238.76
     },
     {
      "t": "when",
      "s": 238.76,
      "e": 239.5
     },
     {
      "t": "it's",
      "s": 239.5,
      "e": 239.78
     },
     {
      "t": "your",
      "s": 239.78,
      "e": 239.92
     },
     {
      "t": "turn",
      "s": 239.92,
      "e": 240.42
     }
    ],
    "phrase": 0
   }
  ]
 },
 {
  "id": "054cf115-eb04-47b6-8b02-00d23595912a",
  "title": "var::~new().HDRIP",
  "youtubeId": "DZDKcGiFE6k",
  "playlist": "deffo",
  "duration": 200.413,
  "lines": [
   {
    "start": 1.02,
    "end": 7.04,
    "text": "taught to take, and fuck all of the days we've",
    "words": [
     {
      "t": "taught",
      "s": 1.02,
      "e": 1.58
     },
     {
      "t": "to",
      "s": 1.58,
      "e": 1.68
     },
     {
      "t": "take,",
      "s": 1.68,
      "e": 2.88
     },
     {
      "t": "and",
      "s": 3.36,
      "e": 4.34
     },
     {
      "t": "fuck",
      "s": 4.34,
      "e": 4.34
     },
     {
      "t": "all",
      "s": 4.34,
      "e": 5.48
     },
     {
      "t": "of",
      "s": 5.48,
      "e": 5.48
     },
     {
      "t": "the",
      "s": 5.48,
      "e": 5.72
     },
     {
      "t": "days",
      "s": 5.72,
      "e": 6.62
     },
     {
      "t": "we've",
      "s": 6.62,
      "e": 7.04
     }
    ],
    "phrase": 0
   },
   {
    "start": 7.04,
    "end": 10.68,
    "text": "light a voice in some is his point, a vox in some is his point",
    "words": [
     {
      "t": "light",
      "s": 7.04,
      "e": 7.26
     },
     {
      "t": "a",
      "s": 7.26,
      "e": 7.78
     },
     {
      "t": "voice",
      "s": 7.78,
      "e": 8.08
     },
     {
      "t": "in",
      "s": 8.08,
      "e": 8.26
     },
     {
      "t": "some",
      "s": 8.26,
      "e": 8.42
     },
     {
      "t": "is",
      "s": 8.42,
      "e": 8.54
     },
     {
      "t": "his",
      "s": 8.54,
      "e": 8.68
     },
     {
      "t": "point,",
      "s": 8.68,
      "e": 8.96
     },
     {
      "t": "a",
      "s": 9.3,
      "e": 9.62
     },
     {
      "t": "vox",
      "s": 9.62,
      "e": 9.84
     },
     {
      "t": "in",
      "s": 9.84,
      "e": 10.0
     },
     {
      "t": "some",
      "s": 10.0,
      "e": 10.14
     },
     {
      "t": "is",
      "s": 10.14,
      "e": 10.26
     },
     {
      "t": "his",
      "s": 10.26,
      "e": 10.4
     },
     {
      "t": "point",
      "s": 10.4,
      "e": 10.68
     }
    ],
    "phrase": 0
   },
   {
    "start": 10.68,
    "end": 15.76,
    "text": "your suffering will be endless, endlessly last in a minute",
    "words": [
     {
      "t": "your",
      "s": 10.68,
      "e": 11.0
     },
     {
      "t": "suffering",
      "s": 11.0,
      "e": 11.62
     },
     {
      "t": "will",
      "s": 11.62,
      "e": 12.36
     },
     {
      "t": "be",
      "s": 12.36,
      "e": 12.84
     },
     {
      "t": "endless,",
      "s": 12.84,
      "e": 13.5
     },
     {
      "t": "endlessly",
      "s": 13.5,
      "e": 14.4
     },
     {
      "t": "last",
      "s": 14.4,
      "e": 15.0
     },
     {
      "t": "in",
      "s": 15.0,
      "e": 15.36
     },
     {
      "t": "a",
      "s": 15.36,
      "e": 15.5
     },
     {
      "t": "minute",
      "s": 15.5,
      "e": 15.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 15.76,
    "end": 18.56,
    "text": "nerd where the meaning is waiting, hating everyone who's been calling",
    "words": [
     {
      "t": "nerd",
      "s": 15.76,
      "e": 16.16
     },
     {
      "t": "where",
      "s": 16.16,
      "e": 16.34
     },
     {
      "t": "the",
      "s": 16.34,
      "e": 16.44
     },
     {
      "t": "meaning",
      "s": 16.44,
      "e": 16.6
     },
     {
      "t": "is",
      "s": 16.6,
      "e": 16.82
     },
     {
      "t": "waiting,",
      "s": 16.82,
      "e": 17.04
     },
     {
      "t": "hating",
      "s": 17.28,
      "e": 17.46
     },
     {
      "t": "everyone",
      "s": 17.46,
      "e": 17.96
     },
     {
      "t": "who's",
      "s": 17.96,
      "e": 18.18
     },
     {
      "t": "been",
      "s": 18.18,
      "e": 18.32
     },
     {
      "t": "calling",
      "s": 18.32,
      "e": 18.56
     }
    ],
    "phrase": 0
   },
   {
    "start": 18.56,
    "end": 22.74,
    "text": "some blaming the meaning related to the eminence and the and may win in the end",
    "words": [
     {
      "t": "some",
      "s": 18.56,
      "e": 18.9
     },
     {
      "t": "blaming",
      "s": 18.9,
      "e": 19.2
     },
     {
      "t": "the",
      "s": 19.2,
      "e": 19.48
     },
     {
      "t": "meaning",
      "s": 19.48,
      "e": 19.64
     },
     {
      "t": "related",
      "s": 19.64,
      "e": 20.08
     },
     {
      "t": "to",
      "s": 20.08,
      "e": 20.32
     },
     {
      "t": "the",
      "s": 20.32,
      "e": 20.5
     },
     {
      "t": "eminence",
      "s": 20.5,
      "e": 21.16
     },
     {
      "t": "and",
      "s": 21.16,
      "e": 21.54
     },
     {
      "t": "the",
      "s": 21.54,
      "e": 21.82
     },
     {
      "t": "and",
      "s": 21.82,
      "e": 21.82
     },
     {
      "t": "may",
      "s": 21.82,
      "e": 21.98
     },
     {
      "t": "win",
      "s": 21.98,
      "e": 22.22
     },
     {
      "t": "in",
      "s": 22.22,
      "e": 22.34
     },
     {
      "t": "the",
      "s": 22.34,
      "e": 22.46
     },
     {
      "t": "end",
      "s": 22.46,
      "e": 22.74
     }
    ],
    "phrase": 0
   },
   {
    "start": 22.74,
    "end": 25.58,
    "text": "but ultimately will defend the right to divide and amend",
    "words": [
     {
      "t": "but",
      "s": 22.74,
      "e": 22.9
     },
     {
      "t": "ultimately",
      "s": 22.9,
      "e": 23.16
     },
     {
      "t": "will",
      "s": 23.16,
      "e": 23.46
     },
     {
      "t": "defend",
      "s": 23.46,
      "e": 23.82
     },
     {
      "t": "the",
      "s": 23.82,
      "e": 24.22
     },
     {
      "t": "right",
      "s": 24.22,
      "e": 24.3
     },
     {
      "t": "to",
      "s": 24.3,
      "e": 24.48
     },
     {
      "t": "divide",
      "s": 24.48,
      "e": 24.78
     },
     {
      "t": "and",
      "s": 24.78,
      "e": 25.22
     },
     {
      "t": "amend",
      "s": 25.22,
      "e": 25.58
     }
    ],
    "phrase": 0
   },
   {
    "start": 25.58,
    "end": 28.78,
    "text": "the elegance in the plans oriented by unseen hands",
    "words": [
     {
      "t": "the",
      "s": 25.58,
      "e": 25.92
     },
     {
      "t": "elegance",
      "s": 25.92,
      "e": 26.3
     },
     {
      "t": "in",
      "s": 26.3,
      "e": 26.48
     },
     {
      "t": "the",
      "s": 26.48,
      "e": 26.62
     },
     {
      "t": "plans",
      "s": 26.62,
      "e": 27.06
     },
     {
      "t": "oriented",
      "s": 27.06,
      "e": 27.36
     },
     {
      "t": "by",
      "s": 27.36,
      "e": 27.78
     },
     {
      "t": "unseen",
      "s": 27.78,
      "e": 28.26
     },
     {
      "t": "hands",
      "s": 28.26,
      "e": 28.78
     }
    ],
    "phrase": 0
   },
   {
    "start": 28.78,
    "end": 31.82,
    "text": "like friends from here are the demands of a man",
    "words": [
     {
      "t": "like",
      "s": 28.78,
      "e": 29.04
     },
     {
      "t": "friends",
      "s": 29.04,
      "e": 29.54
     },
     {
      "t": "from",
      "s": 29.54,
      "e": 29.72
     },
     {
      "t": "here",
      "s": 29.72,
      "e": 29.86
     },
     {
      "t": "are",
      "s": 29.86,
      "e": 30.14
     },
     {
      "t": "the",
      "s": 30.14,
      "e": 30.3
     },
     {
      "t": "demands",
      "s": 30.3,
      "e": 30.98
     },
     {
      "t": "of",
      "s": 30.98,
      "e": 31.36
     },
     {
      "t": "a",
      "s": 31.36,
      "e": 31.48
     },
     {
      "t": "man",
      "s": 31.48,
      "e": 31.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 31.82,
    "end": 36.7,
    "text": "inflicted with the craggy ous I'm just hoping faith in the ineffable",
    "words": [
     {
      "t": "inflicted",
      "s": 31.82,
      "e": 32.68
     },
     {
      "t": "with",
      "s": 32.68,
      "e": 32.9
     },
     {
      "t": "the",
      "s": 32.9,
      "e": 33.14
     },
     {
      "t": "craggy",
      "s": 33.14,
      "e": 33.64
     },
     {
      "t": "ous",
      "s": 33.64,
      "e": 34.08
     },
     {
      "t": "I'm",
      "s": 34.08,
      "e": 34.48
     },
     {
      "t": "just",
      "s": 34.48,
      "e": 34.66
     },
     {
      "t": "hoping",
      "s": 34.66,
      "e": 35.1
     },
     {
      "t": "faith",
      "s": 35.1,
      "e": 35.46
     },
     {
      "t": "in",
      "s": 35.46,
      "e": 35.7
     },
     {
      "t": "the",
      "s": 35.7,
      "e": 35.9
     },
     {
      "t": "ineffable",
      "s": 35.9,
      "e": 36.7
     }
    ],
    "phrase": 0
   },
   {
    "start": 36.7,
    "end": 39.8,
    "text": "and acceptance and indifference to be inevitable",
    "words": [
     {
      "t": "and",
      "s": 36.7,
      "e": 36.9
     },
     {
      "t": "acceptance",
      "s": 36.9,
      "e": 37.22
     },
     {
      "t": "and",
      "s": 37.22,
      "e": 37.64
     },
     {
      "t": "indifference",
      "s": 37.64,
      "e": 38.42
     },
     {
      "t": "to",
      "s": 38.42,
      "e": 38.7
     },
     {
      "t": "be",
      "s": 38.7,
      "e": 38.94
     },
     {
      "t": "inevitable",
      "s": 38.94,
      "e": 39.8
     }
    ],
    "phrase": 0
   },
   {
    "start": 39.8,
    "end": 42.82,
    "text": "with the lack of a more personal responsibility",
    "words": [
     {
      "t": "with",
      "s": 39.8,
      "e": 40.3
     },
     {
      "t": "the",
      "s": 40.3,
      "e": 40.44
     },
     {
      "t": "lack",
      "s": 40.44,
      "e": 40.64
     },
     {
      "t": "of",
      "s": 40.64,
      "e": 40.9
     },
     {
      "t": "a",
      "s": 40.9,
      "e": 41.0
     },
     {
      "t": "more",
      "s": 41.0,
      "e": 41.16
     },
     {
      "t": "personal",
      "s": 41.16,
      "e": 41.76
     },
     {
      "t": "responsibility",
      "s": 41.76,
      "e": 42.82
     }
    ],
    "phrase": 0
   },
   {
    "start": 42.82,
    "end": 46.44,
    "text": "and an eye in the sky to monitor ability",
    "words": [
     {
      "t": "and",
      "s": 42.82,
      "e": 43.7
     },
     {
      "t": "an",
      "s": 43.7,
      "e": 43.86
     },
     {
      "t": "eye",
      "s": 43.86,
      "e": 44.3
     },
     {
      "t": "in",
      "s": 44.3,
      "e": 44.5
     },
     {
      "t": "the",
      "s": 44.5,
      "e": 44.64
     },
     {
      "t": "sky",
      "s": 44.64,
      "e": 44.92
     },
     {
      "t": "to",
      "s": 44.92,
      "e": 45.12
     },
     {
      "t": "monitor",
      "s": 45.12,
      "e": 45.64
     },
     {
      "t": "ability",
      "s": 45.64,
      "e": 46.44
     }
    ],
    "phrase": 0
   },
   {
    "start": 46.44,
    "end": 49.04,
    "text": "but that passage is a gift to be earned",
    "words": [
     {
      "t": "but",
      "s": 46.44,
      "e": 47.12
     },
     {
      "t": "that",
      "s": 47.12,
      "e": 47.28
     },
     {
      "t": "passage",
      "s": 47.28,
      "e": 47.68
     },
     {
      "t": "is",
      "s": 47.68,
      "e": 47.94
     },
     {
      "t": "a",
      "s": 47.94,
      "e": 48.06
     },
     {
      "t": "gift",
      "s": 48.06,
      "e": 48.38
     },
     {
      "t": "to",
      "s": 48.38,
      "e": 48.7
     },
     {
      "t": "be",
      "s": 48.7,
      "e": 48.84
     },
     {
      "t": "earned",
      "s": 48.84,
      "e": 49.04
     }
    ],
    "phrase": 0
   },
   {
    "start": 49.04,
    "end": 51.14,
    "text": "not expected, supposing that one respects it",
    "words": [
     {
      "t": "not",
      "s": 49.04,
      "e": 49.26
     },
     {
      "t": "expected,",
      "s": 49.26,
      "e": 49.62
     },
     {
      "t": "supposing",
      "s": 49.62,
      "e": 50.08
     },
     {
      "t": "that",
      "s": 50.08,
      "e": 50.26
     },
     {
      "t": "one",
      "s": 50.26,
      "e": 50.46
     },
     {
      "t": "respects",
      "s": 50.46,
      "e": 50.76
     },
     {
      "t": "it",
      "s": 50.76,
      "e": 51.14
     }
    ],
    "phrase": 0
   },
   {
    "start": 51.14,
    "end": 53.94,
    "text": "all will in any case end up rejected, dejected and upset",
    "words": [
     {
      "t": "all",
      "s": 51.14,
      "e": 51.38
     },
     {
      "t": "will",
      "s": 51.38,
      "e": 51.52
     },
     {
      "t": "in",
      "s": 51.52,
      "e": 51.62
     },
     {
      "t": "any",
      "s": 51.62,
      "e": 51.76
     },
     {
      "t": "case",
      "s": 51.76,
      "e": 52.02
     },
     {
      "t": "end",
      "s": 52.02,
      "e": 52.24
     },
     {
      "t": "up",
      "s": 52.24,
      "e": 52.5
     },
     {
      "t": "rejected,",
      "s": 52.5,
      "e": 53.06
     },
     {
      "t": "dejected",
      "s": 53.24,
      "e": 53.64
     },
     {
      "t": "and",
      "s": 53.64,
      "e": 53.78
     },
     {
      "t": "upset",
      "s": 53.78,
      "e": 53.94
     }
    ],
    "phrase": 0
   },
   {
    "start": 53.94,
    "end": 58.18,
    "text": "the meaning is bisected by the feelings so deep within, deeper than one can perceive",
    "words": [
     {
      "t": "the",
      "s": 53.94,
      "e": 54.14
     },
     {
      "t": "meaning",
      "s": 54.14,
      "e": 54.28
     },
     {
      "t": "is",
      "s": 54.28,
      "e": 54.48
     },
     {
      "t": "bisected",
      "s": 54.48,
      "e": 54.84
     },
     {
      "t": "by",
      "s": 54.84,
      "e": 55.14
     },
     {
      "t": "the",
      "s": 55.14,
      "e": 55.24
     },
     {
      "t": "feelings",
      "s": 55.24,
      "e": 55.36
     },
     {
      "t": "so",
      "s": 55.36,
      "e": 55.76
     },
     {
      "t": "deep",
      "s": 55.76,
      "e": 56.02
     },
     {
      "t": "within,",
      "s": 56.02,
      "e": 56.48
     },
     {
      "t": "deeper",
      "s": 56.7,
      "e": 56.92
     },
     {
      "t": "than",
      "s": 56.92,
      "e": 57.1
     },
     {
      "t": "one",
      "s": 57.1,
      "e": 57.4
     },
     {
      "t": "can",
      "s": 57.4,
      "e": 57.72
     },
     {
      "t": "perceive",
      "s": 57.72,
      "e": 58.18
     }
    ],
    "phrase": 0
   },
   {
    "start": 58.18,
    "end": 59.92,
    "text": "lost in the realms of the minds of men",
    "words": [
     {
      "t": "lost",
      "s": 58.18,
      "e": 58.64
     },
     {
      "t": "in",
      "s": 58.64,
      "e": 58.8
     },
     {
      "t": "the",
      "s": 58.8,
      "e": 58.92
     },
     {
      "t": "realms",
      "s": 58.92,
      "e": 59.08
     },
     {
      "t": "of",
      "s": 59.08,
      "e": 59.2
     },
     {
      "t": "the",
      "s": 59.2,
      "e": 59.32
     },
     {
      "t": "minds",
      "s": 59.32,
      "e": 59.54
     },
     {
      "t": "of",
      "s": 59.54,
      "e": 59.72
     },
     {
      "t": "men",
      "s": 59.72,
      "e": 59.92
     }
    ],
    "phrase": 0
   },
   {
    "start": 59.92,
    "end": 62.46,
    "text": "oneself is the easiest to deceive and so we believe",
    "words": [
     {
      "t": "oneself",
      "s": 59.92,
      "e": 60.24
     },
     {
      "t": "is",
      "s": 60.24,
      "e": 60.52
     },
     {
      "t": "the",
      "s": 60.52,
      "e": 60.64
     },
     {
      "t": "easiest",
      "s": 60.64,
      "e": 60.96
     },
     {
      "t": "to",
      "s": 60.96,
      "e": 61.18
     },
     {
      "t": "deceive",
      "s": 61.18,
      "e": 61.46
     },
     {
      "t": "and",
      "s": 61.46,
      "e": 61.82
     },
     {
      "t": "so",
      "s": 61.82,
      "e": 62.02
     },
     {
      "t": "we",
      "s": 62.02,
      "e": 62.14
     },
     {
      "t": "believe",
      "s": 62.14,
      "e": 62.46
     }
    ],
    "phrase": 0
   },
   {
    "start": 62.46,
    "end": 65.08,
    "text": "we will receive as we have been taught to",
    "words": [
     {
      "t": "we",
      "s": 62.46,
      "e": 62.86
     },
     {
      "t": "will",
      "s": 62.86,
      "e": 63.0
     },
     {
      "t": "receive",
      "s": 63.0,
      "e": 63.38
     },
     {
      "t": "as",
      "s": 63.38,
      "e": 63.62
     },
     {
      "t": "we",
      "s": 63.62,
      "e": 63.8
     },
     {
      "t": "have",
      "s": 63.8,
      "e": 64.0
     },
     {
      "t": "been",
      "s": 64.0,
      "e": 64.28
     },
     {
      "t": "taught",
      "s": 64.28,
      "e": 64.64
     },
     {
      "t": "to",
      "s": 64.64,
      "e": 65.08
     }
    ],
    "phrase": 0
   },
   {
    "start": 68.38,
    "end": 71.8,
    "text": "walk all the ways that you've been taught to take and then",
    "words": [
     {
      "t": "walk",
      "s": 68.38,
      "e": 68.86
     },
     {
      "t": "all",
      "s": 68.86,
      "e": 69.34
     },
     {
      "t": "the",
      "s": 69.34,
      "e": 69.54
     },
     {
      "t": "ways",
      "s": 69.54,
      "e": 69.82
     },
     {
      "t": "that",
      "s": 69.82,
      "e": 70.04
     },
     {
      "t": "you've",
      "s": 70.04,
      "e": 70.26
     },
     {
      "t": "been",
      "s": 70.26,
      "e": 70.4
     },
     {
      "t": "taught",
      "s": 70.4,
      "e": 70.64
     },
     {
      "t": "to",
      "s": 70.64,
      "e": 70.84
     },
     {
      "t": "take",
      "s": 70.84,
      "e": 71.2
     },
     {
      "t": "and",
      "s": 71.2,
      "e": 71.44
     },
     {
      "t": "then",
      "s": 71.44,
      "e": 71.8
     }
    ],
    "phrase": 1
   },
   {
    "start": 71.8,
    "end": 74.98,
    "text": "fuck all of the days we've wasted fixing our mistakes",
    "words": [
     {
      "t": "fuck",
      "s": 71.8,
      "e": 72.36
     },
     {
      "t": "all",
      "s": 72.36,
      "e": 72.68
     },
     {
      "t": "of",
      "s": 72.68,
      "e": 72.84
     },
     {
      "t": "the",
      "s": 72.84,
      "e": 72.96
     },
     {
      "t": "days",
      "s": 72.96,
      "e": 73.24
     },
     {
      "t": "we've",
      "s": 73.24,
      "e": 73.52
     },
     {
      "t": "wasted",
      "s": 73.52,
      "e": 73.78
     },
     {
      "t": "fixing",
      "s": 73.78,
      "e": 74.16
     },
     {
      "t": "our",
      "s": 74.16,
      "e": 74.54
     },
     {
      "t": "mistakes",
      "s": 74.54,
      "e": 74.98
     }
    ],
    "phrase": 1
   },
   {
    "start": 74.98,
    "end": 78.72,
    "text": "fuck all your faithful, I never got you for them from hell anyways",
    "words": [
     {
      "t": "fuck",
      "s": 74.98,
      "e": 75.86
     },
     {
      "t": "all",
      "s": 75.86,
      "e": 76.16
     },
     {
      "t": "your",
      "s": 76.16,
      "e": 76.34
     },
     {
      "t": "faithful,",
      "s": 76.34,
      "e": 76.88
     },
     {
      "t": "I",
      "s": 77.2,
      "e": 77.2
     },
     {
      "t": "never",
      "s": 77.2,
      "e": 77.44
     },
     {
      "t": "got",
      "s": 77.44,
      "e": 77.62
     },
     {
      "t": "you",
      "s": 77.62,
      "e": 77.72
     },
     {
      "t": "for",
      "s": 77.72,
      "e": 77.86
     },
     {
      "t": "them",
      "s": 77.86,
      "e": 77.96
     },
     {
      "t": "from",
      "s": 77.96,
      "e": 78.14
     },
     {
      "t": "hell",
      "s": 78.14,
      "e": 78.36
     },
     {
      "t": "anyways",
      "s": 78.36,
      "e": 78.72
     }
    ],
    "phrase": 1
   },
   {
    "start": 78.72,
    "end": 82.36,
    "text": "and fuck the meaning displayed whenever given entities in the real way",
    "words": [
     {
      "t": "and",
      "s": 78.72,
      "e": 78.96
     },
     {
      "t": "fuck",
      "s": 78.96,
      "e": 79.18
     },
     {
      "t": "the",
      "s": 79.18,
      "e": 79.38
     },
     {
      "t": "meaning",
      "s": 79.38,
      "e": 79.52
     },
     {
      "t": "displayed",
      "s": 79.52,
      "e": 80.1
     },
     {
      "t": "whenever",
      "s": 80.1,
      "e": 80.38
     },
     {
      "t": "given",
      "s": 80.38,
      "e": 80.64
     },
     {
      "t": "entities",
      "s": 80.64,
      "e": 81.1
     },
     {
      "t": "in",
      "s": 81.1,
      "e": 81.38
     },
     {
      "t": "the",
      "s": 81.38,
      "e": 81.64
     },
     {
      "t": "real",
      "s": 81.64,
      "e": 81.88
     },
     {
      "t": "way",
      "s": 81.88,
      "e": 82.36
     }
    ],
    "phrase": 1
   },
   {
    "start": 82.36,
    "end": 84.98,
    "text": "aren't really, do you even know about meaning and believing that",
    "words": [
     {
      "t": "aren't",
      "s": 82.36,
      "e": 82.78
     },
     {
      "t": "really,",
      "s": 82.78,
      "e": 83.06
     },
     {
      "t": "do",
      "s": 83.28,
      "e": 83.44
     },
     {
      "t": "you",
      "s": 83.44,
      "e": 83.54
     },
     {
      "t": "even",
      "s": 83.54,
      "e": 83.72
     },
     {
      "t": "know",
      "s": 83.72,
      "e": 83.9
     },
     {
      "t": "about",
      "s": 83.9,
      "e": 84.08
     },
     {
      "t": "meaning",
      "s": 84.08,
      "e": 84.32
     },
     {
      "t": "and",
      "s": 84.32,
      "e": 84.5
     },
     {
      "t": "believing",
      "s": 84.5,
      "e": 84.72
     },
     {
      "t": "that",
      "s": 84.72,
      "e": 84.98
     }
    ],
    "phrase": 1
   },
   {
    "start": 84.98,
    "end": 87.84,
    "text": "everything is leaving us behind as we refuse to be demeaned",
    "words": [
     {
      "t": "everything",
      "s": 84.98,
      "e": 85.26
     },
     {
      "t": "is",
      "s": 85.26,
      "e": 85.46
     },
     {
      "t": "leaving",
      "s": 85.46,
      "e": 85.6
     },
     {
      "t": "us",
      "s": 85.6,
      "e": 85.76
     },
     {
      "t": "behind",
      "s": 85.76,
      "e": 86.04
     },
     {
      "t": "as",
      "s": 86.04,
      "e": 86.28
     },
     {
      "t": "we",
      "s": 86.28,
      "e": 86.48
     },
     {
      "t": "refuse",
      "s": 86.48,
      "e": 86.72
     },
     {
      "t": "to",
      "s": 86.72,
      "e": 87.1
     },
     {
      "t": "be",
      "s": 87.1,
      "e": 87.34
     },
     {
      "t": "demeaned",
      "s": 87.34,
      "e": 87.84
     }
    ],
    "phrase": 1
   },
   {
    "start": 87.84,
    "end": 89.66,
    "text": "by the crime of a century",
    "words": [
     {
      "t": "by",
      "s": 87.84,
      "e": 88.2
     },
     {
      "t": "the",
      "s": 88.2,
      "e": 88.4
     },
     {
      "t": "crime",
      "s": 88.4,
      "e": 88.88
     },
     {
      "t": "of",
      "s": 88.88,
      "e": 89.1
     },
     {
      "t": "a",
      "s": 89.1,
      "e": 89.26
     },
     {
      "t": "century",
      "s": 89.26,
      "e": 89.66
     }
    ],
    "phrase": 1
   },
   {
    "start": 89.66,
    "end": 93.22,
    "text": "or designed to be the find of all finds and mystery",
    "words": [
     {
      "t": "or",
      "s": 89.66,
      "e": 90.36
     },
     {
      "t": "designed",
      "s": 90.36,
      "e": 90.72
     },
     {
      "t": "to",
      "s": 90.72,
      "e": 91.06
     },
     {
      "t": "be",
      "s": 91.06,
      "e": 91.22
     },
     {
      "t": "the",
      "s": 91.22,
      "e": 91.42
     },
     {
      "t": "find",
      "s": 91.42,
      "e": 91.74
     },
     {
      "t": "of",
      "s": 91.74,
      "e": 91.9
     },
     {
      "t": "all",
      "s": 91.9,
      "e": 92.14
     },
     {
      "t": "finds",
      "s": 92.14,
      "e": 92.5
     },
     {
      "t": "and",
      "s": 92.5,
      "e": 92.74
     },
     {
      "t": "mystery",
      "s": 92.74,
      "e": 93.22
     }
    ],
    "phrase": 1
   },
   {
    "start": 93.22,
    "end": 96.4,
    "text": "wrap it up and let the riggedest we get things that sense",
    "words": [
     {
      "t": "wrap",
      "s": 93.22,
      "e": 93.84
     },
     {
      "t": "it",
      "s": 93.84,
      "e": 94.1
     },
     {
      "t": "up",
      "s": 94.1,
      "e": 94.26
     },
     {
      "t": "and",
      "s": 94.26,
      "e": 94.46
     },
     {
      "t": "let",
      "s": 94.46,
      "e": 94.64
     },
     {
      "t": "the",
      "s": 94.64,
      "e": 94.86
     },
     {
      "t": "riggedest",
      "s": 94.86,
      "e": 95.32
     },
     {
      "t": "we",
      "s": 95.32,
      "e": 95.5
     },
     {
      "t": "get",
      "s": 95.5,
      "e": 95.68
     },
     {
      "t": "things",
      "s": 95.68,
      "e": 95.92
     },
     {
      "t": "that",
      "s": 95.92,
      "e": 96.14
     },
     {
      "t": "sense",
      "s": 96.14,
      "e": 96.4
     }
    ],
    "phrase": 1
   },
   {
    "start": 96.4,
    "end": 98.78,
    "text": "has grown a leak or perhaps our existence has just ends",
    "words": [
     {
      "t": "has",
      "s": 96.4,
      "e": 96.54
     },
     {
      "t": "grown",
      "s": 96.54,
      "e": 96.82
     },
     {
      "t": "a",
      "s": 96.82,
      "e": 97.0
     },
     {
      "t": "leak",
      "s": 97.0,
      "e": 97.26
     },
     {
      "t": "or",
      "s": 97.26,
      "e": 97.44
     },
     {
      "t": "perhaps",
      "s": 97.44,
      "e": 97.7
     },
     {
      "t": "our",
      "s": 97.7,
      "e": 97.82
     },
     {
      "t": "existence",
      "s": 97.82,
      "e": 98.14
     },
     {
      "t": "has",
      "s": 98.14,
      "e": 98.38
     },
     {
      "t": "just",
      "s": 98.38,
      "e": 98.5
     },
     {
      "t": "ends",
      "s": 98.5,
      "e": 98.78
     }
    ],
    "phrase": 1
   },
   {
    "start": 98.78,
    "end": 101.06,
    "text": "moving on to the next defeat can seem to believe",
    "words": [
     {
      "t": "moving",
      "s": 98.78,
      "e": 99.16
     },
     {
      "t": "on",
      "s": 99.16,
      "e": 99.42
     },
     {
      "t": "to",
      "s": 99.42,
      "e": 99.54
     },
     {
      "t": "the",
      "s": 99.54,
      "e": 99.64
     },
     {
      "t": "next",
      "s": 99.64,
      "e": 99.84
     },
     {
      "t": "defeat",
      "s": 99.84,
      "e": 100.16
     },
     {
      "t": "can",
      "s": 100.16,
      "e": 100.44
     },
     {
      "t": "seem",
      "s": 100.44,
      "e": 100.66
     },
     {
      "t": "to",
      "s": 100.66,
      "e": 100.82
     },
     {
      "t": "believe",
      "s": 100.82,
      "e": 101.06
     }
    ],
    "phrase": 1
   },
   {
    "start": 101.06,
    "end": 103.86,
    "text": "that you're quick on your feet but running will change shit now",
    "words": [
     {
      "t": "that",
      "s": 101.06,
      "e": 101.26
     },
     {
      "t": "you're",
      "s": 101.26,
      "e": 101.4
     },
     {
      "t": "quick",
      "s": 101.4,
      "e": 101.52
     },
     {
      "t": "on",
      "s": 101.52,
      "e": 101.7
     },
     {
      "t": "your",
      "s": 101.7,
      "e": 101.78
     },
     {
      "t": "feet",
      "s": 101.78,
      "e": 101.98
     },
     {
      "t": "but",
      "s": 101.98,
      "e": 102.16
     },
     {
      "t": "running",
      "s": 102.16,
      "e": 102.4
     },
     {
      "t": "will",
      "s": 102.4,
      "e": 102.56
     },
     {
      "t": "change",
      "s": 102.56,
      "e": 102.84
     },
     {
      "t": "shit",
      "s": 102.84,
      "e": 103.34
     },
     {
      "t": "now",
      "s": 103.34,
      "e": 103.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 103.86,
    "end": 106.2,
    "text": "fuck all your faithful, I never got you for them from",
    "words": [
     {
      "t": "fuck",
      "s": 103.86,
      "e": 104.34
     },
     {
      "t": "all",
      "s": 104.34,
      "e": 104.72
     },
     {
      "t": "your",
      "s": 104.72,
      "e": 104.72
     },
     {
      "t": "faithful,",
      "s": 104.72,
      "e": 105.14
     },
     {
      "t": "I",
      "s": 105.14,
      "e": 105.14
     },
     {
      "t": "never",
      "s": 105.14,
      "e": 105.14
     },
     {
      "t": "got",
      "s": 105.14,
      "e": 105.14
     },
     {
      "t": "you",
      "s": 105.14,
      "e": 105.44
     },
     {
      "t": "for",
      "s": 105.44,
      "e": 105.62
     },
     {
      "t": "them",
      "s": 105.62,
      "e": 105.9
     },
     {
      "t": "from",
      "s": 105.9,
      "e": 106.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 106.2,
    "end": 109.26,
    "text": "hell anyways it's an illusion, any ways and fucking motions are the same",
    "words": [
     {
      "t": "hell",
      "s": 106.2,
      "e": 106.2
     },
     {
      "t": "anyways",
      "s": 106.2,
      "e": 106.2
     },
     {
      "t": "it's",
      "s": 106.2,
      "e": 106.2
     },
     {
      "t": "an",
      "s": 106.2,
      "e": 106.36
     },
     {
      "t": "illusion,",
      "s": 106.36,
      "e": 106.72
     },
     {
      "t": "any",
      "s": 106.96,
      "e": 107.26
     },
     {
      "t": "ways",
      "s": 107.26,
      "e": 107.56
     },
     {
      "t": "and",
      "s": 107.56,
      "e": 107.76
     },
     {
      "t": "fucking",
      "s": 107.76,
      "e": 108.08
     },
     {
      "t": "motions",
      "s": 108.08,
      "e": 108.52
     },
     {
      "t": "are",
      "s": 108.52,
      "e": 108.86
     },
     {
      "t": "the",
      "s": 108.86,
      "e": 109.04
     },
     {
      "t": "same",
      "s": 109.04,
      "e": 109.26
     }
    ],
    "phrase": 1
   },
   {
    "start": 109.26,
    "end": 114.76,
    "text": "someone deserving of a mundane fuck all the ways that you were raised to follow it",
    "words": [
     {
      "t": "someone",
      "s": 109.26,
      "e": 109.6
     },
     {
      "t": "deserving",
      "s": 109.6,
      "e": 110.16
     },
     {
      "t": "of",
      "s": 110.16,
      "e": 110.6
     },
     {
      "t": "a",
      "s": 110.6,
      "e": 110.84
     },
     {
      "t": "mundane",
      "s": 110.84,
      "e": 111.42
     },
     {
      "t": "fuck",
      "s": 111.42,
      "e": 111.96
     },
     {
      "t": "all",
      "s": 111.96,
      "e": 112.24
     },
     {
      "t": "the",
      "s": 112.24,
      "e": 112.42
     },
     {
      "t": "ways",
      "s": 112.42,
      "e": 112.74
     },
     {
      "t": "that",
      "s": 112.74,
      "e": 113.02
     },
     {
      "t": "you",
      "s": 113.02,
      "e": 113.22
     },
     {
      "t": "were",
      "s": 113.22,
      "e": 113.42
     },
     {
      "t": "raised",
      "s": 113.42,
      "e": 113.64
     },
     {
      "t": "to",
      "s": 113.64,
      "e": 113.86
     },
     {
      "t": "follow",
      "s": 113.86,
      "e": 114.26
     },
     {
      "t": "it",
      "s": 114.26,
      "e": 114.76
     }
    ],
    "phrase": 1
   },
   {
    "start": 114.76,
    "end": 118.42,
    "text": "if I come a place where electors waiting to follow",
    "words": [
     {
      "t": "if",
      "s": 114.76,
      "e": 115.1
     },
     {
      "t": "I",
      "s": 115.1,
      "e": 115.34
     },
     {
      "t": "come",
      "s": 115.34,
      "e": 115.6
     },
     {
      "t": "a",
      "s": 115.6,
      "e": 115.86
     },
     {
      "t": "place",
      "s": 115.86,
      "e": 116.26
     },
     {
      "t": "where",
      "s": 116.26,
      "e": 116.62
     },
     {
      "t": "electors",
      "s": 116.62,
      "e": 117.22
     },
     {
      "t": "waiting",
      "s": 117.22,
      "e": 117.6
     },
     {
      "t": "to",
      "s": 117.6,
      "e": 118.02
     },
     {
      "t": "follow",
      "s": 118.02,
      "e": 118.42
     }
    ],
    "phrase": 1
   },
   {
    "start": 118.42,
    "end": 122.74,
    "text": "how do I become more out of the world",
    "words": [
     {
      "t": "how",
      "s": 118.42,
      "e": 118.78
     },
     {
      "t": "do",
      "s": 118.78,
      "e": 118.9
     },
     {
      "t": "I",
      "s": 118.9,
      "e": 120.14
     },
     {
      "t": "become",
      "s": 120.14,
      "e": 120.64
     },
     {
      "t": "more",
      "s": 120.64,
      "e": 121.58
     },
     {
      "t": "out",
      "s": 121.58,
      "e": 122.28
     },
     {
      "t": "of",
      "s": 122.28,
      "e": 122.44
     },
     {
      "t": "the",
      "s": 122.44,
      "e": 122.54
     },
     {
      "t": "world",
      "s": 122.54,
      "e": 122.74
     }
    ],
    "phrase": 1
   },
   {
    "start": 122.74,
    "end": 125.1,
    "text": "why would one ever want more",
    "words": [
     {
      "t": "why",
      "s": 122.74,
      "e": 123.06
     },
     {
      "t": "would",
      "s": 123.06,
      "e": 123.32
     },
     {
      "t": "one",
      "s": 123.32,
      "e": 123.66
     },
     {
      "t": "ever",
      "s": 123.66,
      "e": 123.96
     },
     {
      "t": "want",
      "s": 123.96,
      "e": 124.48
     },
     {
      "t": "more",
      "s": 124.48,
      "e": 125.1
     }
    ],
    "phrase": 1
   },
   {
    "start": 125.76,
    "end": 129.86,
    "text": "why would one ever want more how",
    "words": [
     {
      "t": "why",
      "s": 125.76,
      "e": 126.46
     },
     {
      "t": "would",
      "s": 126.46,
      "e": 126.72
     },
     {
      "t": "one",
      "s": 126.72,
      "e": 127.06
     },
     {
      "t": "ever",
      "s": 127.06,
      "e": 127.38
     },
     {
      "t": "want",
      "s": 127.38,
      "e": 128.24
     },
     {
      "t": "more",
      "s": 128.24,
      "e": 129.06
     },
     {
      "t": "how",
      "s": 129.47,
      "e": 129.86
     }
    ],
    "phrase": 1
   },
   {
    "start": 129.86,
    "end": 135.2,
    "text": "could one ever want so the entirety is a myth",
    "words": [
     {
      "t": "could",
      "s": 129.86,
      "e": 130.1
     },
     {
      "t": "one",
      "s": 130.1,
      "e": 130.38
     },
     {
      "t": "ever",
      "s": 130.38,
      "e": 130.84
     },
     {
      "t": "want",
      "s": 130.84,
      "e": 131.34
     },
     {
      "t": "so",
      "s": 131.34,
      "e": 132.38
     },
     {
      "t": "the",
      "s": 132.38,
      "e": 133.66
     },
     {
      "t": "entirety",
      "s": 133.66,
      "e": 134.28
     },
     {
      "t": "is",
      "s": 134.28,
      "e": 134.64
     },
     {
      "t": "a",
      "s": 134.64,
      "e": 134.82
     },
     {
      "t": "myth",
      "s": 134.82,
      "e": 135.2
     }
    ],
    "phrase": 1
   },
   {
    "start": 135.76,
    "end": 138.58,
    "text": "to replace the world with superstition",
    "words": [
     {
      "t": "to",
      "s": 135.76,
      "e": 136.26
     },
     {
      "t": "replace",
      "s": 136.26,
      "e": 136.7
     },
     {
      "t": "the",
      "s": 136.7,
      "e": 137.0
     },
     {
      "t": "world",
      "s": 137.0,
      "e": 137.18
     },
     {
      "t": "with",
      "s": 137.18,
      "e": 137.44
     },
     {
      "t": "superstition",
      "s": 137.44,
      "e": 138.58
     }
    ],
    "phrase": 1
   },
   {
    "start": 138.58,
    "end": 145.96,
    "text": "and intuition over rationale I'll keep wishing that it will all end",
    "words": [
     {
      "t": "and",
      "s": 138.58,
      "e": 139.0
     },
     {
      "t": "intuition",
      "s": 139.0,
      "e": 140.26
     },
     {
      "t": "over",
      "s": 140.26,
      "e": 140.84
     },
     {
      "t": "rationale",
      "s": 140.84,
      "e": 141.6
     },
     {
      "t": "I'll",
      "s": 141.6,
      "e": 142.08
     },
     {
      "t": "keep",
      "s": 142.08,
      "e": 142.34
     },
     {
      "t": "wishing",
      "s": 142.34,
      "e": 143.22
     },
     {
      "t": "that",
      "s": 143.22,
      "e": 144.14
     },
     {
      "t": "it",
      "s": 144.14,
      "e": 144.34
     },
     {
      "t": "will",
      "s": 144.34,
      "e": 144.52
     },
     {
      "t": "all",
      "s": 144.52,
      "e": 145.02
     },
     {
      "t": "end",
      "s": 145.02,
      "e": 145.96
     }
    ],
    "phrase": 1
   }
  ]
 },
 {
  "id": "09143c83-8ea9-4dd3-8a52-d710f10ce3f7",
  "title": "we are of asgard (hyperpop x folk metal)",
  "youtubeId": "pkUIP4RnZ7Y",
  "playlist": "deffo",
  "duration": 221.133,
  "lines": [
   {
    "start": 23.62,
    "end": 30.66,
    "text": "Come now, humble people, As I weave a tale, A",
    "words": [
     {
      "t": "Come",
      "s": 23.62,
      "e": 24.52
     },
     {
      "t": "now,",
      "s": 24.52,
      "e": 25.42
     },
     {
      "t": "humble",
      "s": 25.88,
      "e": 25.96
     },
     {
      "t": "people,",
      "s": 25.96,
      "e": 26.56
     },
     {
      "t": "As",
      "s": 27.0,
      "e": 27.96
     },
     {
      "t": "I",
      "s": 27.96,
      "e": 28.32
     },
     {
      "t": "weave",
      "s": 28.32,
      "e": 28.74
     },
     {
      "t": "a",
      "s": 28.74,
      "e": 29.06
     },
     {
      "t": "tale,",
      "s": 29.06,
      "e": 29.46
     },
     {
      "t": "A",
      "s": 30.22,
      "e": 30.66
     }
    ],
    "phrase": 0
   },
   {
    "start": 30.66,
    "end": 41.1,
    "text": "story long and full of times, Fickle and frail, We are of Asgard, We are of Muspelheim,",
    "words": [
     {
      "t": "story",
      "s": 30.66,
      "e": 31.12
     },
     {
      "t": "long",
      "s": 31.12,
      "e": 31.62
     },
     {
      "t": "and",
      "s": 31.62,
      "e": 31.86
     },
     {
      "t": "full",
      "s": 31.86,
      "e": 32.3
     },
     {
      "t": "of",
      "s": 32.3,
      "e": 32.8
     },
     {
      "t": "times,",
      "s": 32.8,
      "e": 33.24
     },
     {
      "t": "Fickle",
      "s": 33.6,
      "e": 34.36
     },
     {
      "t": "and",
      "s": 34.36,
      "e": 34.88
     },
     {
      "t": "frail,",
      "s": 34.88,
      "e": 35.6
     },
     {
      "t": "We",
      "s": 35.66,
      "e": 35.92
     },
     {
      "t": "are",
      "s": 35.92,
      "e": 36.3
     },
     {
      "t": "of",
      "s": 36.3,
      "e": 36.52
     },
     {
      "t": "Asgard,",
      "s": 36.52,
      "e": 37.22
     },
     {
      "t": "We",
      "s": 37.9,
      "e": 38.68
     },
     {
      "t": "are",
      "s": 38.68,
      "e": 39.2
     },
     {
      "t": "of",
      "s": 39.2,
      "e": 39.5
     },
     {
      "t": "Muspelheim,",
      "s": 39.5,
      "e": 41.1
     }
    ],
    "phrase": 0
   },
   {
    "start": 41.5,
    "end": 48.54,
    "text": "Mjolnir, play your card, You will hit your target in due time. He",
    "words": [
     {
      "t": "Mjolnir,",
      "s": 41.5,
      "e": 42.4
     },
     {
      "t": "play",
      "s": 42.5,
      "e": 42.74
     },
     {
      "t": "your",
      "s": 42.74,
      "e": 43.14
     },
     {
      "t": "card,",
      "s": 43.14,
      "e": 43.66
     },
     {
      "t": "You",
      "s": 43.94,
      "e": 44.16
     },
     {
      "t": "will",
      "s": 44.16,
      "e": 44.42
     },
     {
      "t": "hit",
      "s": 44.42,
      "e": 44.74
     },
     {
      "t": "your",
      "s": 44.74,
      "e": 45.12
     },
     {
      "t": "target",
      "s": 45.12,
      "e": 45.94
     },
     {
      "t": "in",
      "s": 45.94,
      "e": 46.32
     },
     {
      "t": "due",
      "s": 46.32,
      "e": 46.62
     },
     {
      "t": "time.",
      "s": 46.62,
      "e": 47.36
     },
     {
      "t": "He",
      "s": 48.22,
      "e": 48.54
     }
    ],
    "phrase": 0
   },
   {
    "start": 48.54,
    "end": 56.4,
    "text": "may have the unwitting tour, Drink to see the milk, As for Audumela, We come from his blood, Crimson and full, Set to the",
    "words": [
     {
      "t": "may",
      "s": 48.54,
      "e": 48.76
     },
     {
      "t": "have",
      "s": 48.76,
      "e": 48.94
     },
     {
      "t": "the",
      "s": 48.94,
      "e": 49.1
     },
     {
      "t": "unwitting",
      "s": 49.1,
      "e": 49.68
     },
     {
      "t": "tour,",
      "s": 49.68,
      "e": 50.1
     },
     {
      "t": "Drink",
      "s": 50.44,
      "e": 50.72
     },
     {
      "t": "to",
      "s": 50.72,
      "e": 50.94
     },
     {
      "t": "see",
      "s": 50.94,
      "e": 51.1
     },
     {
      "t": "the",
      "s": 51.1,
      "e": 51.24
     },
     {
      "t": "milk,",
      "s": 51.24,
      "e": 51.56
     },
     {
      "t": "As",
      "s": 51.58,
      "e": 51.88
     },
     {
      "t": "for",
      "s": 51.88,
      "e": 52.06
     },
     {
      "t": "Audumela,",
      "s": 52.06,
      "e": 52.78
     },
     {
      "t": "We",
      "s": 53.24,
      "e": 53.48
     },
     {
      "t": "come",
      "s": 53.48,
      "e": 53.7
     },
     {
      "t": "from",
      "s": 53.7,
      "e": 54.04
     },
     {
      "t": "his",
      "s": 54.04,
      "e": 54.24
     },
     {
      "t": "blood,",
      "s": 54.24,
      "e": 54.46
     },
     {
      "t": "Crimson",
      "s": 54.64,
      "e": 55.12
     },
     {
      "t": "and",
      "s": 55.12,
      "e": 55.36
     },
     {
      "t": "full,",
      "s": 55.36,
      "e": 55.74
     },
     {
      "t": "Set",
      "s": 55.92,
      "e": 56.1
     },
     {
      "t": "to",
      "s": 56.1,
      "e": 56.24
     },
     {
      "t": "the",
      "s": 56.24,
      "e": 56.4
     }
    ],
    "phrase": 0
   },
   {
    "start": 56.4,
    "end": 58.76,
    "text": "stage for a living honoured bra.",
    "words": [
     {
      "t": "stage",
      "s": 56.4,
      "e": 56.74
     },
     {
      "t": "for",
      "s": 56.74,
      "e": 57.02
     },
     {
      "t": "a",
      "s": 57.02,
      "e": 57.18
     },
     {
      "t": "living",
      "s": 57.18,
      "e": 57.44
     },
     {
      "t": "honoured",
      "s": 57.44,
      "e": 58.36
     },
     {
      "t": "bra.",
      "s": 58.36,
      "e": 58.76
     }
    ],
    "phrase": 0
   },
   {
    "start": 59.14,
    "end": 70.62,
    "text": "We are of Asgard, We are of Muspelheim, Mjolnir, play your card, You will hit your target in due time.",
    "words": [
     {
      "t": "We",
      "s": 59.14,
      "e": 59.44
     },
     {
      "t": "are",
      "s": 59.44,
      "e": 59.74
     },
     {
      "t": "of",
      "s": 59.74,
      "e": 60.08
     },
     {
      "t": "Asgard,",
      "s": 60.08,
      "e": 60.74
     },
     {
      "t": "We",
      "s": 61.22,
      "e": 62.2
     },
     {
      "t": "are",
      "s": 62.2,
      "e": 62.66
     },
     {
      "t": "of",
      "s": 62.66,
      "e": 62.98
     },
     {
      "t": "Muspelheim,",
      "s": 62.98,
      "e": 64.54
     },
     {
      "t": "Mjolnir,",
      "s": 65.08,
      "e": 65.92
     },
     {
      "t": "play",
      "s": 66.08,
      "e": 66.26
     },
     {
      "t": "your",
      "s": 66.26,
      "e": 66.64
     },
     {
      "t": "card,",
      "s": 66.64,
      "e": 67.1
     },
     {
      "t": "You",
      "s": 67.28,
      "e": 67.54
     },
     {
      "t": "will",
      "s": 67.54,
      "e": 67.88
     },
     {
      "t": "hit",
      "s": 67.88,
      "e": 68.26
     },
     {
      "t": "your",
      "s": 68.26,
      "e": 68.66
     },
     {
      "t": "target",
      "s": 68.66,
      "e": 69.5
     },
     {
      "t": "in",
      "s": 69.5,
      "e": 69.84
     },
     {
      "t": "due",
      "s": 69.84,
      "e": 70.12
     },
     {
      "t": "time.",
      "s": 70.12,
      "e": 70.62
     }
    ],
    "phrase": 0
   },
   {
    "start": 77.36,
    "end": 84.88,
    "text": "Out in rows to Asgard, The king of kings, Decreed the walls of Asgard, To be built firm and hard,",
    "words": [
     {
      "t": "Out",
      "s": 77.36,
      "e": 77.6
     },
     {
      "t": "in",
      "s": 77.6,
      "e": 77.76
     },
     {
      "t": "rows",
      "s": 77.76,
      "e": 78.04
     },
     {
      "t": "to",
      "s": 78.04,
      "e": 78.38
     },
     {
      "t": "Asgard,",
      "s": 78.38,
      "e": 78.94
     },
     {
      "t": "The",
      "s": 79.14,
      "e": 79.22
     },
     {
      "t": "king",
      "s": 79.22,
      "e": 79.4
     },
     {
      "t": "of",
      "s": 79.4,
      "e": 79.64
     },
     {
      "t": "kings,",
      "s": 79.64,
      "e": 80.04
     },
     {
      "t": "Decreed",
      "s": 80.22,
      "e": 80.54
     },
     {
      "t": "the",
      "s": 80.54,
      "e": 80.7
     },
     {
      "t": "walls",
      "s": 80.7,
      "e": 80.98
     },
     {
      "t": "of",
      "s": 80.98,
      "e": 81.3
     },
     {
      "t": "Asgard,",
      "s": 81.3,
      "e": 81.96
     },
     {
      "t": "To",
      "s": 82.1,
      "e": 82.3
     },
     {
      "t": "be",
      "s": 82.3,
      "e": 82.56
     },
     {
      "t": "built",
      "s": 82.56,
      "e": 83.06
     },
     {
      "t": "firm",
      "s": 83.06,
      "e": 83.62
     },
     {
      "t": "and",
      "s": 83.62,
      "e": 84.26
     },
     {
      "t": "hard,",
      "s": 84.26,
      "e": 84.88
     }
    ],
    "phrase": 1
   },
   {
    "start": 85.2,
    "end": 99.5,
    "text": "Safe from the ignorant fiends. We are of Asgard, We are of Muspelheim, Mjolnir, play your card, You will hit your target in due",
    "words": [
     {
      "t": "Safe",
      "s": 85.2,
      "e": 86.04
     },
     {
      "t": "from",
      "s": 86.04,
      "e": 86.42
     },
     {
      "t": "the",
      "s": 86.42,
      "e": 86.62
     },
     {
      "t": "ignorant",
      "s": 86.62,
      "e": 87.34
     },
     {
      "t": "fiends.",
      "s": 87.34,
      "e": 88.52
     },
     {
      "t": "We",
      "s": 88.58,
      "e": 88.8
     },
     {
      "t": "are",
      "s": 88.8,
      "e": 89.14
     },
     {
      "t": "of",
      "s": 89.14,
      "e": 89.46
     },
     {
      "t": "Asgard,",
      "s": 89.46,
      "e": 90.14
     },
     {
      "t": "We",
      "s": 90.46,
      "e": 91.48
     },
     {
      "t": "are",
      "s": 91.48,
      "e": 92.06
     },
     {
      "t": "of",
      "s": 92.06,
      "e": 92.34
     },
     {
      "t": "Muspelheim,",
      "s": 92.34,
      "e": 93.88
     },
     {
      "t": "Mjolnir,",
      "s": 94.44,
      "e": 95.28
     },
     {
      "t": "play",
      "s": 95.36,
      "e": 95.6
     },
     {
      "t": "your",
      "s": 95.6,
      "e": 96.0
     },
     {
      "t": "card,",
      "s": 96.0,
      "e": 96.48
     },
     {
      "t": "You",
      "s": 96.72,
      "e": 97.0
     },
     {
      "t": "will",
      "s": 97.0,
      "e": 97.28
     },
     {
      "t": "hit",
      "s": 97.28,
      "e": 97.62
     },
     {
      "t": "your",
      "s": 97.62,
      "e": 98.02
     },
     {
      "t": "target",
      "s": 98.02,
      "e": 98.88
     },
     {
      "t": "in",
      "s": 98.88,
      "e": 99.16
     },
     {
      "t": "due",
      "s": 99.16,
      "e": 99.5
     }
    ],
    "phrase": 1
   },
   {
    "start": 99.5,
    "end": 100.08,
    "text": "time.",
    "words": [
     {
      "t": "time.",
      "s": 99.5,
      "e": 100.08
     }
    ],
    "phrase": 1
   },
   {
    "start": 115.2,
    "end": 123.38,
    "text": "We are of Asgard, We are of Muspelheim, Mjolnir, play your card, You will hit your target in due time.",
    "words": [
     {
      "t": "We",
      "s": 115.2,
      "e": 115.92
     },
     {
      "t": "are",
      "s": 115.92,
      "e": 115.92
     },
     {
      "t": "of",
      "s": 115.92,
      "e": 115.92
     },
     {
      "t": "Asgard,",
      "s": 115.92,
      "e": 115.92
     },
     {
      "t": "We",
      "s": 115.92,
      "e": 115.92
     },
     {
      "t": "are",
      "s": 115.92,
      "e": 115.92
     },
     {
      "t": "of",
      "s": 115.92,
      "e": 115.92
     },
     {
      "t": "Muspelheim,",
      "s": 115.92,
      "e": 115.92
     },
     {
      "t": "Mjolnir,",
      "s": 115.92,
      "e": 120.68
     },
     {
      "t": "play",
      "s": 120.68,
      "e": 120.68
     },
     {
      "t": "your",
      "s": 120.68,
      "e": 120.68
     },
     {
      "t": "card,",
      "s": 120.68,
      "e": 120.68
     },
     {
      "t": "You",
      "s": 120.68,
      "e": 123.38
     },
     {
      "t": "will",
      "s": 123.38,
      "e": 123.38
     },
     {
      "t": "hit",
      "s": 123.38,
      "e": 123.38
     },
     {
      "t": "your",
      "s": 123.38,
      "e": 123.38
     },
     {
      "t": "target",
      "s": 123.38,
      "e": 123.38
     },
     {
      "t": "in",
      "s": 123.38,
      "e": 123.38
     },
     {
      "t": "due",
      "s": 123.38,
      "e": 123.38
     },
     {
      "t": "time.",
      "s": 123.38,
      "e": 123.38
     }
    ],
    "phrase": 2
   },
   {
    "start": 124.28,
    "end": 131.68,
    "text": "He drank from the well, Hanging from igdrasil like a ledge, By condemning his eye to hell,",
    "words": [
     {
      "t": "He",
      "s": 124.28,
      "e": 124.42
     },
     {
      "t": "drank",
      "s": 124.42,
      "e": 124.94
     },
     {
      "t": "from",
      "s": 124.94,
      "e": 125.24
     },
     {
      "t": "the",
      "s": 125.24,
      "e": 125.48
     },
     {
      "t": "well,",
      "s": 125.48,
      "e": 125.76
     },
     {
      "t": "Hanging",
      "s": 126.12,
      "e": 126.44
     },
     {
      "t": "from",
      "s": 126.44,
      "e": 126.76
     },
     {
      "t": "igdrasil",
      "s": 126.76,
      "e": 127.74
     },
     {
      "t": "like",
      "s": 127.74,
      "e": 128.1
     },
     {
      "t": "a",
      "s": 128.1,
      "e": 128.44
     },
     {
      "t": "ledge,",
      "s": 128.44,
      "e": 129.02
     },
     {
      "t": "By",
      "s": 129.44,
      "e": 129.7
     },
     {
      "t": "condemning",
      "s": 129.7,
      "e": 130.18
     },
     {
      "t": "his",
      "s": 130.18,
      "e": 130.48
     },
     {
      "t": "eye",
      "s": 130.48,
      "e": 130.9
     },
     {
      "t": "to",
      "s": 130.9,
      "e": 131.16
     },
     {
      "t": "hell,",
      "s": 131.16,
      "e": 131.68
     }
    ],
    "phrase": 2
   },
   {
    "start": 132.42,
    "end": 135.76,
    "text": "The non -zip grant his knowledge. We",
    "words": [
     {
      "t": "The",
      "s": 132.42,
      "e": 132.7
     },
     {
      "t": "non",
      "s": 132.7,
      "e": 133.0
     },
     {
      "t": "-zip",
      "s": 133.0,
      "e": 133.36
     },
     {
      "t": "grant",
      "s": 133.36,
      "e": 133.82
     },
     {
      "t": "his",
      "s": 133.82,
      "e": 134.16
     },
     {
      "t": "knowledge.",
      "s": 134.16,
      "e": 134.7
     },
     {
      "t": "We",
      "s": 135.34,
      "e": 135.76
     }
    ],
    "phrase": 2
   },
   {
    "start": 135.76,
    "end": 147.26,
    "text": "are of Asgard, We are of Muspelheim, Mjolnir, play your card, You will hit your target in due time.",
    "words": [
     {
      "t": "are",
      "s": 135.76,
      "e": 136.1
     },
     {
      "t": "of",
      "s": 136.1,
      "e": 136.46
     },
     {
      "t": "Asgard,",
      "s": 136.46,
      "e": 137.1
     },
     {
      "t": "We",
      "s": 137.58,
      "e": 138.5
     },
     {
      "t": "are",
      "s": 138.5,
      "e": 139.02
     },
     {
      "t": "of",
      "s": 139.02,
      "e": 139.3
     },
     {
      "t": "Muspelheim,",
      "s": 139.3,
      "e": 140.88
     },
     {
      "t": "Mjolnir,",
      "s": 141.34,
      "e": 142.16
     },
     {
      "t": "play",
      "s": 142.3,
      "e": 142.6
     },
     {
      "t": "your",
      "s": 142.6,
      "e": 142.96
     },
     {
      "t": "card,",
      "s": 142.96,
      "e": 143.46
     },
     {
      "t": "You",
      "s": 143.64,
      "e": 143.96
     },
     {
      "t": "will",
      "s": 143.96,
      "e": 144.28
     },
     {
      "t": "hit",
      "s": 144.28,
      "e": 144.56
     },
     {
      "t": "your",
      "s": 144.56,
      "e": 144.98
     },
     {
      "t": "target",
      "s": 144.98,
      "e": 145.8
     },
     {
      "t": "in",
      "s": 145.8,
      "e": 146.2
     },
     {
      "t": "due",
      "s": 146.2,
      "e": 146.44
     },
     {
      "t": "time.",
      "s": 146.44,
      "e": 147.26
     }
    ],
    "phrase": 2
   },
   {
    "start": 148.06,
    "end": 155.48,
    "text": "For mighty and indomitable, Let no nearer guide thy hands, As you fight charm and end the beast, Terrible,",
    "words": [
     {
      "t": "For",
      "s": 148.06,
      "e": 148.6
     },
     {
      "t": "mighty",
      "s": 148.6,
      "e": 149.22
     },
     {
      "t": "and",
      "s": 149.22,
      "e": 149.54
     },
     {
      "t": "indomitable,",
      "s": 149.54,
      "e": 150.3
     },
     {
      "t": "Let",
      "s": 150.5,
      "e": 150.82
     },
     {
      "t": "no",
      "s": 150.82,
      "e": 151.18
     },
     {
      "t": "nearer",
      "s": 151.18,
      "e": 151.76
     },
     {
      "t": "guide",
      "s": 151.76,
      "e": 151.9
     },
     {
      "t": "thy",
      "s": 151.9,
      "e": 152.34
     },
     {
      "t": "hands,",
      "s": 152.34,
      "e": 152.96
     },
     {
      "t": "As",
      "s": 153.02,
      "e": 153.16
     },
     {
      "t": "you",
      "s": 153.16,
      "e": 153.32
     },
     {
      "t": "fight",
      "s": 153.32,
      "e": 153.54
     },
     {
      "t": "charm",
      "s": 153.54,
      "e": 153.9
     },
     {
      "t": "and",
      "s": 153.9,
      "e": 154.12
     },
     {
      "t": "end",
      "s": 154.12,
      "e": 154.44
     },
     {
      "t": "the",
      "s": 154.44,
      "e": 154.64
     },
     {
      "t": "beast,",
      "s": 154.64,
      "e": 154.88
     },
     {
      "t": "Terrible,",
      "s": 155.04,
      "e": 155.48
     }
    ],
    "phrase": 2
   },
   {
    "start": 155.82,
    "end": 161.38,
    "text": "during Ragnarok, The destruction of all lands.",
    "words": [
     {
      "t": "during",
      "s": 155.82,
      "e": 156.2
     },
     {
      "t": "Ragnarok,",
      "s": 156.2,
      "e": 156.82
     },
     {
      "t": "The",
      "s": 157.08,
      "e": 157.88
     },
     {
      "t": "destruction",
      "s": 157.88,
      "e": 158.64
     },
     {
      "t": "of",
      "s": 158.64,
      "e": 159.46
     },
     {
      "t": "all",
      "s": 159.46,
      "e": 159.8
     },
     {
      "t": "lands.",
      "s": 159.8,
      "e": 161.38
     }
    ],
    "phrase": 2
   },
   {
    "start": 170.12,
    "end": 182.12,
    "text": "We are of Asgard, We are of Muspelheim, Mjolnir, play your card, You will hit your target in due time.",
    "words": [
     {
      "t": "We",
      "s": 170.12,
      "e": 170.92
     },
     {
      "t": "are",
      "s": 170.92,
      "e": 171.32
     },
     {
      "t": "of",
      "s": 171.32,
      "e": 171.56
     },
     {
      "t": "Asgard,",
      "s": 171.56,
      "e": 172.26
     },
     {
      "t": "We",
      "s": 172.6,
      "e": 173.68
     },
     {
      "t": "are",
      "s": 173.68,
      "e": 174.26
     },
     {
      "t": "of",
      "s": 174.26,
      "e": 174.56
     },
     {
      "t": "Muspelheim,",
      "s": 174.56,
      "e": 176.0
     },
     {
      "t": "Mjolnir,",
      "s": 176.48,
      "e": 177.36
     },
     {
      "t": "play",
      "s": 177.52,
      "e": 177.78
     },
     {
      "t": "your",
      "s": 177.78,
      "e": 178.14
     },
     {
      "t": "card,",
      "s": 178.14,
      "e": 178.66
     },
     {
      "t": "You",
      "s": 178.98,
      "e": 179.2
     },
     {
      "t": "will",
      "s": 179.2,
      "e": 179.48
     },
     {
      "t": "hit",
      "s": 179.48,
      "e": 179.74
     },
     {
      "t": "your",
      "s": 179.74,
      "e": 180.16
     },
     {
      "t": "target",
      "s": 180.16,
      "e": 180.96
     },
     {
      "t": "in",
      "s": 180.96,
      "e": 181.36
     },
     {
      "t": "due",
      "s": 181.36,
      "e": 181.62
     },
     {
      "t": "time.",
      "s": 181.62,
      "e": 182.12
     }
    ],
    "phrase": 3
   },
   {
    "start": 182.9,
    "end": 193.2,
    "text": "The giants in Niflheim must admit guard, The flames blazing in Muspelheim, The God in Asgard, they who are mortal, Training within Valhalla,",
    "words": [
     {
      "t": "The",
      "s": 182.9,
      "e": 183.36
     },
     {
      "t": "giants",
      "s": 183.36,
      "e": 183.76
     },
     {
      "t": "in",
      "s": 183.76,
      "e": 184.02
     },
     {
      "t": "Niflheim",
      "s": 184.02,
      "e": 184.8
     },
     {
      "t": "must",
      "s": 184.8,
      "e": 185.08
     },
     {
      "t": "admit",
      "s": 185.08,
      "e": 185.3
     },
     {
      "t": "guard,",
      "s": 185.3,
      "e": 186.02
     },
     {
      "t": "The",
      "s": 186.18,
      "e": 186.28
     },
     {
      "t": "flames",
      "s": 186.28,
      "e": 186.6
     },
     {
      "t": "blazing",
      "s": 186.6,
      "e": 187.24
     },
     {
      "t": "in",
      "s": 187.24,
      "e": 187.7
     },
     {
      "t": "Muspelheim,",
      "s": 187.7,
      "e": 188.56
     },
     {
      "t": "The",
      "s": 188.76,
      "e": 188.88
     },
     {
      "t": "God",
      "s": 188.88,
      "e": 189.08
     },
     {
      "t": "in",
      "s": 189.08,
      "e": 189.3
     },
     {
      "t": "Asgard,",
      "s": 189.3,
      "e": 189.84
     },
     {
      "t": "they",
      "s": 190.1,
      "e": 190.26
     },
     {
      "t": "who",
      "s": 190.26,
      "e": 190.56
     },
     {
      "t": "are",
      "s": 190.56,
      "e": 190.68
     },
     {
      "t": "mortal,",
      "s": 190.68,
      "e": 191.26
     },
     {
      "t": "Training",
      "s": 191.48,
      "e": 191.7
     },
     {
      "t": "within",
      "s": 191.7,
      "e": 192.2
     },
     {
      "t": "Valhalla,",
      "s": 192.2,
      "e": 193.2
     }
    ],
    "phrase": 3
   },
   {
    "start": 193.86,
    "end": 204.22,
    "text": "Awaiting Ragnarok. The Ending Portal and Recreation, The Time of Ardumla.",
    "words": [
     {
      "t": "Awaiting",
      "s": 193.86,
      "e": 194.42
     },
     {
      "t": "Ragnarok.",
      "s": 194.42,
      "e": 194.96
     },
     {
      "t": "The",
      "s": 195.22,
      "e": 195.8
     },
     {
      "t": "Ending",
      "s": 195.8,
      "e": 196.5
     },
     {
      "t": "Portal",
      "s": 196.5,
      "e": 197.06
     },
     {
      "t": "and",
      "s": 197.06,
      "e": 198.78
     },
     {
      "t": "Recreation,",
      "s": 198.78,
      "e": 199.98
     },
     {
      "t": "The",
      "s": 200.42,
      "e": 201.56
     },
     {
      "t": "Time",
      "s": 201.56,
      "e": 202.02
     },
     {
      "t": "of",
      "s": 202.02,
      "e": 202.4
     },
     {
      "t": "Ardumla.",
      "s": 202.4,
      "e": 204.22
     }
    ],
    "phrase": 3
   },
   {
    "start": 219.7,
    "end": 221.1,
    "text": "Thank you for watching!",
    "words": [
     {
      "t": "Thank",
      "s": 219.7,
      "e": 221.1
     },
     {
      "t": "you",
      "s": 221.1,
      "e": 221.1
     },
     {
      "t": "for",
      "s": 221.1,
      "e": 221.1
     },
     {
      "t": "watching!",
      "s": 221.1,
      "e": 221.1
     }
    ],
    "phrase": 4
   }
  ]
 }
];

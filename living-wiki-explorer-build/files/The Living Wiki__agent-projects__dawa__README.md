# 🎛️ DAWA - Command-Line DAW & Live-Coding Environment

**DAWA** (Digital Audio Workstation Engine) is a hybrid terminal-based music production system, score renderer, live-coding REPL, and interactive TUI studio designed for high-performance audio synthesis in the terminal.

---

## ✨ Key Features

- **🚀 Zero-Dependency Engine**: Pure Python audio synthesis engine (oscillators, envelopes, state-variable filters, FX rack) requiring no external dependencies to render high-quality 16-bit PCM WAV audio.
- **🎹 Synthesizers & Sound Design**:
  - **Subtractive Synth**: Customizable waveform (Saw, Sine, Square/PWM, Triangle) + Cutoff & Resonance filters + ADSR.
  - **FM Synthesizer**: 2-Operator frequency modulation synth for punchy, metallic, or warm digital basslines.
  - **Karplus-Strong Pluck**: Physical modeling string synth for guitars & harps.
  - **Drum Synthesizers**: Procedural 808 Kick, Snare, Hi-Hat, Clap.
- **🎚️ FX Rack & Mixer**:
  - Stereo Pan, Volume faders, Mute & Solo channel buttons.
  - Stereo Delay with feedback & cross-feed, Algorithmic Reverb, Overdrive / Soft-clipping distortion, Bitcrusher.
  - Master soft-clip limiter to prevent digital clipping.
- **🎼 Human-Friendly Score DSL**:
  - Write human-readable score files (`.dawa`).
  - Algorithmic generators built-in: Euclidean rhythms (`euclid(7, 16)`), chord progressions, arpeggiators.
- **💻 Interactive TUI Studio**:
  - 16-Step visual pattern grid sequencer.
  - Real-time ASCII stereo VU meters & oscilloscope waveform viewer.
  - Mixer console mode with faders & peak telemetry.
- **🔥 Live Coding Watcher**:
  - Hot-reload score files in real-time on disk save for live performances.

---

## 🛠️ Installation & Usage

Run DAWA directly with Python:

```bash
# Initialize a new song project
python3 -m dawa init my_song.dawa

# Launch the interactive TUI Studio
python3 -m dawa studio demo_song.dawa

# Render a score file to 16-bit WAV
python3 -m dawa render demo_song.dawa -o beat.wav

# Render and play preview audio
python3 -m dawa play demo_song.dawa

# Start live-coding file watcher (hot reloading)
python3 -m dawa live demo_song.dawa
```

Or install locally with `pip`:
```bash
pip install -e .
dawa studio demo_song.dawa
```

---

## 📜 DAWA Score DSL Syntax (`demo_song.dawa`)

```dawa
bpm 126
bars 4

# Define Instrument Tracks
track "kick"  synth=drum_kick  volume=1.0  pan=0.0
track "snare" synth=drum_snare volume=0.85 pan=0.0
track "hihat" synth=drum_hihat volume=0.65 pan=0.25 reverb=0.2

# Synths with FX parameters
track "bass" synth=fm_bass cutoff=950 res=0.6 overdrive=0.25 volume=0.85
track "lead" synth=saw_lead cutoff=3500 res=0.65 reverb=0.45 delay=0.3 volume=0.75

# Step Patterns & Euclidean Rhythms
pattern "kick"  -> | x . . . | x . . . | x . . . | x . . . |
pattern "snare" -> | . . . . | x . . . | . . . . | x . . . |
pattern "hihat" -> euclid(7, 16)

# Melodic Notation
notes "bass" -> C2 . C2 . | D#2 . F2 . | C2 . C2 . | A#1 . G1 .
notes "lead" -> C4 D4 D#4 G4 | F4 D#4 D4 C4 | G4 F4 D#4 D4 | C4 . D#4 G4
```

---

## ⌨️ TUI Keyboard Controls

| Key | Action |
| --- | --- |
| `[Tab]` | Switch between Pattern Grid View & Mixer Fader View |
| `[Space]` | Render & Preview audio |
| `[r]` | Render song to `output.wav` |
| `[Arrow Keys] / [h j k l]` | Navigate tracks and steps in pattern grid |
| `[x] / [Enter]` | Toggle active drum hit or note on highlighted step |
| `[m]` | Toggle track Mute |
| `[s]` | Toggle track Solo |
| `[q]` | Quit TUI |

---

## 🏗️ Architecture Layout

```
/home/markus/dawa/
├── pyproject.toml
├── README.md
├── demo_song.dawa
└── dawa/
    ├── engine/
    │   ├── dsp.py          # Math, waveforms, ADSR, state-variable filters, FX rack
    │   ├── synth.py        # Subtractive, FM synth, Pluck, Drum synths
    │   ├── mixer.py        # Multi-track mixing console, pan, faders, peak telemetry
    │   ├── sequencer.py    # Step sequencer timing, BPM engine, timeline scheduler
    │   └── audio_out.py    # 16-bit PCM WAV exporter & audio playback
    ├── dsl/
    │   ├── parser.py       # DSL lexer & AST parser
    │   ├── interpreter.py  # Evaluates score nodes to engine state
    │   ├── generator.py    # Euclidean rhythms & chord generators
    │   └── watcher.py      # Hot-reloading live file watcher
    ├── tui/
    │   └── app.py          # Curses TUI Studio interface with ASCII visualizer
    ├── presets/
    │   └── synths.py       # Instrument patch presets
    └── cli.py              # Subcommands CLI handler
```

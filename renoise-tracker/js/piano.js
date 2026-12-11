// trackist on-screen piano — touch note input.
//
// one octave plus the top c (13 keys): at phone width that keeps
// white keys around 48px instead of squeezing two octaves into
// unusable slivers. octave shift stays in sync with the existing
// octave setting (#input-octave in the drawer / app.currentOctave),
// the same octave keyboard entry (z-m / q-u) uses: midi =
// octave * 12 + semitone, so oct 4 c is midi 48 / C-4.
//
// write rules (also shown in the sheet hint, never silent):
//  - tapping a key always auditions it with the current instrument,
//    held for as long as the key is held;
//  - in the NANO view, a tap writes the note onto the selected
//    step (rec mode or not — nano is an editor). with no step
//    selected it is audition-only, it does not guess a step;
//  - in the pattern editor with REC on and the cursor on a note
//    column, a tap writes note + instrument at the cursor and
//    advances by the edit step, exactly like keyboard entry;
//  - otherwise (REC off, or cursor on a non-note column) it is
//    audition-only and writes nothing.

import { midiNoteToString } from './model.js';

const SEMITONES = [
  { semi: 0, name: 'C', black: false }, { semi: 1, name: 'C#', black: true },
  { semi: 2, name: 'D', black: false }, { semi: 3, name: 'D#', black: true },
  { semi: 4, name: 'E', black: false }, { semi: 5, name: 'F', black: false },
  { semi: 6, name: 'F#', black: true }, { semi: 7, name: 'G', black: false },
  { semi: 8, name: 'G#', black: true }, { semi: 9, name: 'A', black: false },
  { semi: 10, name: 'A#', black: true }, { semi: 11, name: 'B', black: false },
  { semi: 12, name: 'C', black: false },
];

function el(id) { return document.getElementById(id); }
function app() { return window.trackerApp || null; }

function currentOctave() {
  const a = app();
  if (a && typeof a.currentOctave === 'number') return a.currentOctave;
  const input = el('input-octave');
  const v = input ? parseInt(input.value, 10) : 4;
  return Number.isNaN(v) ? 4 : v;
}

function setOctave(oct) {
  const value = Math.max(0, Math.min(8, oct));
  const a = app();
  if (a) a.currentOctave = value;
  const input = el('input-octave');
  if (input && String(input.value) !== String(value)) {
    input.value = String(value);
    // let app.js's own octave handler see it too
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  renderKeys();
  updateHint();
}

function writeNote(midi) {
  const a = app();
  if (!a || !a.song) return 'audition';
  if (a.activeSidebarTab === 'nano') {
    const nano = window.TrackistNano;
    if (nano && nano.placeNoteOnSelected(midi)) return 'nano';
    return 'audition';
  }
  if (a.editMode && a.cursor && a.cursor.colType === 'note' &&
      typeof a.setCellData === 'function') {
    a.setCellData('note', midiNoteToString(midi));
    a.setCellData('inst', String(a.currentInstrumentIdx || 0).padStart(2, '0'));
    if (typeof a.advanceEditCursor === 'function') a.advanceEditCursor();
    return 'pattern';
  }
  return 'audition';
}

export function pianoHintText() {
  const a = app();
  if (a && a.activeSidebarTab === 'nano') {
    const nano = window.TrackistNano;
    const selected = nano && nano.getState().selectedStep !== null;
    return selected
      ? 'NANO: keys write onto the selected step.'
      : 'NANO audition only — tap a step to select it, then keys write there.';
  }
  if (a && a.editMode && a.cursor && a.cursor.colType === 'note') {
    return 'REC on: keys write at the pattern cursor and advance.';
  }
  if (a && a.editMode) {
    return 'Audition only — move the cursor to a note column to write.';
  }
  return 'Audition only — turn REC on to write notes, or select a NANO step.';
}

function updateHint() {
  const hint = el('piano-hint');
  if (hint) hint.textContent = pianoHintText();
  const label = el('piano-octave-label');
  if (label) label.textContent = `OCT ${currentOctave()}`;
}

function pressKey(midi, code) {
  const a = app();
  if (a && typeof a.startAudition === 'function') {
    a.startAudition(code, a.currentInstrumentIdx || 0, midi);
  } else if (a && typeof a.auditionInstrument === 'function') {
    a.auditionInstrument(a.currentInstrumentIdx || 0, midi);
  }
  const result = writeNote(midi);
  updateHint();
  return result;
}

function releaseKey(code) {
  const a = app();
  if (a && typeof a.stopAudition === 'function') a.stopAudition(code);
}

function renderKeys() {
  const wrap = el('piano-keys');
  if (!wrap) return;
  const octave = currentOctave();
  wrap.textContent = '';
  let whiteIndex = 0;
  for (const key of SEMITONES) {
    const midi = octave * 12 + key.semi;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = key.black ? 'piano-key black' : 'piano-key white';
    btn.dataset.midi = String(midi);
    btn.dataset.note = midiNoteToString(midi);
    btn.setAttribute('aria-label', `Piano key ${midiNoteToString(midi)}`);
    if (key.black) {
      // sit on the boundary after the previous white key; 8 whites
      btn.style.left = `calc(${whiteIndex} * (100% / 8) - (100% / 8 * 0.31))`;
    } else {
      const label = document.createElement('span');
      label.className = 'piano-key-label';
      label.textContent = key.semi === 0 || key.semi === 12
        ? midiNoteToString(midi) : key.name;
      btn.appendChild(label);
      whiteIndex++;
    }
    const code = `piano-${midi}`;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      btn.classList.add('active');
      pressKey(midi, code);
    });
    const release = () => { btn.classList.remove('active'); releaseKey(code); };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointerleave', release);
    btn.addEventListener('pointercancel', release);
    wrap.appendChild(btn);
  }
  updateHint();
}

export function isPianoOpen() {
  const sheet = el('piano-sheet');
  return !!sheet && !sheet.hidden;
}

export function setPianoOpen(open) {
  const sheet = el('piano-sheet');
  const toggle = el('btn-piano-toggle');
  if (!sheet) return;
  sheet.hidden = !open;
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(open));
    toggle.classList.toggle('active', open);
  }
  if (open) { renderKeys(); updateHint(); }
}

function init() {
  const toggle = el('btn-piano-toggle');
  const close = el('btn-piano-close');
  const down = el('piano-oct-down');
  const up = el('piano-oct-up');
  const octInput = el('input-octave');
  if (toggle) toggle.addEventListener('click', () => setPianoOpen(!isPianoOpen()));
  if (close) close.addEventListener('click', () => setPianoOpen(false));
  if (down) down.addEventListener('click', () => setOctave(currentOctave() - 1));
  if (up) up.addEventListener('click', () => setOctave(currentOctave() + 1));
  if (octInput) {
    const sync = () => { renderKeys(); updateHint(); };
    octInput.addEventListener('input', sync);
    octInput.addEventListener('change', sync);
  }
  // rec/tab state changes the write rule — refresh the hint after
  // clicks that could change it (rec toggle, sidebar tabs).
  document.addEventListener('click', () => setTimeout(updateHint, 0));
  renderKeys();
}

window.TrackistPiano = { setPianoOpen, isPianoOpen, pressKey, pianoHintText };
init();

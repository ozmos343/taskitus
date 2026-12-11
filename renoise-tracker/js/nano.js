// nanoloop view — a real 16-step 4x4 grid that edits the song.
// nanoloop (oliver wittchow, game boy / gba / ds / ios) is a step
// sequencer, not a tracker: a pattern of 16 1/16 notes played in a
// loop, shown as a matrix of 4x4 squares, the currently playing step
// marked darker. channel upper left, edit parameter upper right.
//
// here the grid maps onto the real song data: one sequencer track,
// one pattern, steps = 16 lines of that pattern, first note
// column. tapping a square places / removes a note in the pattern
// (the same note the pattern editor shows), so nothing lives in a
// separate format — it is the song. patterns longer than 16 lines
// are paged in 16-line groups: group 0 is lines 00-15, group 1 is
// lines 16-31, and so on; the last group may be partial (a 40-line
// pattern has groups 00-15, 16-31, 32-39, so 2.5 groups). paging
// stops at the ends — the prev/next buttons disable at the first /
// last group — instead of wrapping, so the group you are looking at
// never changes under you while editing or playing.
//
// opening NANO scopes to the track / pattern / 16-line group the
// pattern-editor cursor is on at open time; the track + pattern
// pickers remain as options to change scope afterwards, but every
// open re-scopes. oz thinks of individual track lanes as belonging
// to one instrument, knowing that is not the tracker format
// standard — nanoloop itself has no channel / instrument settings,
// all parameters are step-wise. so placing a note uses the lane's
// instrument: the most-used instrument among notes in that track in
// the current pattern (ties go to the latest line), falling back to
// the current instrument when the lane is empty. instrument mode
// remains for per-step changes.
//
// input modes, nanoloop-style: EDIT selects a parameter (pitch /
// volume / instrument / pan / delay, shown upper right), and
// dragging up/down on a step alters that parameter for that step.
// a tap (under the 8px drag threshold) keeps the tap semantics
// below; a drag never also counts as a tap. dragging an empty
// step places a note first, then adjusts it — except pan/delay,
// which set the note-column value without placing a note (renoise
// allows pan/delay on an empty note column, and a note the user
// only meant to pan should not appear or vanish). in pan/delay
// mode a tap selects the step and toggles just that value: first
// tap writes the current readout if the step has none, tapping the
// selected step again clears the value back to '..'. the note is
// never touched in pan/delay mode. pitch moves a semitone per
// 12px, volume and pan 0x08 per 10px, delay 0x10 per 10px,
// instrument one per 16px, all from the value the step had when
// the drag started. pan is 00 (left) .. 40 (centre) .. 80
// (right), matching audio.js (hex-64)/64; delay is 00..FF, a
// fraction of a line (hex/256 in audio.js).
//
// integration: this module does not touch app.js. it waits for
// window.trackerApp, wraps switchSidebarTab / renderPattern /
// highlightPlayingLine, and owns the NANO tab + panel.

import { NoteColumn, EffectColumn, midiNoteToString, stringToMidiNote } from './model.js';

const STEPS = 16;

// named effects the audio engine plays, with default values.
// source: js/audio.js effect handling + js/interop/effects.js names.
const EFFECTS = [
  { num: '00', name: 'arpeggio', def: '37' },
  { num: '01', name: 'portamento up', def: '10' },
  { num: '02', name: 'portamento down', def: '10' },
  { num: '03', name: 'tone portamento', def: '20' },
  { num: '04', name: 'vibrato', def: '44' },
  { num: '07', name: 'tremolo', def: '44' },
  { num: '08', name: 'set panning', def: '80' },
  { num: '09', name: 'sample offset', def: '40' },
  { num: '0A', name: 'volume slide', def: '04' },
  { num: '0C', name: 'set volume', def: '40' },
  { num: 'E1', name: 'fine portamento up', def: '04' },
  { num: 'E2', name: 'fine portamento down', def: '04' },
  { num: 'EA', name: 'fine volume slide up', def: '04' },
  { num: 'EB', name: 'fine volume slide down', def: '04' },
  { num: 'EC', name: 'note cut', def: '03' },
  { num: 'ED', name: 'note delay', def: '03' },
  { num: '0R', name: 'retrigger', def: '03' },
];
// aliases the engine/interop accept for the same effect, so a step
// holding e.g. E9 counts as retrigger for tap-to-clear
const EFFECT_ALIASES = {
  '0J': '00', J: '00', 0: '00', 1: '01', '0U': '01', 2: '02',
  3: '03', '0G': '03', 4: '04', '0V': '04', 7: '07', '0T': '07',
  8: '08', '0P': '08', 9: '09', '0S': '09', A: '0A', C: '0C',
  E9: '0R', R: '0R', 14: 'EC',
};
function canonicalEffect(num) {
  const n = String(num || '').toUpperCase();
  return EFFECT_ALIASES[n] || n;
}
const state = {
  app: null,
  trackIdx: 0,
  patIdx: 0,
  group: 0, // 16-line group within the pattern: 0 = lines 00-15, 1 = 16-31, ...
  selectedStep: null, // step within the shown group, not an absolute line
  pitch: 48, // C-4
  volume: '80',
  instrument: 0,
  pan: '40', // centre; 00 left .. 80 right
  delay: '00', // 00..FF, fraction of a line
  effectNum: '04',
  effectValue: '44',
  param: 'pitch', // 'pitch' | 'volume' | 'instrument' | 'pan' | 'delay' | 'effect'
  playingStep: -1,
  songSig: '',
};

function app() { return state.app; }
function song() { return state.app && state.app.song; }

function patternTrack() {
  const s = song();
  if (!s) return null;
  const pat = s.patterns[state.patIdx];
  if (!pat) return null;
  return pat.tracks[state.trackIdx] || null;
}

function patternLength() {
  const s = song();
  const pat = s ? s.patterns[state.patIdx] : null;
  return pat ? pat.numberOfLines : 0;
}

function groupCount() {
  return Math.max(1, Math.ceil(patternLength() / STEPS));
}

function clampGroup() {
  const n = groupCount();
  if (state.group >= n) state.group = n - 1;
  if (state.group < 0) state.group = 0;
}

function groupStart() { return state.group * STEPS; }

// absolute line a grid step maps to in the shown group
function lineForStep(step) { return groupStart() + step; }

function groupLabel() {
  const len = patternLength();
  if (!len) return '–/–';
  const start = groupStart();
  const end = Math.min(start + STEPS - 1, len - 1);
  return `${state.group + 1}/${groupCount()} · lines ${String(start).padStart(2, '0')}-${String(end).padStart(2, '0')}`;
}

function stepColumn(step) {
  const pt = patternTrack();
  if (!pt) return null;
  const line = pt.lines[lineForStep(step)];
  return line && line.noteColumns ? line.noteColumns[0] || null : null;
}

function ensureColumn(step) {
  const pt = patternTrack();
  if (!pt) return null;
  const line = pt.getOrCreateLine(lineForStep(step));
  if (!line.noteColumns[0]) line.noteColumns[0] = new NoteColumn();
  return line.noteColumns[0];
}

function stepEffect(step) {
  const pt = patternTrack();
  if (!pt) return null;
  const line = pt.lines[lineForStep(step)];
  return line && line.effectColumns ? line.effectColumns[0] || null : null;
}

function effectIsEmpty(ec) {
  return !ec || ((ec.number === '00' || ec.number === '..' || !ec.number) &&
    (ec.value === '00' || ec.value === '..' || !ec.value));
}

function ensureEffect(step) {
  const pt = patternTrack();
  if (!pt) return null;
  const line = pt.getOrCreateLine(lineForStep(step));
  if (!line.effectColumns[0]) line.effectColumns[0] = new EffectColumn('00', '00');
  // make sure the pattern editor actually shows the effect column
  const s = song();
  const track = s ? s.tracks[state.trackIdx] : null;
  if (track && !(track.visibleEffectColumns >= 1)) track.visibleEffectColumns = 1;
  return line.effectColumns[0];
}

// respect the FX 4-digit / 2-digit display setting for the value
function fxDisplay(num, value) {
  const digits = app() && app().fxDigitsMode === 2 ? 2 : 4;
  return `${num}${String(value || '00').padStart(digits, '0').slice(-digits)}`;
}

function hex2(n) {
  return String(n.toString(16).toUpperCase()).padStart(2, '0');
}

function el(id) { return document.getElementById(id); }

// the instrument a track lane "belongs to": most-used among notes in
// this track in the current pattern, ties to the latest line.
// falls back to the current instrument for an empty lane.
function laneInstrument() {
  const pt = patternTrack();
  const counts = new Map(); // inst -> {count, lastLine}
  if (pt && pt.lines) {
    for (const [lineIdx, line] of Object.entries(pt.lines)) {
      const col = line && line.noteColumns ? line.noteColumns[0] : null;
      if (!col || !col.note || col.note === '---') continue;
      const inst = parseInt(col.instrument, 16);
      if (Number.isNaN(inst)) continue;
      const prev = counts.get(inst) || { count: 0, lastLine: -1 };
      counts.set(inst, { count: prev.count + 1, lastLine: Math.max(prev.lastLine, Number(lineIdx)) });
    }
  }
  let best = null;
  for (const [inst, info] of counts) {
    if (!best || info.count > best.info.count ||
        (info.count === best.info.count && info.lastLine > best.info.lastLine)) {
      best = { inst, info };
    }
  }
  const s = song();
  if (best && s && best.inst < s.instruments.length) return best.inst;
  return app() ? (app().currentInstrumentIdx || 0) : 0;
}

// scope to the pattern-editor cursor at open time. a cursor on a
// non-sequencer track (master/group/send) keeps the previous nano
// track, since the grid only edits sequencer lanes; pattern and
// group still follow the cursor. selection clears: the cursor step
// is not pre-selected, so a first tap can never remove its note.
function scopeToCursor() {
  const a = app(); const s = song();
  if (!a || !s) return;
  const cursor = a.cursor || {};
  const track = s.tracks[cursor.trackIdx];
  if (track && track.type === 'SequencerTrack') state.trackIdx = cursor.trackIdx;
  if (Number.isInteger(a.currentPatIdx) && s.patterns[a.currentPatIdx]) {
    state.patIdx = a.currentPatIdx;
  }
  state.group = Math.floor(Math.max(0, cursor.lineIdx || 0) / STEPS);
  clampGroup();
  state.selectedStep = null;
  state.instrument = laneInstrument();
}

function refreshPickers() {
  const s = song();
  const trackSel = el('nano-track');
  const patSel = el('nano-pattern');
  if (!s || !trackSel || !patSel) return;
  const sig = `${s.tracks.length}/${s.patterns.length}`;
  if (sig === state.songSig) {
    // pickers already built; still sync them to the scoped state
    trackSel.value = String(state.trackIdx);
    patSel.value = String(state.patIdx);
    return;
  }
  state.songSig = sig;
  const seqTracks = s.tracks
    .map((t, i) => ({ t, i }))
    .filter(({ t }) => t.type === 'SequencerTrack');
  trackSel.textContent = '';
  for (const { t, i } of seqTracks) {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `${String(i + 1).padStart(2, '0')} ${t.name}`;
    trackSel.appendChild(opt);
  }
  patSel.textContent = '';
  s.patterns.forEach((p, i) => {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `Pat ${String(i).padStart(2, '0')} (${p.numberOfLines} lines)`;
    patSel.appendChild(opt);
  });
  if (state.trackIdx >= s.tracks.length) state.trackIdx = 0;
  if (state.patIdx >= s.patterns.length) state.patIdx = 0;
  trackSel.value = String(state.trackIdx);
  patSel.value = String(state.patIdx);
}

function updateGroupUI() {
  const prev = el('nano-group-prev');
  const next = el('nano-group-next');
  const label = el('nano-group-label');
  const n = groupCount();
  if (label) label.textContent = groupLabel();
  // stop at the ends: disabled, never wrapping
  if (prev) prev.disabled = !song() || state.group <= 0;
  if (next) next.disabled = !song() || state.group >= n - 1;
}

function renderGrid() {
  const grid = el('nano-grid');
  const chanLabel = el('nano-chan-label');
  const paramLabel = el('nano-param-label');
  if (!grid) return;
  clampGroup();
  const s = song();
  const pat = s ? s.patterns[state.patIdx] : null;
  const track = s ? s.tracks[state.trackIdx] : null;
  if (chanLabel) {
    chanLabel.textContent = track
      ? `CH ${String(state.trackIdx + 1).padStart(2, '0')} ${track.name}`.slice(0, 24)
      : 'CH --';
  }
  if (paramLabel) paramLabel.textContent = state.param.toUpperCase();
  grid.textContent = '';
  for (let i = 0; i < STEPS; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nano-step';
    btn.dataset.step = String(i);
    const col = stepColumn(i);
    const filled = !!(col && col.note && col.note !== '---');
    const beyond = !pat || lineForStep(i) >= pat.numberOfLines;
    if (filled) {
      btn.classList.add('filled');
      const note = document.createElement('span');
      note.className = 'nano-note';
      note.textContent = col.note;
      const vol = document.createElement('span');
      vol.className = 'nano-vol';
      vol.textContent = state.param === 'instrument'
        ? `I${col.instrument && col.instrument !== '..' ? col.instrument : '--'}`
        : state.param === 'pan'
          ? `P${col.panning && col.panning !== '..' ? col.panning : '--'}`
          : state.param === 'delay'
            ? `D${col.delay && col.delay !== '..' ? col.delay : '--'}`
            : state.param === 'effect'
              ? (effectIsEmpty(stepEffect(i)) ? '--'
                : fxDisplay(stepEffect(i).number, stepEffect(i).value))
              : (col.volume && col.volume !== '..' ? col.volume : '--');
      btn.append(note, vol);
    } else {
      // empty squares show their absolute line number, so the group
      // you are looking at is obvious (16-31 in group 2, not 00-15).
      // a pan/delay value with no note still shows, in its mode.
      const ec = stepEffect(i);
      const paramVal = col && state.param === 'pan' && col.panning && col.panning !== '..'
        ? `P${col.panning}`
        : col && state.param === 'delay' && col.delay && col.delay !== '..'
          ? `D${col.delay}`
          : state.param === 'effect' && !effectIsEmpty(ec)
            ? fxDisplay(ec.number, ec.value) : null;
      if (paramVal) {
        btn.classList.add('has-param');
        const line = document.createElement('span');
        line.className = 'nano-note';
        line.textContent = String(lineForStep(i)).padStart(2, '0');
        const val = document.createElement('span');
        val.className = 'nano-vol';
        val.textContent = paramVal;
        btn.append(line, val);
      } else {
        btn.textContent = String(lineForStep(i)).padStart(2, '0');
      }
    }
    if (i === state.selectedStep) btn.classList.add('selected');
    if (i === state.playingStep) btn.classList.add('playing');
    btn.disabled = beyond || !s;
    btn.addEventListener('pointerdown', (e) => onStepPointerDown(e, i, btn));
    btn.addEventListener('pointermove', (e) => onStepPointerMove(e, i, btn));
    btn.addEventListener('pointerup', (e) => onStepPointerUp(e, i, btn));
    btn.addEventListener('pointercancel', (e) => onStepPointerUp(e, i, btn));
    btn.addEventListener('click', () => onStepClick(i));
    grid.appendChild(btn);
  }
  updateGroupUI();
  updateEditDisplays();
}

function updateEditDisplays() {
  const pitchVal = el('nano-pitch-val');
  const volVal = el('nano-vol-val');
  const instVal = el('nano-inst-val');
  const panVal = el('nano-pan-val');
  const delayVal = el('nano-delay-val');
  const fxVal = el('nano-fx-val');
  const fxSel = el('nano-effect');
  if (pitchVal) pitchVal.textContent = midiNoteToString(state.pitch);
  if (volVal) volVal.textContent = state.volume;
  if (instVal) instVal.textContent = hex2(state.instrument);
  if (panVal) panVal.textContent = state.pan;
  if (delayVal) delayVal.textContent = state.delay;
  if (fxVal) fxVal.textContent = fxDisplay(state.effectNum, state.effectValue);
  if (fxSel && fxSel.value !== state.effectNum) fxSel.value = state.effectNum;
  // only the active mode's +/- row shows, so the panel stays
  // usable at phone width as modes are added
  document.querySelectorAll('.nano-edit-row[data-param]').forEach((row) => {
    row.style.display = row.dataset.param === state.param ? 'flex' : 'none';
  });
}

function afterEdit() {
  const a = app();
  if (!a) return;
  a.renderPattern();
  if (typeof a.triggerAutosave === 'function') a.triggerAutosave();
  renderGrid();
}

// pan/delay tap: select + toggle just that column value. the note
// on the line is never placed or removed in these modes.
function onStepTapPanDelay(step) {
  const field = state.param; // 'pan' -> panning, 'delay' -> delay
  const key = field === 'pan' ? 'panning' : 'delay';
  const col = ensureColumn(step);
  if (!col) return;
  const has = col[key] && col[key] !== '..';
  if (state.selectedStep === step && has) {
    col[key] = '..';
    state.selectedStep = null;
    afterEdit();
    return;
  }
  state.selectedStep = step;
  if (has) {
    state[field] = col[key].toUpperCase();
    renderGrid();
  } else {
    col[key] = state[field];
    afterEdit();
  }
}

// effect tap: place / replace / clear the first effect column.
// the note on the line is never touched.
function onStepTapEffect(step) {
  const ec = ensureEffect(step);
  if (!ec) return;
  if (!effectIsEmpty(ec) && canonicalEffect(ec.number) === state.effectNum) {
    ec.number = '00';
    ec.value = '00';
    state.selectedStep = null;
    afterEdit();
    return;
  }
  ec.number = state.effectNum;
  ec.value = state.effectValue;
  state.selectedStep = step;
  afterEdit();
}

function onStepTap(step) {
  if (state.param === 'effect') {
    onStepTapEffect(step);
    return;
  }
  if (state.param === 'pan' || state.param === 'delay') {
    onStepTapPanDelay(step);
    return;
  }
  const col = stepColumn(step);
  const filled = !!(col && col.note && col.note !== '---');
  if (filled) {
    if (state.selectedStep === step) {
      // second tap on the selected filled step removes it
      col.note = '---';
      col.instrument = '..';
      col.volume = '..';
      col.panning = '..';
      col.delay = '..';
      state.selectedStep = null;
      afterEdit();
    } else {
      // first tap selects it and loads its pitch / volume
      state.selectedStep = step;
      const midi = stringToMidiNote(col.note);
      if (midi >= 0 && midi <= 119) state.pitch = midi;
      if (col.volume && col.volume !== '..') state.volume = col.volume.toUpperCase();
      const inst = parseInt(col.instrument, 16);
      if (!Number.isNaN(inst)) state.instrument = inst;
      if (col.panning && col.panning !== '..') state.pan = col.panning.toUpperCase();
      if (col.delay && col.delay !== '..') state.delay = col.delay.toUpperCase();
      renderGrid();
    }
    return;
  }
  // empty step: place a note at the current pitch / volume
  const nc = ensureColumn(step);
  if (!nc) return;
  nc.note = midiNoteToString(state.pitch);
  state.instrument = laneInstrument();
  nc.instrument = hex2(state.instrument);
  nc.volume = state.volume;
  nc.panning = '..';
  nc.delay = '..';
  state.selectedStep = step;
  afterEdit();
}

function adjustPitch(delta) {
  state.pitch = Math.max(0, Math.min(119, state.pitch + delta));
  const col = state.selectedStep !== null ? stepColumn(state.selectedStep) : null;
  if (col && col.note && col.note !== '---') {
    col.note = midiNoteToString(state.pitch);
    afterEdit();
  } else {
    updateEditDisplays();
  }
}

function adjustVolume(delta) {
  const v = Math.max(0, Math.min(0x80, parseInt(state.volume, 16) + delta));
  state.volume = hex2(v);
  const col = state.selectedStep !== null ? stepColumn(state.selectedStep) : null;
  if (col && col.note && col.note !== '---') {
    col.volume = state.volume;
    afterEdit();
  } else {
    updateEditDisplays();
  }
}


function maxInstrument() {
  const s = song();
  return s && s.instruments.length ? s.instruments.length - 1 : 0;
}

function adjustInstrument(delta) {
  state.instrument = Math.max(0, Math.min(maxInstrument(), state.instrument + delta));
  if (app()) app().currentInstrumentIdx = state.instrument;
  const col = state.selectedStep !== null ? stepColumn(state.selectedStep) : null;
  if (col && col.note && col.note !== '---') {
    col.instrument = hex2(state.instrument);
    afterEdit();
  } else {
    updateEditDisplays();
  }
}

function adjustPan(delta) {
  const v = Math.max(0, Math.min(0x80, parseInt(state.pan, 16) + delta));
  state.pan = hex2(v);
  const col = state.selectedStep !== null ? stepColumn(state.selectedStep) : null;
  if (col) { col.panning = state.pan; afterEdit(); } else updateEditDisplays();
}

function adjustDelay(delta) {
  const v = Math.max(0, Math.min(0xFF, parseInt(state.delay, 16) + delta));
  state.delay = hex2(v);
  const col = state.selectedStep !== null ? stepColumn(state.selectedStep) : null;
  if (col) { col.delay = state.delay; afterEdit(); } else updateEditDisplays();
}

function adjustEffectValue(delta) {
  const v = Math.max(0, Math.min(0xFF, parseInt(state.effectValue, 16) + delta));
  state.effectValue = hex2(v);
  const ec = state.selectedStep !== null ? stepEffect(state.selectedStep) : null;
  if (ec && !effectIsEmpty(ec)) { ec.value = state.effectValue; afterEdit(); }
  else updateEditDisplays();
}

// ---- drag input: pointerdown records, move past 8px becomes a
// drag (tap semantics are suppressed for that gesture), up commits
// with one render + autosave. data is updated in place during the
// drag and the button label is patched directly — re-rendering the
// grid mid-drag would destroy the element holding pointer capture.
const DRAG_THRESHOLD_PX = 8;
let drag = null; // {step, startY, dragging, startPitch, startVolume, startInstrument, startPan, startDelay, startEffectValue}
let suppressClick = null; // {step, at} — the click after a drag

function paramDisplay(col, step) {
  if (state.param === 'effect') {
    const ec = stepEffect(step);
    return effectIsEmpty(ec) ? '--' : fxDisplay(ec.number, ec.value);
  }
  if (state.param === 'pitch') return col.note;
  if (state.param === 'volume') return col.volume;
  if (state.param === 'pan') return `P${col.panning}`;
  if (state.param === 'delay') return `D${col.delay}`;
  return `I${col.instrument}`;
}

function paintDragButton(btn, col, step) {
  const filled = !!(col.note && col.note !== '---');
  btn.classList.add('selected', 'dragging');
  btn.classList.toggle('filled', filled);
  btn.classList.toggle('has-param', !filled);
  btn.textContent = '';
  const note = document.createElement('span');
  note.className = 'nano-note';
  note.textContent = filled ? col.note : String(lineForStep(step)).padStart(2, '0');
  const val = document.createElement('span');
  val.className = 'nano-drag-val';
  val.textContent = paramDisplay(col, step);
  btn.append(note, val);
}

function onStepPointerDown(e, step, btn) {
  if (btn.disabled) return;
  drag = {
    step, startY: e.clientY || 0, dragging: false,
    startPitch: state.pitch, startVolume: parseInt(state.volume, 16) || 0,
    startInstrument: state.instrument,
    startPan: parseInt(state.pan, 16) || 0,
    startDelay: parseInt(state.delay, 16) || 0,
    startEffectValue: parseInt(state.effectValue, 16) || 0,
  };
  try { if (btn.setPointerCapture && e.pointerId !== undefined) btn.setPointerCapture(e.pointerId); } catch { /* jsdom */ }
}

function onStepPointerMove(e, step, btn) {
  if (!drag || drag.step !== step) return;
  const dy = drag.startY - (e.clientY || 0); // up is positive
  if (!drag.dragging) {
    if (Math.abs(dy) < DRAG_THRESHOLD_PX) return;
    drag.dragging = true;
    // select the step, loading its current values as the drag base;
    // an empty step gets a note placed first, then adjusted.
    let col = stepColumn(step);
    const filled = !!(col && col.note && col.note !== '---');
    state.selectedStep = step;
    if (state.param === 'effect') {
      // adjust the effect already there (syncing the picker to it),
      // or place the selected effect first; note untouched either way
      const ec = ensureEffect(step);
      if (!ec) { drag = null; return; }
      if (effectIsEmpty(ec)) {
        ec.number = state.effectNum;
        ec.value = state.effectValue;
      } else {
        const canon = canonicalEffect(ec.number);
        if (EFFECTS.some((e) => e.num === canon)) state.effectNum = canon;
        const v = parseInt(ec.value, 16);
        if (!Number.isNaN(v)) { drag.startEffectValue = v; state.effectValue = hex2(v); }
      }
    } else if (state.param === 'pan' || state.param === 'delay') {
      // set the column value without placing a note
      col = ensureColumn(step);
      if (!col) { drag = null; return; }
      const pan = parseInt(col.panning, 16);
      if (!Number.isNaN(pan)) drag.startPan = pan;
      const del = parseInt(col.delay, 16);
      if (!Number.isNaN(del)) drag.startDelay = del;
    } else if (filled) {
      const midi = stringToMidiNote(col.note);
      if (midi >= 0 && midi <= 119) drag.startPitch = midi;
      const vol = parseInt(col.volume, 16);
      if (!Number.isNaN(vol)) drag.startVolume = vol;
      const inst = parseInt(col.instrument, 16);
      if (!Number.isNaN(inst)) drag.startInstrument = inst;
    } else {
      col = ensureColumn(step);
      if (!col) { drag = null; return; }
      state.instrument = laneInstrument();
      drag.startInstrument = state.instrument;
      col.note = midiNoteToString(drag.startPitch);
      col.instrument = hex2(state.instrument);
      col.volume = hex2(drag.startVolume);
      col.panning = '..';
      col.delay = '..';
    }
  }
  if (e.preventDefault) e.preventDefault();
  // effect mode must not create a note column on an effect-only step
  const col = stepColumn(step) ||
    (state.param === 'effect' ? { note: '---' } : ensureColumn(step));
  if (!col) return;
  if (state.param === 'pitch') {
    const midi = Math.max(0, Math.min(119, drag.startPitch + Math.round(dy / 12)));
    col.note = midiNoteToString(midi);
    state.pitch = midi;
  } else if (state.param === 'volume') {
    const vol = Math.max(0, Math.min(0x80, drag.startVolume + Math.round(dy / 10) * 0x08));
    col.volume = hex2(vol);
    state.volume = col.volume;
  } else if (state.param === 'instrument') {
    const inst = Math.max(0, Math.min(maxInstrument(),
      drag.startInstrument + Math.round(dy / 16)));
    col.instrument = hex2(inst);
    state.instrument = inst;
    if (app()) app().currentInstrumentIdx = inst;
  } else if (state.param === 'pan') {
    const pan = Math.max(0, Math.min(0x80, drag.startPan + Math.round(dy / 10) * 0x08));
    col.panning = hex2(pan);
    state.pan = col.panning;
  } else if (state.param === 'delay') {
    const del = Math.max(0, Math.min(0xFF, drag.startDelay + Math.round(dy / 10) * 0x10));
    col.delay = hex2(del);
    state.delay = col.delay;
  } else if (state.param === 'effect') {
    const ec = ensureEffect(step);
    if (ec) {
      const v = Math.max(0, Math.min(0xFF,
        drag.startEffectValue + Math.round(dy / 10) * 0x04));
      ec.value = hex2(v);
      state.effectValue = ec.value;
    }
  }
  paintDragButton(btn, col, step);
  updateEditDisplays();
}

function onStepPointerUp(e, step, btn) {
  if (!drag || drag.step !== step) return;
  const wasDragging = drag.dragging;
  drag = null;
  if (wasDragging) {
    suppressClick = { step, at: Date.now() };
    btn.classList.remove('dragging');
    afterEdit(); // one render + autosave for the whole drag
  }
  // not dragging: fall through to the click event = tap semantics
}

function onStepClick(step) {
  if (suppressClick && suppressClick.step === step &&
      Date.now() - suppressClick.at < 500) {
    suppressClick = null;
    return; // that gesture was a drag, not a tap
  }
  onStepTap(step);
}

// api for the on-screen piano (js/piano.js): write a note onto the
// selected step. returns false when no step is selected, so the
// piano can stay audition-only instead of guessing a step.
function placeNoteOnSelected(midi) {
  if (state.selectedStep === null || !song()) return false;
  const nc = ensureColumn(state.selectedStep);
  if (!nc) return false;
  const hadNote = !!(nc.note && nc.note !== '---' && nc.instrument && nc.instrument !== '..');
  nc.note = midiNoteToString(midi);
  if (!hadNote) nc.instrument = hex2(laneInstrument());
  if (!nc.volume || nc.volume === '..') nc.volume = state.volume;
  nc.panning = nc.panning || '..';
  nc.delay = nc.delay || '..';
  state.pitch = midi;
  const inst = parseInt(nc.instrument, 16);
  if (!Number.isNaN(inst)) state.instrument = inst;
  afterEdit();
  return true;
}

function getNanoState() {
  return {
    trackIdx: state.trackIdx, patIdx: state.patIdx, group: state.group,
    selectedStep: state.selectedStep, param: state.param,
    pitch: state.pitch, volume: state.volume, instrument: state.instrument,
    pan: state.pan, delay: state.delay,
    effectNum: state.effectNum, effectValue: state.effectValue,
  };
}

function updatePlaying(lineIndex) {
  const a = app();
  let step = -1;
  if (a && a.audio && a.audio.isPlaying && song()) {
    const playingPat = song().getSequencePattern(a.audio.currentSeqIndex);
    // only highlight when the playing line is in the shown group;
    // the group never auto-follows playback
    if (playingPat === state.patIdx && lineIndex >= groupStart() && lineIndex < groupStart() + STEPS) {
      step = lineIndex - groupStart();
    }
  }
  if (step === state.playingStep) return;
  state.playingStep = step;
  document.querySelectorAll('.nano-step').forEach((btn) => {
    btn.classList.toggle('playing', Number(btn.dataset.step) === step);
  });
}

function setGroup(g) {
  clampGroup();
  state.group = Math.max(0, Math.min(groupCount() - 1, g));
  state.selectedStep = null; // selection is a step within the shown group
  renderGrid();
}

function wire(appInstance) {
  state.app = appInstance;
  state.patIdx = appInstance.currentPatIdx || 0;

  const tabNano = el('tab-nano');
  const panelNano = el('panel-nano');
  if (tabNano) {
    tabNano.addEventListener('click', () => appInstance.switchSidebarTab('nano'));
  }

  // teach the app's tab switcher about nano without editing app.js
  const origSwitch = appInstance.switchSidebarTab.bind(appInstance);
  appInstance.switchSidebarTab = (tab) => {
    const tabs = ['matrix', 'inst', 'sampler', 'mixer']; // files is in the drawer
    if (tab === 'nano') {
      appInstance.activeSidebarTab = 'nano';
      for (const t of tabs) {
        const tabEl = el(`tab-${t}`);
        const panelEl = el(`panel-${t}`);
        if (tabEl) tabEl.classList.remove('active');
        if (panelEl) panelEl.style.display = 'none';
      }
      if (tabNano) tabNano.classList.add('active');
      if (panelNano) panelNano.style.display = 'flex';
      scopeToCursor(); // every open re-scopes to the cursor lane
      refreshPickers();
      renderGrid();
      return;
    }
    origSwitch(tab);
    if (tabNano) tabNano.classList.remove('active');
    if (panelNano) panelNano.style.display = 'none';
  };

  // keep the grid in step with the song: every pattern re-render
  // (song load, edits, pattern switches) refreshes pickers + grid.
  const origRender = appInstance.renderPattern.bind(appInstance);
  appInstance.renderPattern = (...args) => {
    const out = origRender(...args);
    const sigBefore = state.songSig;
    refreshPickers();
    if (state.songSig !== sigBefore) {
      // a new song loaded: follow the main editor's pattern
      state.patIdx = appInstance.currentPatIdx || 0;
      state.group = 0;
      state.selectedStep = null;
    }
    renderGrid();
    return out;
  };

  // playing-step highlight, darker like the original.
  const origHighlight = appInstance.highlightPlayingLine.bind(appInstance);
  appInstance.highlightPlayingLine = (lineIndex) => {
    origHighlight(lineIndex);
    updatePlaying(lineIndex);
  };

  const trackSel = el('nano-track');
  const patSel = el('nano-pattern');
  const paramSel = el('nano-param');
  if (trackSel) {
    trackSel.addEventListener('change', () => {
      state.trackIdx = Number(trackSel.value);
      state.group = 0;
      state.selectedStep = null;
      renderGrid();
    });
  }
  if (patSel) {
    patSel.addEventListener('change', () => {
      state.patIdx = Number(patSel.value);
      state.group = 0;
      state.selectedStep = null;
      renderGrid();
    });
  }
  if (paramSel) {
    paramSel.addEventListener('change', () => {
      state.param = paramSel.value;
      renderGrid();
    });
  }
  const pd = el('nano-pitch-down');
  const pu = el('nano-pitch-up');
  const vd = el('nano-vol-down');
  const vu = el('nano-vol-up');
  if (pd) pd.addEventListener('click', () => adjustPitch(-1));
  if (pu) pu.addEventListener('click', () => adjustPitch(1));
  if (vd) vd.addEventListener('click', () => adjustVolume(-0x10));
  if (vu) vu.addEventListener('click', () => adjustVolume(0x10));
  const idown = el('nano-inst-down');
  const iup = el('nano-inst-up');
  if (idown) idown.addEventListener('click', () => adjustInstrument(-1));
  if (iup) iup.addEventListener('click', () => adjustInstrument(1));
  const pand = el('nano-pan-down');
  const panu = el('nano-pan-up');
  if (pand) pand.addEventListener('click', () => adjustPan(-0x08));
  if (panu) panu.addEventListener('click', () => adjustPan(0x08));
  const dd = el('nano-delay-down');
  const du = el('nano-delay-up');
  if (dd) dd.addEventListener('click', () => adjustDelay(-0x10));
  if (du) du.addEventListener('click', () => adjustDelay(0x10));
  const fxSel = el('nano-effect');
  if (fxSel) {
    fxSel.textContent = '';
    for (const fx of EFFECTS) {
      const opt = document.createElement('option');
      opt.value = fx.num;
      opt.textContent = `${fx.num} ${fx.name}`;
      fxSel.appendChild(opt);
    }
    fxSel.value = state.effectNum;
    fxSel.addEventListener('change', () => {
      state.effectNum = fxSel.value;
      const def = EFFECTS.find((e) => e.num === state.effectNum);
      if (def) state.effectValue = def.def;
      updateEditDisplays();
    });
  }
  const fxd = el('nano-fx-down');
  const fxu = el('nano-fx-up');
  if (fxd) fxd.addEventListener('click', () => adjustEffectValue(-1));
  if (fxu) fxu.addEventListener('click', () => adjustEffectValue(1));
  const gp = el('nano-group-prev');
  const gn = el('nano-group-next');
  if (gp) gp.addEventListener('click', () => setGroup(state.group - 1));
  if (gn) gn.addEventListener('click', () => setGroup(state.group + 1));

  refreshPickers();
  renderGrid();
}

function waitForApp(tries = 0) {
  if (window.trackerApp) {
    wire(window.trackerApp);
    return;
  }
  if (tries < 100) setTimeout(() => waitForApp(tries + 1), 100);
}

window.TrackistNano = { placeNoteOnSelected, getState: getNanoState, effects: EFFECTS };
waitForApp();

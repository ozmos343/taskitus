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
// integration: this module does not touch app.js. it waits for
// window.trackerApp, wraps switchSidebarTab / renderPattern /
// highlightPlayingLine, and owns the NANO tab + panel.

import { NoteColumn, midiNoteToString, stringToMidiNote } from './model.js';

const STEPS = 16;
const state = {
  app: null,
  trackIdx: 0,
  patIdx: 0,
  group: 0, // 16-line group within the pattern: 0 = lines 00-15, 1 = 16-31, ...
  selectedStep: null, // step within the shown group, not an absolute line
  pitch: 48, // C-4
  volume: '80',
  param: 'pitch',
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

function hex2(n) {
  return String(n.toString(16).toUpperCase()).padStart(2, '0');
}

function el(id) { return document.getElementById(id); }

function refreshPickers() {
  const s = song();
  const trackSel = el('nano-track');
  const patSel = el('nano-pattern');
  if (!s || !trackSel || !patSel) return;
  const sig = `${s.tracks.length}/${s.patterns.length}`;
  if (sig === state.songSig) return;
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
  if (paramLabel) paramLabel.textContent = state.param === 'pitch' ? 'PITCH' : 'VOLUME';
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
      vol.textContent = col.volume && col.volume !== '..' ? col.volume : '--';
      btn.append(note, vol);
    } else {
      // empty squares show their absolute line number, so the group
      // you are looking at is obvious (16-31 in group 2, not 00-15)
      btn.textContent = String(lineForStep(i)).padStart(2, '0');
    }
    if (i === state.selectedStep) btn.classList.add('selected');
    if (i === state.playingStep) btn.classList.add('playing');
    btn.disabled = beyond || !s;
    btn.addEventListener('click', () => onStepTap(i));
    grid.appendChild(btn);
  }
  updateGroupUI();
  updateEditDisplays();
}

function updateEditDisplays() {
  const pitchVal = el('nano-pitch-val');
  const volVal = el('nano-vol-val');
  if (pitchVal) pitchVal.textContent = midiNoteToString(state.pitch);
  if (volVal) volVal.textContent = state.volume;
}

function afterEdit() {
  const a = app();
  if (!a) return;
  a.renderPattern();
  if (typeof a.triggerAutosave === 'function') a.triggerAutosave();
  renderGrid();
}

function onStepTap(step) {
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
      renderGrid();
    }
    return;
  }
  // empty step: place a note at the current pitch / volume
  const nc = ensureColumn(step);
  if (!nc) return;
  nc.note = midiNoteToString(state.pitch);
  nc.instrument = hex2(app().currentInstrumentIdx || 0);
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


// api for the on-screen piano (js/piano.js): write a note onto the
// selected step. returns false when no step is selected, so the
// piano can stay audition-only instead of guessing a step.
function placeNoteOnSelected(midi) {
  if (state.selectedStep === null || !song()) return false;
  const nc = ensureColumn(state.selectedStep);
  if (!nc) return false;
  nc.note = midiNoteToString(midi);
  nc.instrument = hex2(app().currentInstrumentIdx || 0);
  if (!nc.volume || nc.volume === '..') nc.volume = state.volume;
  nc.panning = nc.panning || '..';
  nc.delay = nc.delay || '..';
  state.pitch = midi;
  afterEdit();
  return true;
}

function getNanoState() {
  return {
    trackIdx: state.trackIdx, patIdx: state.patIdx, group: state.group,
    selectedStep: state.selectedStep, param: state.param,
    pitch: state.pitch, volume: state.volume,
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

window.TrackistNano = { placeNoteOnSelected, getState: getNanoState };
waitForApp();

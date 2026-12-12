// trackist player mode — still Trackist, without editing
// (oz, Dec 11 2026).
//
// one app, two modes. /player deep-links player mode (vercel
// rewrite to this same index; pre-paint script in index.html sets
// data-mode before css), ?mode=player works too, root defaults to
// tracker. the toggle switches without reload or interrupting
// playback: loaded song, position, theme/palette/font all carry
// over; url updates via history API. mute/solo is session state
// in the audio engine, persists across the toggle, resets on
// song load, never writes into the song/autosave.
//
// player surfaces: explorer as a main surface (the drawer's
// panel-files node is moved into the player slot, same wiring),
// song info as liner notes, a reserved visualizer band drawing
// the real master waveform (analyser tap in js/audio.js), a
// per-channel mixer (amplitude meters + rolling level history
// from per-track analyser taps, mute/solo live — module files
// are inherently multitrack), and the read-only pattern shrunk
// by css so more lines/channels fit. no nano, piano, field
// sheet, record, new or save in player mode; load local stays.
// transport moves to the pinned bottom bar; theme + mode toggle
// stay pinned in the header.
//
// rendering pauses when the tab is hidden or playback is stopped
// (one idle frame is drawn, then a slow poll notices play).
//
// permanent song urls + shuffle/repeat (oz, Dec 11 2026):
// every library/demo song has a stable id (chiptunes.json ids,
// demo-xrns) that links directly to it in BOTH modes:
//   player:  /player?song=xm-138   (dead feelings)
//   editor:  /?song=xm-138
// pretty inbound paths /player/xm-138 and /tracker/xm-138 are
// parsed here and rewritten in vercel.json, but canonical/share
// urls use the query form: the /player rewrite 404'd live with
// rootDirectory=dist (static player.html is what serves /player),
// so query links are the form guaranteed to work on static
// hosting. ?song=, #xm-138 and #song=xm-138 also resolve.
// RESERVED id namespace for future server-side project storage
// (projects stored beyond IndexedDB/local, e.g. EC2): p-<id> and
// proj-<id> will resolve through the same urls; no backend yet,
// unknown ids (incl. reserved ones) fail gracefully below.
// local/user/new songs have no permanent url and say so.
//
// shuffle/repeat semantics (player transport; repeat replaces
// the tracker LOOP control in player mode, repeat-one is exactly
// LOOP: SONG; tracker loop mode is restored on toggle back):
//   context = explorer filter pill (+ search narrowing):
//     DEMO = six demos, ALL = library + demo.xrns, format pill =
//     that format, USER = device-local user files.
//   repeat off: play through context in order, stop at the end.
//   repeat all: advance through context, wrap forever.
//   repeat one: loop the current song (manual next still moves).
//   shuffle: next is random from context, never the current song
//     when alternatives exist; with repeat off each context song
//     plays once before stopping, with repeat all it is endless.
//   manual next/prev wrap; prev first walks play history.
// prefs persist in localStorage; mediaSession next/previous use
// the queue in player mode, sequence jumps in tracker mode.

function el(id) { return document.getElementById(id); }
function app() { return window.trackerApp || null; }
export function mode() {
  return document.documentElement.dataset.mode === 'player' ? 'player' : 'tracker';
}

let rafId = null;
let pollId = null;
let channelHistory = []; // per song-track index: rolling rms levels
let lastSongRef = null;
let lastTrackCount = -1;
const HISTORY_LEN = 48;
const waveBuf = new Float32Array(1024);

function sequencerTracks(a) {
  if (!a || !a.song) return [];
  const out = [];
  a.song.tracks.forEach((t, i) => {
    if (t.type === 'SequencerTrack') out.push({ track: t, index: i });
  });
  return out.length ? out : a.song.tracks.map((t, i) => ({ track: t, index: i }));
}

function updateSongInfo() {
  const a = app();
  const title = el('player-song-title');
  if (!title) return;
  if (!a || !a.song) {
    title.textContent = 'no song loaded';
    el('player-song-meta').textContent = '';
    el('player-song-instruments').textContent = '';
    el('player-song-message').hidden = true;
    return;
  }
  const g = a.song.global || {};
  const item = a.selectedVfsItem || null;
  title.textContent = `${g.songName || 'Untitled'} — ${g.artist || 'Unknown'}`;
  const fmt = (item && item.format) ||
    (item && item.name && item.name.includes('.')
      ? item.name.split('.').pop() : 'xrns');
  const chans = sequencerTracks(a).length;
  el('player-song-meta').textContent =
    `${String(fmt).toUpperCase()} · ${chans} channels · ` +
    `${a.song.patterns.length} patterns · ${a.song.instruments.length} instruments · ` +
    `${Math.round(g.bpm || 0)} BPM`;
  const msg = el('player-song-message');
  const text = item && item.message ? String(item.message).trim() : '';
  msg.hidden = !text;
  msg.textContent = text;
  const names = a.song.instruments
    .map((inst, i) => `${String(i).padStart(2, '0')} ${inst.name || ''}`.trim())
    .filter((s) => s.length > 3);
  // one instrument per line: the liner-notes region scrolls, so
  // the list reads as a list instead of a clipped single line
  el('player-song-instruments').textContent = names.join('\n');
}

function buildMixer() {
  const a = app();
  const wrap = el('player-mixer');
  if (!wrap) return;
  wrap.innerHTML = '';
  channelHistory = [];
  if (!a || !a.song) return;
  for (const { track, index } of sequencerTracks(a)) {
    channelHistory[index] = new Array(HISTORY_LEN).fill(0);
    const strip = document.createElement('div');
    strip.className = 'player-chan';
    strip.dataset.trackIndex = String(index);

    const label = document.createElement('div');
    label.className = 'player-chan-label';
    label.textContent = `${String(index + 1).padStart(2, '0')} ${track.name || ''}`;
    label.title = track.name || '';

    const canvas = document.createElement('canvas');
    canvas.className = 'player-chan-wave';
    canvas.width = 96; canvas.height = 28;
    canvas.setAttribute('aria-hidden', 'true');

    const meter = document.createElement('div');
    meter.className = 'player-chan-meter';
    const fill = document.createElement('div');
    fill.className = 'player-chan-meter-fill';
    meter.appendChild(fill);

    const btns = document.createElement('div');
    btns.className = 'player-chan-btns';
    const btnMute = document.createElement('button');
    btnMute.type = 'button';
    btnMute.className = 'player-chan-btn player-mute-btn';
    btnMute.textContent = 'M';
    btnMute.title = `Mute channel ${index + 1}`;
    btnMute.setAttribute('aria-pressed', String(a.audio.mutedTracks.has(index)));
    btnMute.classList.toggle('active', a.audio.mutedTracks.has(index));
    btnMute.addEventListener('click', () => {
      const on = !a.audio.mutedTracks.has(index);
      a.audio.setTrackMuted(index, on);
      btnMute.classList.toggle('active', on);
      btnMute.setAttribute('aria-pressed', String(on));
      strip.classList.toggle('muted', on);
    });
    const btnSolo = document.createElement('button');
    btnSolo.type = 'button';
    btnSolo.className = 'player-chan-btn player-solo-btn';
    btnSolo.textContent = 'S';
    btnSolo.title = `Solo channel ${index + 1}`;
    btnSolo.setAttribute('aria-pressed', String(a.audio.soloTracks.has(index)));
    btnSolo.classList.toggle('active', a.audio.soloTracks.has(index));
    btnSolo.addEventListener('click', () => {
      const on = !a.audio.soloTracks.has(index);
      a.audio.setTrackSolo(index, on);
      btnSolo.classList.toggle('active', on);
      btnSolo.setAttribute('aria-pressed', String(on));
      strip.classList.toggle('soloed', on);
    });
    strip.classList.toggle('muted', a.audio.mutedTracks.has(index));
    strip.classList.toggle('soloed', a.audio.soloTracks.has(index));
    btns.appendChild(btnMute);
    btns.appendChild(btnSolo);

    strip.appendChild(label);
    strip.appendChild(canvas);
    strip.appendChild(meter);
    strip.appendChild(btns);
    wrap.appendChild(strip);
  }
  lastSongRef = a.song;
  lastTrackCount = a.song.tracks.length;
}

// mixer scroll direction (oz, Dec 11): since the mixer bars
// live in the bottom band now, strips may either stay one
// sideways-scrolling row (horizontal, the default) or wrap
// into rows and scroll vertically -- either way constrained
// to the footer band, never spilling down the page. the
// choice persists; css keys off data-player-mixer-scroll.
// ONE toggle button cycles SIDE/WRAP (oz, Dec 11), label
// shows the current mode, and it lives in the compact fields
// row -- never in the visualizer row, which is full width.
const MIXER_SCROLL_KEY = 'trackistPlayerMixerScroll';
let mixerScroll = 'horizontal';
try {
  if (localStorage.getItem(MIXER_SCROLL_KEY) === 'vertical') {
    mixerScroll = 'vertical';
  }
} catch (e) {}
function applyMixerScroll() {
  document.documentElement.dataset.playerMixerScroll = mixerScroll;
  const btn = el('btn-mixer-scroll-toggle');
  if (!btn) return;
  const wrap = mixerScroll === 'vertical';
  btn.textContent = wrap ? '↕ WRAP' : '↔ SIDE';
  btn.setAttribute('aria-pressed', String(wrap));
  btn.classList.toggle('active', wrap);
  btn.title = wrap
    ? 'Mixer scroll: strips wrap, scrolls down inside the footer (WRAP) — tap for one sideways row'
    : 'Mixer scroll: one row sideways (SIDE) — tap for wrap + vertical scroll';
}
function toggleMixerScroll() {
  setMixerScroll(mixerScroll === 'vertical' ? 'horizontal' : 'vertical');
}
function setMixerScroll(dir) {
  if (dir !== 'horizontal' && dir !== 'vertical') return;
  mixerScroll = dir;
  try { localStorage.setItem(MIXER_SCROLL_KEY, dir); } catch (e) {}
  applyMixerScroll();
  const wrap = el('player-mixer');
  if (wrap) { wrap.scrollLeft = 0; wrap.scrollTop = 0; }
}

// AUTO is the intelligent automatic display (oz, Dec 11):
// adaptive field fit + empty track hiding + per-column
// empty hiding + PER-TRACK field gating, all recomputed per
// pattern: a field displays on a track only if that track
// actually uses it somewhere in the pattern (FX all zero on
// a track = no FX shown for that track, however much FX the
// neighbouring tracks carry). manual field toggles override
// field ELIGIBILITY only; per-track content gating stays
// sane under manual too (a field switched on shows only on
// tracks that use it) unless EMPTY is on, which shows every
// track, column and eligible field. AUTO returns to
// intelligent automatic.
//
// empty tracks + columns hidden in player (oz, Dec 11): a sequencer
// track with no notes/effects/values in any line of the
// CURRENT pattern is hidden from the player pattern, so the
// display budget goes to tracks that are actually playing.
// recomputed on pattern change / playback advance / pattern
// re-render; adaptive field fit budgets by visible count.
// per-column too: each note column and effect column is
// evaluated across every line of the current pattern -- a
// column with no content anywhere in the pattern for that
// track is hidden (headers too), a column with content
// anywhere is shown. demo.xrns is the poster child: one
// track, 12 note columns, most of them --- forever, FX
// 00 0000 on the last -- all of that leaves the display.
// SHOW EMPTY toggle (persisted, default hide) brings tracks
// and columns back. mixer strips follow the same toggle for coherence --
// hidden, not removed, so mute/solo state is preserved; a
// strip with mute/solo active stays visible so its state is
// always reachable. an all-empty pattern shows everything
// (hiding all tracks would leave a blank player). editor
// unchanged: classes only bite under data-mode="player".
const SHOW_EMPTY_KEY = 'trackistPlayerShowEmpty';
let showEmptyTracks = false;
try {
  showEmptyTracks = localStorage.getItem(SHOW_EMPTY_KEY) === 'true';
} catch (e) {}
let lastEmptyPatIdx = -1;
let lastEmptySongRef = null;

function noteColumnEmpty(nc) {
  if (!nc) return true;
  const blank = (v, empties) => !v || empties.includes(String(v).trim());
  return blank(nc.note, ['---', '..']) &&
    blank(nc.instrument, ['..']) && blank(nc.volume, ['..']) &&
    blank(nc.panning, ['..']) && blank(nc.delay, ['..']);
}
function effectColumnEmpty(ec) {
  if (!ec) return true;
  const blank = (v) => !v || /^[.0]+$/.test(String(v).trim());
  return blank(ec.number) && blank(ec.value);
}
// pure: which sequencer tracks are empty in one pattern
export function computeEmptyTracks(song, patIdx) {
  const empty = [], visible = [];
  if (!song || !song.patterns || !song.tracks) return { empty, visible };
  const pat = song.patterns[patIdx];
  song.tracks.forEach((track, i) => {
    if (track.type && track.type !== 'SequencerTrack') return;
    const pTrack = pat && pat.tracks ? pat.tracks[i] : null;
    // model stores lines keyed by lineIndex (sparse object),
    // not an array; plain-object fixtures may use either
    const rawLines = (pTrack && pTrack.lines) || [];
    const lines = Array.isArray(rawLines)
      ? rawLines : Object.values(rawLines);
    const isEmpty = lines.every((line) => !line ||
      (line.noteColumns || []).every(noteColumnEmpty) &&
      (line.effectColumns || []).every(effectColumnEmpty));
    (isEmpty ? empty : visible).push(i);
  });
  return { empty, visible };
}
// pure: which columns of each sequencer track are empty in
// one pattern. a column is content if ANY line carries a
// non-blank value in it; fx 00/0000 everywhere is empty.
export function computeEmptyColumns(song, patIdx) {
  const tracks = {};
  let emptyColumns = 0, visibleColumns = 0;
  if (!song || !song.patterns || !song.tracks) {
    return { tracks, emptyColumns, visibleColumns };
  }
  const pat = song.patterns[patIdx];
  song.tracks.forEach((track, i) => {
    if (track.type && track.type !== 'SequencerTrack') return;
    const pTrack = pat && pat.tracks ? pat.tracks[i] : null;
    const rawLines = (pTrack && pTrack.lines) || [];
    const lines = (Array.isArray(rawLines)
      ? rawLines : Object.values(rawLines)).filter(Boolean);
    const colCount = (declared, key) => Math.max(declared || 0,
      lines.reduce((m, l) => Math.max(m, (l[key] || []).length), 0), 1);
    const noteCount = colCount(track.visibleNoteColumns, 'noteColumns');
    const fxCount = colCount(track.visibleEffectColumns, 'effectColumns');
    const note = [], fx = [];
    for (let c = 0; c < noteCount; c++) {
      note.push(lines.every((l) =>
        noteColumnEmpty((l.noteColumns || [])[c])));
    }
    for (let c = 0; c < fxCount; c++) {
      fx.push(lines.every((l) =>
        effectColumnEmpty((l.effectColumns || [])[c])));
    }
    const visibleNote = note.flatMap((e, c) => e ? [] : [c]);
    const visibleFx = fx.flatMap((e, c) => e ? [] : [c]);
    emptyColumns += (noteCount - visibleNote.length) +
      (fxCount - visibleFx.length);
    visibleColumns += visibleNote.length + visibleFx.length;
    tracks[i] = { note, fx, visibleNote, visibleFx, noteCount, fxCount };
  });
  return { tracks, emptyColumns, visibleColumns };
}
// per-track field content (oz, Dec 11, watching dead
// feelings): which fields does THIS track use anywhere in
// the current pattern? meaningful = a value that does
// something: instrument/volume/pan set at all (00 counts --
// instrument 0, volume cut, hard-left pan are real values),
// delay nonzero (00 = no delay), effect number or value
// nonzero in any effect column (00/0000 throughout = the
// track does not use FX, display nothing for it).
function fieldSet(v) {
  return !!v && !['..', '---'].includes(String(v).trim());
}
function fieldNonzero(v) {
  return !!v && !/^[.0]+$/.test(String(v).trim());
}
// pure: { tracks: { i: {inst,vol,pan,del,fx} } }
export function computeTrackFields(song, patIdx) {
  const tracks = {};
  if (!song || !song.patterns || !song.tracks) return { tracks };
  const pat = song.patterns[patIdx];
  song.tracks.forEach((track, i) => {
    if (track.type && track.type !== 'SequencerTrack') return;
    const pTrack = pat && pat.tracks ? pat.tracks[i] : null;
    const rawLines = (pTrack && pTrack.lines) || [];
    const lines = (Array.isArray(rawLines)
      ? rawLines : Object.values(rawLines)).filter(Boolean);
    const content = { inst: false, vol: false, pan: false,
      del: false, fx: false };
    for (const line of lines) {
      for (const nc of line.noteColumns || []) {
        if (!nc) continue;
        if (fieldSet(nc.instrument)) content.inst = true;
        if (fieldSet(nc.volume)) content.vol = true;
        if (fieldSet(nc.panning)) content.pan = true;
        if (fieldNonzero(nc.delay)) content.del = true;
      }
      for (const ec of line.effectColumns || []) {
        if (ec && (fieldNonzero(ec.number) ||
            fieldNonzero(ec.value))) content.fx = true;
      }
    }
    tracks[i] = content;
  });
  return { tracks };
}
let lastTrackFieldContent = {};
let lastShownTrackFields = {};
// effective columns to display per track: EMPTY on = all;
// otherwise content columns only, with a first-note-column
// fallback so an all-empty track/pattern never renders blank
let lastColumnDisplay = {};
function computeColumnDisplay(song, patIdx) {
  const { tracks, emptyColumns, visibleColumns } =
    computeEmptyColumns(song, patIdx);
  const display = {};
  for (const [i, t] of Object.entries(tracks)) {
    if (showEmptyTracks) {
      display[i] = {
        note: Array.from({ length: t.noteCount }, (_, c) => c),
        fx: Array.from({ length: t.fxCount }, (_, c) => c),
        noteCount: t.noteCount, fxCount: t.fxCount };
    } else if (t.visibleNote.length || t.visibleFx.length) {
      display[i] = { note: t.visibleNote, fx: t.visibleFx,
        noteCount: t.noteCount, fxCount: t.fxCount };
    } else {
      display[i] = { note: [0], fx: [],
        noteCount: t.noteCount, fxCount: t.fxCount };
    }
  }
  return { display, emptyColumns, visibleColumns };
}
function visibleTrackIndices() {
  const a = app();
  if (!a || !a.song) return null;
  const { empty, visible } = computeEmptyTracks(a.song, a.currentPatIdx);
  // hide-empty on + something to show: budget by visible only
  if (!showEmptyTracks && visible.length) return visible;
  return [...visible, ...empty].sort((x, y) => x - y);
}
function applyEmptyTracks() {
  const a = app();
  const btn = el('btn-player-show-empty');
  if (btn) {
    btn.setAttribute('aria-pressed', String(showEmptyTracks));
    btn.classList.toggle('active', showEmptyTracks);
  }
  document.documentElement.dataset.playerShowEmpty =
    showEmptyTracks ? 'true' : 'false';
  if (!a || !a.song) { lastColumnDisplay = {}; applyPlayerFields(); return; }
  const { empty, visible } = computeEmptyTracks(a.song, a.currentPatIdx);
  const allEmpty = visible.length === 0 && empty.length > 0;
  document.documentElement.dataset.playerAllEmpty =
    allEmpty ? 'true' : 'false';
  document.documentElement.dataset.playerEmptyTracks =
    String(empty.length);
  document.documentElement.dataset.playerVisibleTracks =
    String(showEmptyTracks || allEmpty ? empty.length + visible.length
      : visible.length);
  const cols = computeColumnDisplay(a.song, a.currentPatIdx);
  lastColumnDisplay = cols.display;
  document.documentElement.dataset.playerEmptyColumns =
    String(cols.emptyColumns);
  document.documentElement.dataset.playerVisibleColumns =
    String(cols.visibleColumns);
  if (btn) {
    const bits = [];
    if (empty.length) bits.push(
      `${empty.length} empty track${empty.length === 1 ? '' : 's'}`);
    if (cols.emptyColumns) bits.push(
      `${cols.emptyColumns} empty column${cols.emptyColumns === 1 ? '' : 's'}`);
    btn.title = bits.length
      ? `${bits.join(' + ')} in this pattern — ` +
        `${showEmptyTracks ? 'shown' : 'hidden'}`
      : 'No empty tracks or columns in this pattern';
  }
  // tag every column node (cells + subheaders): content
  // columns stay, empty columns leave unless EMPTY is on
  document.querySelectorAll('[data-col-kind][data-track-index]')
    .forEach((node) => {
      const d = lastColumnDisplay[node.dataset.trackIndex];
      const shown = d && d[node.dataset.colKind] &&
        d[node.dataset.colKind].includes(Number(node.dataset.colIndex));
      node.classList.toggle('player-col-empty', !shown);
    });
  const emptySet = new Set(empty);
  document.querySelectorAll(
    '.track-header[data-track-index], .track-cell[data-track-index]')
    .forEach((node) => {
      node.classList.toggle('player-track-empty',
        emptySet.has(Number(node.dataset.trackIndex)));
    });
  document.querySelectorAll('.player-chan[data-track-index]')
    .forEach((strip) => {
      const i = Number(strip.dataset.trackIndex);
      // mute/solo active: strip stays reachable (see above)
      const stateful = a.audio &&
        (a.audio.mutedTracks.has(i) || a.audio.soloTracks.has(i));
      strip.classList.toggle('player-track-empty',
        emptySet.has(i) && !stateful);
    });
  lastEmptyPatIdx = a.currentPatIdx;
  lastEmptySongRef = a.song;
  applyPlayerFields(); // visible count feeds the field budget
}
function setShowEmptyTracks(on) {
  showEmptyTracks = !!on;
  try { localStorage.setItem(SHOW_EMPTY_KEY, String(showEmptyTracks)); }
  catch (e) {}
  applyEmptyTracks();
}

function tokenColor(name, fallback) {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(name).trim();
  return v || fallback;
}

function drawViz() {
  const canvas = el('player-viz');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(50, Math.floor(rect.width));
  const h = Math.max(30, Math.floor(rect.height));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w; canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const a = app();
  const wave = a && a.audio ? a.audio.getMasterWaveform(waveBuf) : waveBuf.fill(0);
  ctx.clearRect(0, 0, w, h);
  // centre line
  ctx.strokeStyle = tokenColor('--border-color', '#444');
  ctx.beginPath();
  ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
  // filled waveform, real master samples only
  ctx.beginPath();
  for (let x = 0; x < w; x++) {
    const v = wave[Math.floor(x * wave.length / w)] || 0;
    const y = h / 2 - v * (h / 2 - 2);
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = tokenColor('--accent-green', '#4c4');
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.lineTo(w, h / 2); ctx.lineTo(0, h / 2); ctx.closePath();
  ctx.fillStyle = tokenColor('--accent-cyan', '#4ac');
  ctx.globalAlpha = 0.18;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawMeters() {
  const a = app();
  const wrap = el('player-mixer');
  if (!a || !wrap) return;
  // song changed under us (library/demo/local load): rebuild strips
  if (a.song !== lastSongRef ||
      (a.song && a.song.tracks.length !== lastTrackCount)) {
    buildMixer();
    updateSongInfo();
    applyEmptyTracks(); // refit + empty set for the new song
  } else if (a.song && (a.currentPatIdx !== lastEmptyPatIdx ||
      a.song !== lastEmptySongRef)) {
    // playback advanced to another pattern: empty set changes
    applyEmptyTracks();
  }
  const levels = a.audio.getChannelLevels();
  const accent = tokenColor('--accent-amber', '#ea0');
  for (const strip of wrap.children) {
    const index = Number(strip.dataset.trackIndex);
    const level = levels[index] || { rms: 0, peak: 0 };
    const hist = channelHistory[index] ||
      (channelHistory[index] = new Array(HISTORY_LEN).fill(0));
    hist.push(Math.min(1, level.rms * 2.5));
    hist.shift();
    const fill = strip.querySelector('.player-chan-meter-fill');
    if (fill) {
      fill.style.width = `${Math.min(100, level.peak * 100)}%`;
    }
    const canvas = strip.querySelector('.player-chan-wave');
    if (!canvas) continue;
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.beginPath();
    hist.forEach((v, k) => {
      const x = k * w / (HISTORY_LEN - 1);
      const y = h - 1 - v * (h - 2);
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
}

function stopLoop() {
  if (rafId !== null) cancelAnimationFrame(rafId);
  if (pollId !== null) clearTimeout(pollId);
  rafId = null; pollId = null;
}

function loop() {
  stopLoop();
  if (mode() !== 'player') return;
  const a = app();
  if (document.hidden) {
    pollId = setTimeout(loop, 500);
    return;
  }
  drawViz();
  drawMeters();
  if (a && a.audio && a.audio.isPlaying) {
    rafId = requestAnimationFrame(loop);
  } else {
    // idle: one frame drawn above, poll slowly for play/song change
    pollId = setTimeout(loop, 300);
  }
}

function moveNodes(toPlayer) {
  // transport stays in the TOP strip in both modes (oz, Dec 11:
  // like the editor, scrolling strip); viz + mixer anchor to
  // the bottom band instead. file ui stays in the drawer.
  // player top bar is just hamburger + transport (+ theme,
  // pinned per standing rule): filename display and the link
  // to tracker move into the drawer top section.
  const transport = document.querySelector('.transport-section');
  const strip = el('transport-scroll');
  if (transport && strip && transport.parentElement !== strip) {
    strip.appendChild(transport);
  }
  const logo = document.querySelector('.logo-section');
  const toggle = el('btn-mode-toggle');
  const slot = el('menu-mode-slot');
  const section = el('menu-mode-section');
  const header = document.querySelector('header');
  const theme = el('btn-appearance');
  if (section) section.hidden = !toPlayer;
  if (toPlayer && slot) {
    if (logo) slot.appendChild(logo);
    if (toggle) slot.appendChild(toggle);
  } else {
    if (logo && strip && transport) strip.insertBefore(logo, transport);
    if (toggle && header && theme) header.insertBefore(toggle, theme);
  }
}

// ---- pattern field visibility: adaptive (oz, Dec 11).
// few tracks spread evenly across the display and show extra
// fields while everything stays visible; as track count grows
// fields drop off lowest-priority first, reenable manually.
// priority: note always, then INS (which instrument), VOL
// (dynamics), FX (effect + value), PAN, DEL (rarest).
// eligibility is global, display is PER TRACK: a field is
// eligible if it fits, and shown on a track only if that
// track uses it in the current pattern (computeTrackFields)
// -- so a field costs budget only on the tracks that show
// it, and FX used by one track of six is cheap. fit greedily
// adds eligible fields in priority order while the SUM of
// per-track min widths (shown fields/columns only) fits the
// display width minus line numbers; a narrower field can
// still slot in when FX cannot. track width = its own min
// width plus an even share of leftover, capped: few tracks
// flex-spread, many tracks sit at min width and the pattern
// scrolls sideways. manual toggles override eligibility and
// persist; AUTO is the intelligent automatic display (this
// fit + empty track/column hiding + per-track gating): it
// clears the override and recomputes on resize / song
// change / pattern change / mode switch. a saved
// PRE-adaptive toggle set (unversioned key) migrates to AUTO
// once: it was saved when fields were fixed toggles, and
// honouring it made one track eat the phone screen (oz,
// Dec 11). manual sets saved after adaptive live under a
// versioned key and still override -- but intelligently:
// fields that do not fit the display budget drop visually
// lowest-priority first, toggle state retained and marked
// dropped-for-fit, so manual can never produce the
// one-track-per-screen absurdity either. manual eligibility
// still displays per track: on = eligible, shown only where
// the track uses it, unless EMPTY shows everything.
// player FX value digits (oz, Dec 11): player defaults to
// XY (2-digit, classic) rather than XXYY (4-digit, Renoise),
// toggleable in the drawer sidebar PLAYER section (oz, Dec
// 11: a sidebar toggle, not fields-row), persisted as a
// PLAYER pref
// independent of the editor FX digits setting (nano/field
// sheet readouts keep following the editor setting). same
// display rule as the editor: XY shows the low byte (last
// two hex digits), XXYY the full value; song data unchanged.
// narrower XY also costs less budget (30px vs 42px per FX
// column), which is part of why it is the player default.
const PLAYER_FX_DIGITS_KEY = 'trackistPlayerFxDigits';
let playerFxDigits = 2;
try {
  if (localStorage.getItem(PLAYER_FX_DIGITS_KEY) === '4') {
    playerFxDigits = 4;
  }
} catch (e) {}
function formatFxTokens() {
  const a = app();
  // editor tokens follow the editor setting; player tokens
  // follow the player pref. reformatting from song data (not
  // token text) means XY -> XXYY recovers the full value
  // even when the editor rendered 2-digit.
  const digits = mode() === 'player' ? playerFxDigits
    : ((a && a.fxDigitsMode === 4) ? 4 : 2);
  const pat = a && a.song ? a.song.patterns[a.currentPatIdx] : null;
  document.querySelectorAll('.cell-token.fxVal').forEach((tok) => {
    const m = /^token-(\d+)-(\d+)-fxVal-(\d+)$/.exec(tok.id || '');
    let value = tok.textContent;
    if (m && pat && pat.tracks[Number(m[1])]) {
      const raw = pat.tracks[Number(m[1])].lines;
      const line = Array.isArray(raw) ? raw[Number(m[2])]
        : (raw || {})[m[2]];
      const ec = line && (line.effectColumns || [])[Number(m[3])];
      if (ec) value = ec.value || '00';
    }
    tok.textContent = String(value || '00')
      .padStart(digits, '0').slice(-digits);
  });
}
function applyPlayerFxDigits() {
  document.documentElement.dataset.playerFxDigits =
    String(playerFxDigits);
  const btn = el('btn-player-fx-digits');
  if (btn) {
    btn.textContent = playerFxDigits === 4 ? 'XXYY' : 'XY';
    btn.setAttribute('aria-pressed', String(playerFxDigits === 4));
    btn.classList.toggle('active', playerFxDigits === 4);
    btn.title = playerFxDigits === 4
      ? 'Player FX values: XXYY (4-digit) — tap for XY (2-digit)'
      : 'Player FX values: XY (2-digit) — tap for XXYY (4-digit)';
  }
  formatFxTokens();
}
function setPlayerFxDigits(digits) {
  playerFxDigits = digits === 4 ? 4 : 2;
  try {
    localStorage.setItem(PLAYER_FX_DIGITS_KEY, String(playerFxDigits));
  } catch (e) {}
  applyPlayerFxDigits();
  applyPlayerFields(); // FX column width feeds the budget
}
function togglePlayerFxDigits() {
  setPlayerFxDigits(playerFxDigits === 4 ? 2 : 4);
}

const FIELD_GROUPS = ['inst', 'vol', 'fx', 'pan', 'del'];
const PLAYER_TRACK_MAX = 320;
let playerFields = null;      // effective (shown) fields
let playerFieldsManual = null; // persisted override, or null = auto
let playerFieldsDropped = [];  // manual fields hidden to fit budget
const PLAYER_FIELDS_KEY = 'trackistPlayerFieldsV2';
try {
  const saved = JSON.parse(localStorage.getItem(PLAYER_FIELDS_KEY) || 'null');
  if (saved && saved.v === 2 && saved.fields) playerFieldsManual = saved.fields;
  // one-time migration: pre-adaptive set -> AUTO (see above)
  localStorage.removeItem('trackistPlayerFields');
} catch (e) {}

// min legible track width for a field set, from the player
// token widths in style.css (note 20px, fields 12px, gaps 2px)
function playerTrackMinWidth(fields, noteCols = 1, fxCols = 1, fxDigits = 2) {
  const noteFields = ['inst', 'vol', 'pan', 'del']
    .filter((f) => fields[f]).length;
  const noteW = 22 + noteFields * 14; // note token + padding/gaps
  const fxW = fields.fx ? (fxDigits === 4 ? 42 : 30) : 0;
  return 5 + noteCols * noteW + fxCols * fxW; // cell padding+border
}

// fields shown on one track: eligible AND used by that
// track in this pattern (EMPTY on: every eligible field)
function shownFieldsFor(eligible, track, showEmpty) {
  const shown = {};
  for (const f of FIELD_GROUPS) {
    shown[f] = !!eligible[f] &&
      (showEmpty || !!(track.content && track.content[f]));
  }
  return shown;
}
function trackMinWidth(shown, track, fxDigits) {
  return playerTrackMinWidth(shown, track.noteCols || 1,
    shown.fx ? (track.fxCols || 1) : 0, fxDigits);
}

// pure field fit (oz, Dec 11): eligibility global, display
// per track. desired=null means AUTO (every field a
// candidate; a field no visible track uses is not eligible,
// so its button reads off). desired=object means manual:
// only desired fields are candidates, ones that do not fit
// come back dropped-for-fit (desired state retained by the
// caller). a candidate is kept while the sum of per-track
// min widths -- shown fields/columns only, so a field costs
// only on tracks that use it -- fits the display width.
export function computeFieldFit({ width, lineWidth = 36,
    fxDigits = 2, tracks = [], desired = null,
    showEmpty = false }) {
  const available = Math.max(0, (width || 0) - lineWidth);
  const eligible = Object.fromEntries(
    FIELD_GROUPS.map((f) => [f, false]));
  const dropped = [];
  const totalFor = (trial) => tracks.reduce((sum, t) =>
    sum + trackMinWidth(shownFieldsFor(trial, t, showEmpty),
      t, fxDigits), 0);
  for (const f of FIELD_GROUPS) {
    if (desired && !desired[f]) continue;
    const used = showEmpty ||
      tracks.some((t) => t.content && t.content[f]);
    if (!used && !desired) continue; // auto: reads off
    const trial = { ...eligible, [f]: true };
    if (!tracks.length || totalFor(trial) <= available) {
      eligible[f] = true;
    } else if (desired) dropped.push(f);
  }
  const shown = tracks.map((t) =>
    shownFieldsFor(eligible, t, showEmpty));
  return { fields: eligible, dropped, shown, available,
    budget: available / Math.max(1, tracks.length),
    minWidths: tracks.map((t, i) =>
      trackMinWidth(shown[i], t, fxDigits)) };
}

function uniformTracks(trackCount, noteCols, fxCols) {
  const content = Object.fromEntries(
    FIELD_GROUPS.map((f) => [f, true]));
  return Array.from({ length: Math.max(1, trackCount || 1) },
    () => ({ noteCols, fxCols, content }));
}

// pure auto fit, uniform tracks (kept for the fit cases):
// which fields fit when every track uses every field
export function computeAutoFields({ width, trackCount, noteCols = 1,
    fxCols = 1, fxDigits = 2, lineWidth = 36 }) {
  const fit = computeFieldFit({ width, lineWidth, fxDigits,
    tracks: uniformTracks(trackCount, noteCols, fxCols) });
  return { fields: fit.fields, budget: fit.budget,
    minWidth: fit.minWidths[0] };
}

// pure manual fit, uniform tracks: desired fields greedily
// kept in priority order while they fit; the rest dropped
export function computeManualFields(manual, { width, trackCount,
    noteCols = 1, fxCols = 1, fxDigits = 2, lineWidth = 36 }) {
  const fit = computeFieldFit({ width, lineWidth, fxDigits,
    tracks: uniformTracks(trackCount, noteCols, fxCols),
    desired: manual || {} });
  return { fields: fit.fields, dropped: fit.dropped,
    budget: fit.budget, minWidth: fit.minWidths[0] };
}

function playerPatternMetrics() {
  const a = app();
  let trackCount = 0;
  const perTrack = [];
  if (a && a.song) {
    // budget by VISIBLE tracks and VISIBLE columns: sequencer
    // only (master/group/send hidden in player), minus empty
    // tracks/columns while hide-empty is on (all-empty falls
    // back). a 12-note-column track with one content column
    // budgets as one column, not twelve.
    const vis = visibleTrackIndices();
    const visSet = vis ? new Set(vis) : null;
    trackCount = vis ? vis.length : sequencerTracks(a).length;
    lastTrackFieldContent =
      computeTrackFields(a.song, a.currentPatIdx).tracks;
    for (const { track: t, index } of sequencerTracks(a)) {
      if (visSet && !visSet.has(index)) continue;
      const d = lastColumnDisplay[index];
      perTrack.push({ index,
        noteCols: d ? d.note.length : (t.visibleNoteColumns || 1),
        fxCols: d ? d.fx.length : (t.visibleEffectColumns || 1),
        content: lastTrackFieldContent[index] || {} });
    }
  }
  const avg = (key) => perTrack.length
    ? perTrack.reduce((sum, t) => sum + t[key], 0) / perTrack.length : 1;
  const scroll = document.querySelector('.pattern-grid-scroll');
  const width = (scroll && scroll.clientWidth) || window.innerWidth || 0;
  const lineWidth = window.innerWidth <= 700 ? 30 : 36;
  return { width, trackCount: Math.max(1, trackCount),
    noteCols: avg('noteCols'), fxCols: avg('fxCols'), perTrack,
    // player FX digits pref (XY default), NOT the editor
    // setting: budget follows what the player displays
    fxDigits: playerFxDigits, lineWidth };
}

function applyPlayerFields() {
  const m = playerPatternMetrics();
  const fit = computeFieldFit({ width: m.width,
    lineWidth: m.lineWidth, fxDigits: m.fxDigits,
    tracks: m.perTrack, desired: playerFieldsManual,
    showEmpty: showEmptyTracks });
  playerFields = fit.fields;
  playerFieldsDropped = fit.dropped;
  lastShownTrackFields = {};
  m.perTrack.forEach((t, i) => {
    lastShownTrackFields[t.index] = fit.shown[i];
  });
  // per-track gating classes: eligible-but-unused fields
  // leave that track's cells + subheaders (global hide-*
  // below covers ineligible fields on every track)
  document.querySelectorAll(
    '.track-header[data-track-index], .track-cell[data-track-index]')
    .forEach((node) => {
      const shown = lastShownTrackFields[node.dataset.trackIndex];
      for (const f of FIELD_GROUPS) {
        node.classList.toggle('player-hide-' + f,
          !!playerFields[f] && !(shown && shown[f]));
      }
    });
  formatFxTokens();
  const hidden = FIELD_GROUPS.filter((f) => !playerFields[f])
    .map((f) => 'hide-' + f).join(' ');
  document.documentElement.dataset.playerFields = hidden;
  document.documentElement.dataset.playerFieldsMode =
    playerFieldsManual ? 'manual' : 'auto';
  document.documentElement.dataset.playerFieldsDropped =
    playerFieldsDropped.join(' ');
  document.querySelectorAll('.player-field-btn').forEach((b) => {
    const f = b.dataset.field;
    // aria/active reflect desired state; dropped-for-fit is
    // marked so a retained-but-hidden field reads as such
    const desired = playerFieldsManual
      ? !!playerFieldsManual[f] : !!playerFields[f];
    const dropped = playerFieldsDropped.includes(f);
    b.setAttribute('aria-pressed', String(desired));
    b.classList.toggle('active', desired && !dropped);
    b.classList.toggle('dropped-for-fit', dropped);
    b.title = dropped
      ? 'on, hidden to fit — fewer tracks, wider display, or turn other fields off'
      : '';
  });
  const autoBtn = el('btn-player-fields-auto');
  if (autoBtn) {
    autoBtn.setAttribute('aria-pressed', String(!playerFieldsManual));
    autoBtn.classList.toggle('active', !playerFieldsManual);
  }
  // spread evenly when few, min width + sideways scroll when
  // many; never wider than half the display on a phone unless
  // there are only 1-2 tracks to spread. widths are per track
  // now: each track's min width follows its VISIBLE columns,
  // leftover display width is shared out evenly (waterfill,
  // capped) so few tracks fill the viewport and a one-content-
  // column track never inherits a 12-column width.
  const cap = m.width <= 700
    ? (m.trackCount > 2
      ? Math.min(PLAYER_TRACK_MAX, Math.floor(m.width / 2))
      : Math.max(PLAYER_TRACK_MAX, m.width - m.lineWidth))
    : (m.trackCount <= 2 ? 480 : PLAYER_TRACK_MAX);
  const widths = {};
  if (m.perTrack.length) {
    const mins = m.perTrack.map((t, i) => Math.max(40,
      fit.minWidths[i]));
    const available = Math.max(0, m.width - m.lineWidth);
    const grown = [...mins];
    let leftover = available - mins.reduce((a, b) => a + b, 0);
    while (leftover > 0.5) {
      const growable = grown.map((w, i) => w < cap ? i : -1)
        .filter((i) => i >= 0);
      if (!growable.length) break;
      const share = leftover / growable.length;
      let used = 0;
      for (const i of growable) {
        const add = Math.min(share, cap - grown[i]);
        grown[i] += add; used += add;
      }
      if (used <= 0.5) break;
      leftover -= used;
    }
    m.perTrack.forEach((t, i) => { widths[t.index] = Math.round(grown[i]); });
  }
  const fallbackW = Math.round(Math.min(cap,
    Math.max(40, fit.budget)));
  document.documentElement.style.setProperty(
    '--player-track-width', fallbackW + 'px');
  document.querySelectorAll(
    '.track-header[data-track-index], .track-cell[data-track-index]')
    .forEach((node) => {
      const w = widths[node.dataset.trackIndex];
      if (w) node.style.setProperty('--player-track-width', w + 'px');
      else node.style.removeProperty('--player-track-width');
    });
  syncPlayerHeaderScroll();
  return playerFields;
}
function setPlayerField(field, on) {
  if (!FIELD_GROUPS.includes(field)) return;
  // manual override starts from desired state if there is
  // one (dropped-for-fit fields stay desired), else shown
  playerFieldsManual = { ...(playerFieldsManual || playerFields || {}),
    [field]: !!on };
  try {
    localStorage.setItem(PLAYER_FIELDS_KEY,
      JSON.stringify({ v: 2, fields: playerFieldsManual }));
  } catch (e) {}
  applyPlayerFields();
}
function setPlayerFieldsAuto() {
  playerFieldsManual = null;
  try {
    localStorage.removeItem(PLAYER_FIELDS_KEY);
    localStorage.removeItem('trackistPlayerFields');
  } catch (e) {}
  applyPlayerFields();
}
// refit as the display changes shape: auto recomputes, manual
// desired state stays but dropped-for-fit fields re-evaluate
let fieldResizeRaf = null;
window.addEventListener('resize', () => {
  if (mode() !== 'player') return;
  if (fieldResizeRaf) cancelAnimationFrame(fieldResizeRaf);
  fieldResizeRaf = requestAnimationFrame(() => applyPlayerFields());
});

export function setMode(next, opts = {}) {
  const toPlayer = next === 'player';
  const a = app();
  document.documentElement.dataset.mode = toPlayer ? 'player' : 'tracker';
  const view = el('player-view');
  if (view) view.hidden = !toPlayer;
  const band = el('player-bottom-band');
  if (band) band.hidden = !toPlayer;
  moveNodes(toPlayer);
  applyEmptyTracks();

  // editing surfaces close and stay closed in player mode
  if (toPlayer) {
    const piano = el('piano-sheet'); if (piano) piano.hidden = true;
    const field = el('field-sheet'); if (field) field.hidden = true;
    if (window.TrackistChrome) window.TrackistChrome.closeMenu();
    if (a && a.editMode && typeof a.toggleEditMode === 'function') {
      a.toggleEditMode(); // record off; returning stays off
    }
    if (a && typeof a.loadVfsTree === 'function') a.loadVfsTree(false);
    buildMixer();
    updateSongInfo();
    loop();
  } else {
    stopLoop();
  }

  const btn = el('btn-mode-toggle');
  if (btn) {
    btn.textContent = toPlayer ? '✎ TRACKER' : '▶ PLAYER';
    btn.title = toPlayer
      ? 'Tracker mode: full editing chrome'
      : 'Player mode: listen, no editing';
    btn.setAttribute('aria-pressed', String(toPlayer));
  }
  syncCurrentId();
  updateTitle();
  updateQueueButtons();
  applyRepeatToAudio();

  if (opts.push !== false && window.history && history.pushState) {
    // mode toggle preserves the permanent song id across modes
    const url = canonicalSongUrl(currentSongId, next);
    if (location.pathname + location.search !== url) {
      try { history.pushState({ mode: next, song: currentSongId }, '', url); }
      catch (e) { /* file:// */ }
    }
  }
  return mode();
}

// ---- permanent song urls, share, shuffle/repeat ----
let shuffleOn = false;
let repeatMode = 'off'; // 'off' | 'one' | 'all'
let playHistory = [];   // items, for previous-song
let playedKeys = new Set(); // shuffle + repeat-off exhaustion
let currentSongId = null;
let randomFn = () => Math.random();
try {
  shuffleOn = localStorage.getItem('trackistShuffle') === 'true';
  const r = localStorage.getItem('trackistRepeat');
  if (['off', 'one', 'all'].includes(r)) repeatMode = r;
} catch (e) {}

export function parseSongId(loc = location) {
  const path = loc.pathname || '/';
  const pretty = path.match(/^\/(?:player|tracker)\/([^/]+)\/?$/);
  if (pretty) return decodeURIComponent(pretty[1]);
  const q = new URLSearchParams(loc.search || '');
  if (q.get('song')) return q.get('song');
  const hash = (loc.hash || '').replace(/^#/, '');
  if (hash.startsWith('song=')) return decodeURIComponent(hash.slice(5));
  if (/^[a-z]+-\d+$/.test(hash) || hash === 'demo-xrns') return hash;
  return null;
}

export function canonicalSongUrl(id, forMode = mode()) {
  const base = forMode === 'player' ? '/player' : '/';
  return id ? `${base}?song=${encodeURIComponent(id)}` : base;
}

function notice(msg) {
  const n = el('song-link-notice');
  if (!n) return;
  n.textContent = msg || '';
  n.hidden = !msg;
}

let shareCheckTimer = null;
function shareStatus(msg, copied = false) {
  const s = el('player-share-status');
  if (s) s.textContent = msg || '';
  if (copied) {
    // icon button: check state + toast, no notice bar line
    toast('link copied');
    document.querySelectorAll('.player-share-btn').forEach((b) =>
      b.classList.add('copied'));
    if (shareCheckTimer) clearTimeout(shareCheckTimer);
    shareCheckTimer = setTimeout(() => {
      document.querySelectorAll('.player-share-btn').forEach((b) =>
        b.classList.remove('copied'));
    }, 1800);
  } else if (msg) notice(msg);
}

function syncCurrentId() {
  const a = app();
  currentSongId = (a && a.currentLibraryItem && a.currentLibraryItem.id) || null;
  return currentSongId;
}

function updateUrlForSong(id, replace = false) {
  const url = canonicalSongUrl(id);
  if (location.pathname + location.search === url) return;
  try {
    history[replace ? 'replaceState' : 'pushState'](
      { mode: mode(), song: id }, '', url);
  } catch (e) { /* file:// */ }
}

function updateTitle() {
  const a = app();
  const g = a && a.song ? a.song.global : null;
  const name = g && g.songName && g.songName !== 'Untitled Song'
    ? `${g.songName} — ${g.artist || 'Unknown'} · ` : '';
  document.title = name + (mode() === 'player' ? 'Trackist — player' : 'Trackist');
}

async function shareSong() {
  const id = syncCurrentId();
  if (!id) {
    shareStatus('no permanent link for local/user songs — library and demo songs have shareable urls');
    return false;
  }
  const url = new URL(canonicalSongUrl(id), location.origin).href;
  const a = app();
  // edited locally since load: the permanent link still opens
  // the original library song, never the local edits (those
  // live in autosave until server project storage exists).
  const modifiedNote = a && a.currentLibraryModified
    ? 'edited locally — share link opens the original library song'
    : '';
  const g = a && a.song ? a.song.global : {};
  const title = `${g.songName || id} — ${g.artist || 'Unknown'} · Trackist`;
  if (navigator.share) {
    try {
      await navigator.share({ title, text: title, url });
      if (modifiedNote) notice(modifiedNote);
      return true;
    } catch (e) { if (e && e.name === 'AbortError') return false; }
  }
  try {
    await navigator.clipboard.writeText(url);
    shareStatus(`link copied: ${url}`, true);
    if (modifiedNote) notice(modifiedNote);
    return true;
  } catch (e) {
    shareStatus(modifiedNote
      ? `${modifiedNote}: ${url}` : `share link: ${url}`);
    return false;
  }
}

function contextItems() {
  const a = app();
  return a && a.playbackContextItems ? a.playbackContextItems() : [];
}
function itemKey(item) { return item ? (item.id || item.path || item.name) : null; }
function currentItem() {
  const a = app();
  return a ? (a.currentLibraryItem || a.selectedVfsItem || null) : null;
}

// pick the next context item. returns null at end-of-context
// (repeat off). manual next wraps; auto advance does not.
export function pickNextItem({ manual = false } = {}) {
  const items = contextItems();
  if (!items.length) return null;
  const curKey = itemKey(currentItem()) || currentSongId;
  if (shuffleOn) {
    let pool = items.filter((i) => itemKey(i) !== curKey);
    if (!pool.length) return manual ? items[0] : null;
    if (repeatMode === 'off') {
      const fresh = pool.filter((i) => !playedKeys.has(itemKey(i)));
      if (!fresh.length) return manual ? pool[Math.floor(randomFn() * pool.length)] : null;
      pool = fresh;
    }
    return pool[Math.min(pool.length - 1, Math.floor(randomFn() * pool.length))];
  }
  const idx = items.findIndex((i) => itemKey(i) === curKey);
  if (idx < 0) return items[0];
  if (idx + 1 < items.length) return items[idx + 1];
  return (manual || repeatMode === 'all') ? items[0] : null;
}

async function loadQueueItem(item, { autoplay = false, pushHistory = true } = {}) {
  const a = app();
  if (!a || !item) return false;
  const prev = currentItem();
  if (pushHistory && prev && itemKey(prev) !== itemKey(item)) {
    playHistory.push(prev);
    if (playHistory.length > 100) playHistory.shift();
  }
  playedKeys.add(itemKey(item));
  const ok = await a.loadVfsItem(item);
  if (!ok) { notice(`could not load ${item.title || item.name || 'song'}`); return false; }
  notice('');
  if (autoplay) { try { await a.audio.play(); } catch (e) {} }
  updateSongInfo(); buildMixer(); updateTitle();
  return true;
}

export async function nextSong({ manual = true } = {}) {
  const a = app();
  const wasPlaying = !!(a && a.audio && a.audio.isPlaying);
  const item = pickNextItem({ manual });
  if (!item) return false;
  return loadQueueItem(item, { autoplay: wasPlaying || !manual });
}

export async function previousSong() {
  const a = app();
  const wasPlaying = !!(a && a.audio && a.audio.isPlaying);
  const prev = playHistory.pop();
  if (prev) return loadQueueItem(prev, { autoplay: wasPlaying, pushHistory: false });
  const items = contextItems();
  if (!items.length) return false;
  const curKey = itemKey(currentItem()) || currentSongId;
  const idx = items.findIndex((i) => itemKey(i) === curKey);
  const item = items[(idx <= 0 ? items.length : idx) - 1];
  return loadQueueItem(item, { autoplay: wasPlaying, pushHistory: false });
}

async function handleSongEnd() {
  if (mode() !== 'player') return;
  if (repeatMode === 'one') return; // audio loops; should not fire
  const advanced = await nextSong({ manual: false });
  if (!advanced) {
    const a = app();
    if (a && a.audio) a.audio.stop();
    notice(shuffleOn
      ? 'shuffle played everything in this filter — repeat all for endless shuffle'
      : 'end of this filter — repeat all to keep going');
  }
}

function applyRepeatToAudio() {
  const a = app();
  if (!a || !a.audio) return;
  if (mode() === 'player') {
    a.audio.setLoopMode('song'); // repeat replaces tracker LOOP here
    a.audio.songEndMode = repeatMode === 'one' ? 'loop' : 'stop';
    a.audio.onSongEnd = handleSongEnd;
    a.audio.onNextTrack = () => { nextSong({ manual: true }); };
    a.audio.onPreviousTrack = () => { previousSong(); };
  } else {
    a.audio.songEndMode = 'loop';
    a.audio.onSongEnd = null;
    a.audio.onNextTrack = null;
    a.audio.onPreviousTrack = null;
    a.audio.setLoopMode(a.loopMode || 'song');
  }
}

function updateQueueButtons() {
  const sh = el('btn-shuffle');
  if (sh) {
    sh.classList.toggle('active', shuffleOn);
    sh.setAttribute('aria-pressed', String(shuffleOn));
  }
  const rp = el('btn-repeat');
  if (rp) {
    rp.textContent = `🔁 REPEAT ${repeatMode.toUpperCase()}`;
    rp.classList.toggle('active', repeatMode !== 'off');
    rp.setAttribute('aria-pressed', String(repeatMode !== 'off'));
  }
}

let toastTimer = null;
function toast(msg) {
  const t = el('player-toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 1800);
}

function setShuffle(on) {
  shuffleOn = !!on;
  playedKeys = new Set();
  const cur = currentItem();
  if (cur) playedKeys.add(itemKey(cur));
  try { localStorage.setItem('trackistShuffle', String(shuffleOn)); } catch (e) {}
  updateQueueButtons();
  toast(shuffleOn ? 'shuffle on' : 'shuffle off');
}
function cycleRepeat() {
  repeatMode = repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off';
  try { localStorage.setItem('trackistRepeat', repeatMode); } catch (e) {}
  updateQueueButtons();
  applyRepeatToAudio();
  toast(`repeat ${repeatMode}`);
}

async function bootSongFromUrl() {
  const id = parseSongId();
  if (!id) {
    // restored library/demo song (autosave identity): put its
    // permanent id back in the url, canonical query form, so
    // reopening dead feelings lands on /player?song=xm-138 and
    // share has a link. replaceState: no fake history entry.
    for (let tries = 0; tries < 60; tries++) {
      const a = app();
      if (a && a.song) {
        const restoredId = syncCurrentId();
        if (restoredId) {
          playedKeys.add(restoredId);
          updateUrlForSong(restoredId, true);
          updateSongInfo(); updateTitle();
        }
        return;
      }
      await new Promise((r) => setTimeout(r, 250));
    }
    return;
  }
  // wait for app + initial song so autosave/default cannot
  // overwrite the linked song after we load it
  for (let tries = 0; tries < 60; tries++) {
    const a = app();
    if (a && a.song) {
      const item = await a.loadItemById(id);
      if (item) {
        currentSongId = id;
        playedKeys.add(id);
        updateUrlForSong(id, true); // canonical query form
        notice('');
        updateSongInfo(); buildMixer(); updateTitle();
      } else {
        notice(`song "${id}" not found in the library — pick one below` +
          (/^(p|proj)-/.test(id) ? ' (server project links are not live yet)' : ''));
        if (mode() === 'player') {
          if (typeof a.loadVfsTree === 'function') a.loadVfsTree(false);
        } else if (window.TrackistChrome) {
          window.TrackistChrome.openMenu();
        }
      }
      return;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
}


// cold-boot player landing (oz, Dec 11): /player with no
// song id in the link opens straight to the file selector,
// DEMO section selected -- the player is for picking something
// to hear. but only when nothing meaningful is already loaded:
// reopening with dead feelings restored from autosave must not
// pop the sidebar over it (oz, Dec 11 ~17:52), and a song link
// (?song= / pretty path) never does. toggling tracker->player
// mid-session never forces the drawer either: this runs only
// from init, only when the initial mode is player with no id.
// selecting a demo closes the drawer + updates the url via
// the song-loaded handler, as before.
//
// "meaningful" is deliberately not "an autosave exists": the
// clean new-module default autosaves itself too, so a fresh
// install's second open restores an empty Untitled Song --
// that still counts as no song and gets the DEMO drawer. a
// restored song counts when it has pattern content anywhere,
// a real title/artist, or structure beyond the default
// (patterns/sequence/tracks/instruments).
export function hasMeaningfulSong(song) {
  if (!song) return false;
  const g = song.global || {};
  const title = String(g.songName || '').trim();
  const artist = String(g.artist || '').trim();
  if (title && !['untitled', 'untitled song'].includes(title.toLowerCase())) {
    return true;
  }
  if (artist && !['unknown', 'artist'].includes(artist.toLowerCase())) {
    return true;
  }
  if ((song.patterns || []).length > 1 ||
      (song.sequence || []).length > 1 ||
      (song.tracks || []).filter((t) =>
        !t.type || t.type === 'SequencerTrack').length > 4 ||
      (song.instruments || []).length > 1) {
    return true;
  }
  for (const pat of song.patterns || []) {
    for (const pTrack of (pat && pat.tracks) || []) {
      const rawLines = (pTrack && pTrack.lines) || [];
      const lines = Array.isArray(rawLines)
        ? rawLines : Object.values(rawLines);
      for (const line of lines) {
        if (!line) continue;
        if ((line.noteColumns || []).some((nc) => !noteColumnEmpty(nc)) ||
            (line.effectColumns || []).some((ec) => !effectColumnEmpty(ec))) {
          return true;
        }
      }
    }
  }
  return false;
}
// song === undefined means "initial song not known yet" (init
// runs before the autosave restore settles): candidate yes,
// and openDemoDrawerOnBoot re-checks once the song exists.
// an explicit null / empty default is a settled no-song.
export function bootOpensDemoDrawer(loc = location,
    initialMode = mode(), song = undefined) {
  return initialMode === 'player' && !parseSongId(loc) &&
    !hasMeaningfulSong(song);
}
let bootDemoPending = false;
function openDemoDrawerOnBoot() {
  bootDemoPending = true;
  // user grabbing the drawer themselves cancels the forced open
  const cancel = () => { bootDemoPending = false; };
  for (const id of ['btn-menu', 'btn-menu-close', 'menu-backdrop']) {
    const node = el(id);
    if (node) node.addEventListener('pointerdown', cancel, { once: true });
  }
  let tries = 0;
  const wait = setInterval(() => {
    tries++;
    if (!bootDemoPending) { clearInterval(wait); return; }
    const a = app();
    if (!a || !window.TrackistChrome) {
      if (tries > 120) { clearInterval(wait); bootDemoPending = false; }
      return;
    }
    // wait for the initial song (autosave restore or clean
    // default) before deciding: opening on app-exists alone
    // popped the drawer over a restored song (oz, Dec 11).
    // fallback after ~30s so a broken boot still lands on DEMO.
    if (!a.song && tries <= 120) return;
    clearInterval(wait);
    bootDemoPending = false;
    if (hasMeaningfulSong(a.song)) return;
    document.querySelectorAll('.vfs-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.fmt === 'DEMO');
    });
    a.vfsFilterFmt = 'DEMO';
    // openMenu refreshes the tree; render now too if the
    // library is already in memory so DEMO shows immediately
    window.TrackistChrome.openMenu();
    if (typeof a.renderVfsTree === 'function') a.renderVfsTree();
  }, 250);
}

// header/body horizontal scroll sync (oz screenshot, dead
// feelings playing): scrollLeft sync clamped because the
// pattern body scrolls further than the header strip
// (trailing grid padding + vertical scrollbar), leaving
// cells slid out from under their headers. transform has
// no clamp: headers translate by exactly the body scroll.
function syncPlayerHeaderScroll() {
  const scroller = el('pattern-scroll');
  const headers = el('track-headers');
  if (!scroller || !headers) return;
  headers.style.setProperty('--player-header-scroll',
    (scroller.scrollLeft || 0) + 'px');
}

function init() {
  const scroller = el('pattern-scroll');
  if (scroller) {
    scroller.addEventListener('scroll', syncPlayerHeaderScroll,
      { passive: true });
  }
  syncPlayerHeaderScroll();
  const btn = el('btn-mode-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      setMode(mode() === 'player' ? 'tracker' : 'player');
    });
  }
  const btnNext = el('btn-next-song');
  if (btnNext) btnNext.addEventListener('click', () => nextSong({ manual: true }));
  const btnPrev = el('btn-prev-song');
  if (btnPrev) btnPrev.addEventListener('click', () => previousSong());
  const btnShuffle = el('btn-shuffle');
  if (btnShuffle) btnShuffle.addEventListener('click', () => setShuffle(!shuffleOn));
  const btnRepeat = el('btn-repeat');
  if (btnRepeat) btnRepeat.addEventListener('click', cycleRepeat);
  document.querySelectorAll('.btn-share-song').forEach((b) =>
    b.addEventListener('click', shareSong));
  document.querySelectorAll('.player-field-btn').forEach((b) =>
    b.addEventListener('click', () => setPlayerField(b.dataset.field,
      !(playerFieldsManual ? playerFieldsManual[b.dataset.field]
        : playerFields[b.dataset.field]))));
  const btnFieldsAuto = el('btn-player-fields-auto');
  if (btnFieldsAuto) {
    btnFieldsAuto.addEventListener('click', setPlayerFieldsAuto);
  }
  const btnMixerToggle = el('btn-mixer-scroll-toggle');
  if (btnMixerToggle) {
    btnMixerToggle.addEventListener('click', toggleMixerScroll);
  }
  applyMixerScroll();
  const btnFxDigits = el('btn-player-fx-digits');
  if (btnFxDigits) {
    btnFxDigits.addEventListener('click', togglePlayerFxDigits);
  }
  applyPlayerFxDigits();
  const btnShowEmpty = el('btn-player-show-empty');
  if (btnShowEmpty) {
    btnShowEmpty.addEventListener('click',
      () => setShowEmptyTracks(!showEmptyTracks));
  }
  // pattern re-renders (pattern change, song load) recreate
  // header/cell nodes: re-tag empty tracks on the new nodes
  let emptyRaf = null;
  const emptyObserver = new MutationObserver(() => {
    if (mode() !== 'player' || emptyRaf) return;
    emptyRaf = requestAnimationFrame(() => {
      emptyRaf = null; applyEmptyTracks();
    });
  });
  for (const id of ['pattern-grid', 'track-headers']) {
    const node = el(id);
    if (node) emptyObserver.observe(node, { childList: true });
  }
  applyEmptyTracks();
  // loading a library/demo song anywhere updates the permanent
  // url in whichever mode you are in; local/user loads clear it
  window.addEventListener('trackist:song-loaded', (e) => {
    currentSongId = (e.detail && e.detail.permanentId) || null;
    if (currentSongId) playedKeys.add(currentSongId);
    // restored-from-autosave identity canonicalizes in place
    // and never closes a drawer the user may have opened;
    // a fresh pick pushes history and closes it, as before.
    const restored = !!(e.detail && e.detail.restored);
    updateUrlForSong(currentSongId, restored);
    if (!restored && mode() === 'player' && window.TrackistChrome) {
      window.TrackistChrome.closeMenu();
    }
    shareStatus('');
    updateSongInfo(); updateTitle(); buildMixer(); applyEmptyTracks();
  });
  updateQueueButtons();
  window.addEventListener('popstate', async () => {
    const toPlayer = location.pathname === '/player' ||
      location.pathname.startsWith('/player/') ||
      new URLSearchParams(location.search).get('mode') === 'player';
    setMode(toPlayer ? 'player' : 'tracker', { push: false });
    const id = parseSongId();
    if (id && id !== syncCurrentId()) {
      const a = app();
      if (a) {
        const item = await a.loadItemById(id);
        if (!item) notice(`song "${id}" not found in the library`);
      }
    }
  });
  // keyboard: player mode is listening only. space (play/pause)
  // and L (loop) pass through to app.js; editing keys are
  // swallowed in capture phase. typing in explorer search works.
  window.addEventListener('keydown', (e) => {
    if (mode() !== 'player') return;
    const t = e.target;
    if (t && ['INPUT', 'SELECT', 'TEXTAREA'].includes(t.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['Space', 'KeyL', 'Tab'].includes(e.code) ||
        /^F\d+$/.test(e.code)) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);
  document.addEventListener('visibilitychange', () => {
    if (mode() === 'player') loop();
  });
  // initial mode from pre-paint script; app may boot after us, so
  // retry mixer/info until trackerApp exists
  if (mode() === 'player') {
    const coldBootCandidate = bootOpensDemoDrawer();
    setMode('player', { push: false });
    if (coldBootCandidate) openDemoDrawerOnBoot();
    let tries = 0;
    const wait = setInterval(() => {
      tries++;
      if (app() && app().song) {
        if (typeof app().loadVfsTree === 'function') app().loadVfsTree(false);
        // refit now the real track count exists: the boot-time
        // fit ran with no song (count 1, one giant track) and
        // default/autosave loads fire no song-loaded event
        buildMixer(); updateSongInfo(); applyEmptyTracks(); loop();
        clearInterval(wait);
      } else if (tries > 40) clearInterval(wait);
    }, 250);
  } else {
    setMode('tracker', { push: false });
  }
  bootSongFromUrl();
}

window.TrackistPlayer = { mode, setMode, buildMixer, updateSongInfo,
  parseSongId, canonicalSongUrl, shareSong, nextSong, previousSong,
  pickNextItem, setShuffle, cycleRepeat, setPlayerField,
  setPlayerFieldsAuto, applyPlayerFields, computeAutoFields,
  computeManualFields, computeFieldFit, computeTrackFields,
  getTrackFields: () => lastShownTrackFields,
  getTrackFieldContent: () => lastTrackFieldContent,
  setPlayerFxDigits, togglePlayerFxDigits,
  getPlayerFxDigits: () => playerFxDigits,
  getPlayerFields: () => ({ ...playerFields }),
  getPlayerFieldsMode: () => playerFieldsManual ? 'manual' : 'auto',
  getPlayerFieldsManual: () => playerFieldsManual
    ? { ...playerFieldsManual } : null,
  getPlayerFieldsDropped: () => [...playerFieldsDropped],
  setMixerScroll, getMixerScroll: () => mixerScroll,
  computeEmptyTracks, computeEmptyColumns, setShowEmptyTracks,
  applyEmptyTracks, toggleMixerScroll,
  getColumnDisplay: () => lastColumnDisplay,
  bootOpensDemoDrawer, hasMeaningfulSong,
  getShowEmptyTracks: () => showEmptyTracks,
  getQueueState: () => ({ shuffle: shuffleOn, repeat: repeatMode,
    currentSongId, history: playHistory.length }),
  setRandomForTest: (fn) => { randomFn = fn || (() => Math.random()); },
  handleSongEnd };
init();

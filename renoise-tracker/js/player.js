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
  el('player-song-instruments').textContent = names.join('  ·  ');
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
  const files = el('panel-files');
  const slot = el('player-explorer-slot');
  const drawerSection = document.querySelector('.menu-files-section');
  if (files && slot && drawerSection) {
    if (toPlayer) slot.appendChild(files);
    else drawerSection.appendChild(files);
  }
  const transport = document.querySelector('.transport-section');
  const footer = document.querySelector('footer');
  const strip = el('transport-scroll');
  if (transport && footer && strip) {
    if (toPlayer) footer.insertBefore(transport, footer.firstChild);
    else strip.appendChild(transport);
  }
}

export function setMode(next, opts = {}) {
  const toPlayer = next === 'player';
  const a = app();
  document.documentElement.dataset.mode = toPlayer ? 'player' : 'tracker';
  const view = el('player-view');
  if (view) view.hidden = !toPlayer;
  moveNodes(toPlayer);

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
  document.title = toPlayer ? 'Trackist — player' : 'Tracker';

  if (opts.push !== false && window.history && history.pushState) {
    const url = toPlayer ? '/player' : '/';
    if (location.pathname !== url) {
      try { history.pushState({ mode: next }, '', url); } catch (e) { /* file:// */ }
    }
  }
  return mode();
}

function init() {
  const btn = el('btn-mode-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      setMode(mode() === 'player' ? 'tracker' : 'player');
    });
  }
  window.addEventListener('popstate', () => {
    setMode(location.pathname === '/player' ? 'player' : 'tracker',
      { push: false });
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
    setMode('player', { push: false });
    let tries = 0;
    const wait = setInterval(() => {
      tries++;
      if (app() && app().song) {
        if (typeof app().loadVfsTree === 'function') app().loadVfsTree(false);
        buildMixer(); updateSongInfo(); loop();
        clearInterval(wait);
      } else if (tries > 40) clearInterval(wait);
    }, 250);
  } else {
    setMode('tracker', { push: false });
  }
}

window.TrackistPlayer = { mode, setMode, buildMixer, updateSongInfo };
init();

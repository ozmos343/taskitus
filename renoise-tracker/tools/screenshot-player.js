// screenshot-player.js — visual verification for player mode v1
// + file component corrections. Serves renoise-tracker locally
// (with the /player rewrite mirrored), drives headless Chrome,
// loads dead feelings from the DEMO filter, plays it, screenshots
// player desktop/mobile + hub/lsdj player + drawer file component.
// Screenshots: ~/workspace/trackist-player-screenshots/ (never /tmp).
// usage: node tools/screenshot-player.js
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const { spawn } = require('child_process');

const DIR = path.resolve(__dirname, '..');
const OUT = path.join(os.homedir(), 'workspace', 'trackist-player-screenshots');
const PORT = 8126;
const CHROME = process.env.CHROME_BIN || '/home/hatch/tmp-browsers/chrome-linux64/chrome';
const PROFILE = fs.mkdtempSync('/home/hatch/workspace/.trackist-chrome-profile-');
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.xrns': 'application/zip' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const p = path.join(DIR, (url === '/' || url === '/player' || url.startsWith('/player/')) ? 'index.html' : url);
  if (!p.startsWith(DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
    res.end(data);
  });
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu',
    `--user-data-dir=${PROFILE}`, '--remote-debugging-port=9225',
    '--window-size=1920,959', '--autoplay-policy=no-user-gesture-required',
    `http://127.0.0.1:${PORT}/player/xm-138`,
  ], { stdio: 'ignore' });
  try {
    let targets;
    for (let i = 0; i < 50; i++) {
      await sleep(300);
      try { targets = await (await fetch('http://127.0.0.1:9225/json/list')).json(); break; }
      catch { /* not up yet */ }
    }
    if (!targets) throw new Error('chrome devtools did not come up');
    const page = targets.find((t) => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0;
    const pending = new Map();
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const mid = ++id;
      const timer = setTimeout(() => { pending.delete(mid); reject(new Error(`CDP timeout: ${method}`)); }, 20000);
      pending.set(mid, (msg) => { clearTimeout(timer); resolve(msg); });
      ws.send(JSON.stringify({ id: mid, method, params }));
    });
    const evalJs = async (expr) => {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (r.result && r.result.exceptionDetails) {
        throw new Error(r.result.exceptionDetails.text + ' ' +
          (r.result.exceptionDetails.exception?.description || ''));
      }
      return r.result?.result?.value;
    };
    const shot = async (name) => {
      const r = await send('Page.captureScreenshot', { format: 'png' });
      const file = path.join(OUT, name);
      fs.writeFileSync(file, Buffer.from(r.result.data, 'base64'));
      console.log('wrote', file);
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await sleep(4000);
    // DEMO filter -> dead feelings (one tap loads), then play
    await evalJs(`(async () => {
      window.confirm = () => true;
      await new Promise(r => setTimeout(r, 3000)); // song-url boot load
      document.getElementById('btn-play').click();
      await new Promise(r => setTimeout(r, 2500));
      return document.getElementById('song-title').textContent;
    })()`);
    await shot('desktop-player.png');
    for (const theme of ['hub', 'lsdj']) {
      await evalJs(`window.TrackistThemes.applyTheme('${theme}')`);
      await sleep(theme === 'hub' ? 2200 : 600);
      await shot(`desktop-player-${theme}.png`);
    }
    await evalJs(`window.TrackistThemes.applyTheme('renoise')`);
    await sleep(400);
    // 64-channel song: mixer must stay one scrollable row
    await evalJs(`location.href = '/player/it-578'`);
    await sleep(7000);
    await evalJs(`document.getElementById('btn-play').click()`);
    await sleep(1500);
    await shot('desktop-player-64ch.png');
    await send('Emulation.setDeviceMetricsOverride',
      { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(1000);
    await shot('mobile-player-64ch.png');
    await send('Emulation.clearDeviceMetricsOverride');
    await evalJs(`location.href = '/player/xm-138'`);
    await sleep(7000);
    await evalJs(`document.getElementById('btn-play').click()`);
    await sleep(1000);
    // drawer file component in tracker mode (EXPORT / SAVE TO USER FILES)
    await evalJs(`document.getElementById('btn-mode-toggle').click();
      document.getElementById('btn-menu').click();`);
    await sleep(700);
    await shot('desktop-drawer-file-component.png');
    await evalJs(`document.getElementById('btn-menu-close').click();
      document.getElementById('btn-mode-toggle').click();`);
    await sleep(500);
    // mobile player
    await send('Emulation.setDeviceMetricsOverride',
      { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(1000);
    await shot('mobile-player.png');
    // adaptive tracks: 4ch spreads + extra fields, 32ch drops
    await evalJs(`localStorage.removeItem('trackistPlayerFields');
      location.href = '/player/mod-0'`);
    await sleep(7000);
    console.log('mobile 4ch', await evalJs(`JSON.stringify({
      fields: window.TrackistPlayer.getPlayerFields(),
      tracks: document.querySelectorAll('.track-header[data-track-type="SequencerTrack"]').length })`));
    await evalJs(`document.getElementById('btn-play').click()`);
    await sleep(1000);
    await shot('mobile-player-4ch.png');
    await evalJs(`location.href = '/player/xm-278'`);
    await sleep(8000);
    console.log('mobile 32ch', await evalJs(`JSON.stringify({
      fields: window.TrackistPlayer.getPlayerFields(),
      tracks: document.querySelectorAll('.track-header[data-track-type="SequencerTrack"]').length,
      title: document.getElementById('player-song-title').textContent })`));
    await evalJs(`document.getElementById('btn-play').click()`);
    await sleep(1000);
    await shot('mobile-player-32ch.png');
    // mixer scroll option + empty tracks (oz, Dec 11)
    console.log('mobile 32ch empty/mixer', await evalJs(`JSON.stringify({
      empty: document.documentElement.dataset.playerEmptyTracks,
      visible: document.documentElement.dataset.playerVisibleTracks,
      strips: document.querySelectorAll('.player-chan').length,
      stripsShown: [...document.querySelectorAll('.player-chan')]
        .filter(c => getComputedStyle(c).display !== 'none').length })`));
    await evalJs(`document.getElementById('btn-mixer-scroll-toggle').click()`);
    await sleep(700);
    await shot('mobile-player-32ch-mixer-wrap.png');
    await evalJs(`document.getElementById('btn-mixer-scroll-toggle').click();
      localStorage.removeItem('trackistPlayerMixerScroll')`);
    await sleep(500);
    await shot('mobile-player-32ch-mixer-side.png');
    // regression state (oz phone, Dec 11): legacy saved
    // all-fields on the default song, mobile — tracks must
    // spread, not one track per screen
    await evalJs(`localStorage.removeItem('trackistPlayerFieldsV2');
      localStorage.setItem('trackistPlayerFields',
        JSON.stringify({inst:true,vol:true,fx:true,pan:true,del:true}));
      location.href = '/player'`);
    await sleep(7000);
    console.log('mobile saved-all-fields', await evalJs(`JSON.stringify({
      mode: window.TrackistPlayer.getPlayerFieldsMode(),
      fields: window.TrackistPlayer.getPlayerFields(),
      widths: [...document.querySelectorAll('.track-header[data-track-type="SequencerTrack"]')]
        .map((h) => Math.round(h.getBoundingClientRect().width)) })`));
    await shot('mobile-player-saved-all-fields.png');
    // demo.xrns column intelligence (oz screenshot, Dec 11):
    // 1 track, 12 note columns mostly empty, FX all zero
    await evalJs(`localStorage.removeItem('trackistPlayerShowEmpty');
      localStorage.removeItem('trackistPlayerFieldsV2');
      location.href = '/player/demo-xrns'`);
    await sleep(8000);
    console.log('mobile demo-xrns columns', await evalJs(`JSON.stringify({
      title: document.getElementById('player-song-title').textContent,
      emptyCols: document.documentElement.dataset.playerEmptyColumns,
      visibleCols: document.documentElement.dataset.playerVisibleColumns,
      noteColsShown: [...document.querySelectorAll('.track-cell .note-col')]
        .filter(c => getComputedStyle(c).display !== 'none').length,
      fxColsShown: [...document.querySelectorAll('.track-cell .effect-col')]
        .filter(c => getComputedStyle(c).display !== 'none').length,
      fields: window.TrackistPlayer.getPlayerFields(),
      mixerToggle: document.getElementById('btn-mixer-scroll-toggle').textContent,
      vizW: Math.round(document.getElementById('player-viz').getBoundingClientRect().width) })`));
    await evalJs(`document.getElementById('btn-play').click()`);
    await sleep(1000);
    await shot('mobile-player-demo-xrns.png');
    await evalJs(`localStorage.removeItem('trackistPlayerFxDigits');
      localStorage.removeItem('trackistPlayerFieldsV2');
      location.href = '/player/xm-138'`);
    await sleep(7000);
    await shot('mobile-player-dead-feelings-columns.png');
    // per-track field intelligence + XY default (oz, Dec 11)
    console.log('mobile dead-feelings track fields', await evalJs(`JSON.stringify({
      fields: window.TrackistPlayer.getPlayerFields(),
      content: window.TrackistPlayer.getTrackFieldContent(),
      shown: window.TrackistPlayer.getTrackFields(),
      fxDigits: window.TrackistPlayer.getPlayerFxDigits(),
      fxBtn: document.getElementById('btn-player-fx-digits').textContent,
      widths: [...document.querySelectorAll('.track-header[data-track-type="SequencerTrack"]')]
        .filter(h => getComputedStyle(h).display !== 'none')
        .map(h => Math.round(h.getBoundingClientRect().width)) })`));
    await evalJs(`document.getElementById('btn-play').click()`);
    await sleep(1000);
    await shot('mobile-player-dead-feelings-trackfields.png');
    // alignment under horizontal scroll (oz screenshot):
    // EMPTY widens past viewport, body scrolled, headers follow
    await evalJs(`document.getElementById('btn-player-show-empty').click()`);
    await sleep(400);
    await evalJs(`document.getElementById('pattern-scroll').scrollLeft = 60`);
    await sleep(500);
    console.log('mobile dead-feelings aligned scrolled', await evalJs(
      `JSON.stringify({
        bodyScroll: document.getElementById('pattern-scroll').scrollLeft,
        headerScroll: getComputedStyle(
          document.getElementById('track-headers'))
          .getPropertyValue('--player-header-scroll') })`));
    await shot('mobile-player-dead-feelings-aligned-scrolled.png');
    await evalJs(`document.getElementById('pattern-scroll').scrollLeft = 0;
      document.getElementById('btn-player-show-empty').click();
      document.getElementById('btn-stop').click()`);
    await sleep(400);
    // cold-boot player landing: no song id + no meaningful
    // restored song -> drawer on DEMO. reset to empty default
    // first (dead feelings autosave would suppress the drawer)
    await evalJs(`localStorage.removeItem('trackistPlayerShowEmpty');
      window.trackerApp.initDefaultSong()`);
    await sleep(1000);
    await evalJs(`location.href = '/player'`);
    await sleep(7000);
    console.log('mobile boot drawer', await evalJs(`JSON.stringify({
      open: document.getElementById('side-menu').classList.contains('open'),
      demo: document.querySelector('.vfs-pill[data-fmt="DEMO"]')
        .classList.contains('active'),
      nodes: document.querySelectorAll('.vfs-demo-node').length })`));
    await shot('mobile-player-boot-drawer-demo.png');
    await evalJs(`location.href = '/player/xm-138'`);
    await sleep(7000);
    await evalJs(`document.getElementById('btn-menu').click();`);
    await sleep(700);
    await shot('mobile-player-drawer.png');
    await evalJs(`document.getElementById('btn-menu-close').click();`);
    await evalJs(`document.getElementById('btn-mode-toggle').click();
      document.getElementById('btn-menu').click();`);
    await sleep(700);
    await shot('mobile-drawer-file-component.png');
    // mixer display modes + visualizer modes (oz ~18:22):
    // rolling stereo strips, one waveform strip, viz each mode
    await evalJs(`document.getElementById('btn-menu-close').click();
      document.getElementById('btn-mode-toggle').click();
      localStorage.removeItem('trackistPlayerMixerDisplay');
      localStorage.removeItem('trackistPlayerVizMode');
      window.TrackistPlayer.setVizMode('waveform');
      document.getElementById('btn-play').click();`);
    await sleep(2500);
    await shot('mobile-player-viz-waveform.png');
    await evalJs(`document.querySelector('.player-chan-wave').click()`);
    await sleep(1200);
    console.log('mobile mixer display', await evalJs(`JSON.stringify({
      strip0: document.querySelector('.player-chan').dataset.displayMode,
      strip1: document.querySelectorAll('.player-chan')[1]
        .dataset.displayMode })`));
    await shot('mobile-player-mixer-waveform-strip.png');
    await evalJs(`window.TrackistPlayer.setVizMode('spectrogram')`);
    await sleep(3000);
    await shot('mobile-player-viz-spectrogram.png');
    await evalJs(`window.TrackistPlayer.setVizBands(32);
      window.TrackistPlayer.setVizMode('bands')`);
    await sleep(1500);
    await shot('mobile-player-viz-bands.png');
    // share variant picker (oz ~19:34): bottom sheet rows
    await evalJs(`window.TrackistPlayer.setShareVariantPref('slug');
      document.querySelector('.player-share-btn').click()`);
    await sleep(600);
    console.log('mobile share variants', await evalJs(`JSON.stringify({
      open: !document.getElementById('share-sheet').hidden,
      rows: [...document.querySelectorAll('.share-sheet-option')]
        .map(r => r.dataset.variant),
      preferred: document.querySelector(
        '.share-sheet-option.preferred')?.dataset.variant })`));
    await shot('mobile-player-share-variants.png');
    await evalJs(`window.TrackistPlayer.closeShareSheet();
      window.TrackistPlayer.setShareVariantPref('short')`);
    await evalJs(`window.TrackistPlayer.setVizMode('waveform');
      localStorage.removeItem('trackistPlayerMixerDisplay');
      localStorage.removeItem('trackistPlayerVizMode');
      localStorage.removeItem('trackistPlayerVizBands');
      document.getElementById('btn-stop').click()`);
    ws.close();
  } finally {
    chrome.kill();
    server.close();
  }
  console.log('screenshots in', OUT);
}
main().catch((e) => { console.error('HARNESS ERROR', e); process.exit(2); });

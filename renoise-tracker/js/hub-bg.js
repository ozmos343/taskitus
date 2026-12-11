// trackist hub theme — living background.
//
// Ported faithfully, and self-contained, from the hub's DIRECTION 04
// living background as adapted for hardchats:
//   projects-hub/hardchats/hub-bg.css + hub-bg.js, which port
//   projects-hub/assets/shared/css/living-background.css,
//   assets/shared/js/glyph-field.js (ascii glyph field canvas,
//   quiet zones behind panes) and
//   assets/shared/js/living-background.js (pockets of signal,
//   pointer ripples/tears, one slow matrix column, scan sweep,
//   vhs tracking band + rare vhs flash).
// No external hub asset URLs: the code lives here, colours come from
// the hub palette tokens (--accent-green / --accent-pink /
// --accent-cyan in themes.css), fonts are the self-hosted GohuFont.
//
// Trackist adaptations, deliberately:
//   * layers paint ONLY under [data-theme="hub"] (style.css) and sit
//     below the drawer / appearance panel / modals; the app panes
//     get translucent backgrounds in hub so the field reads through
//     them without sitting on top of pattern text.
//   * quiet zones are the tracker panes (header, sidebar, pattern,
//     footer, piano), so glyphs mute behind text and keep their
//     strength at the frame edges. FIX (live check Dec 11): the
//     first cut muted far too hard — panes tile the viewport, so
//     ~3% density at ~8% alpha behind 84-92% opaque panes was
//     invisible. Panes are now framed inset (style.css) so the
//     field shows at full strength in the margins, pane opacity
//     dropped to 66-84%, and muted glyphs keep 80% alpha at 75%
//     density: unmistakably alive in a still frame, still texture
//     behind near-white pattern text.
//   * performance: a glyph canvas behind a tracker is not free.
//     Cells are larger than the hub's (13x17), devicePixelRatio is
//     capped at 1.5, twinkle ticks at 220ms with fewer cells, and
//     twinkle/pockets pause while the tab is hidden, while another
//     theme is active (body.bg-off), and halve while the transport
//     is playing. prefers-reduced-motion gets a static field and
//     no timers, no pointer answers, no glitch ticker.
//   * leaving hub adds body.bg-off (the hub system's own off-switch)
//     and clears pockets/matrix; re-entering removes it. Timers are
//     started/stopped with the theme instead of ticking forever
//     into hidden layers.

(function () {
  'use strict';

  var reduced = false;
  try {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) { /* no matchMedia: assume motion is fine */ }

  var TRIO = ['0,255,102', '255,0,200', '0,229,208']; // hub green/pink/cyan
  var TRIO_VARS = ['var(--accent-green)', 'var(--accent-pink)', 'var(--accent-cyan)'];
  var GLYPHS = ['Æ', '&', '{', '}', '?', '0', '1', 'Ø', 'ß', '£'];
  var LIGHT = ['·', ':', '·', '1', '|', '/', ':', '·'];
  var MID = ['0', '1', '?', '{', '}', '-', '+', '=', 'i', 'l', '0', '1'];
  var DENSE = ['#', '%', 'Æ', '&', 'Ø', 'ß', '£', '@', '0', 'X', 'M', '&'];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function rand(min, max) { return min + Math.random() * (max - min); }
  function isHub() { return document.documentElement.dataset.theme === 'hub'; }
  function isPlaying() {
    try { return !!(window.trackerApp && window.trackerApp.audio && window.trackerApp.audio.isPlaying); }
    catch (e) { return false; }
  }

  // ----------------------------------------------------------------
  // glyph field: ascii texture, density-graded, quiet behind panes
  // ----------------------------------------------------------------
  var canvas = document.getElementById('glyphField');
  var ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  var CELL_W = 13, CELL_H = 17;
  var cells = [];
  var QUIET_SEL = 'header, .sidebar, .pattern-view-container, footer, #piano-sheet';
  var quietRects = [];

  function hash(x, y, s) {
    var n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
    return n - Math.floor(n);
  }
  function pickFrom(arr, h) { return arr[Math.floor(h * arr.length) % arr.length]; }

  function computeQuiet() {
    quietRects = [];
    var els = document.querySelectorAll(QUIET_SEL);
    var pad = 0, H = window.innerHeight;
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      if (r.bottom < -60 || r.top > H + 60) continue;
      quietRects.push({ x0: r.left - pad, y0: r.top - pad, x1: r.right + pad, y1: r.bottom + pad });
    }
  }
  function isQuiet(cx, cy) {
    for (var i = 0; i < quietRects.length; i++) {
      var q = quietRects[i];
      if (cx >= q.x0 && cx <= q.x1 && cy >= q.y0 && cy <= q.y1) return true;
    }
    return false;
  }
  function styleFor(cell) {
    var a = cell.baseAlpha * (cell.muted ? 0.8 : 1);
    return 'rgba(' + cell.rgb + ',' + a.toFixed(2) + ')';
  }

  function drawField() {
    if (!ctx) return;
    var W = window.innerWidth, H = window.innerHeight;
    if (!W || !H) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var fillBase = 0.38; // denser than hub's 16%: panes cover most of the frame
    var cols = Math.ceil(W / CELL_W), rows = Math.ceil(H / CELL_H);
    cells = [];
    ctx.font = "12px 'GohuFont', ui-monospace, monospace";
    ctx.textBaseline = 'top';
    computeQuiet();
    for (var gy = 0; gy < rows; gy++) {
      for (var gx = 0; gx < cols; gx++) {
        var dx = Math.min(gx, cols - 1 - gx) / cols;
        var dy = Math.min(gy, rows - 1 - gy) / rows;
        var edge = 1 - Math.min(1, Math.min(dx, dy) / 0.16);
        var top = 1 - Math.min(1, gy / (rows * 0.35));
        var prob = fillBase * (0.48 + 0.85 * edge + 0.28 * top);
        var lum = 0.30 * hash(gx, gy, 2) + 0.38 * edge + 0.18 * top + 0.14 * hash(gx, gy, 3);
        var band = lum < 0.34 ? LIGHT : (lum < 0.62 ? MID : DENSE);
        var rgb = hash(gx, gy, 5) < 0.16 ? pickFrom(TRIO, hash(gx, gy, 6)) : '233,231,218';
        var muted = isQuiet(gx * CELL_W + CELL_W / 2, gy * CELL_H + CELL_H / 2);
        var cell = {
          gx: gx, gy: gy, glyph: pickFrom(band, hash(gx, gy, 4)), band: band,
          rgb: rgb, baseAlpha: 0.34 + 0.50 * lum, baseProb: prob, muted: muted,
          prob: prob * (muted ? 0.75 : 1), style: '', visible: false,
        };
        cell.style = styleFor(cell);
        cell.visible = hash(gx, gy, 1) <= cell.prob;
        cells.push(cell);
        if (cell.visible) {
          ctx.fillStyle = cell.style;
          ctx.fillText(cell.glyph, gx * CELL_W, gy * CELL_H);
        }
      }
    }
  }

  function paintCell(cell) {
    if (!ctx) return;
    ctx.font = "12px 'GohuFont', ui-monospace, monospace";
    ctx.textBaseline = 'top';
    ctx.clearRect(cell.gx * CELL_W, cell.gy * CELL_H, CELL_W, CELL_H);
    if (cell.visible) {
      ctx.fillStyle = cell.style;
      ctx.fillText(cell.glyph, cell.gx * CELL_W, cell.gy * CELL_H);
    }
  }

  var twinkleTick = 0;
  function twinkle() {
    if (reduced || document.hidden || !isHub() || !cells.length) return;
    twinkleTick++;
    // halve the work while the song is playing: the pattern editor
    // is already repainting, the field can breathe slower.
    if (isPlaying() && twinkleTick % 2 === 0) return;
    var n = 14 + Math.floor(Math.random() * 14); // 14-27 cells
    for (var i = 0; i < n; i++) {
      var cell = cells[Math.floor(Math.random() * cells.length)];
      var r = Math.random();
      if (cell.visible) {
        if (r < 0.42) cell.visible = false;
        else if (r < 0.88) {
          var g = pickFrom(cell.band, Math.random());
          if (g === cell.glyph) continue;
          cell.glyph = g;
        } else continue;
      } else {
        if (r > 0.45 || Math.random() > cell.prob) continue;
        cell.visible = true;
        cell.glyph = pickFrom(cell.band, Math.random());
      }
      paintCell(cell);
    }
  }

  // ----------------------------------------------------------------
  // living tiers: pockets, pointer answers, matrix, sweep, vhs
  // ----------------------------------------------------------------
  var pocketsEl = document.getElementById('pockets');
  var fxEl = document.getElementById('fx');
  var matrixEl = document.getElementById('matrixLayer');
  var sweepEl = document.getElementById('scanSweep');
  var staticCv = document.getElementById('vhsStatic');
  var timers = [];
  var sweepAnim = null;

  function later(fn, ms) {
    var t = setTimeout(fn, ms);
    timers.push(t);
    return t;
  }
  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
    if (sweepAnim) { sweepAnim.cancel(); sweepAnim = null; }
    if (sweepEl) sweepEl.style.opacity = '0';
    if (staticCv) staticCv.style.opacity = '0';
    document.body.classList.remove('vhs-flash');
    if (pocketsEl) pocketsEl.innerHTML = '';
    if (fxEl) fxEl.innerHTML = '';
    if (matrixEl) matrixEl.innerHTML = '';
  }
  function alive() {
    return !reduced && !document.hidden && isHub() &&
      !document.body.classList.contains('bg-off');
  }

  function spawnPocket(x, y) {
    if (!alive() || !pocketsEl || pocketsEl.childElementCount >= 3) return;
    var el = document.createElement('div');
    var col = pick(TRIO_VARS);
    var kind = Math.floor(Math.random() * 4);
    el.className = 'pocket';
    el.style.setProperty('--pk', col);
    if (kind === 0) {
      el.className += ' pk-glyphs';
      el.style.color = col;
      var s = '';
      var n = 3 + Math.floor(Math.random() * 4);
      for (var i = 0; i < n; i++) s += pick(GLYPHS) + ' ';
      el.textContent = s;
    } else if (kind === 1) {
      el.className += ' pk-streaks';
      el.style.width = Math.round(rand(80, 190)) + 'px';
    } else if (kind === 2) {
      el.className += ' pk-block';
    } else {
      el.className += ' pk-glyphblock';
      el.textContent = '01 Æ &\n{?} 0 Ø\n1 ß £ {';
    }
    var W = window.innerWidth, H = window.innerHeight;
    if (x == null) {
      if (Math.random() < 0.55) {
        if (Math.random() < 0.5) {
          x = Math.random() < 0.5 ? rand(4, W * 0.10) : rand(W * 0.86, W - 70);
          y = rand(4, H - 30);
        } else {
          y = Math.random() < 0.5 ? rand(4, H * 0.10) : rand(H * 0.88, H - 30);
          x = rand(4, W - 70);
        }
      } else { x = rand(4, W - 70); y = rand(4, H - 30); }
    }
    el.style.left = Math.max(0, Math.min(x, W - 60)) + 'px';
    el.style.top = Math.max(0, Math.min(y, H - 24)) + 'px';
    var dur = Math.round(rand(450, 1200));
    el.style.animationDuration = dur + 'ms';
    pocketsEl.appendChild(el);
    later(function () { el.remove(); }, dur + 80);
  }
  function schedulePockets() {
    later(function () {
      spawnPocket();
      if (Math.random() < 0.25) later(spawnPocket, 260);
      if (isHub()) schedulePockets();
    }, rand(1800, 5200));
  }

  // pointer answers land inside the pane under the pointer, between
  // its background and its text (z-index:-1 in an isolated stacking
  // context), or on the open-background #fx layer. Same mechanism as
  // the hub original; pane context is restored when effects end.
  function paneAt(x, y) {
    var el = document.elementFromPoint ? document.elementFromPoint(x, y) : null;
    while (el && el !== document.body && el !== document.documentElement) {
      if (el.id === 'side-menu' || el.id === 'theme-panel' ||
          el.classList.contains('modal-backdrop')) return null; // popovers stay clean
      var bg = '';
      try { bg = window.getComputedStyle(el).backgroundColor || ''; } catch (e) { /* ignore */ }
      var alpha = 0;
      if (bg.indexOf('rgba') === 0) {
        var m = bg.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([0-9.]+)\)/);
        alpha = m ? parseFloat(m[1]) : 0;
      } else if (bg.indexOf('rgb(') === 0 || bg.charAt(0) === '#') alpha = 1;
      if (alpha > 0) {
        var rect = el.getBoundingClientRect();
        return { pane: el, rx: x - rect.left, ry: y - rect.top };
      }
      el = el.parentElement;
    }
    return null;
  }
  function holdPane(pane) {
    if (!pane._lbCtx) {
      pane._lbCtx = { position: pane.style.position, isolation: pane.style.isolation };
      try {
        if (window.getComputedStyle(pane).position === 'static') pane.style.position = 'relative';
      } catch (e) { /* ignore */ }
      pane.style.isolation = 'isolate';
    }
  }
  function releasePane(pane) {
    if (!pane._lbCtx) return;
    if (pane.querySelectorAll('.fx-in-pane').length > 0) return;
    pane.style.position = pane._lbCtx.position;
    pane.style.isolation = pane._lbCtx.isolation;
    delete pane._lbCtx;
  }
  function ripple(x, y) {
    if (!alive()) return;
    var target = paneAt(x, y);
    if (target) {
      var live = target.pane.querySelectorAll('.fx-in-pane');
      if (live.length > 6) live[0].remove();
      var r = document.createElement('div');
      r.className = 'ripple fx-in-pane';
      r.style.setProperty('--pk', pick(TRIO_VARS));
      r.style.color = pick(TRIO_VARS);
      r.textContent = pick(GLYPHS);
      r.style.left = target.rx + 'px';
      r.style.top = target.ry + 'px';
      holdPane(target.pane);
      target.pane.appendChild(r);
      later(function () { r.remove(); releasePane(target.pane); }, 1560);
      return;
    }
    if (!fxEl) return;
    if (fxEl.childElementCount > 6) fxEl.removeChild(fxEl.firstChild);
    var r2 = document.createElement('div');
    r2.className = 'ripple';
    r2.style.setProperty('--pk', pick(TRIO_VARS));
    r2.style.color = pick(TRIO_VARS);
    r2.textContent = pick(GLYPHS);
    r2.style.left = x + 'px';
    r2.style.top = y + 'px';
    fxEl.appendChild(r2);
    later(function () { r2.remove(); }, 860);
  }
  function tear(x, y) {
    if (!alive()) return;
    var target = paneAt(x, y);
    if (target) {
      var live = target.pane.querySelectorAll('.fx-in-pane');
      if (live.length > 6) live[0].remove();
      var t = document.createElement('div');
      t.className = 'tear fx-in-pane';
      t.style.setProperty('--pk', pick(TRIO_VARS));
      t.style.left = target.rx + 'px';
      t.style.top = (target.ry - 5) + 'px';
      holdPane(target.pane);
      target.pane.appendChild(t);
      later(function () { t.remove(); releasePane(target.pane); }, 960);
      return;
    }
    if (!fxEl) return;
    var t2 = document.createElement('div');
    t2.className = 'tear';
    t2.style.setProperty('--pk', pick(TRIO_VARS));
    t2.style.left = x + 'px';
    t2.style.top = (y - 5) + 'px';
    fxEl.appendChild(t2);
    later(function () { t2.remove(); }, 440);
  }

  var lastMove = 0;
  window.addEventListener('pointermove', function (e) {
    if (!alive()) return;
    var now = Date.now();
    if (now - lastMove < 900) return;
    lastMove = now;
    if (Math.random() < 0.45) ripple(e.clientX, e.clientY);
    if (Math.random() < 0.28) spawnPocket(e.clientX + rand(-36, 36), e.clientY + rand(-28, 28));
  }, { passive: true });
  window.addEventListener('pointerdown', function (e) {
    if (!alive()) return;
    ripple(e.clientX, e.clientY);
    tear(e.clientX, e.clientY);
  }, { passive: true });

  // one slow dim matrix column at a time, never a rain
  function spawnMatrixColumn() {
    if (!alive() || !matrixEl || matrixEl.childElementCount > 0) return;
    var col = document.createElement('div');
    col.className = 'matrix-col';
    col.style.color = pick(TRIO_VARS);
    var len = 13 + Math.floor(Math.random() * 9);
    for (var i = 0; i < len; i++) {
      var sp = document.createElement('span');
      var t = len === 1 ? 1 : i / (len - 1);
      sp.style.opacity = (0.14 + 0.86 * t * t).toFixed(2);
      if (i === len - 1) sp.style.fontWeight = '600';
      sp.textContent = pick(GLYPHS.concat(['X', '#']));
      col.appendChild(sp);
    }
    col.style.left = Math.round(rand(6, Math.max(7, window.innerWidth - 30))) + 'px';
    var dur = Math.round(rand(6500, 9500));
    col.style.animationDuration = dur + 'ms';
    matrixEl.appendChild(col);
    var swaps = setInterval(function () {
      if (!col.parentNode) { clearInterval(swaps); return; }
      var spans = col.children;
      if (spans.length) spans[Math.floor(Math.random() * spans.length)].textContent = pick(GLYPHS);
    }, 240);
    later(function () { clearInterval(swaps); col.remove(); }, dur + 120);
  }
  function scheduleMatrix() {
    later(function () {
      spawnMatrixColumn();
      if (isHub()) scheduleMatrix();
    }, rand(9000, 20000));
  }

  function runScanSweep() {
    if (!alive() || !sweepEl || !sweepEl.animate) return;
    if (sweepAnim) sweepAnim.cancel();
    sweepAnim = sweepEl.animate([
      { transform: 'translateY(-12vh)', opacity: 0 },
      { transform: 'translateY(6vh)', opacity: 0.85, offset: 0.12 },
      { transform: 'translateY(96vh)', opacity: 0.85, offset: 0.88 },
      { transform: 'translateY(112vh)', opacity: 0 },
    ], { duration: 4200, easing: 'linear', fill: 'both' });
    sweepAnim.onfinish = function () {
      sweepAnim = null;
      if (sweepEl) sweepEl.style.opacity = '0';
    };
  }
  function scheduleScan() {
    later(function () {
      runScanSweep();
      if (isHub()) scheduleScan();
    }, rand(7000, 14000));
  }

  // rare vhs flash: static burst + frame jump, every ~55-105s
  function drawStatic() {
    if (!staticCv || !staticCv.getContext) return;
    var W = window.innerWidth, H = window.innerHeight;
    if (!W || !H) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    staticCv.width = Math.round(W * dpr);
    staticCv.height = Math.round(H * dpr);
    var c = staticCv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    var shades = ['255,255,255', '0,0,0', '233,231,218', '0,255,102', '255,0,200', '0,229,208'];
    for (var i = 0; i < 850; i++) {
      c.fillStyle = 'rgba(' + pick(shades) + ',' + rand(0.08, 0.5).toFixed(2) + ')';
      c.fillRect(rand(0, W), rand(0, H), rand(1, 26), rand(1, 3));
    }
    for (var j = 0; j < 5; j++) {
      c.fillStyle = 'rgba(255,255,255,' + rand(0.05, 0.16).toFixed(2) + ')';
      c.fillRect(0, rand(0, H), W, rand(2, 14));
    }
  }
  function triggerVhsFlash() {
    if (!alive()) return;
    drawStatic();
    if (staticCv) staticCv.style.opacity = '.20';
    document.body.classList.remove('vhs-flash');
    void document.body.offsetWidth;
    document.body.classList.add('vhs-flash');
    var f2 = later(drawStatic, 110);
    var f3 = later(drawStatic, 220);
    later(function () {
      clearTimeout(f2); clearTimeout(f3);
      document.body.classList.remove('vhs-flash');
      if (staticCv) staticCv.style.opacity = '0';
    }, 360);
  }
  function scheduleVhs() {
    later(function () {
      triggerVhsFlash();
      if (isHub()) scheduleVhs();
    }, rand(55000, 105000));
  }

  // measured glitch on chrome headings only, every ~18-40s, never
  // on pattern text, never on hovered/focused elements.
  var FX = ['fx-rgb', 'fx-jitter', 'fx-band'];
  function scheduleGlitch() {
    later(function () {
      if (alive()) {
        var pool = document.querySelectorAll(
          '.logo-badge, .song-title-box, .sidebar-tab.active, .menu-section h3, .piano-title');
        if (pool.length) {
          var el = pool[Math.floor(Math.random() * pool.length)];
          if (el && !el.contains(document.activeElement) &&
              !(el.matches && el.matches(':hover'))) {
            var c = pick(FX);
            el.classList.add('glitching', c);
            later(function () { el.classList.remove('glitching', c); }, 480);
          }
        }
      }
      if (isHub()) scheduleGlitch();
    }, rand(18000, 40000));
  }

  function bandLogo() {
    var logo = document.querySelector('.logo-badge');
    if (!logo) return;
    if (!logo.getAttribute('data-text')) logo.setAttribute('data-text', logo.textContent);
    logo.classList.add('banded');
  }

  // ----------------------------------------------------------------
  // theme lifecycle: start on hub, still on leaving
  // ----------------------------------------------------------------
  var running = false;
  var twinkleTimer = null;

  function start() {
    if (running) return;
    running = true;
    document.body.classList.remove('bg-off');
    bandLogo();
    drawField();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { if (isHub()) drawField(); });
    }
    if (reduced) return; // static field + pulse only
    twinkleTimer = setInterval(twinkle, 220);
    later(spawnPocket, 500);
    schedulePockets();
    later(function () { spawnMatrixColumn(); scheduleMatrix(); }, rand(3500, 7000));
    later(function () { runScanSweep(); scheduleScan(); }, rand(2500, 5000));
    later(function () { triggerVhsFlash(); scheduleVhs(); }, rand(40000, 75000));
    later(scheduleGlitch, rand(12000, 20000));
  }

  function stop() {
    if (!running) {
      document.body.classList.add('bg-off');
      return;
    }
    running = false;
    document.body.classList.add('bg-off');
    if (twinkleTimer) { clearInterval(twinkleTimer); twinkleTimer = null; }
    clearTimers();
  }

  function sync() { if (isHub()) start(); else stop(); }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (!isHub()) return;
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawField, 180);
  }, { passive: true });

  // themes.js flips data-theme on <html>; observe rather than
  // coupling theme logic to background logic.
  if (window.MutationObserver) {
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-theme'],
    });
  }
  sync();

  window.TrackistHubBg = { sync: sync, redraw: drawField, isRunning: function () { return running; } };
})();

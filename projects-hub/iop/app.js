/* iop open mic deck — casuconsulto.click/iop
   display mode: projector. remote mode (?mode=remote): phone controller.
   shared slide state: GET/POST /api/iop/state, display polls every 1s. */
(function () {
  'use strict';
  var TOTAL = 26;
  var SLIDES = [
    { t: 'a month since php', k: 'iop open mic — dec 8, 2026',
      h: '<h1>a month since php —<br>a tour of everything<br>i’ve been building</h1><p class="big">oz — left php wednesday, nov 11, 2026.<br>this is what that month looks like.</p>',
      say: 'i left php about a month ago. i didn’t just stay busy — i started building again. this is the whole month, in order.' },
    { t: 'the whole map', k: 'everything, on one slide',
      h: '<h2>the whole map</h2><div class="map"><span>casuconsulto.click hub</span><span>suno explorer</span><span>lyrics database</span><span>essays</span><span>journal</span><span>living wiki</span><span>ipa playground</span><span>barback</span><span>art plates</span><span>etymography / wordspace</span><span>kinesys</span><span>trackist</span><span>signals-dawapi</span><span>recovery amplified</span><span>dj guest + hate you</span><span>yung innanet archive</span><span>soundcloud archive</span><span>gigglebitch</span><span>343-engine</span><span>343-harness</span><span>tcpbot</span><span>streaming-irc</span><span>bownser / hardchats</span><span>orchestration + queue viewer</span><span>queue federation</span><span>hypr spotlight harness</span><span>hypr screenshot indexer</span><span>taskitus</span><span>markus mirror</span><span>recomp</span><span>cybergnosis</span><span>daily</span><span>muse dash</span><span>lisa letters</span></div>',
      say: 'this is the map. every project, once. the next slides walk it in order — about twenty seconds each.' },
    { t: 'getting organized', k: 'nov 11–23',
      h: '<h2>getting organized</h2><ul><li><b>nov 17</b> — suno library inventory: counting what i’ve actually made.</li><li><b>nov 22</b> — suno explorer goes public.</li><li><b>nov 23</b> — i buy casuconsulto.click and put the hub live — home base for everything.</li><li>lyrics database, essays, journal, living wiki — the writing side, all in one place.</li></ul>',
      say: 'first week out of php, i got organised. counted the songs, put the explorer up for everyone, and bought the domain that holds it all together.' },
    { t: 'etymography', k: 'screenshot — live demo',
      demo: { url: 'https://wordspace.casuconsulto.click/', label: 'etymography / wordspace — live' },
      say: 'this is the real site, running live. a word-roots explorer — click a word and see where it comes from.' },
    { t: 'etymography, what it is', k: 'words',
      h: '<h2>etymography / wordspace</h2><p class="big">a word-roots explorer.</p><ul><li><b>2,222</b> words, <b>3,019</b> connections, <b>25</b> families.</li><li>just filled in almost all the missing definitions — from 1,476 empty down to 67.</li><li>click a word, or click a piece of a word, and see every other word that shares it.</li></ul>',
      say: 'words break into pieces, and the pieces have their own history. this one started december 6 and it’s the newest thing on the list.' },
    { t: 'words', k: 'writing tools',
      h: '<h2>words</h2><ul><li><b>ipa playground</b> — how words actually sound, in the international phonetic alphabet.</li><li><b>barback</b> — writing tool: words that rhyme light up in matching colours.</li><li><b>art plates</b> — the numbered artwork from my living wiki, as a gallery.</li></ul>',
      say: 'the rest of the words side: sounds, rhymes, and the art plates that go with the writing.' },
    { t: 'music, part one', k: 'sound',
      h: '<h2>music, part one</h2><ul><li><b>suno explorer</b> — my whole suno library, searchable, linked to the lyrics and the youtube videos.</li><li><b>recovery amplified</b> — the songs about before and after recovery.</li><li><b>kinesys</b> — turns lyrics into moving visuals. next slide is the live one.</li></ul>',
      say: 'music first half: the library, the recovery songs, and kinesys — the one that makes lyrics move.' },
    { t: 'kinesys', k: 'screenshot — live demo',
      demo: { url: 'https://kinesys.casuconsulto.click/', label: 'kinesys — live' },
      say: 'this is kinesys running live. words that move in time with the music — that’s the whole idea.' },
    { t: 'kinesys, what it is', k: 'sound',
      h: '<h2>kinesys</h2><p class="big">a tool that turns lyrics into moving visuals — like a music studio that other programs can plug into and run.</p><ul><li>dj-guest proof passed <b>18/18</b> on dec 7.</li><li>next up: playbooks — reusable recipes for turning a song into a moving lyric video.</li></ul>',
      say: 'kinesys is a daw as an api — a studio other programs can drive. the dj-guest video proved it works, eighteen out of eighteen checks.' },
    { t: 'music, part two', k: 'sound',
      h: '<h2>music, part two</h2><ul><li><b>trackist</b> — a tracker that runs in the browser. next slides are the live one.</li><li><b>signals-dawapi</b> — its own separate project, a daw api — not trackist’s engine.</li><li><b>dj guest</b> dec 6 and <b>hate you</b> dec 7 — two songs i produced for my roommate dj, from his lyrics.</li><li><b>yung innanet archive</b> — 26 of 193 videos live. <b>soundcloud archive</b> — 892 tracks across 27 accounts.</li></ul>',
      say: 'second half of the music: trackist, signals as its own thing, two songs for dj in two days, and the archives — kayos’s music, and my old soundcloud.' },
    { t: 'trackist', k: 'screenshot — live demo',
      demo: { url: 'https://trackist.casuconsulto.click/', label: 'trackist — live' },
      say: 'this is trackist running live. a tracker, in the browser — that’s the whole demo.' },
    { t: 'trackist, what it is', k: 'sound',
      h: '<h2>trackist</h2><p class="big">a multi-format tracker workstation in the browser.</p><ul><li>open and edit .xrns, .mod, .xm and .s3m songs, pattern editor, sampler, mixer, synth lab.</li><li>a demo song is bundled, so it plays something right away.</li></ul>',
      say: 'trackist is the old-school way of making music — notes typed into a grid — running in a browser, and it speaks every tracker format.' },
    { t: 'pictures', k: 'glitch',
      h: '<h2>pictures</h2><ul><li><b>gigglebitch</b> — break a picture on purpose. 77 ready-made looks, 29 effects, live on the web since dec 4, plus a discord bot that makes glitches on command.</li><li><b>343-engine</b> — the datamosh engine at 343.casuconsulto.click: 271 glitch-art images, distorted in real time.</li></ul>',
      say: 'the pictures side: gigglebitch stacks effects in layers, and the 343 engine is the big glitch studio. both live, next slides.' },
    { t: '343 engine', k: 'screenshot — live demo',
      demo: { url: 'https://343.casuconsulto.click/', label: '343 engine — live' },
      say: 'this is the 343 engine running live — 271 images, distorted in real time. this one is the most me of anything on the list.' },
    { t: 'gigglebitch', k: 'screenshot — live demo',
      demo: { url: 'https://glitch.casuconsulto.click/', label: 'gigglebitch — live' },
      say: 'this is gigglebitch running live. stack the effects, watch the picture break.' },
    { t: 'gigglebitch, what it is', k: 'glitch',
      h: '<h2>gigglebitch</h2><p class="big">break a picture on purpose.</p><ul><li><b>77</b> ready-made looks, <b>29</b> effects, stacked in layers.</li><li>live api plus a discord bot — ask for a glitch in chat and it makes one.</li><li>live on the web since dec 4.</li></ul>',
      say: 'gigglebitch is my variant on the glitch apps — layers you can see, reorder, and save. the bot in discord does the same thing on command.' },
    { t: 'systems, part one', k: 'the plumbing',
      h: '<h2>systems, part one</h2><ul><li><b>343-harness</b> — created nov 29. lets my ai helpers swap providers when one runs out of quota. live dec 2, 17:46.</li><li><b>tcpbot</b> — my irc bot since 2013, 28 plugins, now plugged into the harness. live dec 2, 18:00.</li></ul>',
      say: 'the plumbing nobody sees: the harness is the exit from one provider’s quota, and tcpbot — the bot i’ve run since 2013 — is its first client.' },
    { t: 'systems, part two', k: 'the plumbing',
      h: '<h2>systems, part two</h2><ul><li><b>streaming-irc</b> — a protocol for streaming words and pictures over irc, live, as they’re made.</li><li><b>bownser / hardchats</b> — my irc, held open while i’m away, readable right here on the site.</li><li><b>orchestration + queue viewer</b> — one computer passing tasks to my other computers and to ai assistants.</li><li><b>queue federation</b> — queues helping each other out when one is low on quota.</li><li><b>hypr spotlight harness</b> + <b>hypr screenshot indexer</b> — tools on my linux machine.</li><li><b>taskitus</b> — one folder holding all the websites, the ones i built with my ai helper tacitus.</li></ul>',
      say: 'more plumbing: a streaming protocol, a bouncer, the queue system, and taskitus — that last one is the folder holding all the websites. vercel is just where the websites live online, and tacitus is my ai assistant who helps me build them.' },
    { t: 'games and tools', k: 'games + tools',
      h: '<h2>games and tools</h2><ul><li><b>cybergnosis</b> — a roguelite game in the browser. next slide is the live one.</li><li><b>recomp</b> — a catalog of game decompilations.</li><li><b>daily</b> — my daily recovery check-in, charted. next slides are the live ones.</li><li><b>muse dash</b> — everything my muse is tracking, in one place.</li><li><b>markus mirror</b> — a mirror of me, built from my character assessment. talk to it and it answers the way i would.</li></ul>',
      say: 'games and tools: a roguelite, the recomp catalog, the daily check-in, the dash, and markus — the mirror.' },
    { t: 'cybergnosis', k: 'screenshot — live demo',
      demo: { url: 'https://cybergnosis.casuconsulto.click/', label: 'cybergnosis — live' },
      say: 'cybergnosis, live. pick an archetype and survive the simulation — that’s the demo.' },
    { t: 'daily — the trend graph', k: 'screenshot — live demo',
      demo: { url: 'https://daily.casuconsulto.click/', label: 'daily — live' },
      say: 'this is daily, live — the trend graph. cravings, anxiety and depression, nov 23 to dec 8.' },
    { t: 'daily — one day, dec 7', k: 'screenshot — live demo',
      demo: { url: 'https://daily.casuconsulto.click/#day-2026-12-07', label: 'daily, dec 7 — live' },
      say: 'one actual day, dec 7. c 0, a 0, d 0 — and a lifelog entry at 02:14, “dogs go bark.”' },
    { t: 'people and recovery', k: 'people',
      h: '<h2>people and recovery</h2><ul><li><b>lisa letters</b> — a letter every week to lisa, who’s in jail in mclennan county. week 1 packet is ready except my letter.</li><li>sober since <b>sep 14, 2026</b>.</li><li>nicotine-free since <b>nov 3, 2026</b>.</li></ul>',
      say: 'the people part: a letter a week to lisa, and the two dates that make the rest of this possible.' },
    { t: 'what’s next', k: 'where it’s heading',
      h: '<h2>what’s next</h2><p class="big accent-green">next up: playbooks for kinesys — reusable recipes for turning a song into a moving lyric video.</p><ul><li>house irc network — everything talking to everything, on one network.</li><li>343 preset gallery — named glitch presets from my own eras, shareable.</li></ul>',
      say: 'what’s next is probably kinesys playbooks — the recipes, so a song becomes a video without starting from scratch every time.' },
    { t: 'thank you', k: 'close',
      h: '<h1>recovery gave me<br>the focus back.<br><span class="accent-green">this is what i did with it.</span></h1><p class="big">thank you.<br>casuconsulto.click — github ozmos343</p>',
      say: 'that’s the month. recovery gave me the focus back, and this is what i did with it. thank you.' },
    { t: 'one more thing', k: 'the last slide',
      h: '<h1>oh yeah —<br>also, this presentation<br>is another one<br>of the projects too.</h1><p class="big">built live, with a phone remote,<br>for tonight’s open mic.</p>',
      say: 'oh yeah — also, this presentation is another one of the projects too.' },
  ];

  var params = new URLSearchParams(location.search);
  var mode = params.get('mode') === 'remote' ? 'remote' : 'display';
  var current = 1;
  var lastWrite = 0;
  var stage = document.getElementById('stage');
  var bar = document.getElementById('bar');
  var counter = document.getElementById('counter');
  var remoteEl = document.getElementById('remote');
  var nowTitle = document.getElementById('nowTitle');
  var nowSay = document.getElementById('nowSay');
  var jumpList = document.getElementById('jumpList');
  var statusEl = document.getElementById('status');

  function clamp(n) { return Math.min(TOTAL, Math.max(1, n)); }

  function buildSlides() {
    SLIDES.forEach(function (s, i) {
      var div = document.createElement('section');
      div.className = 'slide';
      div.id = 'slide-' + (i + 1);
      var inner = '';
      if (s.k) inner += '<div class="kicker">' + s.k + '</div>';
      if (s.demo) {
        inner += '<div class="demo"><div class="demo-title">' + s.t + ' — live</div>'
          + '<div class="fallback" data-fallback="' + (i + 1) + '"><p>this live demo didn’t load in the slide.</p>'
          + '<a class="open-live" href="' + s.demo.url + '" target="_blank" rel="noopener">open live</a></div>'
          + '<iframe data-src="' + s.demo.url + '" title="' + s.demo.label + '" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" loading="lazy"></iframe></div>';
      } else {
        inner += s.h;
      }
      if (s.say) inner += '<p class="say"><b>say:</b> ' + s.say + '</p>';
      div.innerHTML = inner;
      stage.insertBefore(div, bar);
    });
  }

  function activateDemo(n) {
    var slide = document.getElementById('slide-' + n);
    if (!slide) return;
    var frame = slide.querySelector('iframe');
    if (!frame || frame.src) return;
    frame.src = frame.getAttribute('data-src');
    var fb = slide.querySelector('.fallback');
    var timer = setTimeout(function () {
      if (!frame.dataset.loaded && fb) fb.classList.add('show');
    }, 9000);
    frame.addEventListener('load', function () {
      frame.dataset.loaded = '1';
      clearTimeout(timer);
      if (fb) fb.classList.remove('show');
    });
  }

  function show(n, opts) {
    n = clamp(n);
    current = n;
    document.querySelectorAll('.slide').forEach(function (el, i) {
      el.classList.toggle('active', i === n - 1);
    });
    counter.textContent = n + ' / ' + TOTAL;
    var s = SLIDES[n - 1];
    nowTitle.textContent = n + '. ' + s.t;
    nowSay.innerHTML = '<b>say:</b> ' + (s.say || '');
    jumpList.querySelectorAll('button').forEach(function (b, i) {
      b.classList.toggle('current', i === n - 1);
    });
    activateDemo(n);
    if (opts && opts.write) writeState(n);
  }

  function writeState(n) {
    lastWrite = Date.now();
    fetch('/api/iop/state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slide: n }),
    }).catch(function () { /* offline — local slide still changed */ });
  }

  function poll() {
    fetch('/api/iop/state', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok && d.slide && d.slide !== current) {
          if (Date.now() - lastWrite < 1500) return; // just wrote it ourselves
          show(d.slide, {});
        }
        if (statusEl) statusEl.textContent = 'connected — slide ' + current + ' of ' + TOTAL;
      })
      .catch(function () {
        if (statusEl) statusEl.textContent = 'not connected to shared state — this device is controlling locally only';
      });
  }

  function buildJump() {
    SLIDES.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = (i + 1) + '. ' + s.t;
      b.addEventListener('click', function () { show(i + 1, { write: true }); });
      jumpList.appendChild(b);
    });
  }

  function setMode(m) {
    mode = m;
    document.body.classList.toggle('remote-mode', m === 'remote');
    var url = new URL(location.href);
    url.searchParams.set('mode', m);
    history.replaceState(null, '', url);
    document.getElementById('modeToggle').textContent = m === 'remote' ? 'switch to display' : 'switch to remote';
    document.getElementById('remoteToggle').textContent = m === 'remote' ? 'switch to display mode' : 'switch to remote mode';
  }

  buildSlides();
  buildJump();
  show(1, {});
  setMode(mode);

  document.getElementById('prevBtn').addEventListener('click', function () { show(current - 1, { write: true }); });
  document.getElementById('nextBtn').addEventListener('click', function () { show(current + 1, { write: true }); });
  document.getElementById('prevSmall').addEventListener('click', function () { show(current - 1, { write: true }); });
  document.getElementById('nextSmall').addEventListener('click', function () { show(current + 1, { write: true }); });
  document.getElementById('modeToggle').addEventListener('click', function () { setMode(mode === 'remote' ? 'display' : 'remote'); });
  document.getElementById('remoteToggle').addEventListener('click', function () { setMode(mode === 'remote' ? 'display' : 'remote'); });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); show(current + 1, { write: true }); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(current - 1, { write: true }); }
    else if (e.key === 'Home') { show(1, { write: true }); }
    else if (e.key === 'End') { show(TOTAL, { write: true }); }
  });

  // click on empty slide area advances; clicks inside a demo / link / button do not.
  stage.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('iframe, a, button, .demo')) return;
    if (t.closest('.slide')) show(current + 1, { write: true });
  });

  setInterval(poll, 1000);
  poll();
})();

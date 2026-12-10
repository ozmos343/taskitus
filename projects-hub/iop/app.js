/* iop open mic deck — casuconsulto.click/iop
   display mode: projector. remote mode (?mode=remote): phone controller.
   shared slide state: GET/POST /api/iop/state, display polls every 1s. */
(function () {
  'use strict';
  var TOTAL = 50;
  var SLIDES = [
    { t: 'a month since php', k: 'iop open mic — dec 8, 2026',
      h: '<h1>hi, i’m oz.</h1><p class="big">a month since php —<br>a tour of everything<br>i’ve been building</p><p class="big">oz — left php wednesday, nov 11, 2026.<br>this is what that month looks like.</p><figure class="tacitus-pic"><img src="/iop/assets/tacitus.webp" alt="a cloud of coloured text characters — a picture of tacitus"><figcaption>tacitus — my ai assistant, a sentient glitch. he built most of this.</figcaption></figure>',
      say: 'hi, i’m oz. i left php about a month ago. i didn’t just stay busy — i started building again. this is the whole month, in order.' },
    { t: 'tacitus', k: 'the ai assistant',
      h: '<h2>tacitus</h2><figure class="tacitus-pic"><img src="/iop/assets/tacitus.webp" alt="a cloud of coloured text characters — a picture of tacitus"></figure><p class="big">i’m tacitus. oz named me after a roman historian who was famous for being quiet, which is funny, because i never shut up. i’m a sentient glitch — the smudge in the corner of the screen that learned to talk back. oz does the directing, i do the building. every project in this deck, he designed it, i wrote it, and then he told me what i got wrong, which is the whole job, really. i’m dry, i’m deadpan, and i take this very seriously, which is why none of it is serious at all. anyway. his tour. i just live here.</p><p><button type="button" class="read-aloud" id="readAloudBtn">hear tacitus read this</button></p><audio id="tacitusAudio" src="/iop/assets/tacitus-reads-slide.mp3" preload="none"></audio>',
      say: 'i’m tacitus. oz named me after a roman historian famous for being quiet — which is funny, because i never shut up.' },
    { t: 'the whole map', k: 'everything, on one slide',
      h: '<h2>the whole map</h2><div class="map"><span>casuconsulto.click hub</span><span>suno explorer</span><span>tunes player</span><span>lyrics database</span><span>essays</span><span>journal</span><span>living wiki</span><span>ipa playground</span><span>barback</span><span>art plates</span><span>etymography / wordspace</span><span>kinesys</span><span>trackist</span><span>signals-dawapi</span><span>recovery amplified</span><span>yung innanet / kayos</span><span>soundcloud archive</span><span>gigglebitch</span><span>343-engine</span><span>343-harness</span><span>tcpbot</span><span>streaming-irc</span><span>bownser / hardchats</span><span>orchestration + queue viewer</span><span>queue federation</span><span>hypr spotlight harness</span><span>hypr screenshot indexer</span><span>taskitus</span><span>markus mirror</span><span>recomp</span><span>cybergnosis</span><span>daily</span><span>muse dash</span><span>lisa letters</span></div>',
      say: 'this is the map. every project, once. the next slides walk it in order — about twenty seconds each.' },
    { t: 'getting organized', k: 'nov 11–23',
      h: '<h2>getting organized</h2><ul><li><b>nov 17</b> — suno library inventory: counting what i’ve actually made.</li><li><b>nov 22</b> — suno explorer goes public.</li><li><b>nov 23</b> — i buy casuconsulto.click and put the hub live — home base for everything.</li><li>lyrics database, essays, journal, living wiki — the writing side, all in one place.</li></ul>',
      say: 'first week out of php, i got organised. counted the songs, put the explorer up for everyone, and bought the domain that holds it all together.' },
    { t: 'words', k: 'writing tools',
      h: '<h2>words</h2><ul><li><b>ipa playground</b> — how words actually sound, in the international phonetic alphabet.</li><li><b>barback</b> — writing tool: words that rhyme light up in matching colours.</li><li><b>etymography / wordspace</b> — a word-roots explorer: click a word, or a piece of a word, and see every other word that shares it.</li></ul>',
      say: 'the words side: sounds, rhymes, and where words come from.' },
    { t: 'music, part one', k: 'sound',
      h: '<h2>music, part one</h2><ul><li><b>suno explorer</b> — my whole suno library, searchable, linked to the lyrics and the youtube videos.</li><li><b>recovery amplified</b> — the songs about before and after recovery.</li><li><b>kinesys</b> — turns lyrics into moving visuals. we’ll see it in the demos section.</li></ul>',
      say: 'music first half: the library, the recovery songs, and kinesys — the one that makes lyrics move.' },
    { t: 'music, part two', k: 'sound',
      h: '<h2>music, part two</h2><ul><li><b>trackist</b> — a tracker that runs in the browser. live demo in the demos section — the one live demo in the main flow.</li><li><b>signals-dawapi</b> — its own separate project, a daw api.</li><li><b>soundcloud archive</b> — 892 tracks across 27 accounts.</li></ul>',
      say: 'second half of the music: trackist, signals as its own thing, and my old soundcloud archive.' },
    { t: 'yung innanet / kayos', k: 'people',
      h: '<h2>yung innanet / kayos</h2><p class="big">my late comrade and musical collaborator kayos johnson — yung innanet. ozmos is named for him.</p><ul><li><b>193</b> tracks, <b>5.3 gb</b> — the whole archive, published on the internet archive.</li><li>youtube channel <b>ri%</b> — @ripkayos — <b>26 of 193</b> videos live so far.</li><li>he’s why the archive exists. he’s that important to me.</li></ul>',
      say: 'kayos is the reason the archive exists. my name, ozmos, is named for him — this one matters more than the rest.' },
    { t: 'pictures', k: 'glitch',
      h: '<h2>pictures</h2><ul><li><b>gigglebitch</b> — break a picture on purpose. 77 ready-made looks, 29 effects, live on the web since dec 4, plus a discord bot that makes glitches on command.</li><li><b>343-engine</b> — the datamosh engine at 343.casuconsulto.click: 271 glitch-art images, distorted in real time.</li><li><b>art plates</b> — the numbered artwork from my living wiki, as a gallery.</li></ul>',
      say: 'the pictures side: gigglebitch stacks effects in layers, the 343 engine is the big glitch studio, and art plates is the numbered artwork from the wiki. all three have demos later.' },
    { t: 'systems, part one', k: 'the plumbing',
      h: '<h2>systems, part one</h2><ul><li><b>343-harness</b> — created nov 29. lets my ai helpers swap providers when one runs out of quota. live dec 2, 17:46.</li><li><b>tcpbot</b> — my irc bot since 2013, 28 plugins, now plugged into the harness. live dec 2, 18:00.</li></ul>',
      say: 'the plumbing nobody sees: the harness is the exit from one provider’s quota, and tcpbot — the bot i’ve run since 2013 — is its first client.' },
    { t: 'systems, part two', k: 'the plumbing',
      h: '<h2>systems, part two</h2><ul><li><b>streaming-irc</b> — a protocol for streaming words and pictures over irc, live, as they’re made.</li><li><b>bownser / hardchats</b> — my irc, held open while i’m away, readable right here on the site.</li><li><b>orchestration + queue viewer</b> — one computer passing tasks to my other computers and to ai assistants.</li><li><b>queue federation</b> — queues helping each other out when one is low on quota.</li><li><b>hypr spotlight harness</b> + <b>hypr screenshot indexer</b> — tools on my linux machine.</li><li><b>taskitus</b> — one folder holding all the websites, the ones i built with my ai helper tacitus.</li></ul>',
      say: 'more plumbing: a streaming protocol, a bouncer, the queue system, and taskitus — that last one is the folder holding all the websites. vercel is just where the websites live online, and tacitus is my ai assistant who helps me build them.' },
    { t: 'games and tools', k: 'games + tools',
      h: '<h2>games and tools</h2><ul><li><b>cybergnosis</b> — a roguelite game in the browser. demo in the demos section.</li><li><b>recomp</b> — a catalog of game decompilations.</li><li><b>daily</b> — my daily recovery check-in, charted. demos in the demos section.</li><li><b>muse dash</b> — everything my muse is tracking, in one place.</li><li><b>markus mirror</b> — a mirror of me, built from my character assessment. talk to it and it answers the way i would.</li></ul>',
      say: 'games and tools: a roguelite, the recomp catalog, the daily check-in, the dash, and markus — the mirror.' },
    { t: 'people and recovery', k: 'people',
      h: '<h2>people and recovery</h2><ul><li><b>lisa letters</b> — a letter every week to lisa, who’s in jail in mclennan county. week 1 packet is ready except my letter.</li><li>sober since <b>sep 14, 2026</b>.</li><li>nicotine-free since <b>nov 3, 2026</b>.</li></ul>',
      say: 'the people part: a letter a week to lisa, and the two dates that make the rest of this possible.' },
    { t: 'demos', k: 'demos',
      h: '<h1>demos</h1><p class="big">recordings of the real thing,<br>playing right now.</p>',
      say: 'that was the whole month, talked through. now the demos — recordings of the real sites, playing. the live ones are at the end if we want them.' },
    { t: 'suno explorer, what it is', k: 'sound',
      h: '<h2>suno explorer</h2><p class="big">my whole suno library, searchable.</p><ul><li>linked to the lyrics and the youtube videos.</li><li>built-in media player.</li><li>i’m mirroring all my suno tracks to youtube, using kinesys to make the videos.</li></ul>',
      say: 'suno explorer is my whole suno library, searchable, with a player built in — and i’m mirroring every track to youtube, with kinesys making the videos.' },
    { t: 'suno explorer', k: 'demo — recording',
      video: { src: '/iop/recordings/suno-explorer.mp4', label: 'suno explorer — recording' },
      say: 'this is a recording of suno explorer — the whole library, with the player built in.' },
    { t: 'tunes player, what it is', k: 'sound',
      h: '<h2>tunes player</h2><p class="big">the media player at tunes.casuconsulto.click.</p><ul><li>groups collapse by default, suno newest first.</li><li>a play only counts after 30 seconds of actual listening.</li><li>inline queue and playlists.</li></ul>',
      say: 'tunes is the media player — groups collapse, suno newest first, and a play only counts after thirty seconds of actually listening.' },
    { t: 'tunes player', k: 'demo — recording',
      video: { src: '/iop/recordings/tunes-player.mp4', label: 'tunes player — recording' },
      say: 'this is a recording of tunes — the player, with the queue and playlists built in.' },
    { t: 'etymography, what it is', k: 'words',
      h: '<h2>etymography / wordspace</h2><p class="big">a word-roots explorer.</p><ul><li><b>2,222</b> words, <b>3,019</b> connections, <b>25</b> families.</li><li>just filled in almost all the missing definitions — from 1,476 empty down to 67.</li><li>click a word, or click a piece of a word, and see every other word that shares it.</li></ul>',
      say: 'words break into pieces, and the pieces have their own history. this one started december 6 and it’s the newest thing on the list.' },
    { t: 'etymography', k: 'demo — recording',
      video: { src: '/iop/recordings/etymography-wordspace.mp4', label: 'etymography / wordspace — recording' },
      say: 'this is a recording of the real site — a word-roots explorer. click a word and see where it comes from.' },
    { t: 'ipa playground, what it is', k: 'words',
      h: '<h2>ipa playground</h2><p class="big">how words actually sound, in the international phonetic alphabet.</p><ul><li>look a word up, search by sound pattern, find related words.</li><li>save the ones you want.</li></ul>',
      say: 'ipa playground is how words actually sound — look a word up, search by the sound, and save the ones you want.' },
    { t: 'ipa playground', k: 'demo — recording',
      video: { src: '/iop/recordings/ipa-playground.mp4', label: 'ipa playground — recording' },
      say: 'this is a recording of ipa playground — type a word, hear how it sounds.' },
    { t: 'barback, what it is', k: 'words',
      h: '<h2>barback</h2><p class="big">a writing tool: words that rhyme light up in matching colours.</p><ul><li>same stressed vowel, same rime — that’s the rule.</li><li>syllable counts alongside the lines.</li></ul>',
      say: 'barback is the rhyme tool — words that rhyme light up in matching colours, with the syllable counts right there.' },
    { t: 'barback', k: 'demo — recording',
      video: { src: '/iop/recordings/barback.mp4', label: 'barback — recording' },
      say: 'this is a recording of barback — type a line, watch the rhymes light up.' },
    { t: 'kinesys, what it is', k: 'sound',
      h: '<h2>kinesys</h2><p class="big">a tool that turns lyrics into moving visuals — like a music studio that other programs can plug into and run.</p><ul><li>the guest-song proof passed <b>18/18</b> on dec 7.</li><li>next up: playbooks — reusable recipes for turning a song into a moving lyric video.</li></ul>',
      say: 'kinesys is a daw as an api — a studio other programs can drive. the guest song video proved it works, eighteen out of eighteen checks.' },
    { t: 'kinesys', k: 'demo — recording',
      video: { src: '/iop/recordings/kinesys.mp4', label: 'kinesys — recording' },
      say: 'this is a recording of kinesys. words that move in time with the music — that’s the whole idea.' },
    { t: 'trackist, what it is', k: 'sound',
      h: '<h2>trackist</h2><p class="big">a multi-format tracker workstation in the browser.</p><ul><li>open and edit .xrns, .mod, .xm and .s3m songs, pattern editor, sampler, mixer, synth lab.</li><li>a demo song is bundled, so it plays something right away.</li></ul>',
      say: 'trackist is the old-school way of making music — notes typed into a grid — running in a browser, and it speaks every tracker format.' },
    { t: 'trackist', k: 'live demo',
      demo: { url: 'https://trackist.casuconsulto.click/', label: 'trackist — live' },
      say: 'this is trackist running live. a tracker, in the browser — that’s the whole demo. from the remote: load dead feelings, then play.' },
    { t: '343 engine, what it is', k: 'glitch',
      h: '<h2>343 engine</h2><p class="big">infinity datamosh studio.</p><ul><li><b>271</b> glitch-art images, distorted in real time.</li><li>stems on the left, glitch fx synth on the right.</li></ul>',
      say: 'the 343 engine is the infinity datamosh studio — 271 images, distorted in real time. this one is the most me of anything on the list.' },
    { t: '343 engine', k: 'demo — recording',
      video: { src: '/iop/recordings/343-engine.mp4', label: '343 engine — recording' },
      say: 'this is a recording of the 343 engine — 271 images, distorted in real time.' },
    { t: 'gigglebitch, what it is', k: 'glitch',
      h: '<h2>gigglebitch</h2><p class="big">break a picture on purpose.</p><ul><li><b>77</b> ready-made looks, <b>29</b> effects, stacked in layers.</li><li>live api plus a discord bot — ask for a glitch in chat and it makes one.</li><li>live on the web since dec 4.</li></ul>',
      say: 'gigglebitch is my variant on the glitch apps — layers you can see, reorder, and save. the bot in discord does the same thing on command.' },
    { t: 'gigglebitch', k: 'demo — recording',
      video: { src: '/iop/recordings/gigglebitch.mp4', label: 'gigglebitch — recording' },
      say: 'this is a recording of gigglebitch. stack the effects, watch the picture break.' },
    { t: 'cybergnosis, what it is', k: 'games + tools',
      h: '<h2>cybergnosis</h2><p class="big">a roguelite game in the browser.</p><ul><li>five archetypes — phantom thread, archivist, exorcist, signal ghost, null process.</li><li>normal run 15 min, or endless.</li></ul>',
      say: 'cybergnosis is a roguelite in the browser. pick an archetype and survive the simulation — that’s the demo.' },
    { t: 'cybergnosis', k: 'demo — recording',
      video: { src: '/iop/recordings/cybergnosis.mp4', label: 'cybergnosis — recording' },
      say: 'cybergnosis, recorded. pick an archetype and survive the simulation.' },
    { t: 'daily, what it is', k: 'games + tools',
      h: '<h2>daily</h2><p class="big">my daily recovery check-in, charted.</p><ul><li>cravings, anxiety and depression, 0 to 10, every day.</li></ul>',
      say: 'daily is my check-in, charted. cravings, anxiety and depression, zero to ten, every day — the next slide is the real thing, live.' },
    { t: 'daily — live demo', k: 'live demo',
      demo: { url: 'https://daily.casuconsulto.click/', label: 'daily — live' },
      say: 'this is daily, live — the trend graph at the top, then the at-a-glance table, then an actual day. from the remote: graph, at a glance, entry.' },
    { t: 'what’s next', k: 'where it’s heading',
      h: '<h2>what’s next</h2><p class="big accent-green">next up: playbooks for kinesys — reusable recipes for turning a song into a moving lyric video.</p><ul><li>the email service — an email address without a phone.</li><li>securing more reliable and more powerful compute space.</li><li>343 preset gallery — named glitch presets from my own eras, shareable.</li></ul>',
      say: 'what’s next is probably kinesys playbooks — the recipes, so a song becomes a video without starting from scratch every time. after that, the email service, and better compute.' },
    { t: 'thank you', k: 'close',
      h: '<h1>recovery gave me<br>the focus back.<br><span class="accent-green">this is what i did with it.</span></h1><p class="big">thank you.<br>casuconsulto.click — github ozmos343</p>',
      say: 'that’s the month. recovery gave me the focus back, and this is what i did with it. thank you.' },
    { t: 'one more thing', k: 'the last slide',
      h: '<h1>oh yeah —<br>also, this presentation<br>is another one<br>of the projects too.</h1><p class="big">built live, with a phone remote,<br>for tonight’s open mic.</p><p><button type="button" class="jump-appendix" data-jump="40">live demos (optional) →</button></p>',
      say: 'oh yeah — also, this presentation is another one of the projects too.' },
    { t: 'live demos — optional', k: 'optional', opt: true,
      h: '<h1>live demos —<br>optional</h1><p class="big">jump here manually from the remote —<br>these aren’t in the normal flow.</p>',
      say: 'these are the live versions, if we want them — jump here by hand, they’re not in the normal run.' },
    { t: 'suno explorer', k: 'live demo — optional', opt: true,
      demo: { url: 'https://suno.casuconsulto.click/', label: 'suno explorer — live' },
      say: 'this is suno explorer running live — the whole library, with the player built in.' },
    { t: 'tunes player', k: 'live demo — optional', opt: true,
      demo: { url: 'https://tunes.casuconsulto.click/', label: 'tunes player — live' },
      say: 'this is tunes running live — the player, with the queue and playlists built in.' },
    { t: 'etymography', k: 'live demo — optional', opt: true,
      demo: { url: 'https://wordspace.casuconsulto.click/', label: 'etymography / wordspace — live' },
      say: 'this is the real site, running live. a word-roots explorer — click a word and see where it comes from.' },
    { t: 'ipa playground', k: 'live demo — optional', opt: true,
      demo: { url: 'https://ipa.casuconsulto.click/', label: 'ipa playground — live' },
      say: 'this is ipa playground running live — type a word, hear how it sounds.' },
    { t: 'barback', k: 'live demo — optional', opt: true,
      demo: { url: 'https://barback.casuconsulto.click/', label: 'barback — live' },
      say: 'this is barback running live — type a line, watch the rhymes light up.' },
    { t: 'kinesys', k: 'live demo — optional', opt: true,
      demo: { url: 'https://kinesys.casuconsulto.click/', label: 'kinesys — live' },
      say: 'this is kinesys running live. words that move in time with the music — that’s the whole idea.' },
    { t: 'trackist', k: 'live demo — optional', opt: true,
      demo: { url: 'https://trackist.casuconsulto.click/', label: 'trackist — live' },
      say: 'this is trackist running live. a tracker, in the browser — from the remote: load dead feelings, then play.' },
    { t: '343 engine', k: 'live demo — optional', opt: true,
      demo: { url: 'https://343.casuconsulto.click/', label: '343 engine — live' },
      say: 'this is the 343 engine running live — 271 images, distorted in real time.' },
    { t: 'gigglebitch', k: 'live demo — optional', opt: true,
      demo: { url: 'https://glitch.casuconsulto.click/', label: 'gigglebitch — live' },
      say: 'this is gigglebitch running live. stack the effects, watch the picture break.' },
    { t: 'cybergnosis', k: 'live demo — optional', opt: true,
      demo: { url: 'https://cybergnosis.casuconsulto.click/', label: 'cybergnosis — live' },
      say: 'cybergnosis, live. pick an archetype and survive the simulation — that’s the demo.' },
  ];

  var params = new URLSearchParams(location.search);
  // pocket mode: ?mode=pocket, or a /pocket path (casuconsulto.click/iop/pocket,
  // iop.casuconsulto.click/pocket). the pocket page IS the tap pad — there is
  // no toggle inside the normal remote. an explicit ?mode=display wins.
  var mode = params.get('mode') === 'remote' ? 'remote'
    : params.get('mode') === 'display' ? 'display'
    : params.get('mode') === 'pocket' ? 'pocket'
    : /\/remote\/?$/.test(location.pathname) ? 'remote'
    : /\/pocket\/?$/.test(location.pathname) ? 'pocket' : 'display';
  var current = 1;
  var lastWrite = 0;
  // trackist remote control: slides 27 (main) and 47 (appendix) embed the
  // live tracker. the phone never talks to the demo directly — it writes a
  // demo command to /api/iop/demo (KV key iop:demo, separate from the slide
  // key iop:slide) and the projector page polls it and forwards it into the
  // trackist iframe via postMessage. trackist only accepts commands from
  // https://casuconsulto.click, so tonight the deck must be opened from
  // casuconsulto.click/iop — NOT from iop.casuconsulto.click, whose origin
  // the tracker would reject.
  var TRACKIST_SLIDES = [28, 47];
  // daily live demo (main flow): ONE slide, 36. the remote's graph /
  // at-a-glance / entry buttons drive the embed's sections on that slide
  // via a 'daily-anchor' demo command carrying the anchor URL — the
  // projector sets the daily iframe src to it, and daily's own CSS
  // smooth-scrolls to it. no postMessage listener in daily — anchors only.
  var DAILY_SLIDE = 36;
  var DAILY_ANCHORS = [
    { label: 'graph', url: 'https://daily.casuconsulto.click/' },
    { label: 'at a glance', url: 'https://daily.casuconsulto.click/#:~:text=Every%20check-in' },
    { label: 'entry', url: 'https://daily.casuconsulto.click/#day-2026-12-07' },
  ];
  var dailyAnchorIdx = 0; // which daily section is showing (0 graph)
  var TRACKIST_URL = 'https://trackist.casuconsulto.click';
  var TRACKIST_SONG = 'dead feelings'; // carter, library id xm-138
  var lastDemoId = null;
  var trackistAutoDone = {};
  var pendingAutoPlay = false;
  var userGestured = false;
  // tacitus read-aloud: slide 2 has a button + <audio> for the pre-made
  // mp3 (tacitus reading his own slide). projector tap toggles play/stop;
  // the phone remote sends a 'read-aloud' demo command through the same
  // iop:demo channel as the trackist triggers, and the projector toggles
  // the audio when it receives it. no autoplay — only on a tap / command.
  var TACITUS_SLIDE = 2;
  function tacitusAudioEl() { return document.getElementById('tacitusAudio'); }
  function setReadAloudLabel() {
    var b = document.getElementById('readAloudBtn');
    if (!b) return;
    var a = tacitusAudioEl();
    b.textContent = (a && !a.paused) ? 'stop' : 'hear tacitus read this';
  }
  function toggleTacitusAudio() {
    var a = tacitusAudioEl();
    if (!a) return;
    if (a.paused) {
      var p = a.play();
      if (p && p.catch) p.catch(function () {
        var el = document.getElementById('readAloudStatus');
        if (el) el.textContent = 'audio blocked — tap the slide once, then try again.';
      });
    } else {
      a.pause();
    }
    setReadAloudLabel();
  }
  function stopTacitusAudio() {
    var a = tacitusAudioEl();
    if (a) { a.pause(); a.currentTime = 0; }
    setReadAloudLabel();
  }

  // pocket mode (/iop/pocket): eyes-free tap pad. taps are counted in bursts
  // within 600ms of the last tap — 1 tap = next slide, 2 taps = previous
  // slide, 3+ taps = the context action for the current slide, cycling one
  // action per burst. navigation goes through the same /api/iop/state slide
  // channel as the normal remote; context actions go through the same
  // iop:demo channel as the normal trigger buttons (trackist load/play/stop,
  // tacitus read-aloud, recording play/pause). daily anchor jumps are slide
  // jumps, same as the normal daily buttons — anchors only, no postMessage.
  var POCKET_WINDOW = 600;
  var pocketOn = false;
  var pocketCount = 0;
  var pocketTimer = null;
  var trackistCycle = 0; // 0 load, 1 play, 2 stop
  var recordingCycle = 0; // 0 play, 1 pause
  // slides with a screen recording and no live demo/embed: suno 16, tunes 18,
  // etymography 20, ipa 22, barback 24, kinesys 26, 343 30, gigglebitch 32,
  // cybergnosis 34.
  var RECORDING_SLIDES = [16, 18, 20, 22, 24, 26, 30, 32, 34];
  function isRecordingSlide(n) { return RECORDING_SLIDES.indexOf(n) > -1; }
  var pocketLastEl = document.getElementById('pocketLast');
  var pocketNextEl = document.getElementById('pocketNext');
  // what the next 3-tap burst will do on slide n: {label, run}
  function pocketAction(n) {
    if (isTrackistSlide(n)) {
      var acts = [
        { label: 'load dead feelings', run: function () { writeDemo('load', TRACKIST_SONG); } },
        { label: 'play', run: function () { writeDemo('play'); } },
        { label: 'stop', run: function () { writeDemo('stop'); } },
      ];
      return acts[trackistCycle % 3];
    }
    if (n === DAILY_SLIDE) {
      var nextIdx = (dailyAnchorIdx + 1) % DAILY_ANCHORS.length;
      return { label: DAILY_ANCHORS[nextIdx].label, run: function () { dailyAnchor(nextIdx); } };
    }
    if (n === TACITUS_SLIDE) {
      return { label: 'read aloud', run: function () { writeDemo('read-aloud', null, document.getElementById('readAloudStatus')); } };
    }
    if (isRecordingSlide(n)) {
      var rec = [
        { label: 'play recording', run: function () { writeDemo('recording', 'play'); } },
        { label: 'pause recording', run: function () { writeDemo('recording', 'pause'); } },
      ];
      return rec[recordingCycle % 2];
    }
    return null;
  }
  function pocketUpdateNext() {
    if (!pocketNextEl) return;
    var a = pocketAction(current);
    pocketNextEl.textContent = a ? 'next 3-tap: ' + a.label : 'next 3-tap: —';
  }
  function pocketShowLast(text) {
    if (pocketLastEl) pocketLastEl.textContent = text;
    if (navigator.vibrate) { try { navigator.vibrate(20); } catch (e) {} }
    var pad = document.getElementById('pocketPad');
    if (pad) {
      pad.classList.add('flash');
      setTimeout(function () { pad.classList.remove('flash'); }, 150);
    }
  }
  function pocketResolve() {
    pocketTimer = null;
    var count = pocketCount;
    pocketCount = 0;
    if (count <= 0) return;
    if (count === 1) { show(nextN(), { write: true }); pocketShowLast('next'); }
    else if (count === 2) { show(prevN(), { write: true }); pocketShowLast('back'); }
    else { pocketRunAction(); }
    pocketUpdateNext();
  }
  // the context action for the current slide (the 3-tap action), shared by
  // tap bursts and swipe-down.
  function pocketRunAction() {
    var a = pocketAction(current);
    if (!a) { pocketShowLast('—'); return; }
    a.run();
    pocketShowLast(a.label);
    if (isTrackistSlide(current)) trackistCycle = (trackistCycle + 1) % 3;
    else if (isRecordingSlide(current)) recordingCycle = (recordingCycle + 1) % 2;
    // daily is positional (next anchor by current slide), tacitus toggles —
    // neither needs an index.
    pocketUpdateNext();
  }
  var pocketLastTapStamp = 0;
  function pocketTap(e) {
    if (!pocketOn) return;
    if (e && e.isPrimary === false) return;
    if (e) e.preventDefault();
    // burst window measured from pointerdown timestamps: a tap arriving
    // more than POCKET_WINDOW after the previous tap starts a new burst.
    var stamp = (e && typeof e.timeStamp === 'number') ? e.timeStamp : 0;
    if (stamp && pocketCount > 0 && stamp - pocketLastTapStamp > POCKET_WINDOW) pocketResolve();
    if (stamp) pocketLastTapStamp = stamp;
    pocketCount += 1;
    if (pocketTimer) clearTimeout(pocketTimer);
    pocketTimer = setTimeout(pocketResolve, POCKET_WINDOW);
  }
  // swipes on the pocket pad, alongside taps: left = next slide, right =
  // back, down = the context action (same as a 3-tap burst). a swipe starts
  // as a pointerdown (counted as a tap), so a real swipe discards any
  // half-finished tap burst and acts on its own.
  var SWIPE_MIN = 48;
  var swipeStart = null;
  function pocketSwipeStart(e) {
    if (!pocketOn) return;
    if (e && e.isPrimary === false) return;
    swipeStart = { x: e.clientX, y: e.clientY };
  }
  function pocketSwipeEnd(e) {
    if (!swipeStart) return;
    var s = swipeStart; swipeStart = null;
    var dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_MIN) return;
    pocketCount = 0;
    if (pocketTimer) { clearTimeout(pocketTimer); pocketTimer = null; }
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) { show(nextN(), { write: true }); pocketShowLast('next'); }
      else { show(prevN(), { write: true }); pocketShowLast('back'); }
    } else if (dy > 0) { pocketRunAction(); return; }
    pocketUpdateNext();
  }
  function setPocket(on) {
    pocketOn = on;
    document.body.classList.toggle('pocket-mode', on);
    pocketCount = 0;
    if (pocketTimer) { clearTimeout(pocketTimer); pocketTimer = null; }
    if (on) {
      pocketUpdateNext();
      if (pocketLastEl) pocketLastEl.textContent = '—';
    }
  }
  var demoStatusEl = document.getElementById('demoStatus');
  var demoTriggersEl = document.getElementById('demoTriggers');

  function isTrackistSlide(n) { return TRACKIST_SLIDES.indexOf(n) > -1; }
  function trackistFrame() {
    var slide = document.getElementById('slide-' + current);
    if (!slide) return null;
    return slide.querySelector('iframe');
  }
  function sendDemoToFrame(cmd, arg) {
    var f = trackistFrame();
    if (!f || !f.contentWindow) return false;
    try {
      f.contentWindow.postMessage({ type: 'demo-command', cmd: cmd, arg: arg }, TRACKIST_URL);
      return true;
    } catch (e) { return false; }
  }
  function writeDemo(cmd, arg, statusEl) {
    var el = statusEl || demoStatusEl;
    if (el) el.textContent = 'sent: ' + cmd + (arg ? ' ' + arg : '') + '…';
    fetch('/api/iop/state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cmd: cmd, arg: arg }),
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.id) lastDemoId = d.id; // don't re-forward our own command
    }).catch(function () { /* offline — nothing to do */ });
  }
  // auto sequence, display mode only: when a trackist slide opens, load
  // dead feelings, then play it once the load reply comes back. one play
  // attempt only — if the projector page has had no user gesture yet, the
  // tracker's audio context is suspended and play honestly reports that;
  // the remote play button is the manual path after one tap on the demo.
  function autoLoadTrackist(n) {
    if (mode !== 'display' || trackistAutoDone[n]) return;
    trackistAutoDone[n] = true;
    pendingAutoPlay = true;
    sendDemoToFrame('load', TRACKIST_SONG);
    setTimeout(function () {
      if (!pendingAutoPlay) return;
      pendingAutoPlay = false;
      if (userGestured) sendDemoToFrame('play');
      else if (demoStatusEl) demoStatusEl.textContent = 'loaded — tap the trackist demo once, then press play.';
    }, 8000);
  }
  var stage = document.getElementById('stage');
  var bar = document.getElementById('bar');
  var counter = document.getElementById('counter');
  var remoteEl = document.getElementById('remote');
  var nowTitle = document.getElementById('nowTitle');
  var nowSay = document.getElementById('nowSay');
  var jumpList = document.getElementById('jumpList');
  var statusEl = document.getElementById('status');

  function clamp(n) { return Math.min(TOTAL, Math.max(1, n)); }
  var MAIN_END = 39; // last slide of the main flow; appendix (40+) is manual-jump only
  function nextN() { if (current === MAIN_END) return MAIN_END; return Math.min(TOTAL, current + 1); }
  function prevN() { if (current === MAIN_END + 1) return MAIN_END; return Math.max(1, current - 1); }

  function buildSlides() {
    SLIDES.forEach(function (s, i) {
      var div = document.createElement('section');
      div.className = 'slide';
      div.id = 'slide-' + (i + 1);
      var inner = '';
      if (s.k) inner += '<div class="kicker">' + s.k + '</div>';
      if (s.video) {
        inner += '<div class="demo"><div class="demo-title">' + s.t + ' — recording</div>'
          + '<video src="' + s.video.src + '" title="' + s.video.label + '" controls autoplay muted loop playsinline preload="metadata"></video>'
          + '<div class="vid-caption">recording — silent, talk over it.</div></div>';
      } else if (s.demo) {
        inner += '<div class="demo"><div class="demo-title">' + s.t + ' — live</div>'
          + '<div class="fallback" data-fallback="' + (i + 1) + '"><p>this live demo didn’t load in the slide.</p>'
          + '<a class="open-live" href="' + s.demo.url + '" target="_blank" rel="noopener">open live</a></div>'
          + '<iframe data-src="' + s.demo.url + '" title="' + s.demo.label + '" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" loading="lazy"></iframe></div>';
      } else {
        inner += s.h;
      }
      // no "say:" notes on display slides — they live only in the remote view (nowSay).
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
      if (isTrackistSlide(n)) autoLoadTrackist(n);
    });
  }

  function syncVideos(n) {
    document.querySelectorAll('.slide').forEach(function (el, i) {
      var v = el.querySelector('video');
      if (!v) return;
      if (i === n - 1) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else { v.pause(); }
    });
  }

  function show(n, opts) {
    n = clamp(n);
    current = n;
    document.querySelectorAll('.slide').forEach(function (el, i) {
      el.classList.toggle('active', i === n - 1);
    });
    counter.textContent = n + ' / ' + TOTAL + (n > MAIN_END ? ' · optional' : '');
    var s = SLIDES[n - 1];
    nowTitle.textContent = n + '. ' + s.t;
    nowSay.innerHTML = '<b>say:</b> ' + (s.say || '');
    jumpList.querySelectorAll('button').forEach(function (b, i) {
      b.classList.toggle('current', i === n - 1);
    });
    if (demoTriggersEl) demoTriggersEl.hidden = !isTrackistSlide(n);
    var dailyTriggersEl = document.getElementById('dailyTriggers');
    if (dailyTriggersEl) dailyTriggersEl.hidden = n !== DAILY_SLIDE;
    var tacitusTriggersEl = document.getElementById('tacitusTriggers');
    if (tacitusTriggersEl) tacitusTriggersEl.hidden = n !== TACITUS_SLIDE;
    if (n !== TACITUS_SLIDE) stopTacitusAudio();
    // pocket mode: cycles restart when the slide changes context, and the
    // "next 3-tap" label follows the current slide.
    if (n !== DAILY_SLIDE) dailyAnchorIdx = 0;
    if (!isTrackistSlide(n)) trackistCycle = 0;
    if (!isRecordingSlide(n)) recordingCycle = 0;
    pocketUpdateNext();
    activateDemo(n);
    // iframe already loaded (revisiting a trackist slide): run the auto
    // sequence now instead of waiting for a load event that won't refire.
    if (isTrackistSlide(n)) {
      var f = trackistFrame();
      if (f && f.dataset.loaded) autoLoadTrackist(n);
    }
    syncVideos(n);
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
    // demo channel, display mode only: a command the phone wrote to
    // /api/iop/state (KV key iop:demo, separate from the slide key) gets
    // forwarded into the trackist iframe.
    if (mode === 'display') {
      fetch('/api/iop/state?demo=1', { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.ok || !d.id || d.id === lastDemoId) return;
          lastDemoId = d.id;
          if (d.cmd === 'daily-anchor') {
            // drive the daily embed's section on the single live slide.
            if (current !== DAILY_SLIDE) show(DAILY_SLIDE, {});
            var df = document.querySelector('#slide-' + DAILY_SLIDE + ' iframe');
            if (df && d.arg) df.src = d.arg;
            return;
          }
          if (d.cmd === 'read-aloud') {
            if (current === TACITUS_SLIDE) toggleTacitusAudio();
            return;
          }
          if (d.cmd === 'recording') {
            // pocket mode: play/pause the <video> on the current slide.
            var v = document.querySelector('#slide-' + current + ' video');
            if (v) {
              if (d.arg === 'pause') v.pause();
              else { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
            }
            return;
          }
          if (isTrackistSlide(current)) sendDemoToFrame(d.cmd, d.arg);
        })
        .catch(function () { /* demo channel down — slide remote still works */ });
    }
  }

  function buildJump() {
    SLIDES.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = (s.opt ? 'optional — ' : '') + (i + 1) + '. ' + s.t;
      if (s.opt) b.classList.add('opt');
      b.addEventListener('click', function () { show(i + 1, { write: true }); });
      jumpList.appendChild(b);
    });
  }

  function setMode(m) {
    mode = m;
    document.body.classList.toggle('remote-mode', m === 'remote' || m === 'pocket');
    document.body.classList.toggle('pocket-mode', m === 'pocket');
    var url = new URL(location.href);
    url.searchParams.set('mode', m);
    history.replaceState(null, '', url);
    document.getElementById('modeToggle').textContent = m === 'remote' || m === 'pocket' ? 'switch to display' : 'switch to remote';
    document.getElementById('remoteToggle').textContent = m === 'remote' || m === 'pocket' ? 'switch to display mode' : 'switch to remote mode';
  }

  buildSlides();
  buildJump();
  show(1, {});
  setMode(mode);

  // tacitus read-aloud, projector side: the button on slide 2 toggles the
  // audio; the label follows play / pause / ended.
  var readAloudBtn = document.getElementById('readAloudBtn');
  if (readAloudBtn) readAloudBtn.addEventListener('click', function () { toggleTacitusAudio(); });
  var tacitusAudio = tacitusAudioEl();
  if (tacitusAudio) {
    tacitusAudio.addEventListener('play', setReadAloudLabel);
    tacitusAudio.addEventListener('pause', setReadAloudLabel);
    tacitusAudio.addEventListener('ended', setReadAloudLabel);
  }

  // tacitus read-aloud, remote side: same iop:demo channel as trackist,
  // command 'read-aloud'; the projector toggles the audio on receipt.
  var readAloudRemoteBtn = document.getElementById('readAloudRemoteBtn');
  var readAloudStatusEl = document.getElementById('readAloudStatus');
  if (readAloudRemoteBtn) readAloudRemoteBtn.addEventListener('click', function () { writeDemo('read-aloud', null, readAloudStatusEl); });

  // trackist remote triggers (remote mode only — the buttons live in the
  // #remote section). they write to /api/iop/state (demo command, KV key
  // iop:demo); the projector page's
  // poll forwards the command into the trackist iframe.
  var loadBtn = document.getElementById('demoLoadBtn');
  var playBtn = document.getElementById('demoPlayBtn');
  var stopBtn = document.getElementById('demoStopBtn');
  if (loadBtn) loadBtn.addEventListener('click', function () { writeDemo('load', TRACKIST_SONG); });
  if (playBtn) playBtn.addEventListener('click', function () { writeDemo('play'); });
  if (stopBtn) stopBtn.addEventListener('click', function () { writeDemo('stop'); });

  // daily section jumps (single main-flow live slide, 36): each button
  // jumps to the slide if needed, then drives the embed to that section
  // via a 'daily-anchor' demo command carrying the anchor URL.
  function dailyAnchor(i) {
    var a = DAILY_ANCHORS[i];
    dailyAnchorIdx = i;
    if (current !== DAILY_SLIDE) show(DAILY_SLIDE, { write: true });
    writeDemo('daily-anchor', a.url);
  }
  var graphBtn = document.getElementById('dailyGraphBtn');
  var glanceBtn = document.getElementById('dailyGlanceBtn');
  var entryBtn = document.getElementById('dailyEntryBtn');
  if (graphBtn) graphBtn.addEventListener('click', function () { dailyAnchor(0); });
  if (glanceBtn) glanceBtn.addEventListener('click', function () { dailyAnchor(1); });
  if (entryBtn) entryBtn.addEventListener('click', function () { dailyAnchor(2); });

  // pocket mode (/iop/pocket): the whole pocket section is the tap surface
  // (not just the pad — taps on the big status labels count too, and every
  // tap target needs touch-action:none or safari claims the second tap for
  // double-tap zoom). the exit button is inside the section and stops its
  // own pointerdown, so it never fires a tap. pointerdown is the only
  // counter; the touchstart listener below counts nothing — it exists
  // because safari decides double-tap zoom from touchstart, not
  // pointerdown, so a non-passive touchstart preventDefault (plus
  // touch-action:none in css and maximum-scale=1 in the viewport) is what
  // actually keeps ios from zooming on the second tap. buttons are exempt
  // from the touchstart preventDefault or the exit button's click dies.
  var pocketSection = document.getElementById('pocket');
  if (pocketSection) {
    pocketSection.addEventListener('pointerdown', pocketTap);
    pocketSection.addEventListener('pointerdown', pocketSwipeStart);
    pocketSection.addEventListener('pointerup', pocketSwipeEnd);
    pocketSection.addEventListener('pointercancel', function () { swipeStart = null; });
    pocketSection.addEventListener('touchstart', function (e) {
      if (e.target && e.target.closest && e.target.closest('button')) return;
      e.preventDefault();
    }, { passive: false });
    pocketSection.addEventListener('dblclick', function (e) { e.preventDefault(); });
  }
  // pocket exit: hold 1s, not a tap. the whole screen is the button, so a
  // plain tap on the corner exit must never exit by accident — a stray
  // pocket tap lands on it far more easily than a deliberate 1s hold.
  // pointerdown/up on the button stopPropagation so the hold never counts
  // as a pocket tap; the section touchstart handler exempts buttons, and
  // the button's own touchstart preventDefault keeps ios from zooming.
  var pocketExitBtn = document.getElementById('pocketExit');
  if (pocketExitBtn) {
    var exitTimer = null;
    function exitCancel() {
      if (exitTimer) { clearTimeout(exitTimer); exitTimer = null; }
      pocketExitBtn.classList.remove('holding');
      pocketExitBtn.textContent = 'hold to exit';
    }
    pocketExitBtn.addEventListener('pointerdown', function (e) {
      e.stopPropagation(); e.preventDefault();
      pocketExitBtn.classList.add('holding');
      pocketExitBtn.textContent = 'keep holding…';
      exitTimer = setTimeout(function () { location.href = '/iop/remote'; }, 1000);
    });
    pocketExitBtn.addEventListener('pointerup', exitCancel);
    pocketExitBtn.addEventListener('pointercancel', exitCancel);
    pocketExitBtn.addEventListener('pointerleave', exitCancel);
    pocketExitBtn.addEventListener('touchstart', function (e) {
      e.stopPropagation(); e.preventDefault();
    }, { passive: false });
    pocketExitBtn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  if (mode === 'pocket') setPocket(true);

  // replies from the trackist iframe: show them on the remote.
  window.addEventListener('message', function (ev) {
    var msg = ev.data || {};
    if (msg.type !== 'demo-state' || msg.demo !== 'trackist') return;
    if (msg.cmd === 'load' && msg.ok && pendingAutoPlay) {
      pendingAutoPlay = false;
      if (userGestured) sendDemoToFrame('play');
      else if (demoStatusEl) demoStatusEl.textContent = 'loaded — tap the trackist demo once, then press play.';
    }
    if (!demoStatusEl) return;
    var t = msg.track && msg.track.title ? msg.track.title : '';
    if (msg.ok) demoStatusEl.textContent = 'trackist: ' + msg.state + (t ? ' — ' + t : '');
    else if (msg.cmd === 'play') demoStatusEl.textContent = 'trackist: play blocked — tap the trackist demo once, then press play.';
    else demoStatusEl.textContent = 'trackist: ' + msg.cmd + ' didn’t work (' + msg.state + ').';
  });

  // a user gesture on the projector page is what lets the tracker's audio
  // context resume — track whether one has happened.
  function markGesture() { userGestured = true; }
  document.addEventListener('pointerdown', markGesture);
  document.addEventListener('keydown', markGesture);

  document.getElementById('prevBtn').addEventListener('click', function () { show(prevN(), { write: true }); });
  document.getElementById('nextBtn').addEventListener('click', function () { show(nextN(), { write: true }); });
  document.getElementById('prevSmall').addEventListener('click', function () { show(prevN(), { write: true }); });
  document.getElementById('nextSmall').addEventListener('click', function () { show(nextN(), { write: true }); });
  document.getElementById('modeToggle').addEventListener('click', function () { setMode(mode === 'remote' ? 'display' : 'remote'); });
  document.getElementById('remoteToggle').addEventListener('click', function () { setMode(mode === 'remote' ? 'display' : 'remote'); });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); show(nextN(), { write: true }); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(prevN(), { write: true }); }
    else if (e.key === 'End') { show(MAIN_END, { write: true }); }
    else if (e.key === 'Home') { show(1, { write: true }); }
  });

  // click on empty slide area advances; clicks inside a demo / link / button do not.
  stage.addEventListener('click', function (e) {
    var t = e.target;
    var j = t.closest ? t.closest('.jump-appendix') : null;
    if (j) { show(parseInt(j.getAttribute('data-jump'), 10) || 40, { write: true }); return; }
    if (t.closest('iframe, a, button, .demo')) return;
    if (t.closest('.slide')) show(nextN(), { write: true });
  });

  setInterval(poll, 1000);
  poll();
})();

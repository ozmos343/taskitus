// IPA Playground core: lookup, v1 pattern queries, rhyme/slant/assonance,
// random word, stats — over the bundled English IPA lexicon.
// Lexicon rows (from ~/workspace/ipa/ipa.db, table "words", 135,166 rows,
// exported in word, variant order):
//   [word, rime, onset, coda, nucleus, syllables, phoneme_str, stress]
// Variant is the occurrence index of the word in file order.
// Semantics follow ~/workspace/ipa/ipa.py, including the original slant
// rule: same final coda, different stressed vowel (cat -> 3,915 entries,
// dog -> 970, wave -> 813). Slant counts/shows entries, like rhyme and
// assonance — no dedup by distinct word.
//   lookup       — all pronunciations of a word, by variant
//   pattern      — glob over phoneme tokens: * any run, ? one phoneme,
//                  ^ start anchor, $ end anchor, {vowel} {consonant}
//                  {voiced} {voiceless}; unanchored patterns match
//                  anywhere. Patterns over 120 chars are rejected, as in
//                  the original (zod max 120). Returns total + first
//                  `limit` results (default 60, max 500).
//   rhyme        — same rime, different onset, different word
//   slant        — same final coda, different stressed vowel, different
//                  rime, different word. Original rule: cat -> 3,915
//                  entries, dog -> 970, wave -> 813.
//   assonance    — same stressed-vowel nucleus, any other word
//   pattern and related take a limit (default 60, max 500); the UI's
//   "Show more" raises it by 100 up to 500, as in the original.
(function (root) {
  var VOWELS = new Set(['ɑ', 'æ', 'ʌ', 'ə', 'ɔ', 'aʊ', 'aɪ', 'ɛ', 'ɝ', 'ɚ', 'eɪ', 'ɪ', 'i', 'oʊ', 'ɔɪ', 'ʊ', 'u']);
  var CONSONANTS = new Set(['b', 'tʃ', 'd', 'ð', 'f', 'ɡ', 'dʒ', 'h', 'j', 'k', 'l', 'm', 'n', 'ŋ', 'p', 'ɹ', 's', 'ʃ', 't', 'θ', 'v', 'w', 'z', 'ʒ']);
  var VOICED_CONSONANTS = new Set(['b', 'd', 'ð', 'ɡ', 'dʒ', 'l', 'm', 'n', 'ŋ', 'ɹ', 'v', 'w', 'j', 'z', 'ʒ']);
  var VOICELESS_CONSONANTS = new Set(['tʃ', 'f', 'h', 'k', 'p', 's', 'ʃ', 't', 'θ']);
  var VOICED = new Set([].concat(Array.from(VOWELS), Array.from(VOICED_CONSONANTS)));
  var CLASSES = { vowel: VOWELS, consonant: CONSONANTS, voiced: VOICED, voiceless: VOICELESS_CONSONANTS };
  // Multi-char IPA tokens first (longest match wins), then singletons.
  var TOKENS = ['aʊ', 'aɪ', 'eɪ', 'oʊ', 'ɔɪ', 'tʃ', 'dʒ',
    'ɑ', 'æ', 'ʌ', 'ə', 'ɔ', 'ɛ', 'ɝ', 'ɚ', 'ɪ', 'i', 'ʊ', 'u',
    'b', 'd', 'ð', 'f', 'ɡ', 'h', 'j', 'k', 'l', 'm', 'n', 'ŋ',
    'p', 'ɹ', 's', 'ʃ', 't', 'θ', 'v', 'w', 'z', 'ʒ'];
  var PAGE = 60;
  var MAX_LIMIT = 500;

  function clampLimit(limit) {
    if (limit === undefined || limit === null || !isFinite(limit) || limit < 1) return PAGE;
    return Math.min(MAX_LIMIT, Math.floor(limit));
  }

  var entries = [];          // all entries, file order (word, variant)
  var byWord = new Map();    // word -> [entry]
  var wordSet = new Set();

  function entryFromRow(r, variant) {
    var phonemes = r[6] ? r[6].split(' ') : [];
    return {
      word: r[0], variant: variant, rime: r[1], onset: r[2], coda: r[3],
      nucleus: r[4], syllables: r[5], phonemeStr: r[6], stress: r[7],
      phonemes: phonemes, ipa: '/' + phonemes.join('') + '/'
    };
  }

  function loadData(rows) {
    var counts = {};
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var v = counts[r[0]] || 0;
      counts[r[0]] = v + 1;
      var e = entryFromRow(r, v);
      entries.push(e);
      wordSet.add(e.word);
      var arr = byWord.get(e.word);
      if (!arr) { arr = []; byWord.set(e.word, arr); }
      arr.push(e);
    }
    return { pronunciations: entries.length, words: wordSet.size };
  }

  function norm(w) {
    return (w || '').toLowerCase().replace(/^[^a-z'’\-]+|[^a-z'’\-]+$/g, '').replace(/’/g, "'");
  }

  function lookup(word) {
    return (byWord.get(norm(word)) || []).slice();
  }

  // ---- pattern matching (port of ipa.py tokenize_pattern / _match_here) ----
  function tokenizePattern(pattern) {
    var elements = [], i = 0, n = pattern.length;
    while (i < n) {
      var ch = pattern[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '^') { elements.push(['start']); i++; continue; }
      if (ch === '$') { elements.push(['end']); i++; continue; }
      if (ch === '*') { elements.push(['star']); i++; continue; }
      if (ch === '?') { elements.push(['one']); i++; continue; }
      if (ch === '{') {
        var j = pattern.indexOf('}', i);
        if (j === -1) throw new Error('unterminated class in pattern at position ' + i);
        var name = pattern.slice(i + 1, j).trim();
        if (!CLASSES[name]) throw new Error('unknown class {' + name + '} — known: consonant, voiced, voiceless, vowel');
        elements.push(['class', name]);
        i = j + 1;
        continue;
      }
      var matched = false;
      for (var k = 0; k < TOKENS.length; k++) {
        var tok = TOKENS[k];
        if (pattern.indexOf(tok, i) === i) { elements.push(['lit', tok]); i += tok.length; matched = true; break; }
      }
      if (!matched) throw new Error('unrecognized IPA at position ' + i + ': ' + JSON.stringify(pattern.slice(i)));
    }
    return elements;
  }

  function matchHere(els, tokens) {
    var e = 0, t = 0, starE = -1, starT = -1;
    while (t < tokens.length) {
      if (e < els.length) {
        var kind = els[e][0];
        if (kind === 'star') { starE = e; starT = t; e++; continue; }
        if (kind === 'one') { e++; t++; continue; }
        if (kind === 'lit' && tokens[t] === els[e][1]) { e++; t++; continue; }
        if (kind === 'class' && CLASSES[els[e][1]].has(tokens[t])) { e++; t++; continue; }
      }
      if (starE !== -1) { e = starE + 1; starT++; t = starT; continue; }
      return false;
    }
    while (e < els.length && els[e][0] === 'star') e++;
    return e === els.length;
  }

  function matchPattern(elements, tokens) {
    var els = elements.slice();
    var anchoredStart = els.length && els[0][0] === 'start';
    var anchoredEnd = els.length && els[els.length - 1][0] === 'end';
    if (anchoredStart) els = els.slice(1);
    if (anchoredEnd) els = els.slice(0, -1);
    if (!anchoredStart) els = [['star']].concat(els);
    if (!anchoredEnd) els = els.concat([['star']]);
    return matchHere(els, tokens);
  }

  function patternQuery(pattern, limit) {
    // Original rejects patterns over 120 chars (zod max 120 on patternQuery).
    if (pattern.length > 120) throw new Error('String must contain at most 120 character(s)');
    limit = clampLimit(limit);
    var elements = tokenizePattern(pattern);
    var total = 0, results = [];
    for (var i = 0; i < entries.length; i++) {
      if (matchPattern(elements, entries[i].phonemes)) {
        total++;
        if (results.length < limit) results.push(entries[i]);
      }
    }
    return { total: total, results: results, pageSize: limit };
  }

  // ---- related words (rhyme / slant / assonance) ----
  // Slant, original rule (actions.ts): same final coda, different stressed
  // vowel, different rime, different word — cat -> 3,915 entries,
  // dog -> 970, wave -> 813. Entries are counted/shown, as in the
  // original (dedup is by word#variant only, like rhyme/assonance).
  function related(word, kind, limit) {
    limit = clampLimit(limit);
    var vars = lookup(word);
    if (!vars.length) return { found: false, word: norm(word), source: [], total: 0, results: [], pageSize: limit };
    var total = 0, results = [], seen = {};
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (e.word === vars[0].word) continue;
      var ok = false;
      for (var v = 0; v < vars.length; v++) {
        var s = vars[v];
        if (kind === 'rhyme') {
          if (e.rime === s.rime && e.onset !== s.onset) { ok = true; break; }
        } else if (kind === 'slant') {
          if (s.coda && e.coda === s.coda && e.nucleus !== s.nucleus && e.rime !== s.rime) { ok = true; break; }
        } else if (kind === 'assonance') {
          if (e.nucleus === s.nucleus) { ok = true; break; }
        }
      }
      if (!ok) continue;
      var key = e.word + '\u0000' + e.variant;
      if (seen[key]) continue;
      seen[key] = true;
      total++;
      if (results.length < limit) results.push(e);
    }
    return { found: true, word: vars[0].word, source: vars, total: total, results: results, pageSize: limit };
  }

  function randomWord() {
    return entries[Math.floor(Math.random() * entries.length)];
  }

  function stats() {
    return { pronunciations: entries.length, words: wordSet.size };
  }

  root.IpaCore = {
    loadData: loadData, lookup: lookup, patternQuery: patternQuery,
    related: related, randomWord: randomWord, stats: stats, PAGE: PAGE, MAX_LIMIT: MAX_LIMIT
  };
})(typeof window !== 'undefined' ? window : globalThis);

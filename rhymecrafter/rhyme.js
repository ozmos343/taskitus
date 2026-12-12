// Rhymecrafter core: lookup + rhyme suggestions over the bundled lexicon(s).
// English lexicon rows (lexicon.json, from the IPA core via CMUDict):
//   [word, rime, onset, coda, nucleus, syllables, phoneme_str, stress]
// German lexicon rows (lexicon-de.json, same core via ipa-dict), precomputed:
//   [word, rimeS, rimeX, nucleus, finalSeg, syllables, phoneme_str, stress]
// rimeS = phonemes from the last stressed vowel to the end.
// rimeX = rimeS extended left over the stressed syllable's onset.
// Definitions follow server/src/actions.ts (the original):
//   multi     — same rimeX, strictly longer than rimeS (e.g. take is a
//               multi of mistake); counts are distinct words, target excluded
//   perfect   — same rimeS, EXCLUDING multi words
//   slant     — oz's approved tight rule (kept, never the original's
//               pool-truncated 8/3/0): same stressed nucleus, rime =
//               target rime with exactly one extra consonant inserted.
//               verified: cat -> 220, dog -> 12, wave -> 0.
//   assonance — same stressed nucleus, EXCLUDING perfect, slant and
//               multi matches. Every group list is capped at 120
//               (GROUP_CAP); counts follow the original's formulas.
// Highlighting (editor only) groups by rhyme FAMILY, not exact rime:
//   familyKey = stressed nucleus + '|' + the rest of the rime with each
//   consonant mapped to a close class (D/T/N/L), in order; an onset
//   before the nucleus (rimeX keys) is class-mapped and kept as a
//   prefix, so onset-extended families stay distinct from plain ones.
//   That class-based rule is oz's Nov 24 call and is kept. Two port
//   losses are restored on top of it (see Editor.tsx): stopwords never
//   form or join a plain-rime family (they ride inside multi keys
//   only), and the highlight lands on the rhyming atom — the longest
//   phoneme suffix shared with a family partner, bright, with a faint
//   wash on the rest of the word (grapheme alignment, phonetics.ts).
(function (root) {
  'use strict';

  // ---------------------------------------------------------------------------
  // Phonetics (port of server/src/phonetics.ts).
  var EN_VOWELS = new Set([
    'ɑ', 'æ', 'ʌ', 'ə', 'ɔ', 'aʊ', 'aɪ', 'ɛ',
    'ɝ', 'ɚ', 'eɪ', 'ɪ', 'i', 'oʊ', 'ɔɪ', 'ʊ', 'u'
  ]);
  var DE_VOWELS = new Set([
    'a', 'aɐ', 'aɪ', 'aɪɐ', 'aɪɪ', 'aʊ', 'aː', 'aːa', 'aːɐ', 'aːɪ',
    'aːʊ', 'e', 'eɐ', 'eɪ', 'eʊ', 'eː', 'eːɐ', 'eːɪ', 'eːʊ', 'i',
    'iɐ', 'iə', 'iɪ', 'iʊ', 'iː', 'iːɐ', 'iːɑ', 'iːɪ', 'iːʊ', 'o',
    'oa', 'oɐ', 'oɪ', 'oʊ', 'oː', 'oːa', 'oːɐ', 'oːɪ', 'oːʊ', 'u',
    'uɐ', 'uɪ', 'uʊ', 'uː', 'uːɐ', 'uːɪ', 'uːʊ', 'y', 'yɐ', 'yə',
    'yː', 'yːɐ', 'yːʊ', 'ã', 'ãː', 'õ', 'õː', 'ø', 'øɪ', 'øː',
    'øːɐ', 'øːɪ', 'øːʊ', 'œ', 'œɐ', 'œɪ', 'œː', 'œːɐ', 'œ̃', 'œ̃ː',
    'ɐ', 'ɐː', 'ɐ̃', 'ɑ', 'ɑː', 'ɑːɐ', 'ɑ̃', 'ɑ̃ː', 'ɒ', 'ɒː', 'ɔ',
    'ɔɐ', 'ɔɪ', 'ɔʊ', 'ɔː', 'ɔːɐ', 'ɔ̃', 'ɔ̃ː', 'ɘ', 'ə', 'əʊ', 'əː',
    'ɚ', 'ɛ', 'ɛɐ', 'ɛɪ', 'ɛː', 'ɛːɐ', 'ɛːɪ', 'ɛːʊ', 'ɛ̃', 'ɛ̃ː',
    'ɜ', 'ɨ', 'ɪ', 'ɪɐ', 'ɪə', 'ʉ', 'ʊ', 'ʊɐ', 'ʊə', 'ʊɪ', 'ʌ',
    'ʏ', 'ʏɐ'
  ]);
  var DE_SYLLABIC_CONSONANTS = new Set([
    'b̩', 'l̩', 'm̩', 'n̩', 'r̩', 's̩', 'ŋ̍', 'ŋ̩', 'ɱ̍', 'ʁ̩', 'ʒ̩'
  ]);
  var DE_SHORT_VOWELS = new Set(
    Array.from(DE_VOWELS).filter(function (t) {
      return Array.from(t).length === 1 && t !== 'õ' && t !== 'ã';
    })
  );

  function isNucleus(language, token) {
    if (language === 'en') return EN_VOWELS.has(token);
    return DE_VOWELS.has(token) || DE_SYLLABIC_CONSONANTS.has(token);
  }

  function syllabifyEnglish(phonemes, stress) {
    var vowelIdx = [];
    phonemes.forEach(function (p, i) { if (EN_VOWELS.has(p)) vowelIdx.push(i); });
    if (vowelIdx.length === 0) {
      return [{ onset: phonemes.slice(), nucleus: '', coda: [], stress: '' }];
    }
    var syllables = [];
    var prevEnd = 0;
    for (var k = 0; k < vowelIdx.length; k++) {
      var vi = vowelIdx[k];
      var nucleus = phonemes[vi];
      var digit = stress[k] || '0';
      var coda, onset;
      if (k === vowelIdx.length - 1) {
        coda = phonemes.slice(vi + 1);
        onset = phonemes.slice(prevEnd, vi);
      } else {
        var nxt = vowelIdx[k + 1];
        var between = phonemes.slice(vi + 1, nxt);
        var onsetNext;
        if (between.length === 0) {
          coda = [];
          onsetNext = [];
        } else if (between.length === 1) {
          coda = [];
          onsetNext = between;
        } else {
          coda = between.slice(0, 1);
          onsetNext = between.slice(1);
        }
        onset = phonemes.slice(prevEnd, vi);
        prevEnd = nxt - onsetNext.length;
      }
      syllables.push({ onset: onset, nucleus: nucleus, coda: coda, stress: digit });
    }
    return syllables;
  }

  var DE_SINGLE_ONSETS = new Set([
    'b', 'd', 'f', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't',
    'v', 'w', 'x', 'z', 'ç', 'ð', 'ħ', 'ǀ', 'ɓ', 'ɕ', 'ɡ', 'ɣ', 'ɥ',
    'ɦ', 'ɫ', 'ɬ', 'ɱ', 'ɲ', 'ɸ', 'ɹ', 'ɺ', 'ɾ', 'ʀ', 'ʁ', 'ʃ', 'ʈ',
    'ʋ', 'ʒ', 'ʔ', 'ʕ', 'θ'
  ]);
  var DE_PAIR_ONSETS = new Set([
    'p l', 'b l', 'k l', 'ɡ l', 'f l', 'ʃ l',
    'p ʁ', 'b ʁ', 't ʁ', 'd ʁ', 'k ʁ', 'ɡ ʁ', 'f ʁ', 'v ʁ', 'ʃ ʁ',
    'k v', 'ʃ v', 't ʃ', 'd ʒ', 'ʃ p', 'ʃ t', 'ʃ k', 'ʃ m', 'ʃ n',
    's n', 's m', 's l',
    's j', 'n j', 'l j', 'd j', 'z j', 'ʁ j', 'p j', 'b j', 'v j',
    't j', 'm j', 'f j', 'ç j', 'k j', 'h j'
  ]);
  var DE_TRIPLE_ONSETS = new Set([
    'ʃ t ʁ', 'ʃ p ʁ', 'ʃ p l', 'ʃ k ʁ', 't s j'
  ]);

  function deOnsetSplit(cluster) {
    var k, suffix, joined, legal;
    for (k = 3; k >= 1; k--) {
      if (cluster.length >= k) {
        suffix = cluster.slice(cluster.length - k);
        joined = suffix.join(' ');
        legal =
          (k === 1 && DE_SINGLE_ONSETS.has(joined)) ||
          (k === 2 && DE_PAIR_ONSETS.has(joined)) ||
          (k === 3 && DE_TRIPLE_ONSETS.has(joined));
        if (legal) return [cluster.slice(0, cluster.length - k), suffix];
      }
    }
    return [cluster.slice(0, 1), cluster.slice(1)];
  }

  function syllabifyGerman(phonemes, stress) {
    var nucleusIdx = [];
    phonemes.forEach(function (p, i) { if (isNucleus('de', p)) nucleusIdx.push(i); });
    if (nucleusIdx.length === 0) {
      return [{ onset: phonemes.slice(), nucleus: '', coda: [], stress: '' }];
    }
    var syllables = [];
    var prevEnd = 0;
    for (var k = 0; k < nucleusIdx.length; k++) {
      var vi = nucleusIdx[k];
      var nucleus = phonemes[vi];
      var digit = stress[k] || '0';
      var coda, onset;
      if (k === nucleusIdx.length - 1) {
        coda = phonemes.slice(vi + 1);
        onset = phonemes.slice(prevEnd, vi);
      } else {
        var nxt = nucleusIdx[k + 1];
        var between = phonemes.slice(vi + 1, nxt);
        var onsetNext;
        if (
          between.length === 1 &&
          DE_SHORT_VOWELS.has(nucleus) &&
          (digit === '1' || digit === '2')
        ) {
          coda = between;
          onsetNext = [];
        } else {
          var split = deOnsetSplit(between);
          coda = split[0];
          onsetNext = split[1];
        }
        onset = phonemes.slice(prevEnd, vi);
        prevEnd = nxt - onsetNext.length;
      }
      syllables.push({ onset: onset, nucleus: nucleus, coda: coda, stress: digit });
    }
    return syllables;
  }

  function syllabify(language, phonemes, stress) {
    return language === 'en'
      ? syllabifyEnglish(phonemes, stress)
      : syllabifyGerman(phonemes, stress);
  }

  function analyze(language, phonemeStr, stress) {
    var phonemes = phonemeStr.split(' ').filter(function (s) { return s.length > 0; });
    var vowelIdx = [];
    phonemes.forEach(function (p, i) { if (isNucleus(language, p)) vowelIdx.push(i); });
    if (vowelIdx.length === 0 || phonemes.length === 0) return null;

    var stressedK = vowelIdx.length - 1;
    for (var k = vowelIdx.length - 1; k >= 0; k--) {
      if (stress[k] === '1') { stressedK = k; break; }
    }
    var stressedVowelPos = vowelIdx[stressedK];
    var syllables = syllabify(language, phonemes, stress);
    var stressedSyllable = syllables[stressedK];

    var rimeSegs = phonemes.slice(stressedVowelPos);
    var rimeS = rimeSegs.join(' ');
    var onsetSegs = stressedSyllable ? stressedSyllable.onset : [];
    var rimeX = onsetSegs.concat(rimeSegs).join(' ');
    var rimeM = stressedK >= 1
      ? phonemes.slice(vowelIdx[stressedK - 1]).join(' ')
      : rimeS;
    var rimeT = phonemes.slice(vowelIdx[vowelIdx.length - 1]).join(' ');

    var keySet = new Map();
    var addKey = function (key, minSegs, multiOnly) {
      if (keySet.has(key)) return;
      var segs = key.split(' ');
      if (segs.length < minSegs) return;
      var nuclei = segs.filter(function (s) { return isNucleus(language, s); }).length;
      if (multiOnly && nuclei < 2) return;
      keySet.set(key, { key: key, multi: nuclei >= 2 });
    };
    addKey(rimeX, 2, true);
    addKey(rimeM, 2);
    addKey(rimeS, 1);
    addKey(rimeT, 1);
    var keys = Array.from(keySet.values()).sort(function (a, b) {
      return b.key.split(' ').length - a.key.split(' ').length;
    });

    return {
      syllables: syllables,
      syllableCount: syllables.length,
      rimeS: rimeS,
      rimeX: rimeX,
      rimeM: rimeM,
      rimeT: rimeT,
      nucleus: phonemes[stressedVowelPos],
      finalSeg: rimeSegs[rimeSegs.length - 1],
      keys: keys
    };
  }

  // ---------------------------------------------------------------------------
  // Grapheme alignment (port of alignPhonemes in server/src/phonetics.ts).
  var EN_SPELLINGS = {
    'ɑ': ['a', 'o', 'ah'],
    'æ': ['a'],
    'ʌ': ['u', 'o', 'ou', 'a'],
    'ə': ['a', 'e', 'i', 'o', 'u', 'ou', 'ai'],
    'ɔ': ['o', 'a', 'aw', 'au', 'ou', 'al'],
    'aʊ': ['ou', 'ow', 'au'],
    'aɪ': ['i', 'y', 'ie', 'igh', 'ei', 'uy', 'ai'],
    'ɛ': ['e', 'ea', 'a', 'ai', 'ei'],
    'ɝ': ['er', 'ir', 'ur', 'or', 'ear', 'our'],
    'ɚ': ['er', 'or', 'ar', 'ur', 're'],
    'eɪ': ['a', 'ai', 'ay', 'ei', 'ey', 'ea', 'eigh', 'au'],
    'ɪ': ['i', 'y', 'e', 'u', 'ui'],
    'i': ['e', 'ee', 'ea', 'ie', 'ei', 'ey', 'y', 'i', 'eo'],
    'oʊ': ['o', 'oa', 'ow', 'ou', 'oe', 'ough'],
    'ɔɪ': ['oi', 'oy'],
    'ʊ': ['u', 'oo', 'ou', 'o'],
    'u': ['oo', 'u', 'ue', 'ui', 'ou', 'ew', 'oe', 'o'],
    'b': ['b', 'bb'],
    'tʃ': ['ch', 'tch', 't', 'c'],
    'd': ['d', 'dd', 'ed'],
    'ð': ['th'],
    'f': ['f', 'ff', 'ph', 'gh', 'lf'],
    'ɡ': ['g', 'gg', 'gh', 'gu', 'gue'],
    'h': ['h', 'wh'],
    'dʒ': ['j', 'g', 'dg', 'dge', 'ge', 'dj'],
    'k': ['k', 'c', 'ck', 'ch', 'q', 'que', 'ke'],
    'l': ['l', 'll', 'le'],
    'm': ['m', 'mm', 'me', 'mn'],
    'n': ['n', 'nn', 'kn', 'gn', 'ne'],
    'ŋ': ['ng', 'n', 'ngue'],
    'p': ['p', 'pp'],
    'r': ['r', 'rr', 'wr', 'rh', 're'],
    's': ['s', 'ss', 'c', 'ce', 'sc', 'se'],
    'ʃ': ['sh', 'ti', 'ci', 'ch', 's', 'ss', 'su'],
    't': ['t', 'tt', 'ed', 'te'],
    'θ': ['th'],
    'v': ['v', 've', 'f'],
    'w': ['w', 'wh', 'u'],
    'j': ['y', 'i', 'u'],
    'z': ['z', 'zz', 's', 'ss', 'x', 'se'],
    'ʒ': ['s', 'g', 'si', 'z', 'su']
  };

  var DE_SPELLINGS = {
    'a': ['a'],
    'aː': ['a', 'ah', 'aa'],
    'aɐ': ['ar'],
    'aɪ': ['ei', 'ai', 'ey', 'ay', 'eih'],
    'aɪɐ': ['eier', 'aier', 'eia'],
    'aʊ': ['au'],
    'aʊɐ': ['auer'],
    'aːɐ': ['ahr', 'aar', 'ar'],
    'e': ['e'],
    'eː': ['e', 'eh', 'ee'],
    'eɐ': ['er'],
    'eːɐ': ['ehr', 'eer', 'er'],
    'i': ['i', 'ie'],
    'iː': ['ie', 'ih', 'i'],
    'iɐ': ['ier'],
    'iːɐ': ['ier', 'ihr'],
    'o': ['o'],
    'oː': ['o', 'oh', 'oo'],
    'oɐ': ['or'],
    'oːɐ': ['ohr', 'oor', 'or'],
    'u': ['u'],
    'uː': ['u', 'uh'],
    'uɐ': ['ur'],
    'uːɐ': ['uhr', 'ur'],
    'y': ['ü', 'y'],
    'yː': ['ü', 'üh'],
    'yɐ': ['ür'],
    'ø': ['ö'],
    'øː': ['ö', 'öh'],
    'øːɐ': ['öhr'],
    'œ': ['ö'],
    'ə': ['e'],
    'ɐ': ['er', 'r'],
    'ɛ': ['ä', 'e'],
    'ɛː': ['ä', 'äh'],
    'ɪ': ['i'],
    'ʊ': ['u'],
    'ɑ': ['a'],
    'ɔ': ['o'],
    'ɔː': ['o', 'oh'],
    'ɔɪ': ['eu', 'äu', 'oi'],
    'ɔɪɐ': ['euer', 'äuer'],
    'b': ['b'],
    'd': ['d'],
    'f': ['f', 'ff', 'v', 'ph'],
    'ɡ': ['g', 'gg'],
    'h': ['h'],
    'j': ['j', 'y'],
    'k': ['k', 'ck', 'c', 'g', 'ch'],
    'l': ['l', 'll'],
    'm': ['m', 'mm'],
    'n': ['n', 'nn'],
    'ŋ': ['ng', 'n'],
    'p': ['p', 'pp', 'b'],
    'r': ['r', 'rr'],
    'ʁ': ['r', 'rr'],
    's': ['s', 'ss', 'ß', 'c'],
    'ʃ': ['sch', 's'],
    't': ['t', 'tt', 'th', 'd'],
    'ts': ['z', 'tz', 'ts', 'c'],
    'tʃ': ['tsch', 'ch'],
    'v': ['w', 'v'],
    'z': ['s'],
    'ç': ['ch'],
    'x': ['chs', 'x'],
    'ʔ': [],
    'pf': ['pf'],
    'l̩': ['el', 'l'],
    'n̩': ['en', 'n'],
    'm̩': ['em', 'm'],
    'ŋ̩': ['en'],
    'ʁ̩': ['er']
  };

  var EN_PAIRS = [
    { chunk: 'x', pair: ['k', 's'] },
    { chunk: 'qu', pair: ['k', 'w'] },
    { chunk: 'u', pair: ['j', 'u'] },
    { chunk: 'ew', pair: ['j', 'u'] },
    { chunk: 'eu', pair: ['j', 'u'] }
  ];

  var ALIGN_MAX_COST = 8;

  function alignPhonemes(language, word, phonemes) {
    var spellings = language === 'en' ? EN_SPELLINGS : DE_SPELLINGS;
    var pairs = language === 'en' ? EN_PAIRS : [];
    var letters = [];
    var letterPos = [];
    Array.from(word).forEach(function (ch, idx) {
      if (/\p{L}/u.test(ch)) {
        letters.push(ch.toLowerCase());
        letterPos.push(idx);
      }
    });
    var n = phonemes.length;
    var m = letters.length;
    if (n === 0 || m === 0 || n > 40 || m > 40) return null;

    var tableCache = new Map();
    var table = function (p) {
      var s = tableCache.get(p);
      if (!s) {
        s = new Set(spellings[p] || []);
        tableCache.set(p, s);
      }
      return s;
    };
    var phonemeDelCost = function (p) { return p === 'ʔ' ? 0 : 3; };
    var letterDelCost = function (l) { return l === 'e' || l === 'h' ? 1 : 3; };
    var chunkAt = function (j, k) { return letters.slice(j, j + k).join(''); };

    var dp = [];
    var i, j, k;
    for (i = 0; i <= n; i++) {
      dp.push(new Array(m + 1).fill(Infinity));
    }
    dp[0][0] = 0;
    for (i = 0; i <= n; i++) {
      for (j = 0; j <= m; j++) {
        var cur = dp[i][j];
        if (!isFinite(cur)) continue;
        if (i < n) {
          var p = phonemes[i];
          for (k = 1; k <= 3 && j + k <= m; k++) {
            if (table(p).has(chunkAt(j, k))) {
              if (cur < dp[i + 1][j + k]) dp[i + 1][j + k] = cur;
            }
          }
          if (j < m && cur + 5 < dp[i + 1][j + 1]) {
            dp[i + 1][j + 1] = cur + 5;
          }
          var dc = cur + phonemeDelCost(p);
          if (dc < dp[i + 1][j]) dp[i + 1][j] = dc;
          if (i + 1 < n) {
            for (var pi = 0; pi < pairs.length; pi++) {
              var rule = pairs[pi];
              if (
                rule.pair[0] === p &&
                rule.pair[1] === phonemes[i + 1] &&
                chunkAt(j, rule.chunk.length) === rule.chunk &&
                cur < dp[i + 2][j + rule.chunk.length]
              ) {
                dp[i + 2][j + rule.chunk.length] = cur;
              }
            }
          }
        }
        if (j < m) {
          var sc = cur + letterDelCost(letters[j]);
          if (sc < dp[i][j + 1]) dp[i][j + 1] = sc;
        }
      }
    }
    var total = dp[n][m];
    if (!isFinite(total) || total > ALIGN_MAX_COST) return null;

    var startLetter = new Array(n).fill(m);
    i = n;
    j = m;
    while (i > 0 || j > 0) {
      var cur2 = dp[i][j];
      var moved = false;
      if (i > 0 && j > 0) {
        var p2 = phonemes[i - 1];
        for (k = 3; k >= 1 && !moved; k--) {
          if (
            j - k >= 0 &&
            table(p2).has(chunkAt(j - k, k)) &&
            dp[i - 1][j - k] === cur2
          ) {
            startLetter[i - 1] = j - k;
            i -= 1;
            j -= k;
            moved = true;
          }
        }
        if (!moved && i > 1) {
          for (var pi2 = 0; pi2 < pairs.length; pi2++) {
            var rule2 = pairs[pi2];
            var kk = rule2.chunk.length;
            if (
              j - kk >= 0 &&
              rule2.pair[0] === phonemes[i - 2] &&
              rule2.pair[1] === p2 &&
              chunkAt(j - kk, kk) === rule2.chunk &&
              dp[i - 2][j - kk] === cur2
            ) {
              startLetter[i - 2] = j - kk;
              startLetter[i - 1] = j - kk;
              i -= 2;
              j -= kk;
              moved = true;
              break;
            }
          }
        }
        if (!moved && dp[i][j - 1] + letterDelCost(letters[j - 1]) === cur2) {
          j -= 1;
          moved = true;
        }
        if (!moved && dp[i - 1][j - 1] + 5 === cur2) {
          startLetter[i - 1] = j - 1;
          i -= 1;
          j -= 1;
          moved = true;
        }
      }
      if (!moved && i > 0 && dp[i - 1][j] + phonemeDelCost(phonemes[i - 1]) === cur2) {
        startLetter[i - 1] = j;
        i -= 1;
        moved = true;
      }
      if (!moved && j > 0 && i === 0) {
        j -= 1;
        moved = true;
      }
      if (!moved) return null;
    }

    return phonemes.map(function (_, idx) {
      var li = startLetter[idx];
      return li < letterPos.length ? letterPos[li] : word.length;
    });
  }

  // ---------------------------------------------------------------------------
  // Stopwords (from client/src/Editor.tsx): function words and fillers whose
  // pronunciations are mostly a bare schwa or a single vowel. On a plain
  // rime key they never count toward a family and never get colored;
  // inside a multi (a shared key spanning two or more nuclei) they ride
  // along: the highlight there is the multi, not the stopword.
  var STOPWORDS = {
    en: new Set([
      'a', 'an', 'the', 'uh', 'um', 'er', 'da', 'u',
      'and', 'or', 'but', 'nor', 'so', 'yet',
      'of', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'as',
      'into', 'onto', 'upon', 'over', 'under', 'about', 'after', 'before',
      'i', 'you', 'he', 'she', 'it', 'we', 'they',
      'me', 'him', 'her', 'us', 'them',
      'my', 'your', 'his', 'its', 'our', 'their',
      'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
      'do', 'does', 'did', 'have', 'has', 'had',
      'will', 'would', 'can', 'could', 'shall', 'should', 'may', 'might',
      'must',
      'this', 'that', 'these', 'those',
      'if', 'then', 'than', 'when', 'while', 'just', 'not', 'no'
    ]),
    de: new Set([
      'der', 'die', 'das', 'den', 'dem', 'des',
      'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
      'und', 'oder', 'aber', 'sondern', 'denn',
      'ist', 'sind', 'war', 'waren', 'sei', 'seien',
      'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr',
      'mich', 'dich', 'sich', 'uns', 'euch',
      'mein', 'meine', 'meinen', 'meinem', 'meiner',
      'dein', 'deine', 'sein', 'seine', 'ihre',
      'zu', 'in', 'im', 'am', 'an', 'auf', 'aus', 'bei', 'mit', 'nach',
      'von', 'vom', 'vor', 'für', 'über', 'um', 'durch', 'als', 'wie',
      'wenn', 'dann', 'da', 'dort', 'hier', 'so', 'ja', 'nein', 'doch',
      'nicht', 'auch', 'nur', 'schon', 'noch', 'sehr', 'mehr',
      'kein', 'keine', 'keinen', 'keinem', 'keiner',
      'haben', 'hat', 'habe', 'hast', 'wird', 'werden', 'wurde',
      'kann', 'können', 'muss', 'müssen', 'soll', 'will', 'wollen',
      'dieser', 'diese', 'diesen', 'diesem'
    ])
  };

  // ---------------------------------------------------------------------------
  // Rhyme families (editor highlighting only). Class-based family keys —
  // oz's Nov 24 call, kept.
  var FAMILY_CLASS = {
    'b': 'D', 'd': 'D', 'ɡ': 'D', 'v': 'D', 'z': 'D', 'ʒ': 'D', 'ð': 'D', 'dʒ': 'D',
    'p': 'T', 't': 'T', 'k': 'T', 'f': 'T', 's': 'T', 'ʃ': 'T', 'θ': 'T', 'tʃ': 'T',
    'm': 'N', 'n': 'N', 'ŋ': 'N',
    'l': 'L', 'ɹ': 'L', 'r': 'L', 'w': 'L', 'j': 'L'
  };
  var FAMILY_CLASS_LABEL = { 'D': 'voiced obstruent', 'T': 'voiceless obstruent', 'N': 'nasal', 'L': 'liquid/glide' };

  // Family key for one exact rime key. Plain rimes start at the nucleus;
  // onset-extended (rimeX) keys carry onset consonants before it, which
  // are class-mapped and kept as a prefix so onset-distinct families
  // (take/mistake vs bake) stay apart.
  function familyKeyForKey(key, lang) {
    var toks = key ? key.split(' ') : [];
    if (!toks.length) return '';
    var nucIdx = -1;
    for (var i = 0; i < toks.length; i++) {
      if (isNucleus(lang, toks[i])) { nucIdx = i; break; }
    }
    if (nucIdx < 0) return '';
    var pre = '';
    for (var j = 0; j < nucIdx; j++) pre += FAMILY_CLASS[toks[j]] || toks[j];
    var out = (pre ? pre + '|' : '') + toks[nucIdx] + '|';
    for (var k = nucIdx + 1; k < toks.length; k++) {
      out += FAMILY_CLASS[toks[k]] || toks[k];
    }
    return out;
  }
  function familyKey(rime) { return familyKeyForKey(rime, 'en'); }
  function familyLabel(fam) {
    var parts = fam.split('|');
    var desc = function (s) {
      return s.split('').map(function (ch) { return FAMILY_CLASS_LABEL[ch] || ch; }).join(' + ');
    };
    if (parts.length === 2) {
      if (!parts[1]) return parts[0];
      return parts[0] + ' + ' + desc(parts[1]);
    }
    if (parts.length === 3) {
      var suf = parts[2] ? ' + ' + desc(parts[2]) : '';
      return desc(parts[0]) + ' onset + ' + parts[1] + suf;
    }
    return fam;
  }

  // ---------------------------------------------------------------------------
  // Lexicon stores. One entry is a compact array:
  //   [word, rimeS, rimeX, nucleus, finalSeg, syllables, phoneme_str, stress]
  // word keeps its display form (German noun capitals); indexes key on the
  // lowercased word.
  var W = 0, R = 1, RX = 2, N = 3, F = 4, SY = 5, PH = 6, ST = 7;
  function newStore() {
    return {
      byWord: new Map(), byRime: new Map(), byRimeX: new Map(),
      byNucleus: new Map(), loaded: 0, words: 0
    };
  }
  var stores = { en: newStore(), de: newStore() };
  var loadedLangs = [];

  function push(map, key, e) {
    if (!key) return;
    var arr = map.get(key);
    if (!arr) { arr = []; map.set(key, arr); }
    arr.push(e);
  }

  // Low-cardinality German columns (nucleus ~108, finalSeg ~98,
  // stress ~1,415 distinct values across 839k rows): intern them so
  // 839k duplicate string objects don't sit in the heap.
  var deIntern = [null, null, null, new Map(), new Map(), null, null, new Map()];
  function deInterned(col, v) {
    var m = deIntern[col];
    var hit = m.get(v);
    if (hit === undefined) { m.set(v, v); return v; }
    return hit;
  }

  function ingestRow(store, lang, r) {
    var e;
    if (lang === 'de') {
      // [word, rimeS, rimeX, nucleus, finalSeg, syllables, phoneme_str, stress]
      e = [r[0], r[1], r[2], deInterned(3, r[3]), deInterned(4, r[4]), r[5], r[6], deInterned(7, r[7])];
    } else {
      // [word, rime, onset, coda, nucleus, syllables, phoneme_str, stress]
      // rimeX/finalSeg derived leanly (no full analyze at load: 135k rows).
      var d = deriveEn(r[6], r[7]);
      e = [r[0], r[1], d.rimeX, r[4], d.finalSeg, r[5], r[6], r[7]];
    }
    push(store.byWord, e[W].toLowerCase(), e);
    push(store.byRime, e[R], e);
    push(store.byRimeX, e[RX], e);
    push(store.byNucleus, e[N], e);
    return e;
  }

  // Lean rimeX/finalSeg derivation for English load (same syllabification
  // rule as syllabifyEnglish, but only around the stressed vowel — a full
  // analyze() per row at load cost 1.8s for 135k rows).
  function deriveEn(phonemeStr, stress) {
    var phonemes = phonemeStr.split(' ').filter(function (s) { return s.length > 0; });
    var vowelIdx = [];
    for (var i = 0; i < phonemes.length; i++) {
      if (EN_VOWELS.has(phonemes[i])) vowelIdx.push(i);
    }
    if (!vowelIdx.length || !phonemes.length) {
      return { rimeX: phonemeStr, finalSeg: '' };
    }
    var stressedK = vowelIdx.length - 1;
    for (var k = vowelIdx.length - 1; k >= 0; k--) {
      if (stress[k] === '1') { stressedK = k; break; }
    }
    var vi = vowelIdx[stressedK];
    var onset;
    if (stressedK === 0) {
      onset = phonemes.slice(0, vi);
    } else {
      var between = phonemes.slice(vowelIdx[stressedK - 1] + 1, vi);
      onset = between.length <= 1 ? between : between.slice(1);
    }
    return {
      rimeX: onset.concat(phonemes.slice(vi)).join(' '),
      finalSeg: phonemes[phonemes.length - 1]
    };
  }

  function loadData(rows, lang) {
    lang = lang || 'en';
    var store = stores[lang];
    store.byWord = new Map(); store.byRime = new Map();
    store.byRimeX = new Map(); store.byNucleus = new Map();
    for (var i = 0; i < rows.length; i++) ingestRow(store, lang, rows[i]);
    store.loaded = rows.length;
    store.words = store.byWord.size;
    lookupMemo.clear();
    if (loadedLangs.indexOf(lang) < 0) loadedLangs.push(lang);
    return store.loaded;
  }

  // Chunked load for the big German file: keeps the page responsive
  // while 839k rows index. onProgress(done, total) after each chunk.
  function loadDataAsync(rows, lang, onProgress, done) {
    lang = lang || 'en';
    var store = stores[lang];
    store.byWord = new Map(); store.byRime = new Map();
    store.byRimeX = new Map(); store.byNucleus = new Map();
    var i = 0;
    var CHUNK = 100000;
    var step = function () {
      var end = Math.min(rows.length, i + CHUNK);
      for (; i < end; i++) ingestRow(store, lang, rows[i]);
      if (onProgress) onProgress(i, rows.length);
      if (i < rows.length) {
        setTimeout(step, 0);
      } else {
        store.loaded = rows.length;
        store.words = store.byWord.size;
        lookupMemo.clear();
        if (loadedLangs.indexOf(lang) < 0) loadedLangs.push(lang);
        if (done) done(store.loaded);
      }
    };
    step();
  }

  function isLoaded(lang) { return stores[lang] && stores[lang].loaded > 0; }

  var WORD_CHARS = "A-Za-zÀ-ÖØ-öø-ÿĀ-ſ";
  var NORM_TRIM = new RegExp('^[^' + WORD_CHARS + "'’\\-]+|[^" + WORD_CHARS + "'’\\-]+$", 'g');
  function norm(w) {
    return (w || '').toLowerCase().replace(NORM_TRIM, '').replace(/’/g, "'");
  }

  // G2P guesser for unknown English words (g2p.js, port of
  // ipa-repo g2p.py + analogy.py; shipped Dec 11, 2026). app.js
  // lazy-loads the model + analogy index on the first unknown
  // word and registers the guesser here; until then lookup/suggest
  // behave exactly as before (miss = empty). Guessed variants are
  // marked guessed:true with mechanism + mean confidence, and are
  // never ingested into the lexicon stores — dictionary-first is
  // untouched, guesses are per-word synthetic rows.
  var guesser = null;
  var onUnknownWord = null;
  var guessMemo = new Map();
  function setGuesser(fn) {
    guesser = fn;
    guessMemo.clear();
    lookupMemo.clear();
  }
  function setOnUnknownWord(fn) { onUnknownWord = fn; }

  // Synthetic lexicon row for a guessed word, same shape ingestRow
  // builds: [word, rime, rimeX, nucleus, finalSeg, syllables,
  // phoneme_str, stress]. Rime = last stressed vowel onward
  // (train_g2p.rime); stress string is one digit per nucleus.
  function guessRow(w) {
    if (!guesser || !/^[a-z]+$/.test(w)) return null;
    if (guessMemo.has(w)) return guessMemo.get(w);
    var pred = null;
    try { pred = guesser(w); } catch (e) { pred = null; }
    var row = null;
    if (pred && pred.segments.length) {
      var phonemes = pred.segments;
      var stressDigits = [];
      var rimeIdx = -1, lastVowelIdx = -1;
      phonemes.forEach(function (p, i) {
        if (EN_VOWELS.has(p)) {
          lastVowelIdx = i;
          stressDigits.push(pred.stress[i] || '0');
          if (pred.stress[i] === '1' || pred.stress[i] === '2') rimeIdx = i;
        }
      });
      if (rimeIdx < 0) rimeIdx = lastVowelIdx;
      if (rimeIdx >= 0) {
        var phonemeStr = phonemes.join(' ');
        var stress = stressDigits.join('') || '1';
        var d = deriveEn(phonemeStr, stress);
        row = [w, phonemes.slice(rimeIdx).join(' '), d.rimeX,
          phonemes[rimeIdx], d.finalSeg, stressDigits.length || 1,
          phonemeStr, stress];
        row.guessed = true;
        row.mechanism = pred.mechanism;
        row.confidence = pred.confidence && pred.confidence.length
          ? pred.confidence.reduce(function (a, c) { return a + c; }, 0)
            / pred.confidence.length
          : null;
      }
    }
    guessMemo.set(w, row);
    return row;
  }

  var lookupMemo = new Map();
  function lookup(word, lang) {
    lang = lang || 'en';
    var w = norm(word);
    var memoKey = lang + ':' + w;
    var hit = lookupMemo.get(memoKey);
    if (hit) return hit;
    var rows = stores[lang].byWord.get(w) || [];
    if (!rows.length && lang === 'en' && w) {
      if (guesser) {
        var grow = guessRow(w);
        if (grow) rows = [grow];
      } else if (onUnknownWord) {
        onUnknownWord(w);
      }
    }
    var vars = rows.map(function (e) {
      var a = analyze(lang, e[PH], e[ST]);
      var starts = [];
      if (a) {
        var al = alignPhonemes(lang, e[W], e[PH].split(' ').filter(function (s) { return s.length > 0; }));
        if (al) starts = al;
      }
      return {
        word: e[W],
        ipa: '/' + e[PH].split(' ').join('') + '/',
 phonemes: e[PH],
        stress: e[ST], syllables: e[SY], rime: e[R],
        keys: a ? a.keys : [{ key: e[R], multi: false }],
        starts: starts,
        guessed: !!e.guessed,
        mechanism: e.mechanism || null,
        confidence: (e.confidence === undefined ? null : e.confidence)
      };
    });
    lookupMemo.set(memoKey, vars);
    return vars;
  }

  var VOWELS = EN_VOWELS;
  function rimeTokens(rime) { return rime ? rime.split(' ') : []; }
  // Oz's tight slant rule (kept): same stressed nucleus, candidate rime =
  // target rime with exactly one extra consonant inserted.
  function isSlantOf(targetRime, candRime, lang) {
    var t = rimeTokens(targetRime), c = rimeTokens(candRime);
    if (c.length !== t.length + 1) return false;
    if (c[0] !== t[0] || c[c.length - 1] !== t[t.length - 1]) return false;
    for (var i = 1; i < c.length - 1; i++) {
      if (isNucleus(lang || 'en', c[i])) continue;
      var cut = c.slice(0, i).concat(c.slice(i + 1));
      if (cut.join(' ') === t.join(' ')) return true;
    }
    return false;
  }

  var GROUP_CAP = 120;

  function distinctWordCount(rows) {
    var seen = new Set();
    rows.forEach(function (e) { seen.add(e[W].toLowerCase()); });
    return seen.size;
  }

  // Dedupe rows by word (keeping the first — lowest — variant), rows
  // pre-sorted alphabetically by word. Returns { list, total } where
  // list is capped at GROUP_CAP and total is the full distinct count.
  function dedupeHits(rows, excludeKey, excludeSet) {
    var seen = new Set([excludeKey]);
    var out = [];
    var total = 0;
    rows.forEach(function (e) {
      var k = e[W].toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      if (excludeSet && excludeSet.has(k)) return;
      total++;
      if (out.length < GROUP_CAP) {
        out.push({ word: e[W], ipa: e[PH].split(' ').join('') });
      }
    });
    return { list: out, total: total };
  }

  function emptyResult(w) {
    return {
      found: false, word: w,
      groups: { multi: [], perfect: [], slant: [], assonance: [] },
      counts: { multi: 0, perfect: 0, slant: 0, assonance: 0 }
    };
  }

  function suggest(word, lang) {
    lang = lang || 'en';
    var w = norm(word);
    var vars = stores[lang].byWord.get(w) || [];
    if (!vars.length && lang === 'en' && w) {
      if (guesser) {
        var grow = guessRow(w);
        if (grow) vars = [grow];
      } else if (onUnknownWord) {
        onUnknownWord(w);
      }
    }
    if (!vars.length) return emptyResult(w);
    var v = vars[0]; // first variant, like the original's targetRows[0]
    var targetRime = v[R], targetRimeX = v[RX], targetNucleus = v[N];

    // Multi: onset-extended rime, strictly longer than rimeS.
    var multi = [], multiDistinct = 0;
    if (targetRimeX !== targetRime) {
      var mRows = stores[lang].byRimeX.get(targetRimeX) || [];
      multiDistinct = distinctWordCount(mRows);
      multi = dedupeHits(mRows, w, null).list;
    }
    var multiKeys = new Set(multi.map(function (h) { return h.word.toLowerCase(); }));

    // Perfect: identical stressed rime, EXCLUDING multi words.
    var pRows = stores[lang].byRime.get(targetRime) || [];
    var perfectDistinct = distinctWordCount(pRows);
    var perfectAll = dedupeHits(pRows, w, null).list;
    var perfect = perfectAll.filter(function (h) { return !multiKeys.has(h.word.toLowerCase()); });

    // Slant + assonance share the stressed-nucleus candidate pool.
    var pool = stores[lang].byNucleus.get(targetNucleus) || [];
    var slantRows = [], assonRows = [];
    pool.forEach(function (e) {
      if (e[W].toLowerCase() === w) return;
      if (e[R] === targetRime) return; // perfect/multi already
      if (isSlantOf(targetRime, e[R], lang)) slantRows.push(e);
      else assonRows.push(e);
    });
    // Slant count stays the full tight-rule set (cat 220, dog 12);
    // the list is capped at 120 like every group.
    var slant = dedupeHits(slantRows, w, multiKeys);
    var assonance = dedupeHits(assonRows, w, multiKeys);
    // Assonance also excludes slant matches.
    var slantKeys = new Set(slant.list.map(function (h) { return h.word.toLowerCase(); }));
    var assonList = assonance.list.filter(function (h) { return !slantKeys.has(h.word.toLowerCase()); });
    // The slant-excluded words were counted in assonance.total; recompute
    // the assonance count from the filtered set is unnecessary — the
    // original reports the capped list length, so use the list length.
    return {
      found: true, word: v[W], ipa: '/' + v[PH].split(' ').join('') + '/',
 lang: lang, guessed: !!v.guessed,
      mechanism: v.mechanism || null,
      confidence: (v.confidence === undefined ? null : v.confidence),
      groups: { multi: multi, perfect: perfect, slant: slant.list, assonance: assonList },
      counts: {
        // The -1s exclude the target itself from its own groups;
        // a guessed target was never ingested, so nothing to exclude.
        multi: Math.max(0, multiDistinct - (v.guessed ? 0 : 1)),
        perfect: Math.max(0, perfectDistinct - multiDistinct),
        slant: slant.total,
        assonance: assonList.length
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Editor families (port of the familyOf + atomStartOf passes in
  // client/src/Editor.tsx), over class-based family keys.
  // occurrences: [{line, start, text, key}] with key = lowercased word.
  // Returns { familyOf: Map<occId, famNumber>, familyKeyOf: Map<occId, famKey>,
  //           atomStartOf: Map<occId, charOffset> }.
  function computeFamilies(occs, lang) {
    lang = lang || 'en';
    var stopwords = STOPWORDS[lang] || STOPWORDS.en;
    var occId = function (o) { return o.line + ':' + o.start; };
    var keysOf = new Map();
    var keyCount = new Map();
    var keyMulti = new Map();
    var keySegs = new Map();
    occs.forEach(function (o) {
      var vars = lookup(o.key, lang);
      if (!vars.length) return;
      var keys = vars[0].keys;
      keysOf.set(occId(o), keys);
      var isStop = stopwords.has(o.key);
      keys.forEach(function (k) {
        var fk = familyKeyForKey(k.key, lang);
        if (!fk) return;
        var segs = k.key.split(' ').length;
        if (segs > (keySegs.get(fk) || 0)) keySegs.set(fk, segs);
        if (k.multi) keyMulti.set(fk, true);
        else if (!keyMulti.has(fk)) keyMulti.set(fk, false);
        if (isStop && !k.multi) return;
        keyCount.set(fk, (keyCount.get(fk) || 0) + 1);
      });
    });
    var candidateKeys = Array.from(keyCount.entries())
      .filter(function (entry) { return entry[1] >= 2; })
      .sort(function (a, b) {
        var byLen = (keySegs.get(b[0]) || 0) - (keySegs.get(a[0]) || 0);
        return byLen !== 0 ? byLen : b[1] - a[1];
      });
    var result = new Map();
    var famKeyOf = new Map();
    var famKeyByNum = new Map();
    var nextFamily = 0;
    var reserved = new Map();
    candidateKeys.forEach(function (entry) {
      var fk = entry[0];
      var multi = keyMulti.get(fk) || false;
      var withKey = occs.filter(function (o) {
        return (keysOf.get(occId(o)) || []).some(function (k) {
          return familyKeyForKey(k.key, lang) === fk;
        });
      });
      var eligible = multi
        ? withKey
        : withKey.filter(function (o) { return !stopwords.has(o.key); });
      var free = eligible.filter(function (o) {
        return !result.has(occId(o)) && !reserved.has(occId(o));
      });
      if (free.length >= 2) {
        var fam = nextFamily++;
        famKeyByNum.set(fam, fk);
        free.forEach(function (m) {
          result.set(occId(m), fam);
          famKeyOf.set(occId(m), fk);
        });
      } else if (free.length === 1 && eligible.length >= 2) {
        var partnerFams = new Set(
          eligible.map(function (o) { return result.get(occId(o)); })
            .filter(function (f) { return f !== undefined; })
        );
        if (partnerFams.size === 1) {
          reserved.set(occId(free[0]), Array.from(partnerFams)[0]);
        }
      }
    });
    reserved.forEach(function (fam, id) {
      result.set(id, fam);
      famKeyOf.set(id, famKeyByNum.get(fam));
    });

    // The rhyming atom inside each colored word: the character offset
    // where the bright highlight starts — the longest phoneme suffix
    // shared with any family partner, mapped through the grapheme
    // alignment. 0 (whole word bright) when the word as typed doesn't
    // line up with the dictionary form or the alignment is missing.
    var atomStartOf = new Map();
    var byFam = new Map();
    occs.forEach(function (o) {
      var fam = result.get(occId(o));
      if (fam === undefined) return;
      var list = byFam.get(fam) || [];
      list.push(o);
      byFam.set(fam, list);
    });
    var seqOf = function (occ) {
      var info = lookup(occ.key, lang);
      if (!info.length) return null;
      return info[0].phonemes.split(' ').filter(function (s) { return s.length > 0; });
    };
    byFam.forEach(function (members, fam) {
      var seqs = members.map(seqOf);
      members.forEach(function (occ, idx) {
        var seq = seqs[idx];
        if (!seq) return;
        var info = lookup(occ.key, lang);
        var variant = info[0];
        var aligned = !!(
          variant && variant.starts.length === seq.length &&
          variant.word.length === occ.text.length
        );
        // Floor: the span of the family key itself. Class-based families
        // group partners that share no exact suffix (displayed / grave /
        // wave share the class D, not the consonant), so the exact-shared
        // suffix alone would leave the whole word bright; the key span
        // (nucleus + coda class, e.g. "eɪ d" in displayed) is the
        // narrowest bright span the family guarantees.
        var atom = -1;
        if (aligned) {
          var famKey = famKeyOf.get(occId(occ));
          (variant.keys || []).forEach(function (k) {
            if (familyKeyForKey(k.key, lang) !== famKey) return;
            var segs = k.key.split(' ').length;
            var cs = variant.starts[seq.length - segs];
            if (typeof cs === 'number' && (atom < 0 || cs < atom)) atom = cs;
          });
        }
        var shared = 0;
        seqs.forEach(function (other, j) {
          if (j === idx || !other) return;
          var s = 0;
          while (
            s < seq.length && s < other.length &&
            seq[seq.length - 1 - s] === other[other.length - 1 - s]
          ) { s++; }
          if (s > shared) shared = s;
        });
        // The whole word is a suffix of a partner's pronunciation
        // (thing inside something): the whole word is the atom.
        if (shared >= seq.length) {
          atomStartOf.set(occId(occ), 0);
          return;
        }
        if (shared > 0 && aligned) {
          var exact = variant.starts[seq.length - shared] || 0;
          if (exact > 0 && (atom < 0 || exact < atom)) atom = exact;
        }
        if (atom < 0 || atom >= occ.text.length) atom = 0;
        atomStartOf.set(occId(occ), atom);
      });
    });

    return { familyOf: result, familyKeyOf: famKeyOf, atomStartOf: atomStartOf };
  }

  function stats() {
    var out = { entries: 0, words: 0, languages: loadedLangs.slice(), byLang: {} };
    loadedLangs.forEach(function (l) {
      out.entries += stores[l].loaded;
      out.words += stores[l].words;
      out.byLang[l] = { entries: stores[l].loaded, words: stores[l].words };
    });
    return out;
  }

  var api = {
    loadData: loadData, loadDataAsync: loadDataAsync, isLoaded: isLoaded,
    lookup: lookup, suggest: suggest, stats: stats, norm: norm,
    setGuesser: setGuesser, setOnUnknownWord: setOnUnknownWord,
    familyKey: familyKey, familyKeyForKey: familyKeyForKey,
    familyLabel: familyLabel, computeFamilies: computeFamilies,
    analyze: analyze, alignPhonemes: alignPhonemes, STOPWORDS: STOPWORDS
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Rhyme = api;
})(typeof window !== 'undefined' ? window : globalThis);

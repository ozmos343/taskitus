// G2P guesser for unknown English words — JS port of ipa-repo's
// g2p.py + analogy.py (shipped Dec 11, 2026, oz: "ship it").
//
// Mechanism, per ipa-repo/ANALOGY-EVAL.md:
//   1. graphone joint-sequence model (beam decode + forward-
//      backward posteriors for per-segment confidence, cap 0.99);
//   2. word-final -uh rule, always on: consonant + "uh" forces
//      rime /ʌ/ (wuh/cuh/pluh share suh's rime; zero held-out
//      cost). Elongated -uhh/-hh not covered (unmeasured).
//   3. confidence fallback to segmentation analogy at mean
//      confidence < 0.5 — flag-gated in the python library,
//      enabled here (rhymecrafter is the consumer that opts in).
// Measured combined: held-out rime 0.5667 -> 0.5774,
// invented-unknown rime 0.342 -> 0.487, coverage 1.0.
//
// Data (lazy-loaded by app.js on the first unknown word, ~7.8MB
// gzipped total; dictionary words never pay for it):
//   g2p-model.json      — graphones + n-gram counts/totals
//   analogy-index.json  — position-aware piece index
// Both exported by ipa-repo/export_rhymecrafter.py. This file is
// a port, not a reimplementation: keep it in lockstep with the
// python (tests/g2p.test.js pins parity on known cases).
(function (root) {
  'use strict';

  var MAX_PIECE_LETTERS = 8;
  var UH_RULE = /[bcdfghjklmnpqrstvwxyz]uh$/;
  var EN_VOWELS = new Set([
    'ɑ', 'æ', 'ʌ', 'ə', 'ɔ', 'aʊ', 'aɪ', 'ɛ',
    'ɝ', 'ɚ', 'eɪ', 'ɪ', 'i', 'oʊ', 'ɔɪ', 'ʊ', 'u'
  ]);

  var model = null;       // {graphones, counts, totals, order, ...}
  var analogy = null;     // Map "letters|cls" -> {units, count}
  var byGrapheme = null;  // grapheme -> [gid]
  var parts = null;       // gid -> {g, p:[units]}

  function splitUnit(u) {
    if (u && '012'.indexOf(u[u.length - 1]) >= 0) {
      return [u.slice(0, -1), u[u.length - 1]];
    }
    return [u, null];
  }
  function segmentsOf(units) {
    return units.map(function (u) { return splitUnit(u)[0]; });
  }
  function stressOf(units) {
    return units.map(function (u) { return splitUnit(u)[1]; });
  }

  // data: parsed g2p-model.json. counts/totals keys are
  // "id,id,..." strings, exactly as NGramModel.to_json writes.
  function loadModel(data) {
    model = {
      graphones: data.ngram.graphones,
      counts: data.ngram.counts,
      totals: data.ngram.totals,
      order: data.ngram.order,
      bos: data.bos,
      backoff: data.backoff,
      confidenceCap: data.confidenceCap,
      fallbackThreshold: data.fallbackThreshold
    };
    byGrapheme = new Map();
    parts = model.graphones.map(function (key, gid) {
      var tab = key.indexOf('\t');
      var g = key.slice(0, tab);
      var pStr = key.slice(tab + 1);
      var p = pStr ? pStr.split(' ') : [];
      var arr = byGrapheme.get(g);
      if (!arr) { arr = []; byGrapheme.set(g, arr); }
      arr.push(gid);
      return { g: g, p: p };
    });
  }

  // data: parsed analogy-index.json ({pieces:{letters:{cls:
  // {units, count}}}}).
  function loadAnalogy(data) {
    analogy = new Map();
    Object.keys(data.pieces).forEach(function (letters) {
      var byCls = data.pieces[letters];
      Object.keys(byCls).forEach(function (cls) {
        analogy.set(letters + '|' + cls, byCls[cls]);
      });
    });
  }

  function isLoaded() { return !!model; }
  function analogyLoaded() { return !!analogy; }

  function logprob(gid, hist) {
    var order = model.order;
    for (var k = Math.min(hist.length, order - 1); k >= 0; k--) {
      var ctx = k ? hist.slice(hist.length - k) : [];
      var ngramKey = ctx.concat([gid]).join(',');
      var c = (model.counts[String(k + 1)] || {})[ngramKey] || 0;
      if (c) {
        var tot = (model.totals[String(k)] || {})[ctx.join(',')] || 0;
        return Math.log(c / tot) +
          Math.log(model.backoff) * (hist.length - k);
      }
    }
    return -Infinity;
  }

  // Beam decode (port of BeamDecoder.decode, free decode only).
  // State key: "lpos,upos,hist..." — hist ids comma-joined.
  function decode(letters) {
    var beam = 50;
    var order = model.order;
    var n = letters.length;
    var startHist = [];
    for (var i = 0; i < order - 1; i++) startHist.push(model.bos);
    var startKey = '0,0,' + startHist.join(',');
    var byPos = new Map();  // pos -> Map key -> {score, hist, upos}
    var back = new Map();   // key -> {prev, gid}
    var edges = [];         // {from, to, gid, lp}
    var startMap = new Map();
    startMap.set(startKey, { score: 0, hist: startHist, upos: 0 });
    byPos.set(0, startMap);
    back.set(startKey, { prev: null, gid: null });

    for (var pos = 0; pos <= n; pos++) {
      var cur = byPos.get(pos);
      if (!cur) continue;
      if (cur.size > beam) {
        var items = Array.from(cur.entries())
          .sort(function (a, b) { return b[1].score - a[1].score; })
          .slice(0, beam);
        cur = new Map(items);
        byPos.set(pos, cur);
      }
      cur.forEach(function (st, key) {
        for (var gl = 1; gl <= 2; gl++) {
          var chunk = letters.slice(pos, pos + gl);
          if (chunk.length !== gl) continue;
          var gids = byGrapheme.get(chunk) || [];
          for (var gi = 0; gi < gids.length; gi++) {
            var gid = gids[gi];
            var p = parts[gid].p;
            var nupos = st.upos + p.length;
            var nhist = order > 1
              ? st.hist.concat([gid]).slice(-(order - 1)) : [];
            var lp = logprob(gid, st.hist);
            if (lp === -Infinity) continue;
            var nkey = (pos + gl) + ',' + nupos + ',' + nhist.join(',');
            var nscore = st.score + lp;
            var dest = byPos.get(pos + gl);
            if (!dest) { dest = new Map(); byPos.set(pos + gl, dest); }
            var old = dest.get(nkey);
            if (!old || nscore > old.score) {
              dest.set(nkey, { score: nscore, hist: nhist, upos: nupos });
              back.set(nkey, { prev: key, gid: gid });
            }
            edges.push({ from: key, to: nkey, gid: gid, lp: lp });
          }
        }
      });
    }

    var finals = byPos.get(n);
    if (!finals || !finals.size) return null;
    var bestKey = null, bestScore = -Infinity;
    finals.forEach(function (st, key) {
      if (st.score > bestScore) { bestScore = st.score; bestKey = key; }
    });
    var seq = [], pathEdges = [], key = bestKey;
    while (key !== startKey) {
      var b = back.get(key);
      seq.push(b.gid);
      pathEdges.push({ from: b.prev, to: key, gid: b.gid });
      key = b.prev;
    }
    seq.reverse(); pathEdges.reverse();
    var nodes = new Set();
    byPos.forEach(function (m) {
      m.forEach(function (_, k) { nodes.add(k); });
    });
    return {
      seq: seq, nodes: nodes, edges: edges,
      pathEdges: pathEdges, finalKeys: new Set(finals.keys())
    };
  }

  function logsumexp(vals) {
    var m = Math.max.apply(null, vals);
    if (m === -Infinity) return -Infinity;
    var s = 0;
    vals.forEach(function (v) { s += Math.exp(v - m); });
    return m + Math.log(s);
  }

  // Forward-backward edge posteriors (port of edge_posteriors).
  function edgePosteriors(nodes, edges, finalKeys) {
    function lpos(k) { return parseInt(k.split(',')[0], 10); }
    function upos(k) { return parseInt(k.split(',')[1], 10); }
    var order = Array.from(nodes).sort(function (a, b) {
      return (lpos(a) - lpos(b)) || (upos(a) - upos(b));
    });
    var incoming = new Map(), outgoing = new Map();
    edges.forEach(function (e) {
      if (!incoming.has(e.to)) incoming.set(e.to, []);
      incoming.get(e.to).push(e);
      if (!outgoing.has(e.from)) outgoing.set(e.from, []);
      outgoing.get(e.from).push(e);
    });
    var fwd = new Map(), bwd = new Map();
    order.forEach(function (node) {
      var inc = incoming.get(node);
      if (!inc || !inc.length) {
        fwd.set(node, lpos(node) === 0 ? 0 : -Infinity);
      } else {
        var vals = [];
        inc.forEach(function (e) {
          var f = fwd.has(e.from) ? fwd.get(e.from) : -Infinity;
          if (f !== -Infinity) vals.push(f + e.lp);
        });
        fwd.set(node, vals.length ? logsumexp(vals) : -Infinity);
      }
    });
    var totalVals = [];
    finalKeys.forEach(function (k) {
      var f = fwd.has(k) ? fwd.get(k) : -Infinity;
      if (f !== -Infinity) totalVals.push(f);
    });
    var total = totalVals.length ? logsumexp(totalVals) : -Infinity;
    order.slice().reverse().forEach(function (node) {
      if (finalKeys.has(node)) { bwd.set(node, 0); return; }
      var vals = [];
      (outgoing.get(node) || []).forEach(function (e) {
        var b = bwd.has(e.to) ? bwd.get(e.to) : -Infinity;
        if (b !== -Infinity) vals.push(e.lp + b);
      });
      bwd.set(node, vals.length ? logsumexp(vals) : -Infinity);
    });
    var post = new Map();
    edges.forEach(function (e) {
      var f = fwd.has(e.from) ? fwd.get(e.from) : -Infinity;
      var b = bwd.has(e.to) ? bwd.get(e.to) : -Infinity;
      if (f === -Infinity || b === -Infinity || total === -Infinity) return;
      post.set(e.from + '>' + e.to + '>' + e.gid,
        Math.exp(f + e.lp + b - total));
    });
    return post;
  }

  function rimeStart(segments, stress) {
    var idx = null, i;
    for (i = 0; i < stress.length; i++) {
      if (stress[i] === '1' || stress[i] === '2') idx = i;
    }
    if (idx === null) {
      for (i = 0; i < stress.length; i++) {
        if (stress[i] !== null) idx = i;
      }
    }
    return idx;
  }

  function uhRule(word, pred) {
    if (!pred || !UH_RULE.test(word.toLowerCase())) return pred;
    var gi = rimeStart(pred.segments, pred.stress);
    if (gi === null) return pred;
    var out = Object.assign({}, pred);
    out.segments = pred.segments.slice(0, gi).concat(['ʌ']);
    out.stress = pred.stress.slice(0, gi).concat(['1']);
    if (pred.confidence && pred.confidence.length) {
      out.confidence = pred.confidence.slice(0, gi)
        .concat([pred.confidence[gi]]);
    }
    out.mechanism = 'uh-rule';
    return out;
  }

  function meanConfidence(pred) {
    if (!pred || !pred.confidence || !pred.confidence.length) return 0;
    var s = 0;
    pred.confidence.forEach(function (c) { s += c; });
    return s / pred.confidence.length;
  }

  function normalizeStress(units) {
    var stresses = stressOf(units);
    if (stresses.some(function (s) { return s === '1' || s === '2'; })) {
      return units;
    }
    var out = [], promoted = false;
    units.forEach(function (u) {
      var seg = splitUnit(u)[0];
      if (!promoted && EN_VOWELS.has(seg)) {
        out.push(seg + '1'); promoted = true;
      } else {
        out.push(u);
      }
    });
    return out;
  }

  function analogyLookup(piece, cls) {
    var hit = analogy.get(piece + '|' + cls);
    if (hit) return hit;
    if (cls === 'prefix' || cls === 'suffix') {
      return analogy.get(piece + '|medial') || null;
    }
    return null;
  }

  // Segmentation analogy (port of AnalogyIndex.predict).
  function analogyPredict(word) {
    word = word.toLowerCase();
    if (!word || !analogy) return null;
    var n = word.length;
    var dp = new Array(n + 1).fill(null);
    dp[0] = { score: 0, pieces: [] };
    for (var i = 0; i < n; i++) {
      if (!dp[i]) continue;
      var score = dp[i].score, pieces = dp[i].pieces;
      for (var j = i + 1; j <= Math.min(n, i + MAX_PIECE_LETTERS); j++) {
        var piece = word.slice(i, j);
        var cls = (i === 0 && j === n) ? 'whole'
          : i === 0 ? 'prefix'
          : j === n ? 'suffix' : 'medial';
        var found = analogyLookup(piece, cls);
        if (!found) continue;
        var s = score + piece.length * piece.length;
        if (!dp[j] || s > dp[j].score) {
          dp[j] = {
            score: s,
            pieces: pieces.concat([{ letters: piece, units: found.units }])
          };
        }
      }
      var skip = score - 2.0;
      if (!dp[i + 1] || skip > dp[i + 1].score) {
        dp[i + 1] = {
          score: skip,
          pieces: pieces.concat([{ letters: word[i] + '∅', units: [] }])
        };
      }
    }
    if (!dp[n]) return null;
    var units = [];
    dp[n].pieces.forEach(function (p) { units = units.concat(p.units); });
    if (!units.length) return null;
    units = normalizeStress(units);
    return {
      segments: segmentsOf(units),
      stress: stressOf(units),
      pieces: dp[n].pieces.map(function (p) { return p.letters; }),
      mechanism: 'analogy'
    };
  }

  // Guess a pronunciation for an unknown English word. Returns
  // {segments, stress, confidence, mechanism} or null. The
  // caller checks the dictionary first — this guesses whatever
  // it is given. Analogy fallback enabled (see header).
  function predict(word) {
    if (!model) return null;
    var letters = (word || '').toLowerCase();
    if (!letters || letters.length > 30) return null;
    var dec = decode(letters);
    if (!dec) return null;
    var units = [];
    dec.seq.forEach(function (gid) { units = units.concat(parts[gid].p); });
    if (!units.length) return null;
    var post = edgePosteriors(dec.nodes, dec.edges, dec.finalKeys);
    var confidence = [];
    dec.pathEdges.forEach(function (e) {
      var p = post.get(e.from + '>' + e.to + '>' + e.gid) || 0;
      parts[e.gid].p.forEach(function () {
        confidence.push(Math.min(p, model.confidenceCap));
      });
    });
    var pred = {
      segments: segmentsOf(units),
      stress: stressOf(units),
      confidence: confidence,
      mechanism: 'graphone'
    };
    pred = uhRule(word, pred);
    if (pred.mechanism === 'graphone' && analogy &&
        meanConfidence(pred) < model.fallbackThreshold) {
      var alt = analogyPredict(word);
      if (alt) {
        var mc = meanConfidence(pred);
        alt.confidence = alt.segments.map(function () { return mc; });
        pred = alt;
      }
    }
    return pred;
  }

  var api = {
    loadModel: loadModel, loadAnalogy: loadAnalogy,
    isLoaded: isLoaded, analogyLoaded: analogyLoaded,
    predict: predict, analogyPredict: analogyPredict,
    meanConfidence: meanConfidence
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.G2p = api;
})(typeof window !== 'undefined' ? window : globalThis);

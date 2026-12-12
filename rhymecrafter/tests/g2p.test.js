// G2P guesser tests: JS port parity with ipa-repo python +
// rhyme.js wiring. Run: node tests/g2p.test.js
// Loads the real model/index/lexicon (a few seconds).
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const G2p = require(path.join(ROOT, 'g2p.js'));
const Rhyme = require(path.join(ROOT, 'rhyme.js'));

let failures = 0;
function check(name, cond, detail) {
  console.log((cond ? 'PASS ' : 'FAIL ') + name +
    (!cond && detail ? ' — ' + detail : ''));
  if (!cond) failures++;
}

G2p.loadModel(JSON.parse(fs.readFileSync(
  path.join(ROOT, 'g2p-model.json'), 'utf8')));
G2p.loadAnalogy(JSON.parse(fs.readFileSync(
  path.join(ROOT, 'analogy-index.json'), 'utf8')));

// Parity with python (ipa-repo test_analogy.py / ANALOGY-EVAL.md):
// segments, mechanism, mean confidence.
const parity = [
  ['wuh', 'w ʌ', 'uh-rule', 0.989],
  ['cuh', 'k ʌ', 'uh-rule', 0.555],
  ['pluh', 'p l ʌ', 'uh-rule', 0.792],
  ['buh', 'b ʌ', 'uh-rule', 0.622],
  ['bruh', 'b ɹ ʌ', 'uh-rule', 0.955],
  ['yuh', 'j ʌ', 'uh-rule', 0.734],
  ['shawty', 'ʃ ɔ t i', 'analogy', 0.307],
  ['finna', 'f ɪ n ɛ', 'graphone', 0.918],
  ['yeet', 'j i t', 'graphone', 0.856],
  ['suhh', 's u h h', 'graphone', 0.581]
];
for (const [w, segs, mech, conf] of parity) {
  const p = G2p.predict(w);
  check(`parity ${w} -> /${segs}/ via ${mech}`,
    p && p.segments.join(' ') === segs && p.mechanism === mech &&
    Math.abs(G2p.meanConfidence(p) - conf) < 0.01,
    p && `${p.segments.join(' ')} via ${p.mechanism} ` +
      G2p.meanConfidence(p).toFixed(3));
}

// Rhyme wiring: dictionary-first untouched, unknown guessed.
Rhyme.loadData(JSON.parse(fs.readFileSync(
  path.join(ROOT, 'lexicon.json'), 'utf8')));

check('no guesser yet: wuh lookup empty',
  Rhyme.lookup('wuh').length === 0);
check('dictionary word cat not guessed',
  Rhyme.lookup('cat').length > 0 &&
  !Rhyme.lookup('cat')[0].guessed);

Rhyme.setGuesser(w => G2p.predict(w));

const wuh = Rhyme.lookup('wuh');
check('wuh guessed /wʌ/ rime ʌ',
  wuh.length === 1 && wuh[0].guessed && wuh[0].rime === 'ʌ' &&
  wuh[0].mechanism === 'uh-rule',
  JSON.stringify(wuh[0] && [wuh[0].rime, wuh[0].mechanism]));
check('cat still dictionary after guesser registered',
  !Rhyme.lookup('cat')[0].guessed);

const s = Rhyme.suggest('wuh');
check('suggest wuh found + guessed', s.found && s.guessed);
const perfectWords = s.groups.perfect.map(e => e.word.toLowerCase());
check('wuh perfect rhymes include suh/duh family',
  perfectWords.includes('suh') || perfectWords.includes('duh'),
  perfectWords.slice(0, 10).join(','));
check('wuh perfect count sane', s.counts.perfect >= 1,
  String(s.counts.perfect));

const fam = Rhyme.computeFamilies([
  { line: 0, start: 0, text: 'wuh', key: 'wuh' },
  { line: 0, start: 4, text: 'cuh', key: 'cuh' },
  { line: 0, start: 8, text: 'pluh', key: 'pluh' }
], 'en');
const famIds = [...fam.familyOf.values()];
check('wuh/cuh/pluh share an editor family',
  famIds.length === 3 && new Set(famIds).size === 1,
  JSON.stringify(famIds));

console.log(failures ? `${failures} FAILURES` : 'ALL PASS');
process.exit(failures ? 1 : 0);

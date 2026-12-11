// Regression tests for the barback trailing-blank-line bug
// (Nov 25, 2026: blank line survived reload but line count was
// unstable — 9 lines on first open, 3 on reopening — because
// innerText reads an empty line's placeholder <br> as an extra
// newline, inflating blank lines on every render/save round-trip).
//
// The invariant under test: serialize(render(text)) === text for any
// text, stable across repeated cycles. render() here builds the same
// fake DOM shape app.js's renderEditor builds in the browser: one
// div.eline per line, a placeholder <br> in empty lines, highlight
// spans/marks around words. Run: node tests/editor-text.test.js
'use strict';

const assert = require('assert');
const EditorText = require('../editor-text.js');

// --- fake DOM builders (nodeType/tagName/className/childNodes only,
// the exact surface editor-text.js reads) ---
const text = (s) => ({ nodeType: 3, nodeValue: s, childNodes: [] });
const el = (tagName, className, children) => ({
  nodeType: 1, tagName, className: className || '', childNodes: children || [],
});
const br = () => el('BR');
const span = (s) => el('SPAN', 'plain-word', [text(s)]);
const mark = (s) => el('MARK', 'rhyme-word', [text(s)]);

// Mirror of renderEditor's DOM: split on \n, one .eline per line,
// words wrapped in spans/marks, empty line gets a placeholder <br>.
function render(body) {
  if (body === '') return el('DIV', '', []);
  const divs = body.split('\n').map((line) => {
    if (line === '') return el('DIV', 'eline', [br()]);
    const kids = line.split(/(\s+)/).filter(Boolean).map((part, i) =>
      /^\s+$/.test(part) ? text(part) : (i % 2 ? mark(part) : span(part)));
    return el('DIV', 'eline', kids);
  });
  return el('DIV', '', divs);
}

let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log('ok -', name);
}

// The reported bug shape: 3 lines + trailing blank line.
check('trailing blank line round-trips', () => {
  const body = 'line one\nline two\nline three\n';
  assert.strictEqual(EditorText.serialize(render(body)), body);
});

check('round-trip is stable across repeated render/save cycles', () => {
  let body = 'line one\nline two\nline three\n';
  for (let i = 0; i < 10; i++) body = EditorText.serialize(render(body));
  assert.strictEqual(body, 'line one\nline two\nline three\n');
  assert.strictEqual(body.split('\n').length, 4);
});

const cases = [
  '',
  'single line',
  'a\nb\nc',
  'a\nb\nc\n',
  'a\nb\nc\n\n',
  '\nleading blank',
  '\n\ntwo leading blanks',
  'a\n\nmiddle blank\nb',
  'a\n\n\ntwo middle blanks\n\nb',
  '\n',
  '\n\n',
  'trailing space \nnext',
  "from the cradle to the grave\ni got the aid'll hit the wave\n",
];
cases.forEach((body) => {
  check('round-trip ' + JSON.stringify(body), () => {
    let out = body;
    for (let i = 0; i < 5; i++) out = EditorText.serialize(render(out));
    assert.strictEqual(out, body);
  });
});

check('raw text node with newlines (pre-render pad) serializes', () => {
  const pad = el('DIV', '', [text('a\nb\n')]);
  assert.strictEqual(EditorText.serialize(pad), 'a\nb\n');
});

check('stray <br> between blocks is a blank line', () => {
  const pad = el('DIV', '', [
    el('DIV', 'eline', [text('a')]), br(), el('DIV', 'eline', [text('b')]),
  ]);
  assert.strictEqual(EditorText.serialize(pad), 'a\n\nb');
});

check('empty pad and lone placeholder serialize to empty', () => {
  assert.strictEqual(EditorText.serialize(el('DIV', '', [])), '');
  assert.strictEqual(EditorText.serialize(el('DIV', '', [br()])), '');
  assert.strictEqual(EditorText.serialize(el('DIV', '', [el('DIV', 'eline', [br()])])), '');
});

check('nested inline highlight markup is transparent', () => {
  const pad = el('DIV', '', [
    el('DIV', 'eline', [
      el('SPAN', 'rhyme-word', [el('SPAN', '', [text('wa')]), mark('ve')]),
      text(' '), span('grave'),
    ]),
    el('DIV', 'eline', [br()]),
  ]);
  assert.strictEqual(EditorText.serialize(pad), 'wave grave\n');
});

check('offsetToLineCol maps caret offsets incl. blank lines', () => {
  const t = 'ab\n\ncd\n';
  assert.deepStrictEqual(EditorText.offsetToLineCol(t, 0), { line: 0, col: 0 });
  assert.deepStrictEqual(EditorText.offsetToLineCol(t, 2), { line: 0, col: 2 });
  assert.deepStrictEqual(EditorText.offsetToLineCol(t, 3), { line: 1, col: 0 });
  assert.deepStrictEqual(EditorText.offsetToLineCol(t, 4), { line: 2, col: 0 });
  assert.deepStrictEqual(EditorText.offsetToLineCol(t, 7), { line: 3, col: 0 });
  assert.deepStrictEqual(EditorText.offsetToLineCol(t, 99), { line: 3, col: 0 });
  assert.deepStrictEqual(EditorText.offsetToLineCol(t, -1), { line: 0, col: 0 });
});

console.log('\n' + passed + ' passed, 0 failed');

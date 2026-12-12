// lowercase title typography (dec 11, 2026): display/title copy is
// lowercase site-wide, even and especially <title>. pins the gated and
// read-only shell titles, the dynamic pageTitle h1, and that no
// og:title/twitter:title carries title case (none present today).
// run: node --test tests/lowercase-title.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

test('build-shell.py emits lowercase titles', () => {
  const src = read('build-shell.py');
  assert.ok(src.includes('<title>your muse dash</title>'), 'gated title');
  assert.ok(src.includes('<title>your muse dash (read-only)</title>'), 'view title');
  assert.ok(!src.includes('<title>Your Muse Dash'), 'no title-case <title>');
  // the renderAll replacement (indented) is lowercase; the unindented
  // old_header copy stays title-case only to match the export verbatim.
  assert.ok(src.includes('  document.getElementById(\'pageTitle\').textContent = DATA.profile.name ? DATA.profile.name + "\\\\u2019s muse dash" : "your muse dash";'), 'dynamic h1 lowercase');
});

for (const [file, title] of [['index.html', 'your muse dash'], ['view.html', 'your muse dash (read-only)']]) {
  test(`generated ${file}: lowercase title, no title-case og/twitter`, () => {
    const html = read(file);
    assert.ok(html.includes(`<title>${title}</title>`), `${file} title`);
    assert.ok(!html.includes('<title>Your Muse Dash'), `${file} no title-case title`);
    for (const m of html.matchAll(/<meta[^>]+(?:og:title|twitter:title)[^>]*>/gi)) {
      assert.ok(!/Your Muse Dash/.test(m[0]), `${file} social title lowercase: ${m[0]}`);
    }
    assert.ok(html.includes('"\\u2019s muse dash" : "your muse dash"'), `${file} dynamic h1 lowercase`);
  });
}

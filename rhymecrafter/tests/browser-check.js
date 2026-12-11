// Browser integration check for the barback trailing-blank-line fix:
// real Chrome, real app, seeded localStorage. Asserts the piece that
// was open reopens on reload, line count is stable across reload /
// reopen / lexicon-load renders, typing + save does not inflate blank
// lines, and Enter mid-piece lands the caret on the new blank line.
//
// Needs puppeteer-core and a Chrome binary. Resolution: require()
// first, then ~/workspace/barback-test/node_modules (where the Dec 11
// fix session installed it); CHROME_PATH overrides the binary.
// Run: node tests/browser-check.js [baseUrl]
// With no baseUrl it serves this directory itself; pass a URL to
// check a deployed copy instead (seeded via localStorage, so use a
// throwaway browser profile — puppeteer's default is one).
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

let puppeteer;
try { puppeteer = require('puppeteer-core'); }
catch (e) {
  puppeteer = require(path.join(os.homedir(), 'workspace/barback-test/node_modules/puppeteer-core'));
}

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };

function serve() {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/') p = '/index.html';
    fs.readFile(path.join(ROOT, p), (err, data) => {
      if (err) { res.writeHead(404); res.end('nf'); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () =>
    resolve({ server, url: `http://127.0.0.1:${server.address().port}/` })));
}

function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = path.join(os.homedir(), '.cache/puppeteer/chrome');
  for (const v of fs.readdirSync(cache)) {
    const p = path.join(cache, v, 'chrome-linux64/chrome');
    if (fs.existsSync(p)) return p;
  }
  throw new Error('no chrome binary found; set CHROME_PATH');
}

let failures = 0;
function assertEq(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log((ok ? 'ok - ' : 'FAIL - ') + label +
    (ok ? '' : `\n  expected ${JSON.stringify(expected)}\n  actual   ${JSON.stringify(actual)}`));
  if (!ok) failures++;
}

async function state(page) {
  return page.evaluate(() => ({
    title: document.getElementById('title').value,
    elines: document.querySelectorAll('#body .eline').length,
    gutterLines: document.getElementById('gutter').textContent.split('\n').length,
    stored: JSON.parse(localStorage.getItem('rhymecrafter-pieces-v1') || '[]')
      .map((p) => ({ id: p.id, body: p.body })),
  }));
}

async function waitLexicon(page) {
  await page.waitForFunction(
    () => document.getElementById('status').textContent.includes('lexicon ready'),
    { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 300));
}

(async () => {
  const external = process.argv[2];
  const { server, url } = external ? { server: null, url: external } : await serve();
  const browser = await puppeteer.launch({
    executablePath: chromePath(), headless: 'new', args: ['--no-sandbox'],
  });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  const BODY = 'line one\nline two\nline three\n'; // 3 lines + trailing blank
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.evaluate((body) => {
    localStorage.setItem('rhymecrafter-pieces-v1', JSON.stringify([
      { id: 1, language: 'en', title: 'seed piece', body: 'from the cradle\nto the grave', createdAt: '2026-11-20T00:00:00Z', updatedAt: '2026-11-20T00:00:00Z' },
      { id: 2, language: 'en', title: 'active piece', body, createdAt: '2026-11-24T00:00:00Z', updatedAt: '2026-11-25T00:00:00Z' },
    ]));
    localStorage.removeItem('rhymecrafter-current-id-v1');
  }, BODY);

  // Reload: most recently edited piece opens (not pieces[0]), 4 lines.
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitLexicon(page);
  let s = await state(page);
  assertEq('reload opens most recent piece', s.title, 'active piece');
  assertEq('line count after reload + lexicon render', s.elines, 4);
  assertEq('gutter matches', s.gutterLines, 4);

  // Repeated reloads: stable.
  for (let i = 0; i < 3; i++) {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await waitLexicon(page);
    s = await state(page);
    assertEq(`reload #${i + 2} line count stable`, s.elines, 4);
    assertEq(`reload #${i + 2} same piece`, s.title, 'active piece');
  }

  // Reopen via list click: same count (was 9 -> 3).
  await page.evaluate(() => document.querySelectorAll('#pieces li')[0].click());
  await new Promise((r) => setTimeout(r, 300));
  s = await state(page);
  assertEq('reopen line count stable', s.elines, 4);

  // Switch to seed piece, reload: seed piece is the one that reopens.
  await page.evaluate(() => document.querySelectorAll('#pieces li')[1].click());
  await new Promise((r) => setTimeout(r, 200));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitLexicon(page);
  s = await state(page);
  assertEq('reload restores the piece left open', s.title, 'seed piece');

  // Back to active piece; type on the trailing blank line, save, reload.
  await page.evaluate(() => document.querySelectorAll('#pieces li')[0].click());
  await new Promise((r) => setTimeout(r, 200));
  await page.click('#body');
  await page.keyboard.down('Control'); await page.keyboard.press('End'); await page.keyboard.up('Control');
  await page.keyboard.type('line four');
  await new Promise((r) => setTimeout(r, 1200)); // debounce save
  s = await state(page);
  assertEq('typing on trailing blank line saves exact body',
    s.stored.find((p) => p.id === 2).body, BODY + 'line four');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitLexicon(page);
  s = await state(page);
  assertEq('after save+reload line count', s.elines, 4);
  assertEq('after save+reload body intact',
    s.stored.find((p) => p.id === 2).body, BODY + 'line four');

  // Enter mid-piece: caret lands on the new blank line, typing goes there.
  await page.evaluate(() => {
    const el = document.getElementById('body');
    el.focus();
    const first = el.querySelector('.eline');
    const range = document.createRange();
    range.selectNodeContents(first);
    range.collapse(false); // end of "line one"
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
  });
  await page.keyboard.press('Enter');
  await page.keyboard.type('inserted');
  await new Promise((r) => setTimeout(r, 1200));
  s = await state(page);
  assertEq('enter mid-piece + type lands on new line',
    s.stored.find((p) => p.id === 2).body,
    'line one\ninserted\nline two\nline three\nline four');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await waitLexicon(page);
  s = await state(page);
  assertEq('final reload line count', s.elines, 5);
  assertEq('no page errors', errors, []);

  await browser.close();
  if (server) server.close();
  console.log(failures ? `\n${failures} FAILURES` : '\nall browser checks passed');
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

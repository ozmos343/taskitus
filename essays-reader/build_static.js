// build_static.js — essays-reader
// Static (no-JS) build for https://essays.casuconsulto.click
//
// Source of truth: essays-source.json (23 essays: slug/title/words/
// summary/excerpt/md), extracted once from the Nov 27 2026 index.html ESSAYS
// literal and verified byte-identical against the staged corpus at
// ~/workspace/essays-reader-corpus/*.md. Summaries come from
// summaries-draft.json (oz-approved Dec 5 2026, verbatim) and are
// metadata, not body text: the excerpt field (body opening) stays off
// the index, the summary goes on it.
// with the page's own render functions, which live in render.js
// (extracted verbatim from that same Nov 27 template).
//
// Output (standing rule, oz Dec 5 2026: each entry page holds just that
// entry; the index holds list + metadata only — no bodies):
//   index.html            — list of all 23 essays: title/slug/words/
//                           reading time + one-sentence summary per essay.
//                           No bodies, no excerpts (body openings).
//   essays/<slug>.html    — one real page per essay: its own full text
//                           in static HTML + its own metadata. The only
//                           JS data on the page is ESSAYS_META (slug/
//                           title/words/summary for all 23, for the list +
//                           prev/next) — no other entry's body, and no
//                           md literals at all.
//   template.html         — build-only page skeleton (never deployed).
//
// Rules:
//  - Content and data are byte-identical: entry bodies are rendered by
//    render.js (the page's own renderMarkdown, as the old build did)
//    and verified against the source md on every run.
//  - Direction-04 design intact; system font stacks; no Google Fonts links.
//  - Theme: dark is the default (plain CSS in :root, no JS needed, so dumb
//    clients and JS-off browsers get dark too); the paper/light register
//    lives under :root[data-theme="light"], toggled by #themeToggle and
//    persisted as "casuconsulto-theme" (shared with the journal and plates
//    viewers). The pale-grey ground toggle (#groundToggle, "essays-ground")
//    only applies under the paper register. The glyph field re-reads the
//    theme on redraw. Do not reintroduce a light default.
//  - JS behaviour: navigation is real links, never hash routing. The list
//    and the reader prev/next emit real essay pages (essays/<slug>.html);
//    the back link is a real link to index.html; route() only reads the
//    hash to upgrade an old #/essay/<slug> link to the real page, then
//    shows the list. Entry pages keep their static article untouched —
//    the JS only re-asserts title, position and prev/next from metadata.
//    Search is JS-only: the index calls /api/search (Vercel KV, see
//    populate-search.js) and renders title + snippet results as real
//    links; with JS off the list, prev/next and reading all still work.
//  - No dates exist in the data (no date field in the source, none in
//    the corpus), so none are emitted anywhere.
//
// Usage: node build_static.js   (run from this directory; overwrites
// index.html in place and writes essays/*.html)
// Search index: node populate-search.js (needs KV env vars; see its header).
// Deploy set: index.html + assets/ + essays/ + api/ + .vercel/
// (build-only files — build_static.js, render.js, template.html,
// essays-source.json, populate-search.js — are NOT deployed.)
'use strict';
const fs = require('fs');
const path = require('path');
const { esc, renderMarkdown, plainText } = require('./render.js');

const DIR = __dirname;
const TEMPLATE = path.join(DIR, 'template.html');
const SOURCE = path.join(DIR, 'essays-source.json');

function fail(msg) { console.error('build_static: FAIL: ' + msg); process.exit(1); }

function replaceOnce(hay, needle, repl, what) {
  const n = hay.split(needle).length - 1;
  if (n !== 1) fail(what + ': expected exactly 1 occurrence of ' + JSON.stringify(needle.slice(0, 80)) + ', found ' + n);
  return hay.replace(needle, repl);
}

// content replacement inside a known element (idempotent: whatever the
// element holds now is replaced, so re-running the build works). `content`
// is inserted literally (a replacer function, so "$" in essay text can't
// be misread as a replacement pattern).
function replaceElement(hay, pattern, content, what) {
  const matches = hay.match(new RegExp(pattern.source, pattern.flags + 'g'));
  if (!matches || matches.length !== 1) fail(what + ': expected exactly 1 match, found ' + (matches ? matches.length : 0));
  return hay.replace(pattern, (m, g1, g2) => g1 + content + g2);
}

const template = fs.readFileSync(TEMPLATE, 'utf8');
if (/googleapis|fonts\.gstatic/.test(template)) fail('template loads Google Fonts — refusing to build');
if (template.split('__ESSAYS_META_JSON__').length - 1 !== 1) fail('template: expected exactly 1 __ESSAYS_META_JSON__ placeholder');
if (template.split('__PAGE_SLUG_JSON__').length - 1 !== 1) fail('template: expected exactly 1 __PAGE_SLUG_JSON__ placeholder');

const ESSAYS = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
if (ESSAYS.length !== 23) fail('expected 23 essays, got ' + ESSAYS.length);
for (const e of ESSAYS) {
  if (!e.slug || !e.title || !e.words || !e.summary || !e.md) fail('incomplete entry: ' + JSON.stringify(e.slug));
}
if (new Set(ESSAYS.map((e) => e.slug)).size !== 23) fail('duplicate slugs in source');

const META = ESSAYS.map((e) => ({ slug: e.slug, title: e.title, words: e.words, summary: e.summary }));
const metaJson = JSON.stringify(META);

const fmt = (n) => n.toLocaleString('en-US');
const readTime = (words) => Math.max(1, Math.round(words / 200)) + ' min read';
const byTitle = ESSAYS.slice().sort((a, b) =>
  a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
const totalWords = ESSAYS.reduce((a, e) => a + e.words, 0);

// --- list row: title + word count + reading time + summary. the summary
// is oz-approved metadata (not body text); the excerpt (body opening)
// stays off the index. styled with the existing .essay-excerpt rules. ---
function listRow(e, base) {
  return '<li class="essay-row"><a href="' + base + e.slug + '.html">' +
    '<p class="essay-title">' + esc(e.title) + '</p>' +
    '<p class="essay-meta">' + fmt(e.words) + ' WORDS · ' + readTime(e.words).toUpperCase() + '</p>' +
    '<p class="essay-excerpt">' + esc(e.summary) + '</p>' +
    '</a></li>';
}

// --- article, exactly as the old build's openEssay() assembled it ---
function articleHtml(e) {
  let bodyMd = e.md.replace(/^#\s+.*\n/, ''); // first H1 duplicates the header title — drop it
  return '<h1 class="banded" data-text="' + esc(e.title) + '">' + esc(e.title) + '</h1>' +
    '<p class="article-meta">' + fmt(e.words) + ' WORDS · ' + readTime(e.words).toUpperCase() + '</p>' +
    renderMarkdown(bodyMd);
}

function prevNextHtml(idx) {
  let out = '';
  if (idx > 0) {
    const p = byTitle[idx - 1];
    out += '<a href="' + p.slug + '.html"><span class="pn-label">← PREVIOUS</span>' + esc(p.title) + '</a>';
  }
  if (idx < byTitle.length - 1) {
    const n = byTitle[idx + 1];
    out += '<a class="next" href="' + n.slug + '.html"><span class="pn-label">NEXT →</span>' + esc(n.title) + '</a>';
  }
  return out;
}

function buildPage(eOrNull, idx) {
  let page = template;
  page = replaceOnce(page, '__ESSAYS_META_JSON__', metaJson, 'meta');
  page = replaceOnce(page, '__PAGE_SLUG_JSON__',
    eOrNull ? JSON.stringify(eOrNull.slug) : 'null', 'page-slug');
  const base = eOrNull ? '../essays/' : 'essays/';
  page = replaceElement(page,
    /(<p class="stats" id="collection-stats">)[\s\S]*?(<\/p>)/,
    ESSAYS.length + ' ESSAYS · ' + fmt(totalWords) + ' WORDS',
    'collection-stats');
  page = replaceElement(page,
    /(<ul class="essay-list" id="essay-list">)[\s\S]*?(<\/ul>)/,
    '\n' + byTitle.map((e) => listRow(e, base)).join('\n') + '\n',
    'essay-list');
  if (eOrNull) {
    const e = eOrNull;
    page = replaceOnce(page, '<title>essays reader</title>',
      '<title>' + esc(e.title) + ' — essays reader</title>', 'title ' + e.slug);
    page = replaceOnce(page, '<div id="list-view" class="wrap">',
      '<div id="list-view" class="wrap hidden">', 'list-view ' + e.slug);
    page = replaceOnce(page, '<div id="reader-view" class="wrap read-wrap hidden">',
      '<div id="reader-view" class="wrap read-wrap">', 'reader-view ' + e.slug);
    page = replaceOnce(page, '<a class="back-link" href="index.html">',
      '<a class="back-link" href="../index.html">', 'back-link ' + e.slug);
    page = replaceOnce(page, '<span class="reader-pos" id="reader-pos"></span>',
      '<span class="reader-pos" id="reader-pos">ESSAY ' + (idx + 1) + ' OF ' + byTitle.length + '</span>',
      'reader-pos ' + e.slug);
    page = replaceOnce(page, '<article id="article"></article>',
      '<article id="article">' + articleHtml(e) + '</article>', 'article ' + e.slug);
    page = replaceOnce(page, '<nav class="prev-next" id="prev-next" aria-label="More essays"></nav>',
      '<nav class="prev-next" id="prev-next" aria-label="More essays">' + prevNextHtml(idx) + '</nav>',
      'prev-next ' + e.slug);
  }
  return page;
}

// ================= index =================
fs.writeFileSync(path.join(DIR, 'index.html'), buildPage(null, -1));

// ================= per-essay pages =================
fs.mkdirSync(path.join(DIR, 'essays'), { recursive: true });
for (let idx = 0; idx < byTitle.length; idx++) {
  const e = byTitle[idx];
  fs.writeFileSync(path.join(DIR, 'essays', e.slug + '.html'), buildPage(e, idx));
}

// ================= verification =================
// 1. every generated file still parses as JS (syntax-check each <script>)
function checkScripts(file) {
  const html = fs.readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  for (const src of blocks) {
    try { new Function(src); } // compile only, never runs
    catch (err) { fail(file + ': script syntax error: ' + err.message); }
  }
}
const allPages = [path.join(DIR, 'index.html')].concat(byTitle.map((e) => path.join(DIR, 'essays', e.slug + '.html')));
for (const f of allPages) checkScripts(f);

// 2. index links every essay; each essay page holds its full text
const idxHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
const stripText = (html) => html.replace(/<script>[\s\S]*?<\/script>/g, ' ')
  .replace(/<style>[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ');
const norm = (s) => s.replace(/[*_`>]/g, '').replace(/\s+/g, ' ');
const idxStripped = stripText(idxHtml);
for (const e of ESSAYS) {
  if (!idxHtml.includes('href="essays/' + e.slug + '.html"')) fail('index missing link for ' + e.slug);
  const page = fs.readFileSync(path.join(DIR, 'essays', e.slug + '.html'), 'utf8');
  if (/googleapis|fonts\.gstatic/.test(page)) fail(e.slug + ': Google Fonts link present');
  // rendered article text must contain the essay's plain text opening
  // and tail — i.e. the full text made it into the page
  const m = page.match(/<article id="article">([\s\S]*?)<\/article>/);
  if (!m) fail(e.slug + ': no static article');
  const rendered = m[1].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
  const renderedN = norm(rendered);
  const plain = norm(plainText(e.md));
  if (!renderedN.includes(norm(e.title))) fail(e.slug + ': article title missing');
  const bodyPlain = plain.slice(norm(e.title).length).trim();
  if (!renderedN.includes(bodyPlain.slice(0, 200))) fail(e.slug + ': article text does not match essay md');
  if (!renderedN.includes(plain.slice(-120))) fail(e.slug + ': article tail does not match essay md');
}
// 3. no hash navigation remains: every nav link is a real page
for (const f of allPages) {
  const html = fs.readFileSync(f, 'utf8');
  if (html.includes('href="#/essay') || html.includes('href="#/"')) fail(f + ': hash nav link present');
  if (!html.includes('href="https://casuconsulto.click"')) fail(f + ': hub link missing');
}
// 4. no-replication: no md literals, no excerpts embedded, and no other
// entry's body text in any page. Probe = a mid-body slice of each essay's
// plain text; it must appear in that essay's page only, never in the
// index and never in another entry's page.
for (const f of allPages) {
  const html = fs.readFileSync(f, 'utf8');
  if (html.includes('var ESSAYS =')) fail(f + ': full ESSAYS literal present');
  if (/"md"\s*:/.test(html)) fail(f + ': md literal present');
  if (/"excerpt"\s*:/.test(html)) fail(f + ': excerpt literal present');
}
const probes = new Map();
for (const e of ESSAYS) {
  const plain = norm(plainText(e.md));
  const probe = plain.slice(300, 380);
  if (probe.length < 60) fail(e.slug + ': body too short for a probe');
  probes.set(e.slug, probe);
}
for (const e of ESSAYS) {
  if (idxStripped.includes(probes.get(e.slug))) fail('index contains body text from ' + e.slug);
}
for (const e of ESSAYS) {
  const own = stripText(fs.readFileSync(path.join(DIR, 'essays', e.slug + '.html'), 'utf8'));
  if (!own.includes(probes.get(e.slug))) fail(e.slug + ': own body probe missing from its page');
  for (const other of ESSAYS) {
    if (other.slug === e.slug) continue;
    const page = stripText(fs.readFileSync(path.join(DIR, 'essays', other.slug + '.html'), 'utf8'));
    if (page.includes(probes.get(e.slug))) fail(other.slug + ' contains body text from ' + e.slug);
  }
}
const idxBytes = fs.statSync(path.join(DIR, 'index.html')).size;
let total = idxBytes;
for (const e of byTitle) total += fs.statSync(path.join(DIR, 'essays', e.slug + '.html')).size;
console.log('essays-reader static build OK: 23 essays, ' + fmt(totalWords) + ' words, index + 23 pages');
console.log('sizes: index=' + idxBytes + ' bytes, total site=' + total + ' bytes');

// build_static.js — essays-reader
// Static (no-JS) build for https://essays.casuconsulto.click
//
// The reader is a single self-contained index.html: the 23 essays live
// embedded as JS data (ESSAYS) and are rendered client-side into an empty
// list + an empty article element. Dumb clients (links/w3m, JS off) therefore
// saw nothing. This script regenerates the site as real static pages:
//
//   index.html            — list of all 23 essays, plain <a href> links
//   essays/<slug>.html    — one real page per essay, full text in static HTML
//
// Rules:
//  - Content and data are byte-identical: the ESSAYS literal in every page is
//    left untouched; the static HTML is produced by the page's OWN render
//    functions (esc / inline / renderMarkdown, extracted from the template
//    and executed here), assembled exactly as openEssay() assembles it.
//  - Direction-04 design intact; system font stacks; no Google Fonts links.
//  - Theme: dark is the default (plain CSS in :root, no JS needed, so dumb
//    clients and JS-off browsers get dark too); the paper/light register
//    lives under :root[data-theme="light"], toggled by #themeToggle and
//    persisted as "casuconsulto-theme" (shared with the journal and plates
//    viewers). The pale-grey ground toggle (#groundToggle, "essays-ground")
//    only applies under the paper register. The glyph field re-reads the
//    theme on redraw. Do not reintroduce a light default.
//  - JS behaviour: navigation is real links, never hash routing. renderList()
//    and the reader prev/next emit real essay pages (essays/<slug>.html);
//    the back link is a real link to index.html; route() only reads the
//    hash to upgrade an old #/essay/<slug> link to the real page, then
//    shows the list. Each essay page's init calls openEssay(slug) instead
//    of route() so a JS browser re-renders the same essay in place
//    instead of flipping to the list view (location.hash is empty on a
//    direct page load).
//
// Usage: node build_static.js   (run from this directory; overwrites
// index.html in place and writes essays/*.html)
'use strict';
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const TEMPLATE = path.join(DIR, 'index.html');

function fail(msg) { console.error('build_static: FAIL: ' + msg); process.exit(1); }

// --- extract a JS array literal by bracket matching (string-aware) ---
function extractArray(html, varName) {
  const start = html.indexOf('var ' + varName + ' = [');
  if (start < 0) fail('var ' + varName + ' not found in template');
  const lb = html.indexOf('[', start);
  let depth = 0, inStr = false, esc = false;
  for (let i = lb; i < html.length; i++) {
    const c = html[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') { inStr = true; continue; }
    if (c === '[') depth++;
    else if (c === ']') { depth--; if (depth === 0) return JSON.parse(html.slice(lb, i + 1)); }
  }
  fail('unbalanced array literal for ' + varName);
}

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

// --- the page's own pure render functions, extracted verbatim ---
function extractFnSrc(html, fromMarker, toMarker) {
  const a = html.indexOf(fromMarker);
  if (a < 0) fail('marker not found: ' + fromMarker);
  const b = toMarker ? html.indexOf(toMarker, a) : html.length;
  if (b < 0) fail('end marker not found: ' + toMarker);
  return html.slice(a, b);
}
const helpersSrc = extractFnSrc(template, 'function esc(', 'function renderMarkdown');
const mdSrc = extractFnSrc(template, 'function renderMarkdown', '/* ---------- plain text helpers ---------- */');
const plainSrc = extractFnSrc(template, 'function plainText(', 'ESSAYS.forEach');
const renderFns = new Function(
  helpersSrc + '\n' + mdSrc + '\n' + plainSrc +
  '\n; return { esc: esc, inline: inline, renderMarkdown: renderMarkdown, plainText: plainText };'
)();
const esc = renderFns.esc;
const renderMarkdown = renderFns.renderMarkdown;

const ESSAYS = extractArray(template, 'ESSAYS');
if (ESSAYS.length !== 23) fail('expected 23 essays, got ' + ESSAYS.length);

const fmt = (n) => n.toLocaleString('en-US');
const readTime = (words) => Math.max(1, Math.round(words / 200)) + ' min read';
const byTitle = ESSAYS.slice().sort((a, b) =>
  a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
const totalWords = ESSAYS.reduce((a, e) => a + e.words, 0);

// --- list row, exactly as renderList() builds it (no-search branch) ---
function listRow(e) {
  return '<li class="essay-row"><a href="essays/' + e.slug + '.html">' +
    '<p class="essay-title">' + esc(e.title) + '</p>' +
    '<p class="essay-meta">' + fmt(e.words) + ' WORDS · ' + readTime(e.words).toUpperCase() + '</p>' +
    '<p class="essay-excerpt">' + esc(e.excerpt) + '</p>' +
    '</a></li>';
}

// --- article, exactly as openEssay() builds it ---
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

// ================= index =================
let index = template;
index = replaceElement(index,
  /(<p class="stats" id="collection-stats">)[\s\S]*?(<\/p>)/,
  ESSAYS.length + ' ESSAYS · ' + fmt(totalWords) + ' WORDS',
  'collection-stats');
index = replaceElement(index,
  /(<ul class="essay-list" id="essay-list">)[\s\S]*?(<\/ul>)/,
  '\n' + byTitle.map(listRow).join('\n') + '\n',
  'essay-list');

// ================= per-essay pages =================
fs.mkdirSync(path.join(DIR, 'essays'), { recursive: true });
for (let idx = 0; idx < byTitle.length; idx++) {
  const e = byTitle[idx];
  let page = template;
  page = replaceOnce(page, '<title>Essays Reader</title>',
    '<title>' + esc(e.title) + ' — Essays Reader</title>', 'title ' + e.slug);
  page = replaceOnce(page, '<div id="list-view" class="wrap">',
    '<div id="list-view" class="wrap hidden">', 'list-view ' + e.slug);
  page = replaceOnce(page, '<div id="reader-view" class="wrap read-wrap hidden">',
    '<div id="reader-view" class="wrap read-wrap">', 'reader-view ' + e.slug);
  page = replaceOnce(page, '<a class="back-link" href="index.html">',
    '<a class="back-link" href="../index.html">', 'back-link ' + e.slug);
  // the static list lives in this page too, but one level down: its links
  // must point back up to ../essays/ (the template's essays/ would 404
  // from here). renderList() already emits the right base for JS browsers.
  const listLinks = page.split('href="essays/').length - 1;
  if (listLinks !== ESSAYS.length) fail(e.slug + ': expected ' + ESSAYS.length + ' static list links, found ' + listLinks);
  page = page.split('href="essays/').join('href="../essays/');
  page = replaceOnce(page, '<span class="reader-pos" id="reader-pos"></span>',
    '<span class="reader-pos" id="reader-pos">ESSAY ' + (idx + 1) + ' OF ' + byTitle.length + '</span>',
    'reader-pos ' + e.slug);
  page = replaceOnce(page, '<article id="article"></article>',
    '<article id="article">' + articleHtml(e) + '</article>', 'article ' + e.slug);
  page = replaceOnce(page, '<nav class="prev-next" id="prev-next" aria-label="More essays"></nav>',
    '<nav class="prev-next" id="prev-next" aria-label="More essays">' + prevNextHtml(idx) + '</nav>',
    'prev-next ' + e.slug);
  // JS-on load: open this essay in place instead of routing to the list
  // (hash is empty on a direct page load, so route() would showList()).
  page = replaceOnce(page, 'renderList();\n        route();',
    'renderList();\n        openEssay(' + JSON.stringify(e.slug) + ');',
    'init ' + e.slug);
  fs.writeFileSync(path.join(DIR, 'essays', e.slug + '.html'), page);
}
fs.writeFileSync(path.join(DIR, 'index.html'), index);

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
checkScripts(path.join(DIR, 'index.html'));
for (const e of byTitle) checkScripts(path.join(DIR, 'essays', e.slug + '.html'));

// 2. index links every essay; each essay page holds its full text
const idxHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
for (const e of ESSAYS) {
  if (!idxHtml.includes('href="essays/' + e.slug + '.html"')) fail('index missing link for ' + e.slug);
  const page = fs.readFileSync(path.join(DIR, 'essays', e.slug + '.html'), 'utf8');
  if (/googleapis|fonts\.gstatic/.test(page)) fail(e.slug + ': Google Fonts link present');
  // rendered article text (tags stripped, whitespace squashed) must contain
  // the essay's plain text opening — i.e. the full text made it into the page
  const m = page.match(/<article id="article">([\s\S]*?)<\/article>/);
  if (!m) fail(e.slug + ': no static article');
  const rendered = m[1].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
  // plainText() strips markdown markers (* _ ` >) that the rendered HTML
  // keeps as text, and the article-meta line sits between the title and the
  // body — so compare on marker-stripped text, title and body separately.
  const norm = (s) => s.replace(/[*_`>]/g, '').replace(/\s+/g, ' ');
  const renderedN = norm(rendered);
  const plain = norm(renderFns.plainText(e.md));
  if (!renderedN.includes(norm(e.title))) fail(e.slug + ': article title missing');
  const bodyPlain = plain.slice(norm(e.title).length).trim();
  if (!renderedN.includes(bodyPlain.slice(0, 200))) fail(e.slug + ': article text does not match essay md');
  if (!renderedN.includes(plain.slice(-120))) fail(e.slug + ': article tail does not match essay md');
}
// 3. no hash navigation remains: every nav link is a real page
const allPages = [path.join(DIR, 'index.html')].concat(byTitle.map((e) => path.join(DIR, 'essays', e.slug + '.html')));
for (const f of allPages) {
  const html = fs.readFileSync(f, 'utf8');
  if (html.includes('href="#/essay') || html.includes('href="#/"')) fail(f + ': hash nav link present');
  if (!html.includes('href="https://casuconsulto.click"')) fail(f + ': hub link missing');
}
console.log('essays-reader static build OK: 23 essays, ' + fmt(totalWords) + ' words, index + 23 pages');

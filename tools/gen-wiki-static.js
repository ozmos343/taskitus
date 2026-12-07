#!/usr/bin/env node
/* Generate no-JS static pages for living-wiki-explorer.
   Reads data.json (read-only) and writes:
     entries/<slug>.html    one page per READABLE entry occurrence (936)
     branches/<slug>.html   one page per visible branch (count>0 or locked)
     branches/index.html    all top-level branches + plates link
     plates/<num>.html      one page per art plate (33)
     plates/index.html      plate gallery
     static.css             direction-04 tokens lifted from index.html + static rules
   Also inserts a plain-HTML link to /branches/ into index.html (nothing else changed).

   Entry bodies are rendered with the app's OWN markdown renderer: esc() and
   md() are extracted verbatim from app.js at runtime and eval'd, so the static
   pages render exactly what the JS explorer renders. No content is altered.
   Duplicate records in data.json (93 ids listed twice with identical
   path/title/body) each get their own page (slug-2 suffix); nothing is dropped.
   Locked entries have no body in data.json and get no page — listed by name only.
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(process.env.HOME, 'workspace/vercel-apps/living-wiki-explorer');
const DATA = path.join(SRC, 'data.json');
const APPJS = path.join(SRC, 'app.js');
const INDEX = path.join(SRC, 'index.html');

// --- verbatim renderer from app.js ---
const appSrc = fs.readFileSync(APPJS, 'utf8');
function extractFn(src, marker) {
  const i = src.indexOf(marker);
  if (i < 0) throw new Error('marker not found: ' + marker);
  const brace = src.indexOf('{', i);
  let depth = 0;
  for (let j = brace; j < src.length; j++) {
    if (src[j] === '{') depth++;
    else if (src[j] === '}') { depth--; if (depth === 0) return src.slice(i, j + 1); }
  }
  throw new Error('unbalanced braces for ' + marker);
}
const escLine = appSrc.split('\n').find(l => l.startsWith('const esc ='));
const esc = eval(escLine.replace(/^const esc =\s*/, '').replace(/;\s*$/, ''));
const mdSrc = extractFn(appSrc, 'function md(src)');
const md = eval('(' + mdSrc.replace(/^function md/, 'function') + ')');

// --- helpers ---
function slugify(seg) {
  return String(seg || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
}
function slugFromPath(p, stripExt) {
  let rel = p.replace(/^The Living Wiki\//, '');
  if (stripExt) rel = rel.replace(/\.[^.]+$/, '');
  return rel.split('/').map(slugify).filter(Boolean).join('-');
}
function countAll(b) {
  let n = (b.entries || []).length;
  for (const s of b.sub || []) n += countAll(s);
  return n;
}
function isVisible(b) { return b.kind === 'locked' || countAll(b) > 0; }
function flatBranches(list, out = []) {
  for (const b of list) { out.push(b); flatBranches(b.sub || [], out); }
  return out;
}
function metaLine(e) {
  const kb = e.size ? Math.round(Number(e.size) / 1024) + ' KB' : null;
  return [e.kind, e.modified, kb].filter(Boolean).join(' · ');
}

const STATIC_CSS_RULES = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font-mono);line-height:1.55;overflow-x:hidden}
a{color:var(--acc)}
a:hover{color:var(--ink)}
.wrap{max-width:980px;margin:0 auto;padding:28px 20px 72px;position:relative;z-index:1}
.scanlines{position:fixed;inset:0;z-index:58;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.030) 0 1px,transparent 1px 3px);opacity:.55}
.pulse{position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse 90% 55% at 50% -5%,var(--acc),transparent 70%),radial-gradient(ellipse 70% 45% at 85% 105%,var(--magenta),transparent 70%);animation:breathe 11s ease-in-out infinite alternate}
@keyframes breathe{from{opacity:.028}to{opacity:.075}}
.glyphstrip{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;font-size:13px;line-height:1.45;opacity:.16}
.glyphstrip span{position:absolute;white-space:pre;text-shadow:0 0 6px currentColor}
.kicker{font-size:13px;color:var(--acc);font-weight:600;letter-spacing:.14em;text-transform:uppercase}
h1{font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:clamp(30px,4vw,44px);line-height:.95;margin:6px 0 10px;text-shadow:2px 0 0 rgba(255,0,200,.22),-2px 0 0 rgba(0,229,208,.22)}
h2{font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:24px;color:var(--acc);margin:26px 0 8px}
h2.plain{color:var(--ink);text-shadow:none}
h2.plain::after{display:none}
h3{font-size:13px;margin:26px 0 6px;text-transform:uppercase;letter-spacing:.18em;color:var(--dim);font-weight:600}
.lede{color:var(--dim);font-size:14px;max-width:72ch}
.desc{color:var(--dim);font-size:14px;max-width:720px}
.pill{display:inline-block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;border:1px solid var(--line);padding:2px 9px;color:var(--dim);margin:0 6px 6px 0}
.tag{font-size:11px;border:1px solid var(--line);padding:0 4px;color:var(--dim);margin-left:4px}
.meta{color:var(--dim);font-size:13px}
.small{font-size:13px}
.muted{color:var(--dim)}
.back{display:inline-block;background:var(--surface);border:1px solid var(--line);padding:6px 12px;font-size:13px;color:var(--ink);text-decoration:none;margin-bottom:14px}
.back:hover{border-color:var(--acc)}
.reader{max-width:760px}
.reader h1{font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:clamp(28px,4vw,40px);line-height:1;color:var(--ink);text-shadow:2px 0 0 rgba(255,0,200,.22),-2px 0 0 rgba(0,229,208,.22)}
.reader h2{font-size:24px;color:var(--ink);text-shadow:none}
.reader h2::after{display:none}
.reader h3{font-family:var(--font-display);font-weight:400;text-transform:uppercase;font-size:20px;letter-spacing:.02em;color:var(--ink);margin:22px 0 6px}
.reader p,.reader li{font-family:var(--font-serif);font-size:17px;line-height:1.65;color:var(--ink)}
.reader pre{background:var(--code);padding:12px;overflow-x:auto;font-size:13px}
.reader code{font-family:var(--font-mono);font-size:.88em;background:var(--code);padding:1px 4px}
.reader pre code{background:none;padding:0}
.reader blockquote{border-left:3px solid var(--cyan);margin:12px 0;padding:2px 14px;color:var(--dim);font-family:var(--font-serif);font-size:17px}
.reader table{border-collapse:collapse;font-size:14px}
.reader th,.reader td{border:1px solid var(--line);padding:5px 9px;text-align:left}
.reader img{max-width:100%}
.locknote{border:1px solid var(--line);border-left:4px solid var(--gold);background:var(--surface-2);padding:12px 14px;margin:16px 0;font-size:14px}
ul.entries{list-style:none;padding:0;margin:14px 0}
ul.entries li{border-bottom:1px solid var(--line);padding:8px 2px}
ul.entries .meta{color:var(--dim);font-size:12px}
ul.entries .excerpt{color:var(--dim);font-size:13px;margin-top:2px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;margin-top:18px}
.card{border:1px solid var(--line);padding:14px;background:var(--surface);text-decoration:none;color:var(--ink);display:block}
.card:hover{border-color:var(--cyan)}
.card h4{margin:0 0 4px;font-size:16px;font-family:var(--font-mono);color:var(--ink)}
.card p{margin:0;color:var(--dim);font-size:13px}
.card .cnt{font-size:12px;color:var(--faint);margin-top:6px;letter-spacing:.08em;text-transform:uppercase}
.gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin-top:18px}
.plate{border:1px solid var(--line);overflow:hidden;background:var(--paper);text-decoration:none;display:block}
.plate img{width:100%;height:200px;object-fit:cover;display:block}
.plate .pbody{padding:10px 12px}
.plate .pbody b{font-size:14px;color:#171713}
.plate .pbody span{display:block;color:#4c4a3e;font-size:12px}
.plate-detail img{max-width:100%;border:1px solid var(--line)}
.plate-detail .meta{white-space:pre-wrap;font-size:14.5px}
.plate-detail .meta p,.plate-detail .meta li{font-family:var(--font-serif);font-size:16px;line-height:1.6;color:var(--ink)}
pre{white-space:pre-wrap;overflow-wrap:anywhere}
footer{border-top:1px solid var(--line);padding:16px 0;color:var(--dim);font-size:13px;margin-top:40px}
:root[data-theme="light"] .glyphstrip{opacity:.10}
:root[data-theme="light"] .scanlines{opacity:.35}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

const GLYPH_STRIP = '<div class="glyphstrip" aria-hidden="true">'
  + '<span style="left:3%;top:12%;color:var(--green)">0 1 \u00c6 &amp;</span>'
  + '<span style="right:4%;top:22%;color:var(--magenta)">{ ? } \u00d8 \u00df</span>'
  + '<span style="left:6%;top:64%;color:var(--cyan)">\u00a3 0 1 \u00c6</span>'
  + '<span style="right:5%;top:74%;color:var(--green)">&amp; { } ?</span>'
  + '<span style="left:2%;bottom:4%;color:var(--magenta)">01 \u00c6 &amp;</span>'
  + '<span style="right:3%;bottom:6%;color:var(--cyan)">\u00d8 \u00df \u00a3 1</span></div>';

function shell(title, bodyHtml) {
  return '<!doctype html>\n<html lang="en">\n<head>\n'
    + '<script>(function(){var t="dark";try{var s=window.localStorage.getItem("casuconsulto-theme");if(s==="light"||s==="dark")t=s;}catch(e){}document.documentElement.setAttribute("data-theme",t);})();</script>\n'
    + '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + `<title>${esc(title)} \u2014 living wiki explorer</title>\n<link rel="stylesheet" href="/static.css">\n<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">\n</head>\n<body>\n`
    + '<div class="pulse" aria-hidden="true"></div>\n<div class="scanlines" aria-hidden="true"></div>\n'
    + GLYPH_STRIP
    + '\n<div class="wrap">\n<header>\n<p class="kicker">the living wiki, browsable</p>\n'
    + '<p class="small"><a href="/">living wiki explorer</a> \u00b7 <a href="/branches/">all branches \u2014 plain index</a> \u00b7 <a href="/plates/">art plates</a></p>\n</header>\n<main>\n'
    + bodyHtml
    + '\n</main>\n<footer>static page \u2014 same wiki snapshot as the javascript explorer, readable with javascript off. search and the live tree need javascript; every link above is a plain link.</footer>\n</div>\n</body>\n</html>\n';
}

const DATAJ = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const allBranchNodes = flatBranches(DATAJ.branches);

// branch slugs (paths are unique, so slugs must be too)
const branchSlug = new Map();
for (const b of allBranchNodes) {
  const s = slugFromPath(b.path, false);
  if ([...branchSlug.values()].includes(s)) throw new Error('branch slug collision: ' + s);
  branchSlug.set(b.path, s);
}

// entry slugs, one page per occurrence; identical duplicates get -2, -3...
const entrySlug = new Map(); // entry object -> slug
const slugCount = new Map();
let nReadable = 0, nDupPages = 0;
for (const b of allBranchNodes) {
  for (const e of b.entries || []) {
    if (!e.body) continue;
    nReadable++;
    const base = slugFromPath(e.path, true);
    const n = (slugCount.get(base) || 0) + 1;
    slugCount.set(base, n);
    const slug = n === 1 ? base : base + '-' + n;
    if (n > 1) nDupPages++;
    entrySlug.set(e, slug);
  }
}

// static.css: :root tokens lifted verbatim from index.html + static rules
const idxSrc = fs.readFileSync(INDEX, 'utf8');
const styleBlock = idxSrc.match(/<style>([\s\S]*?)<\/style>/)[1];
const roots = styleBlock.match(/:root(?:\[data-theme="light"\])?\s*\{[^}]*\}/g);
fs.writeFileSync(path.join(SRC, 'static.css'),
  '/* static no-JS pages \u2014 direction 04 tokens lifted verbatim from index.html */\n' + roots.join('\n') + STATIC_CSS_RULES);

// --- entry pages ---
const entriesDir = path.join(SRC, 'entries');
fs.mkdirSync(entriesDir, { recursive: true });
for (const b of allBranchNodes) {
  for (const e of b.entries || []) {
    if (!e.body) continue;
    const slug = entrySlug.get(e);
    const back = branchSlug.get(b.path);
    let h = `<p><a class="back" href="/branches/${back}.html">&larr; ${esc(b.name)}</a></p>\n`;
    h += `<div class="reader"><h1>${esc(e.title)}</h1>\n`;
    h += `<p><span class="pill">${esc(e.kind)}</span><span class="pill">${esc(b.path)}</span>${e.modified ? `<span class="pill">${esc(e.modified)}</span>` : ''}</p>\n`;
    h += `<p class="meta">file: ${esc(e.file)} \u00b7 ${esc(e.size)} bytes \u00b7 id ${esc(e.id)}</p>\n`;
    h += md(e.body) + (e.truncated ? '<p class="desc">[body truncated at 80 KB]</p>' : '');
    h += '</div>';
    fs.writeFileSync(path.join(entriesDir, slug + '.html'), shell(e.title, h));
  }
}

// --- branch pages ---
const branchesDir = path.join(SRC, 'branches');
fs.mkdirSync(branchesDir, { recursive: true });
let nBranchPages = 0;
function entryRow(e) {
  const meta = esc(metaLine(e));
  const ex = e.excerpt ? `<div class="excerpt">${esc(e.excerpt)}</div>` : '';
  const lock = e.locked ? ' <span class="tag">held back</span>' : '';
  if (e.body) {
    return `<li><a href="/entries/${entrySlug.get(e)}.html"><b>${esc(e.title)}</b></a>${lock}<div class="meta">${meta}</div>${ex}</li>`;
  }
  const note = e.locked ? 'this entry is held back \u2014 file name only, no content.'
    : e.kind === 'image' ? 'image file \u2014 not embedded in this explorer.'
    : 'no readable text in this snapshot (title only).';
  return `<li><b>${esc(e.title)}</b>${lock}<div class="meta">${meta}</div>${ex}<div class="meta">${note}</div></li>`;
}
for (const b of allBranchNodes) {
  if (!isVisible(b)) continue;
  nBranchPages++;
  const slug = branchSlug.get(b.path);
  let h = '<p><a class="back" href="/branches/">&larr; all branches</a></p>\n';
  h += `<h2 class="plain">${esc(b.name)}</h2>\n`;
  if (b.description) h += `<p class="desc">${esc(b.description)}</p>\n`;
  h += `<p><span class="pill">${countAll(b)} entries</span>${b.kind === 'locked' ? '<span class="pill">locked \u2014 structure only</span>' : ''}</p>\n`;
  if (b.kind === 'locked' && b.journal) {
    h += '<div class="locknote">journal content is held back. entries are published only one by one, with oz\u2019s per-entry confidentiality check. what can be shown: counts by month.</div>\n'
      + '<h3>entries by month</h3><ul class="entries">'
      + Object.entries(b.journal).map(([sub, st]) =>
        `<li><b>${esc(sub)}</b> \u2014 ${st.count} entries <span class="meta">${Object.entries(st.months).map(([mo, c]) => mo + ': ' + c).join(', ')}</span></li>`).join('') + '</ul>';
  }
  if (b.kind === 'locked' && b.name === 'assessment') {
    h += '<div class="locknote">the markus dossier is a self-assessment. file names only, until oz decides whether it is public.</div>\n';
  }
  const subs = (b.sub || []).filter(isVisible);
  if (subs.length) {
    h += '<h3>subfolders</h3><div class="cards">' + subs.map(s =>
      `<a class="card" href="/branches/${branchSlug.get(s.path)}.html"><h4>${esc(s.name)}</h4><div class="cnt">${countAll(s)} entries</div></a>`).join('') + '</div>';
  }
  if ((b.entries || []).length) {
    h += '<h3>entries</h3><ul class="entries">' + b.entries.map(entryRow).join('') + '</ul>';
  }
  fs.writeFileSync(path.join(branchesDir, slug + '.html'), shell(b.name, h));
}

// --- branches index ---
{
  const s = DATAJ.stats;
  let h = '<h1>The living wiki</h1>\n'
    + `<p class="desc">oz\u2019s wiki as a browsable tree \u2014 ${s.branches} branches, ${s.entries} entries, ${s.readable} readable in full, plus ${s.plates} art plates. entries are organized by folder, not by tags; each file carries a hex-suffix id in its name.</p>\n`
    + '<h3>branches</h3><div class="cards">'
    + DATAJ.branches.filter(isVisible).map(b =>
      `<a class="card" href="/branches/${branchSlug.get(b.path)}.html"><h4>${esc(b.name)}</h4><p>${esc((b.description || '').slice(0, 140))}</p><div class="cnt">${countAll(b)} entries${b.kind === 'locked' ? ' \u00b7 locked' : ''}</div></a>`).join('')
    + '</div>\n<h3>art plates</h3>\n<p class="desc">33 numbered plates, images with notes. <a href="/plates/">open the gallery \u2192</a></p>\n'
    + '<h3>held back</h3>\n<p class="desc">not published here: ' + DATAJ.excluded.map(x => esc(x.name) + ' (' + esc(x.reason) + ')').join('; ') + '.</p>\n';
  fs.writeFileSync(path.join(branchesDir, 'index.html'), shell('all branches', h));
}

// --- plate pages ---
const platesDir = path.join(SRC, 'plates');
fs.mkdirSync(platesDir, { recursive: true });
{
  let h = '<h1>Art plates</h1>\n'
    + `<p class="desc">${DATAJ.plates.length} plates (01\u201333). each folder holds an image plus a meta note; folders 09\u201313 existed in duplicate in drive \u2014 only the copy with an image is shown. plates 21\u201323 had empty folders; their images are the loose plate files.</p>\n<div class="gallery">`
    + DATAJ.plates.map(p =>
      `<a class="plate" href="/plates/${p.num}.html"><img src="/${esc(p.image)}" alt="plate ${p.num} ${esc(p.name)}" loading="lazy"><div class="pbody"><b>${p.num} \u2014 ${esc(p.name)}</b>${p.dup_copies > 1 ? `<span>${p.dup_copies} copies in drive \u2014 deduped to the one with an image</span>` : ''}</div></a>`).join('')
    + '</div>';
  fs.writeFileSync(path.join(platesDir, 'index.html'), shell('art plates', h));
  for (const p of DATAJ.plates) {
    let d = '<p><a class="back" href="/plates/">&larr; plates</a></p>\n'
      + `<div class="plate-detail"><h2 class="plain">plate ${p.num} \u2014 ${esc(p.name)}</h2>\n`
      + `<img src="/${esc(p.image)}" alt="plate ${p.num}">\n`
      + (p.meta ? `<h3>notes</h3><div class="meta">${md(p.meta)}</div>` : '<p class="desc">no meta note in drive for this plate.</p>')
      + (p.index ? `<h3>index</h3><div class="meta">${md(p.index)}</div>` : '')
      + (p.image_from_loose_file ? '<p class="desc">image taken from the loose plate file \u2014 the numbered folder was empty.</p>' : '')
      + '</div>';
    fs.writeFileSync(path.join(platesDir, p.num + '.html'), shell(`plate ${p.num} \u2014 ${p.name}`, d));
  }
}

// --- minimal index.html edit: plain link to /branches/ (nothing else touched) ---
const anchor = '<span class="stats" id="stats"></span>';
if (idxSrc.split(anchor).length - 1 !== 1) throw new Error('stats anchor not unique');
const insert = '\n  <a href="/branches/" style="font-size:12px;letter-spacing:.1em;text-transform:uppercase">plain index \u2014 all branches &amp; entries, no javascript needed \u2192</a>';
fs.writeFileSync(INDEX, idxSrc.replace(anchor, anchor + insert));

console.log(`entry pages: ${nReadable} (${nDupPages} are byte-identical duplicate records with -2 slugs)`);
console.log(`branch pages: ${nBranchPages} of ${allBranchNodes.length} branch nodes`);
console.log(`plate pages: ${DATAJ.plates.length}`);

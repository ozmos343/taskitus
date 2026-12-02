/* living wiki explorer — static, client-side. data.json is a snapshot of
   RAG / The Living Wiki in Google Drive, generated 2026-11-22.
   journal + assessment content is deliberately held back (see data.json). */
let DATA = null;
let route = { view: 'home' };

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* --- tiny markdown renderer: headings, bold/italic, code, lists, links, quotes, tables --- */
function md(src) {
  const lines = String(src || '').split('\n');
  let html = '', i = 0, inCode = false, codeBuf = [];
  const inline = t => esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  const flushPara = buf => { if (buf.length) html += '<p>' + inline(buf.join(' ')) + '</p>'; };
  let para = [];
  while (i < lines.length) {
    const ln = lines[i];
    if (ln.trim().startsWith('```')) {
      flushPara(para); para = [];
      if (!inCode) { inCode = true; codeBuf = []; }
      else { inCode = false; html += '<pre><code>' + esc(codeBuf.join('\n')) + '</code></pre>'; }
      i++; continue;
    }
    if (inCode) { codeBuf.push(ln); i++; continue; }
    const h = ln.match(/^(#{1,4})\s+(.*)/);
    if (h) { flushPara(para); para = []; html += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; i++; continue; }
    if (/^\s*---+\s*$/.test(ln)) { flushPara(para); para = []; html += '<hr>'; i++; continue; }
    if (/^\s*>/.test(ln)) { flushPara(para); para = []; html += '<blockquote>' + inline(ln.replace(/^\s*>\s?/, '')) + '</blockquote>'; i++; continue; }
    if (/^\s*[-*]\s+/.test(ln)) {
      flushPara(para); para = [];
      let items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push('<li>' + inline(lines[i].replace(/^\s*[-*]\s+/, '')) + '</li>'); i++; }
      html += '<ul>' + items.join('') + '</ul>'; continue;
    }
    if (/^\s*\d+\.\s+/.test(ln)) {
      flushPara(para); para = [];
      let items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push('<li>' + inline(lines[i].replace(/^\s*\d+\.\s+/, '')) + '</li>'); i++; }
      html += '<ol>' + items.join('') + '</ol>'; continue;
    }
    if (/^\|.*\|\s*$/.test(ln) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      flushPara(para); para = [];
      const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => '<td>' + inline(c.trim()) + '</td>').join('');
      const head = ln.trim().replace(/^\||\|$/g, '').split('|').map(c => '<th>' + inline(c.trim()) + '</th>').join('');
      let rows = ['<tr>' + head + '</tr>']; i += 2;
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) { rows.push('<tr>' + cells(lines[i]) + '</tr>'); i++; }
      html += '<table>' + rows.join('') + '</table>'; continue;
    }
    if (!ln.trim()) { flushPara(para); para = []; i++; continue; }
    para.push(ln.trim()); i++;
  }
  flushPara(para);
  return html;
}

/* --- tree helpers --- */
function allBranches() { return DATA.branches; }
function findBranch(path) {
  const walk = list => {
    for (const b of list) {
      if (b.path === path) return b;
      const f = walk(b.sub || []);
      if (f) return f;
    }
    return null;
  };
  return walk(DATA.branches);
}
function countAll(b) {
  let n = b.entries ? b.entries.length : 0;
  for (const s of b.sub || []) n += countAll(s);
  return n;
}
/* render-time guard: never show a branch with zero total entries, except
   locked branches (journal/assessment render counts, not entries). this is
   the backstop for the build-time prune in build_data.py, so a stale
   data.json can never show an empty folder either. */
function isVisible(b) { return b.kind === 'locked' || countAll(b) > 0; }
function flatEntries(b) {
  let out = (b.entries || []).map(e => ({ ...e, branch: b.path }));
  for (const s of b.sub || []) out = out.concat(flatEntries(s));
  return out;
}

/* --- views --- */
function renderTree() {
  const nav = $('#tree');
  let h = '<h3>taxonomy</h3>';
  const item = (b, depth) => {
    if (!isVisible(b)) return;
    const n = countAll(b);
    const tag = b.kind === 'locked' ? '<span class="tag">locked</span>' : '';
    const cls = route.branch === b.path ? ' active' : '';
    h += `<button class="tree-item${cls}" data-path="${esc(b.path)}" style="padding-left:${8 + depth * 14}px">${esc(b.name)} <span class="cnt">${n}</span>${tag}</button>`;
    for (const s of b.sub || []) item(s, depth + 1);
  };
  for (const b of DATA.branches) item(b, 0);
  h += '<h3>gallery</h3><button class="tree-item" data-view="plates">art plates <span class="cnt">' + DATA.plates.length + '</span></button>';
  h += '<h3>held back</h3><div style="font-size:13px;color:var(--dim);padding:0 8px">journal bodies, the assessment dossier, forensics and recovery material are not published here. see the footer.</div>';
  nav.innerHTML = h;
  nav.querySelectorAll('[data-path]').forEach(el => el.addEventListener('click', () => go({ view: 'branch', branch: el.dataset.path })));
  nav.querySelector('[data-view="plates"]').addEventListener('click', () => go({ view: 'plates' }));
}

function entryListHTML(entries) {
  return '<ul class="entries">' + entries.map(e => {
    const meta = [e.kind, e.modified, e.size ? Math.round(e.size / 1024) + ' KB' : null].filter(Boolean).join(' · ');
    const ex = e.excerpt ? `<div class="excerpt">${esc(e.excerpt)}</div>` : '';
    const lock = e.locked ? ' <span class="tag">held back</span>' : '';
    return `<li><button data-entry="${e.id}"><b>${esc(e.title)}</b>${lock}<div class="meta">${esc(meta)}</div>${ex}</button></li>`;
  }).join('') + '</ul>';
}

function bindEntries(root) {
  root.querySelectorAll('[data-entry]').forEach(el => el.addEventListener('click', () => {
    const e = findEntry(el.dataset.entry);
    if (e) go({ view: 'entry', entry: e.id, branch: e.branch });
  }));
}
function findEntry(id) {
  for (const b of DATA.branches) {
    const f = flatEntries(b).find(e => e.id === id);
    if (f) return f;
  }
  return null;
}

function renderHome() {
  const m = $('#main');
  const s = DATA.stats;
  m.innerHTML = `
    <h2>the living wiki</h2>
    <p class="desc">oz's wiki as a browsable tree — ${s.branches} branches, ${s.entries} entries, ${s.readable} readable in full, plus ${s.plates} art plates. entries are organized by folder, not by tags; each file carries a hex-suffix id in its name.</p>
    <div class="cards">${DATA.branches.filter(isVisible).map(b => `
      <div class="card" data-branch="${esc(b.path)}"><h4>${esc(b.name)}</h4>
      <p>${esc((b.description || '').slice(0, 140))}</p>
      <div class="cnt">${countAll(b)} entries${b.kind === 'locked' ? ' · locked' : ''}</div></div>`).join('')}
    </div>
    <h3>art plates</h3>
    <p class="desc">33 numbered plates, images with notes. <a href="#" id="goplates">open the gallery →</a></p>
    <div class="gallery">${DATA.plates.slice(0, 8).map(plateCard).join('')}</div>`;
  m.querySelectorAll('.card').forEach(el => el.addEventListener('click', () => go({ view: 'branch', branch: el.dataset.branch })));
  m.querySelector('#goplates').addEventListener('click', ev => { ev.preventDefault(); go({ view: 'plates' }); });
  m.querySelectorAll('.plate').forEach(el => el.addEventListener('click', () => go({ view: 'plate', num: el.dataset.num })));
}

function renderBranch(path) {
  const b = findBranch(path);
  const m = $('#main');
  if (!b) { m.innerHTML = '<p>branch not found.</p>'; return; }
  let h = `<button class="back" id="back">← all branches</button>
    <h2>${esc(b.name)}</h2>
    ${b.description ? `<p class="desc">${esc(b.description)}</p>` : ''}
    <p><span class="pill">${countAll(b)} entries</span>${b.kind === 'locked' ? '<span class="pill">locked — structure only</span>' : ''}</p>`;
  if (b.kind === 'locked' && b.journal) {
    h += `<div class="locknote">journal content is held back. entries are published only one by one, with oz's per-entry confidentiality check. what can be shown: counts by month.</div>
      <h3>entries by month</h3><ul class="entries">` +
      Object.entries(b.journal).map(([sub, st]) =>
        `<li><b>${esc(sub)}</b> — ${st.count} entries <span class="meta">${Object.entries(st.months).map(([mo, c]) => mo + ': ' + c).join(', ')}</span></li>`).join('') + '</ul>';
  }
  if (b.kind === 'locked' && b.name === 'assessment') {
    h += `<div class="locknote">the markus dossier is a self-assessment. file names only, until oz decides whether it is public.</div>`;
  }
  if ((b.sub || []).length) {
    h += '<h3>subfolders</h3><div class="cards">' + b.sub.filter(isVisible).map(s =>
      `<div class="card" data-branch="${esc(s.path)}"><h4>${esc(s.name)}</h4><div class="cnt">${countAll(s)} entries</div></div>`).join('') + '</div>';
  }
  if (b.name === 'plates' || b.path.endsWith('/plates')) {
    h += '<p><a href="#" id="goplates2">open the plates gallery →</a></p>';
  }
  if ((b.entries || []).length) {
    h += '<h3>entries</h3>' + entryListHTML(b.entries);
  }
  m.innerHTML = h;
  m.querySelector('#back').addEventListener('click', () => go({ view: 'home' }));
  m.querySelectorAll('.card').forEach(el => el.addEventListener('click', () => go({ view: 'branch', branch: el.dataset.branch })));
  const gp = m.querySelector('#goplates2');
  if (gp) gp.addEventListener('click', ev => { ev.preventDefault(); go({ view: 'plates' }); });
  bindEntries(m);
}

function renderEntry(id) {
  const e = findEntry(id);
  const m = $('#main');
  if (!e) { m.innerHTML = '<p>entry not found.</p>'; return; }
  const back = route.branch || e.branch;
  let h = `<button class="back" id="back">← ${esc(back.split('/').pop())}</button>
    <div class="reader"><h1>${esc(e.title)}</h1>
    <p><span class="pill">${esc(e.kind)}</span><span class="pill">${esc(e.branch)}</span>${e.modified ? `<span class="pill">${esc(e.modified)}</span>` : ''}</p>`;
  if (e.locked) h += '<div class="locknote">this entry is held back — file name only, no content.</div>';
  else if (e.body) h += md(e.body) + (e.truncated ? '<p class="desc">[body truncated at 80 KB]</p>' : '');
  else if (e.kind === 'image') h += '<p class="desc">image file — not embedded in this explorer.</p>';
  else h += '<p class="desc">no readable text in this snapshot (title only).</p>';
  h += '</div>';
  m.innerHTML = h;
  m.querySelector('#back').addEventListener('click', () => go({ view: 'branch', branch: back }));
}

function plateCard(p) {
  return `<div class="plate" data-num="${p.num}"><img src="${esc(p.image)}" alt="plate ${p.num} ${esc(p.name)}" loading="lazy">
    <div class="pbody"><b>${p.num} — ${esc(p.name)}</b>${p.dup_copies > 1 ? `<span>${p.dup_copies} copies in drive — deduped to the one with an image</span>` : ''}</div></div>`;
}
function renderPlates() {
  const m = $('#main');
  m.innerHTML = `<h2>art plates</h2>
    <p class="desc">${DATA.plates.length} plates (01–33). each folder holds an image plus a meta note; folders 09–13 existed in duplicate in drive — only the copy with an image is shown. plates 21–23 had empty folders; their images are the loose plate files.</p>
    <div class="gallery">${DATA.plates.map(plateCard).join('')}</div>`;
  m.querySelectorAll('.plate').forEach(el => el.addEventListener('click', () => go({ view: 'plate', num: el.dataset.num })));
}
function renderPlate(num) {
  const p = DATA.plates.find(x => x.num === num);
  const m = $('#main');
  if (!p) { m.innerHTML = '<p>plate not found.</p>'; return; }
  m.innerHTML = `<button class="back" id="back">← plates</button>
    <div class="plate-detail"><h2>plate ${p.num} — ${esc(p.name)}</h2>
    <img src="${esc(p.image)}" alt="plate ${p.num}">
    ${p.meta ? `<h3>notes</h3><div class="meta">${md(p.meta)}</div>` : '<p class="desc">no meta note in drive for this plate.</p>'}
    ${p.index ? `<h3>index</h3><div class="meta">${md(p.index)}</div>` : ''}
    ${p.image_from_loose_file ? '<p class="desc">image taken from the loose plate file — the numbered folder was empty.</p>' : ''}
    </div>`;
  m.querySelector('#back').addEventListener('click', () => go({ view: 'plates' }));
}

function renderSearch(q) {
  const m = $('#main');
  const needle = q.toLowerCase();
  let hits = [];
  for (const b of DATA.branches) {
    for (const e of flatEntries(b)) {
      const hay = (e.title + ' ' + (e.body || '')).toLowerCase();
      if (hay.includes(needle)) hits.push(e);
    }
  }
  hits = hits.slice(0, 120);
  m.innerHTML = `<h2>search: ${esc(q)}</h2><p class="desc">${hits.length} result${hits.length === 1 ? '' : 's'} (first 120). locked branches are not searched.</p>` +
    (hits.length ? entryListHTML(hits) : '<p>nothing found.</p>');
  bindEntries(m);
}

function go(r) {
  route = r;
  renderTree();
  if (r.view === 'home') renderHome();
  else if (r.view === 'branch') renderBranch(r.branch);
  else if (r.view === 'entry') renderEntry(r.entry);
  else if (r.view === 'plates') renderPlates();
  else if (r.view === 'plate') renderPlate(r.num);
  else if (r.view === 'search') renderSearch(r.q);
  window.scrollTo(0, 0);
}

fetch('data.json').then(r => r.json()).then(d => {
  DATA = d;
  const s = d.stats;
  $('#stats').textContent = `${s.branches} branches · ${s.entries} entries · ${s.readable} readable · ${s.plates} plates`;
  $('#foot').innerHTML = 'snapshot of <b>RAG / The Living Wiki</b> in Google Drive, generated ' + esc(d.generated) +
    '. held back, not published here: ' + d.excluded.map(x => esc(x.name) + ' (' + esc(x.reason) + ')').join('; ') + '.';
  $('#q').addEventListener('input', ev => {
    const v = ev.target.value.trim();
    if (v.length < 2) { if (route.view === 'search') go({ view: 'home' }); return; }
    go({ view: 'search', q: v });
  });
  go({ view: 'home' });
}).catch(err => { $('#main').innerHTML = '<p>could not load data.json: ' + esc(err.message) + '</p>'; });
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* measured glitch: one brief effect on one chrome element every ~18-40s.
   Never on body text, never on the element under the cursor or holding focus,
   never while the tab is hidden, fully off under prefers-reduced-motion. */
if (!reduce) {
  var pool = document.querySelectorAll("h1, h2, .pill, .tag, .card");
  var fx = ["fx-rgb", "fx-jitter", "fx-band"];
  var tick = function(){
    if (pool.length) {
      var el = pool[Math.floor(Math.random() * pool.length)];
      if (el && !document.hidden && !el.contains(document.activeElement) && !(el.matches && el.matches(":hover"))) {
        var c = fx[Math.floor(Math.random() * fx.length)];
        el.classList.add("glitching", c);
        setTimeout(function(){ el.classList.remove("glitching", c); }, 480);
      }
    }
    setTimeout(tick, 18000 + Math.random() * 22000);
  };
  setTimeout(tick, 12000 + Math.random() * 8000);
}

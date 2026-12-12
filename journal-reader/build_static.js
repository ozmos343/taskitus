// build_static.js — journal-reader
// Static (no-JS) build for https://journal.casuconsulto.click
//
// The reader is a single self-contained index.html: the 46 merged entries
// (from 54 corpus files — see the dedup plan below)
// live embedded as JS data and are rendered client-side into an
// empty nav + an empty reader pane. Dumb clients (links/w3m, JS off)
// therefore saw nothing. This script regenerates the site as real pages:
//
//   index.html              — list of all 46 entries, plain <a href> links,
//                             first entry rendered in the reader pane.
//                             METADATA ONLY: the ENTRIES literal holds
//                             slug/title/source/dates/words/mins/scans —
//                             no bodies, no telemetry, no meta (oz, Dec 5,
//                             2026: no-replication rule). Full-text search
//                             is server-side (/api/search, KV index).
//   entries/<slug>.html     — one real page per entry, full redacted text in
//                             static HTML (redaction bars as <span class>),
//                             plus a metadata-only list for prev/next and a
//                             single ENTRY payload carrying ONLY that entry's
//                             text/meta/telemetry (for the JS re-render).
//                             No other entry's body appears anywhere.

// Sources of truth, in order:
//  1. ~/workspace/journal-public/ — the redacted corpus. Every entry's text,
//     meta block and telemetry section are parsed out of human/*.txt and
//     VERIFIED against the embedded ENTRIES data; any mismatch aborts the
//     build instead of shipping a wrong page. stats.json supplies the
//     per-file BODY word counts (entry text only — telemetry and metadata
//     never count, oz Nov 27, 2026); human/index.md supplies the
//     google-doc / scan-transcription source type. Multi-file entries are
//     merged per DEDUP below; the merged text is verified against the
//     corpus parts, not against any single file.
//  2. The template index.html's ENTRIES literal — METADATA ONLY since the
//     Dec 5, 2026 no-replication rebuild: slug, title, source, dateISO,
//     dateLabel, dayLabel, words, mins (reading time), scans, showScans.
//     The reader-authored fields the corpus does not carry are the display
//     titles, date/day labels, scan lists, and two hand-written one-line
//     telemetry notes (see TELEMETRY_OVERRIDES). The literal is left
//     byte-identical when nothing changed; it is only re-serialized when
//     entries are added/changed. Each entry page additionally carries a
//     single ENTRY payload (that entry only: text/meta/telemetry), injected
//     by this build; the index carries ENTRY = null.
//  3. New entries (in the corpus but not yet in ENTRIES) are built from the
//     corpus with a derived title and an empty scan list, and LOUDLY listed
//     for human review — titles especially are editorial (the header line in
//     a .txt is often not the display title). Their metadata must also be
//     appended to the ENTRIES literal in index.html by hand (the build
//     warns, it does not write the literal).
//  4. search-source.json — written by this build next to index.html
//     (NOT deployed: it is build-only input for populate-search.js):
//     [{slug, title, text}] for every merged entry, corpus-verified.
//     Regenerated on every build; populate-search.js tokenizes it into
//     the KV inverted index under journal:search:<term>.
//
// Rules:
//  - Content byte-identical: the static reader HTML is assembled exactly as
//    renderReader()/renderList() assemble it (same esc(), same fillText bar
//    spans, same badges, same order). Redaction bars stay <span class>.
//  - Direction-04 design intact; system font stacks; no Google Fonts links.
//  - Theme: dark is the default (plain CSS in :root, no JS needed, so dumb
//    clients and JS-off browsers get dark too); the paper/light register
//    lives under :root[data-theme="light"], toggled by #themeToggle and
//    persisted as "casuconsulto-theme" (shared with the plates viewer).
//    The glyph field re-reads the theme on redraw. Do not reintroduce a
//    light default.
//  - JS behaviour unchanged: the index keeps renderList()/renderReader() and
//    its default first-entry view; each entry page's init calls
//    select(slug, false) instead of the hash/default init, so a JS browser
//    re-renders the same entry in place.
//  - The only CSS added is a small static-fallback block (list items and
//    prev/next are real <a> links, not <button>s, so they need the
//    button-equivalent styling the template only defines for buttons).
//
// Usage: node build_static.js [corpus-dir]
//   corpus-dir defaults to ~/workspace/journal-public.
//   Run from this directory; overwrites index.html in place, writes
//   entries/*.html. Exit non-zero on any verification failure.
'use strict';
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const TEMPLATE = path.join(DIR, 'index.html');
const CORPUS = process.argv[2] || path.join(process.env.HOME, 'workspace', 'journal-public');

function fail(msg) { console.error('build_static: FAIL: ' + msg); process.exit(1); }
function warn(msg) { console.error('build_static: REVIEW: ' + msg); }

// --- extract a JS array/object literal by bracket matching (string-aware) ---
function extractLiteral(html, startMarker, openCh, closeCh) {
  const start = html.indexOf(startMarker);
  if (start < 0) fail('marker not found: ' + startMarker);
  const lb = html.indexOf(openCh, start);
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
    if (c === openCh) depth++;
    else if (c === closeCh) { depth--; if (depth === 0) return { json: html.slice(lb, i + 1), end: i + 1 }; }
  }
  fail('unbalanced literal for ' + startMarker);
}

function replaceOnce(hay, needle, repl, what) {
  const n = hay.split(needle).length - 1;
  if (n !== 1) fail(what + ': expected exactly 1 occurrence of ' + JSON.stringify(needle.slice(0, 80)) + ', found ' + n);
  return hay.replace(needle, repl);
}

// content replacement inside a known element (idempotent: whatever the
// element holds now is replaced, so re-running the build works). `content`
// is inserted literally (a replacer function, so "$" in entry text can't
// be misread as a replacement pattern).
function replaceElement(hay, pattern, content, what) {
  const matches = hay.match(new RegExp(pattern.source, pattern.flags + 'g'));
  if (!matches || matches.length !== 1) fail(what + ': expected exactly 1 match, found ' + (matches ? matches.length : 0));
  return hay.replace(pattern, (m, g1, g2) => g1 + content + g2);
}

const template = fs.readFileSync(TEMPLATE, 'utf8');
if (/googleapis|fonts\.gstatic/.test(template)) fail('template loads Google Fonts — refusing to build');

// --- the page's own esc(), extracted verbatim ---
const escSrc = template.slice(template.indexOf('function esc('), template.indexOf('/* Redactions in the corpus'));
const esc = new Function(escSrc + '; return esc;')();

// Inline markdown, rendered as HTML. The corpus only uses a small
// subset — code spans, strikethrough (oz's crossed-out words), bold,
// *italic*, links — so this is that subset, nothing more. Underscore
// emphasis is deliberately NOT rendered: the corpus's underscores are
// literal (arch subvolume names like @var_log, @var_cache_pacman_pkg),
// and rendering _..._ would corrupt them. Input is already HTML-escaped;
// code spans are protected with placeholders so their contents are never
// re-processed. The JS renderer in the template mirrors these exact
// patterns with DOM nodes instead of strings.
function mdInline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/~~([^~]+)~~/g, '<s>$1</s>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + codes[+i] + '</code>');
}

// fillText() as a string: split on the bar, escape parts, render inline
// markdown, bar span between.
function fillHtml(text) {
  if (!text) return '';
  return text.split(BAR).map((part) => mdInline(esc(part)))
    .join('<span class="redact" role="img" aria-label="redacted"></span>');
}
// Entry text as blocks: a paragraph whose every non-empty line contains
// ' | ' is a T-chart table (first line = header row); the rest is prose.
// Blocks split on blank lines, so they rejoin with '\n\n' exactly.
function textBlocks(text) {
  const paras = text.split(/\n{2,}/);
  return paras.map((p) => {
    const lines = p.split('\n').filter((l) => l.trim() !== '');
    if (lines.length && lines.every((l) => l.includes('|'))) {
      // markdown separator rows ("|---|---|") are syntax, not content
      const rows = lines.filter((l) => {
        const cells = l.split('|').map((c) => c.trim()).filter((c) => c !== '');
        return !(cells.length >= 2 && cells.every((c) => /^:?-+:?$/.test(c)));
      }).map((l) => {
        // outer pipes ("| A | B |") are borders: drop both edge empties
        // only when the line both starts and ends with one. A trailing
        // pipe alone ("Fear |") is a real empty cell — keep it.
        const t = l.trim();
        let cells = l.split('|').map((c) => c.trim());
        if (t.startsWith('|') && t.endsWith('|')) cells = cells.slice(1, -1);
        else if (t.startsWith('|')) cells = cells.slice(1);
        return cells;
      });
      return { type: 'table', rows };
    }
    return { type: 'prose', text: p };
  });
}
function entryTextHtml(text) {
  const blocks = textBlocks(text);
  let html = '<div class="entry-text" id="entryText">';
  for (const b of blocks) {
    if (b.type === 'table') {
      html += '<table class="t-chart"><thead><tr>' + b.rows[0].map((c) => '<th>' + fillHtml(c) + '</th>').join('') + '</tr></thead><tbody>';
      for (const r of b.rows.slice(1)) html += '<tr>' + r.map((c) => '<td>' + fillHtml(c) + '</td>').join('') + '</tr>';
      html += '</tbody></table>';
    } else {
      html += '<p>' + fillHtml(b.text) + '</p>';
    }
  }
  return html + '</div>';
}

const ENTRIES = JSON.parse(extractLiteral(template, 'var ENTRIES = [', '[', ']').json);
// STATS is a JS object literal (unquoted keys), not JSON — evaluate it.
const STATS = new Function('return ' + extractLiteral(template, 'var STATS = {', '{', '}').json + ';')();

// ================= corpus parsing =================
// .txt shape (verified against all 54 deployed entries):
//   line 0            header line — part of the entry text
//   metadata block    "Archive Metadata" | "Metadata" | "Key: value" pairs
//                     (ID, Date, Time, Type, Source, Motifs, Archive
//                     Status, Header Note) | "Verbatim Text" |
//                     "Page N" / "Page N: <section>" markers — all skipped
//   body              verbatim, until the telemetry header or EOF
//   telemetry         "Visual & Marginal Telemetry" [ (First Line) ]
//                     — the parenthetical becomes the telemetry's first
//                     line; a "Verse / Diptych" line directly above the
//                     header is the telemetry's first line instead.
const META_KEYS = new Set(['ID', 'Date', 'Time', 'Type', 'Source', 'Motifs', 'Archive Status', 'Header Note']);
// The two newest entries (Nov 24–25 batch) were built differently: their
// page markers were simply dropped, leaving a single newline
// ("...higher power.\nOf course..."). Every older entry rejoins across a
// marker with a paragraph break or a space (see the heuristic below). This
// is an explicit, build-verified exception list — not a guess: the build
// aborts if the corpus parse ever stops matching the deployed text.
const MARKER_DROP_SLUGS = new Set(['2026-11-24-nondescript', '2026-11-25-alumni']);
// Reader-authored telemetry one-liners the corpus does not carry (the two
// newest entries have no telemetry section in their .txt at all).
const TELEMETRY_OVERRIDES = {
  '2026-11-24-nondescript': 'Handwritten notebook pages with left-margin inkwork (p. 1).',
  '2026-11-25-alumni': 'Handwritten notebook pages with left-margin inkwork and margin note (p. 1); appended dictated postscript (p. 4).',
};
// ================= dedup (oz, Nov 27, 2026) =================
// Multi-page entries are one entry; a Google Doc + scan transcription of
// the same entry is one entry (the doc is the fuller text and carries the
// telemetry). The corpus files are untouched — the merge lives here and in
// human/index.md, so the archive stays auditable and the watcher can apply
// the same rules to new files.
//  - DROP_SLUGS: files that never publish. Scan twins of a doc entry,
//    plus the RU word-of-the-day schedule — a program handout that got
//    scanned in with the journal, not a journal entry (nov 27, 2026).
//    Parsed (and word-counted in stats.json) but never published.
//  - JOIN_SPECS: page-split entries, joined in file order. Continuation
//    files lose their "(continued)" / "(page N)" header line. Boundaries
//    joins mid-sentence (space); the rest join on a paragraph break. The
//    sponsor/best file splits at its '---' divider into two entries.
//  - Word counts are BODY-ONLY: words in the entry text. Telemetry and
//    cataloguing metadata never count.
//  - Scan policy: an entry's scans are published only when its text,
//    telemetry and meta contain no redaction bars and name nobody on
//    NAME_LIST. Everything else stays hidden; only published scans are
//    copied into the site (a hidden scan is never reachable by URL).
const DROP_SLUGS = new Set([
  '2026-10-26-chantix-nic-cessation',
  '2026-11-03-perspective-b',
  '2026-10-29-ru-word-of-the-day-schedule-page-1',
  '2026-10-29-ru-word-of-the-day-schedule-page-2',
]);
const JOIN_SPECS = [
  { slug: '2026-10-28-sponsor-meeting', title: 'Sponsor Meeting', parts: [{ file: '2026-10-28-sponsor-meeting-and-best-at-worst-page-1', beforeMarker: '\n\n---\n\n' }], join: '\n\n' },
  { slug: '2026-10-28-best-at-worst', title: 'Best at Worst', parts: [{ file: '2026-10-28-sponsor-meeting-and-best-at-worst-page-1', afterMarker: '\n\n---\n\n' }, '2026-10-28-best-at-worst-page-2'], join: '\n\n' },
  { slug: '2026-10-28-creativity', title: 'Creativity', parts: ['2026-10-28-creativity-page-1', '2026-10-28-creativity-page-2'], join: '\n\n' },
  { slug: '2026-10-29-boundaries', title: 'Boundaries', parts: ['2026-10-29-boundaries-page-1', '2026-10-29-boundaries-page-2'], join: ' ' },
  { slug: '2026-10-29-process-group', title: 'Process Group', parts: ['2026-10-29-process-group-page-1', '2026-10-29-process-group-page-2', '2026-10-29-process-group-page-3'], join: '\n\n' },
];
// scan image files per corpus file (authored in the reader data; the build
// unions them for merged entries and verifies them against the literal).
const SCANS_BY_FILE = {
  "2026-10-26-aa-na": ["2026-10-26-aa-na.jpg"],
  "2026-10-26-awareness-and-blind-spots": ["2026-10-26-awareness.jpg"],
  "2026-10-26-chantix-cessation": ["2026-10-26-chantix-cessation.jpg"],
  "2026-10-26-chantix-nic-cessation": ["2026-10-26-chantix-nic-cessation.jpg"],
  "2026-10-26-h-and-i-unmanageability": ["2026-10-26-h-and-i-page-1.jpg", "2026-10-26-h-and-i-page-2.jpg"],
  "2026-10-26-ideas-of-reference": ["2026-10-26-ideas-of-reference.jpg"],
  "2026-10-26-self-care": ["2026-10-26-self-care.jpg"],
  "2026-10-27-aa-bouldin": ["2026-10-27-aa-bouldin-page-1.jpg", "2026-10-27-aa-bouldin-page-2.jpg", "2026-10-27-aa-bouldin-page-3.jpg"],
  "2026-10-27-connection-and-rat-park": ["2026-10-27-connection-page-1.jpg", "2026-10-27-connection-page-2.jpg"],
  "2026-10-27-coping-skills-draft": ["2026-10-27-coping-skills-draft-page-1.jpg", "2026-10-27-coping-skills-draft-page-2.jpg", "2026-10-27-coping-skills-draft-page-3.jpg"],
  "2026-10-27-patience": ["2026-10-27-patience-page-1.jpg", "2026-10-27-patience-page-2.jpg"],
  "2026-10-27-t-chart": ["2026-10-27-connection-page-3-t-chart.jpg"],
  "2026-10-28-aa-alumni": ["2026-10-28-aa-alumni-page-1.jpg", "2026-10-28-aa-alumni-page-2.jpg", "2026-10-28-aa-alumni-page-3.jpg", "2026-10-28-aa-alumni-page-4.jpg"],
  "2026-10-28-best-at-worst-page-2": ["2026-10-28-best-at-worst-page-2.jpg"],
  "2026-10-28-creativity-page-1": ["2026-10-28-creativity-page-1.jpg"],
  "2026-10-28-creativity-page-2": ["2026-10-28-creativity-page-2.jpg"],
  "2026-10-28-pump-up": ["2026-10-28-pump-up.jpg"],
  "2026-10-28-sponsor-meeting-and-best-at-worst-page-1": ["2026-10-28-sponsor-meeting-and-best-at-worst-page-1.jpg"],
  "2026-10-29-aa-617-recovery-center": ["2026-10-29-aa-617-page-1.jpg", "2026-10-29-aa-617-page-2.jpg", "2026-10-29-aa-617-page-3.jpg"],
  "2026-10-29-boundaries-page-1": ["2026-10-29-boundaries-page-1.jpg"],
  "2026-10-29-boundaries-page-2": ["2026-10-29-boundaries-page-2.jpg"],
  "2026-10-29-process-group-page-1": ["2026-10-29-process-group-page-1.jpg"],
  "2026-10-29-process-group-page-2": ["2026-10-29-process-group-page-2.jpg"],
  "2026-10-29-process-group-page-3": ["2026-10-29-process-group-page-3.jpg"],
  "2026-10-29-ru-word-of-the-day-schedule-page-1": ["ru-word-of-the-day-schedule-page-1.jpg"],
  "2026-10-29-ru-word-of-the-day-schedule-page-2": ["ru-word-of-the-day-schedule-page-2.jpg"],
  "2026-10-30-anxiety-bomb": ["2026-10-30-anxiety-bomb-page-1.jpg", "2026-10-30-anxiety-bomb-page-2.jpg"],
  "2026-10-30-consistency": ["2026-10-30-consistency.jpg"],
  "2026-10-31-communication": ["2026-10-31-communication.jpg"],
  "2026-10-31-musings-desires": ["2026-10-31-musings-desires.jpg"],
  "2026-10-31-pumpkin-patch": ["2026-10-31-pumpkin-patch.jpg"],
  "2026-11-02-hi-b": ["2026-11-02-hi-page-1.jpg", "2026-11-02-hi-page-2.jpg"],
  "2026-11-03-galano-club": [],
  "2026-11-03-perspective-a": ["2026-11-03-perspective-v2.jpg"],
  "2026-11-03-perspective-b": ["2026-11-03-perspective.jpg"],
  "2026-11-04-alumni": ["2026-11-04-alumni-page-1.jpg", "2026-11-04-alumni-page-2.jpg", "2026-11-04-alumni-page-3.jpg"],
  "2026-11-04-history-shows": ["2026-11-04-history-shows.jpg"],
  "2026-11-05-aa-bouldin": ["2026-11-05-aa-bouldin-p1.jpg", "2026-11-05-aa-bouldin-p2.jpg", "2026-11-05-aa-bouldin-p3.jpg", "2026-11-05-aa-bouldin-p4.jpg"],
  "2026-11-05-intention": ["2026-11-05-intention.jpg"],
  "2026-11-06-empowerment": ["2026-11-06-empowerment.jpg"],
  "2026-11-06-nolo": ["2026-11-06-nolo.jpg"],
  "2026-11-07-bowling-folliculitis": ["2026-11-07-bowling-folliculitis.jpg"],
  "2026-11-09-connection": ["2026-11-09-connection.jpg"],
  "2026-11-09-self-confidence": ["2026-11-09-self-confidence.jpg"],
  "2026-11-10-vulnerability": ["2026-11-10-vulnerability.jpg"],
  "2026-11-11-first-day-out": ["2026-11-11-first-day-out-p1.jpg", "2026-11-11-first-day-out-p2.jpg", "2026-11-11-first-day-out-p3.jpg", "2026-11-11-first-day-out-p4.jpg"],
  "2026-11-12-first-night-in-iop": ["2026-11-12-first-night-in-iop.jpg", "2026-11-12-first-night-in-iop-p2.jpg"],
  "2026-11-14-aa-bouldin": ["2026-11-14-aa-bouldin.jpg", "2026-11-14-aa-bouldin-p2.jpg"],
  "2026-11-14-epistemic-integrity": [],
  "2026-11-16-behaviors": ["2026-11-16-behaviors.jpg", "2026-11-16-behaviors-p2.jpg"],
  "2026-11-19-puer-aeternus": ["2026-11-19-puer-aeternus.jpg", "2026-11-19-puer-aeternus-p2.jpg"],
  "2026-11-24-nondescript": ["2026-11-24-nondescript.png", "2026-11-24-nondescript-p2.png"],
  "2026-11-25-alumni": ["2026-11-25-alumni.png", "2026-11-25-alumni-p2.png", "2026-11-25-alumni-p3.png", "2026-11-25-alumni-p4.png"],
  "2026-11-25-alumni-addendum": [],
};
// People whose name in an entry keeps its scans hidden (the text may still
// name them — Nik appears by name in the journal; the scan is hidden
// because the page can hold more than the transcription).
const NAME_LIST = ['Steve', 'Derrick', 'Derek', 'Tracy', 'Donna', 'Sabrina', 'Sab', 'Nik', 'Kayos', 'Pamela', 'Arza', 'Taylor', 'Gerald', 'Emily', 'Hannah', 'Trisha', 'Breyana', 'Matthew', 'Dan', 'Megan', 'Sky', 'Joe', 'Jordan', 'EJ', 'Samuel'];
const BAR = '██████';
function wordCount(text) { return text.split(/\s+/).filter(Boolean).length; }
// reading time, minutes: 200 wpm, minimum 1. Shown in the list and the
// reader meta, and carried in the metadata literal as `mins`.
function readMins(words) { return Math.max(1, Math.ceil(words / 200)); }
function stripContinuationHeader(text, slug, file) {
  const lines = text.split('\n');
  // continuation files usually repeat their header with "(continued)" or
  // "(page N)" — drop it when present. Some (creativity p2, best-at-worst
  // p2) start straight into the continuation text; those are left as-is.
  if (!/^.* — \d{2}\/\d{2}\/\d{2} \((continued|page \d+)\)$/.test(lines[0])) return text;
  lines.shift();
  if (lines.length && lines[0].trim() === '') lines.shift();
  return lines.join('\n');
}
function isCleanEntry(e) {
  const hay = [e.text, e.telemetry || '', (e.meta || []).map((p) => p[1]).join(' ')].join('\n');
  if (hay.includes(BAR)) return false;
  return !NAME_LIST.some((n) => new RegExp('\\b' + n + '\\b').test(hay));
}

function normTitle(s) {
  return s.replace(/[—–-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}

function parseTxt(slug, raw) {
  const lines = raw.split('\n');
  // drop leading blank lines (one file starts with a blank line)
  while (lines.length && lines[0].trim() === '') lines.shift();
  // find telemetry header
  let ti = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^Visual( & Marginal)? Telemetry/.test(lines[i])) { ti = i; break; }
  }
  let telemetry = null;
  let teleStart = lines.length;
  if (ti >= 0) {
    const header = lines[ti];
    const paren = header.match(/^Visual( & Marginal)? Telemetry \((.*)\)\s*$/);
    const first = [];
    if (paren) first.push(paren[2]);
    else if (ti > 0 && lines[ti - 1] === 'Verse / Diptych') { first.push('Verse / Diptych'); teleStart = ti - 1; }
    else teleStart = ti;
    if (teleStart === lines.length) teleStart = ti;
    telemetry = [...first, ...lines.slice(ti + 1)].join('\n').replace(/\s+$/, '');
    if (telemetry === '') telemetry = null;
  }
  // metadata block: lines[1..k) matching metadata patterns. Blank lines are
  // NOT metadata — they are part of the text (they separate the header from
  // the body), so a blank line ends the block. The entry text is the .txt
  // with exactly the metadata lines removed, nothing else reflowed.
  const meta = [];
  let i = 1;
  while (i < teleStart) {
    const line = lines[i];
    if (line === 'Archive Metadata' || line === 'Metadata' || line === 'Verbatim Text') { i++; continue; }
    if (/^Page \d+(: .*)?$/.test(line)) { i++; continue; }
    const kv = line.match(/^([A-Za-z ]+): (.*)$/);
    if (kv && META_KEYS.has(kv[1])) {
      let value = kv[2];
      // Header Note wraps onto the next line in one file ("... — ...")
      if (kv[1] === 'Header Note' && i + 1 < teleStart && lines[i + 1].trim() !== '' &&
          !/^([A-Za-z ]+): /.test(lines[i + 1]) && !/^Page \d+/.test(lines[i + 1]) &&
          lines[i + 1] !== 'Verbatim Text') {
        value += ' — ' + lines[i + 1].trim();
        i++;
      }
      meta.push([kv[1], value]);
      i++;
      continue;
    }
    break;
  }
  // Page markers inside the body are page breaks in the handwritten
  // notebook, and the deployed text rejoins across them: a break after a
  // finished sentence becomes a paragraph break ("...fallible.\n\nI don't
  // know..."), a break mid-sentence is rejoined with a space ("...he
  // reported back that..."). Mid-sentence is judged on both sides: the line
  // before the marker lacks terminal punctuation AND the line after it
  // starts lowercase. (A heading before a marker — "Unified Draft Board" —
  // is a break, not a join.) Markers in the metadata block above are dropped
  // entirely instead — see the loop.
  const bodyRaw = lines.slice(i, teleStart);
  // the doc header is repeated as the first body line after a "Page 1"
  // marker in the metadata block ("Puer Aeternus — 11/19/26 ~1900" then
  // "Puer Aeternus 11/19/26 ~1900" — same line, dash vs space). Drop the
  // repeat; the header itself stays as text line 1.
  const hadPageMarker = lines.slice(1, i).some((l) => /^Page \d+/.test(l));
  if (hadPageMarker) {
    let k = 0;
    while (k < bodyRaw.length && bodyRaw[k].trim() === '') k++;
    if (k < bodyRaw.length && normTitle(bodyRaw[k]) === normTitle(lines[0])) bodyRaw.splice(k, 1);
  }
  const out = [];
  let joinNextWithSpace = false;
  const dropMarkers = MARKER_DROP_SLUGS.has(slug);
  for (let j = 0; j < bodyRaw.length; j++) {
    const l = bodyRaw[j];
    if (/^Page \d+(: .*)?$/.test(l)) {
      if (dropMarkers) { joinNextWithSpace = false; continue; } // line dropped, newline kept
      const prev = out.length ? out[out.length - 1] : '';
      // the next non-marker line, skipping a repeated header line after
      // the marker (same title-drop as the metadata block above)
      let k = j + 1;
      while (k < bodyRaw.length && /^Page \d+(: .*)?$/.test(bodyRaw[k])) k++;
      let next = k < bodyRaw.length ? bodyRaw[k] : '';
      if (next !== '' && normTitle(next) === normTitle(lines[0])) {
        j = k; // the loop's j++ moves past the dropped title line
        k++;
        while (k < bodyRaw.length && /^Page \d+(: .*)?$/.test(bodyRaw[k])) k++;
        next = k < bodyRaw.length ? bodyRaw[k] : '';
      }
      if (prev.trim() === '') { joinNextWithSpace = false; continue; }
      const midSentence = !/[.!?…]["'”’)\]]?$/.test(prev.trim()) && /^[a-z]/.test(next.trim());
      if (midSentence) joinNextWithSpace = true;
      else { out.push(''); joinNextWithSpace = false; }
      continue;
    }
    if (joinNextWithSpace && out.length) {
      out[out.length - 1] = out[out.length - 1] + ' ' + l;
      joinNextWithSpace = false;
    } else {
      out.push(l);
      joinNextWithSpace = false;
    }
  }
  const text = [lines[0], ...out].join('\n').replace(/\s+$/, '');
  return { text, meta: meta.length ? meta : undefined, telemetry };
}

function deriveTitle(header) {
  let h = header.trim();
  h = h.replace(/\s*\(\d{4}-\d{2}-\d{2}\)\s*$/, '');
  h = h.replace(/\s*[—–-]\s*\d{2}\/\d{2}\/\d{2}.*$/, '');
  h = h.replace(/ – /g, ' — ').replace(/ - /g, ' — ');
  return h;
}
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAYS_S = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_S = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function deriveLabels(dateISO) {
  const d = new Date(dateISO + 'T12:00:00Z'); // noon UTC: no TZ edge
  return {
    dateLabel: DAYS_S[d.getUTCDay()] + ', ' + MONTHS_S[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(),
    dayLabel: DAYS[d.getUTCDay()] + ', ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate(),
  };
}

// --- corpus files ---
const humanDir = path.join(CORPUS, 'human');
const statsJson = JSON.parse(fs.readFileSync(path.join(CORPUS, 'stats.json'), 'utf8'));
const statsByFile = {};
for (const s of statsJson.entries) statsByFile[s.file] = s;
const indexMd = fs.readFileSync(path.join(humanDir, 'index.md'), 'utf8');
const sourceByFile = {};
for (const m of indexMd.matchAll(/^\| (2026[^ |]+) \| (google doc|scan transcription) \|/gm)) {
  sourceByFile[m[1]] = m[2] === 'google doc' ? 'doc' : 'scan';
}
const txtFiles = fs.readdirSync(humanDir).filter((f) => f.endsWith('.txt')).sort();
if (txtFiles.length !== statsJson.entry_count) fail('corpus has ' + txtFiles.length + ' .txt files, stats.json says ' + statsJson.entry_count);

const bySlug = {};
for (const e of ENTRIES) bySlug[e.slug] = e;
const newSlugs = [];
const parsedBySlug = {};
for (const file of txtFiles) {
  const slug = file.replace(/\.txt$/, '');
  const raw = fs.readFileSync(path.join(humanDir, file), 'utf8');
  const parsed = parseTxt(slug, raw);
  parsedBySlug[slug] = parsed;
  const st = statsByFile[slug];
  if (!st) fail('stats.json has no entry for ' + slug);
  const src = sourceByFile[slug];
  if (!src) fail('human/index.md has no type for ' + slug);
  // body-only word counts: telemetry and metadata never count
  if (wordCount(parsed.text) !== st.words) {
    fail(slug + ': body words ' + wordCount(parsed.text) + ' != stats.json words ' + st.words);
  }
}
if (txtFiles.length !== statsJson.entry_count) fail('corpus has ' + txtFiles.length + ' .txt files, stats.json says ' + statsJson.entry_count);
const fileTotalWords = txtFiles.reduce((a, f) => a + statsByFile[f.replace(/\.txt$/, '')].words, 0);
if (fileTotalWords !== statsJson.total_words) fail('stats.json total_words ' + statsJson.total_words + ' != sum of per-file body words ' + fileTotalWords);

const joinPartFiles = new Set();
for (const spec of JOIN_SPECS) for (const p of spec.parts) joinPartFiles.add(typeof p === 'string' ? p : p.file);
for (const s of DROP_SLUGS) if (!parsedBySlug[s]) fail('DROP_SLUGS lists a file that is not in the corpus: ' + s);

// expected entries, built from the corpus (singles + joins), in deployed
// order: by date, then by first constituent filename (the deployed order
// is filename order — e.g. alumni-addendum sorts before alumni, because
// '-' < '.'), ties in spec order.
function buildExpected() {
  const out = [];
  const push = (entry) => {
    entry.showScans = isCleanEntry(entry);
    out.push(entry);
  };
  for (const file of txtFiles) {
    const slug = file.replace(/\.txt$/, '');
    if (DROP_SLUGS.has(slug) || joinPartFiles.has(slug)) continue;
    const parsed = parsedBySlug[slug];
    const st = statsByFile[slug];
    const existing = bySlug[slug];
    if (existing) {
      const labels = deriveLabels(st.date);
      push({
        slug,
        title: existing.title,
        source: sourceByFile[slug],
        dateISO: st.date,
        dateLabel: labels.dateLabel,
        dayLabel: labels.dayLabel,
        words: wordCount(parsed.text),
        mins: readMins(wordCount(parsed.text)),
        scans: SCANS_BY_FILE[slug] === undefined ? fail('no scans listed for ' + slug) : SCANS_BY_FILE[slug].slice(),
        ...(parsed.telemetry ? { telemetry: parsed.telemetry } : TELEMETRY_OVERRIDES[slug] ? { telemetry: TELEMETRY_OVERRIDES[slug] } : {}),
        ...(parsed.meta ? { meta: parsed.meta } : {}),
        text: parsed.text,
        _sortFile: file,
        _sortTie: 0,
      });
    } else {
      // new entry: build from the corpus, flag for human review
      const header = rawHeader(file);
      const labels = deriveLabels(st.date);
      push({
        slug,
        title: deriveTitle(header),
        source: sourceByFile[slug],
        dateISO: st.date,
        dateLabel: labels.dateLabel,
        dayLabel: labels.dayLabel,
        words: wordCount(parsed.text),
        mins: readMins(wordCount(parsed.text)),
        scans: [],
        ...(parsed.telemetry ? { telemetry: parsed.telemetry } : TELEMETRY_OVERRIDES[slug] ? { telemetry: TELEMETRY_OVERRIDES[slug] } : {}),
        ...(parsed.meta ? { meta: parsed.meta } : {}),
        text: parsed.text,
        _sortFile: file,
        _sortTie: 0,
      });
      newSlugs.push(slug);
      warn('new entry ' + slug + ': title derived as ' + JSON.stringify(deriveTitle(header)) +
        ' — check it; scans empty, telemetry ' + (parsed.telemetry ? 'parsed' : 'absent') +
        ' — append its metadata to the ENTRIES literal in index.html');
    }
  }
  JOIN_SPECS.forEach((spec, specIdx) => {
    const partTexts = [];
    let scans = [];
    let telemetry = null, meta = undefined, dateISO = null, sortFile = null;
    spec.parts.forEach((p, idx) => {
      const file = typeof p === 'string' ? p : p.file;
      let text = parsedBySlug[file].text;
      if (p.afterMarker) {
        const at = text.indexOf(p.afterMarker);
        if (at < 0) fail(spec.slug + ': split marker not found in ' + file);
        text = text.slice(at + p.afterMarker.length);
      } else if (p.beforeMarker) {
        const at = text.indexOf(p.beforeMarker);
        if (at < 0) fail(spec.slug + ': split marker not found in ' + file);
        text = text.slice(0, at);
      }
      if (idx > 0) text = stripContinuationHeader(text, spec.slug, file);
      const tele = parsedBySlug[file].telemetry;
      if (tele) {
        if (telemetry) fail(spec.slug + ': telemetry in more than one part (' + file + ')');
        telemetry = tele;
      }
      const m = parsedBySlug[file].meta;
      if (m) {
        if (meta) fail(spec.slug + ': meta in more than one part (' + file + ')');
        meta = m;
      }
      if (dateISO === null) { dateISO = statsByFile[file].date; sortFile = file; }
      else if (statsByFile[file].date !== dateISO) fail(spec.slug + ': parts span dates');
      for (const s of SCANS_BY_FILE[file] || []) if (!scans.includes(s)) scans.push(s);
      partTexts.push(text);
    });
    if (spec.join === ' ') {
      const prev = partTexts[0].trim(), next = partTexts[1].trim();
      if (/[.!?…]["'”’)\]]?$/.test(prev) || !/^[a-z]/.test(next)) {
        fail(spec.slug + ': space join is not mid-sentence');
      }
    }
    const text = partTexts.join(spec.join);
    const labels = deriveLabels(dateISO);
    push({
      slug: spec.slug,
      title: spec.title,
      source: 'scan',
      dateISO,
      dateLabel: labels.dateLabel,
      dayLabel: labels.dayLabel,
      words: wordCount(text),
      mins: readMins(wordCount(text)),
      scans,
      ...(telemetry ? { telemetry } : TELEMETRY_OVERRIDES[spec.slug] ? { telemetry: TELEMETRY_OVERRIDES[spec.slug] } : {}),
      ...(meta ? { meta } : {}),
      text,
      _sortFile: sortFile,
      _sortTie: specIdx + 1,
    });
  });
  out.sort((a, b) => (a.dateISO < b.dateISO ? -1 : a.dateISO > b.dateISO ? 1 :
    (a._sortFile < b._sortFile ? -1 : a._sortFile > b._sortFile ? 1 :
      (a._sortTie - b._sortTie))));
  for (const e of out) { delete e._sortFile; delete e._sortTie; }
  return out;
}
function rawHeader(file) {
  const raw = fs.readFileSync(path.join(humanDir, file), 'utf8');
  return raw.split('\n').find((l) => l.trim() !== '') || '';
}
const merged = buildExpected();
// verify the deployed literal against the corpus-built entries. The
// template literal is METADATA ONLY (no-replication rule, Dec 5 2026):
// entry bodies, telemetry and meta live in the corpus-built ENTRY payload
// each page gets, and in the static HTML — both verified against the corpus
// by checkPage() below, which round-trips the rendered text. Here the
// literal's metadata fields are checked, and any body key in the literal
// fails the build outright.
for (const e of ENTRIES) {
  if ('text' in e || 'telemetry' in e || 'meta' in e) {
    fail(e.slug + ': ENTRIES literal carries a body key (text/telemetry/meta) — metadata only');
  }
}
for (const e of merged) {
  const existing = bySlug[e.slug];
  if (!existing) continue; // new entry: already warned above
  if (existing.words !== e.words) fail(e.slug + ': deployed words ' + existing.words + ' != body words ' + e.words);
  if (existing.mins !== e.mins) fail(e.slug + ': deployed mins ' + existing.mins + ' != reading time ' + e.mins);
  if (existing.source !== e.source) fail(e.slug + ': deployed source != corpus source');
  if (JSON.stringify(existing.scans) !== JSON.stringify(e.scans)) {
    fail(e.slug + ': deployed scans != corpus scans\n  corpus: ' + JSON.stringify(e.scans) + '\n  deployed: ' + JSON.stringify(existing.scans));
  }
  if (existing.showScans !== e.showScans) fail(e.slug + ': deployed showScans != computed clean check');
  const labels = deriveLabels(e.dateISO);
  if (labels.dateLabel !== existing.dateLabel || labels.dayLabel !== existing.dayLabel) {
    fail(e.slug + ': derived date labels != deployed labels');
  }
  if (existing.title !== e.title) fail(e.slug + ': deployed title != expected title');
}
for (const slug of Object.keys(bySlug)) {
  if (!merged.some((e) => e.slug === slug)) fail('deployed entry ' + slug + ' has no corpus source (dropped without a merge rule?)');
}
if (ENTRIES.map((e) => e.slug).join('\n') !== merged.map((e) => e.slug).join('\n')) {
  fail('ENTRIES literal order != corpus order');
}
// stats cross-check (only asserted; literals rewritten only if entries changed)
const totalWords = merged.reduce((a, e) => a + e.words, 0);
const totalScans = merged.reduce((a, e) => a + e.scans.length, 0);
if (newSlugs.length === 0) {
  if (totalWords !== STATS.totalWords || merged.length !== STATS.entries || totalScans !== STATS.scans) {
    fail('stats mismatch with embedded STATS (words ' + totalWords + ' vs ' + STATS.totalWords +
      ', entries ' + merged.length + ' vs ' + STATS.entries + ', scans ' + totalScans + ' vs ' + STATS.scans + ')');
  }
  if (STATS.avgPerEntry !== Math.round(totalWords / merged.length * 10) / 10) {
    fail('STATS.avgPerEntry ' + STATS.avgPerEntry + ' != ' + Math.round(totalWords / merged.length * 10) / 10);
  }
}
// stats-grid verification: the template's static "Writing statistics" grid
// must match the merged entries (the migration rewrites it; the build
// refuses to ship a stale grid). Only the computed lines are checked;
// the editorial "d" lines under the busiest days are free text.
if (newSlugs.length === 0) {
  const medianOf = (nums) => { const s = [...nums].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const fmtDay = (dateISO) => { const d = new Date(dateISO + 'T12:00:00Z'); return MONTHS_S[d.getUTCMonth()] + ' ' + d.getUTCDate(); };
  const med = medianOf(merged.map((e) => e.words));
  const longestE = merged.reduce((a, e) => (e.words > a.words ? e : a), merged[0]);
  const shortestE = merged.reduce((a, e) => (e.words < a.words ? e : a), merged[0]);
  const dayAgg = {};
  for (const e of merged) {
    dayAgg[e.dateISO] = dayAgg[e.dateISO] || { entries: 0, words: 0 };
    dayAgg[e.dateISO].entries++;
    dayAgg[e.dateISO].words += e.words;
  }
  const dayKeys = Object.keys(dayAgg).sort();
  let run = 1, bestStreak = 1;
  for (let i = 1; i < dayKeys.length; i++) {
    const prev = new Date(dayKeys[i - 1] + 'T12:00:00Z'), cur = new Date(dayKeys[i] + 'T12:00:00Z');
    if ((cur - prev) / 86400000 === 1) { run++; bestStreak = Math.max(bestStreak, run); } else run = 1;
  }
  const busiestByEntries = [...dayKeys].sort((a, b) => dayAgg[b].entries - dayAgg[a].entries || dayAgg[b].words - dayAgg[a].words)[0];
  const busiestByWords = [...dayKeys].sort((a, b) => dayAgg[b].words - dayAgg[a].words)[0];
  const docE = merged.filter((e) => e.source === 'doc');
  const scanE = merged.filter((e) => e.source === 'scan');
  const docWords = docE.reduce((a, e) => a + e.words, 0);
  const scanWords = scanE.reduce((a, e) => a + e.words, 0);
  if (STATS.median !== med) fail('STATS.median ' + STATS.median + ' != ' + med);
  if (STATS.writingDays !== dayKeys.length) fail('STATS.writingDays ' + STATS.writingDays + ' != ' + dayKeys.length);
  const spanDays = Math.round((new Date(dayKeys[dayKeys.length - 1] + 'T12:00:00Z') - new Date(dayKeys[0] + 'T12:00:00Z')) / 86400000) + 1;
  if (STATS.spanDays !== spanDays) fail('STATS.spanDays ' + STATS.spanDays + ' != ' + spanDays);
  const gridChecks = [
    '<span class="v">' + totalWords.toLocaleString('en-US') + '</span>',
    '<span class="d">Across ' + merged.length + ' entries</span>',
    '<span class="v">' + STATS.avgPerEntry + '</span>',
    '<span class="d">Median entry: ' + med + ' words</span>',
    '<span class="v">' + longestE.words.toLocaleString('en-US') + ' words</span>',
    '<span class="d">' + esc(longestE.title) + ' — ' + fmtDay(longestE.dateISO) + ' →</span>',
    '<span class="v">' + shortestE.words + ' words</span>',
    '<span class="d">' + esc(shortestE.title) + ' — ' + fmtDay(shortestE.dateISO) + ' →</span>',
    '<span class="v">' + dayKeys.length + ' of ' + STATS.spanDays + ' days</span>',
    '<span class="d">' + fmtDay(dayKeys[0]) + ' – ' + fmtDay(dayKeys[dayKeys.length - 1]) + ', ' + dayKeys[0].slice(0, 4) + ' · longest daily streak: ' + bestStreak + ' days</span>',
    '<span class="v">' + Math.round(totalWords / dayKeys.length) + '</span>',
    '<span class="d">' + Math.round(totalWords / STATS.spanDays) + ' per calendar day</span>',
    '<span class="v">' + fmtDay(busiestByEntries) + ' · ' + dayAgg[busiestByEntries].entries + ' entries</span>',
    '<span class="v">' + fmtDay(busiestByWords) + ' · ' + dayAgg[busiestByWords].words.toLocaleString('en-US') + ' words</span>',
    '<span class="v">' + docE.length + ' + ' + scanE.length + '</span>',
    '<span class="d">' + docE.length + ' Google Doc transcriptions (' + docWords.toLocaleString('en-US') + ' words) · ' + scanE.length + ' scan transcriptions (' + scanWords.toLocaleString('en-US') + ' words) · ' + totalScans + ' scans</span>',
  ];
  for (const s of gridChecks) if (!template.includes(s)) fail('stats grid is stale: missing ' + JSON.stringify(s));
}

// search-source.json: build-only input for populate-search.js (NOT
// deployed — the deploy set is index.html + assets/ + entries/ + scans/ +
// api/ + .vercel/ only). Corpus-verified {slug, title, text} per entry;
// regenerated on every build, so the KV index can be re-populated after
// any rebuild with: node populate-search.js (KV env vars required).
fs.writeFileSync(path.join(DIR, 'search-source.json'),
  JSON.stringify(merged.map((e) => ({ slug: e.slug, title: e.title, text: e.text }))));

// ================= static HTML, replicating renderList()/renderReader() =================
function listHtml(currentSlug, base) {
  let html = '';
  let lastDay = null;
  for (const e of merged) {
    if (e.dateISO !== lastDay) {
      html += '<div class="day-head">' + esc(e.dayLabel) + '</div>';
      lastDay = e.dateISO;
    }
    const srcBadge = e.source === 'scan'
      ? '<span class="badge scan-src">scan transcription</span>'
      : '<span class="badge">google doc</span>';
    const scanBadge = e.scans.length
      ? '<span>' + e.scans.length + (e.scans.length === 1 ? ' scan' : ' scans') + '</span>'
      : '<span>no scan</span>';
    html += '<a class="item' + (currentSlug === e.slug ? ' active' : '') + '" data-slug="' + esc(e.slug) +
      '" href="' + base + 'entries/' + e.slug + '.html">' +
      '<span class="t">' + esc(e.title) + '</span>' +
      '<span class="m">' + srcBadge + scanBadge + '<span>' + e.words + ' words</span><span>' + e.mins + ' min read</span></span>' +
      '</a>';
  }
  return html;
}

function readerHtml(e, base) {
  const i = merged.indexOf(e);
  const prev = merged[i - 1], next = merged[i + 1];
  const hasScans = e.scans.length > 0;
  let html = '';
  html += '<a class="back-btn" id="backBtn" href="' + base + 'index.html">← All entries</a>';
  html += '<div class="reader-head">';
  html += '<div class="date">' + esc(e.dateLabel) + '</div>';
  html += '<h2>' + esc(e.title) + '</h2>';
  html += '<div class="reader-meta">' +
    '<span class="badge' + (e.source === 'scan' ? ' scan-src' : '') + '">' + (e.source === 'scan' ? 'scan transcription' : 'google doc') + '</span>' +
    '<span>Entry ' + (i + 1) + ' of ' + merged.length + '</span>' +
    '<span>' + e.words + ' words</span>' +
    '<span>' + e.mins + ' min read</span>' +
    (hasScans ? '<span>' + e.scans.length + (e.scans.length === 1 ? ' scan page' : ' scan pages') + '</span>' : '<span>no scan for this entry</span>') +
    '</div>';
  html += '</div>';
  const hasInfo = (e.meta && e.meta.length) || e.telemetry;
  if (hasInfo) {
    html += '<aside class="info-panel" aria-label="Entry information and visual telemetry">';
    if (e.meta && e.meta.length) {
      html += '<section class="info-sec"><h3>Entry information</h3><dl class="meta-list">';
      e.meta.forEach((pair) => {
        html += '<dt>' + esc(pair[0]) + '</dt><dd>' + esc(pair[1]) + '</dd>';
      });
      html += '</dl></section>';
    }
    if (e.telemetry) {
      html += '<section class="info-sec"><h3>Visual &amp; marginal telemetry</h3><p class="telemetry-text" id="telemetryText">' +
        fillHtml(e.telemetry) + '</p></section>';
    }
    html += '</aside>';
  }
  html += '<div class="read-grid">';
  html += '<div class="text-col">' + entryTextHtml(e.text) + '</div>';
  if (hasScans && e.showScans) {
    html += '<div class="scan-view" aria-label="Notebook scan' + (e.scans.length === 1 ? '' : 's') + '"><h3>Notebook scan' + (e.scans.length === 1 ? '' : 's') + '</h3>';
    for (const f of e.scans) html += '<figure><img src="' + base + 'scans/' + esc(f) + '" alt="Notebook scan for ' + esc(e.title) + '" loading="lazy"></figure>';
    html += '</div>';
  } else if (hasScans) {
    html += '<div class="no-scan-note">The notebook scans for this entry are hidden for now, while redaction is in progress.</div>';
  } else {
    html += '<div class="no-scan-note">No scan for this entry — it exists as a Google Doc transcription only.</div>';
  }
  html += '</div>';
  html += '<div class="prevnext">' +
    (prev
      ? '<a id="prevBtn" href="' + base + 'entries/' + prev.slug + '.html"><span class="dir">← Previous</span><span class="ttl">' + esc(prev.title) + '</span></a>'
      : '<span id="prevBtn" class="pn-disabled" aria-disabled="true"><span class="dir">← Previous</span><span class="ttl">—</span></span>') +
    (next
      ? '<a id="nextBtn" class="next" href="' + base + 'entries/' + next.slug + '.html"><span class="dir">Next →</span><span class="ttl">' + esc(next.title) + '</span></a>'
      : '<span id="nextBtn" class="pn-disabled next" aria-disabled="true"><span class="dir">Next →</span><span class="ttl">—</span></span>') +
    '</div>';
  return html;
}

const statsHtml =
  '<span><b>' + STATS.entries + '</b> ENTRIES</span>' +
  '<span><b>' + STATS.totalWords.toLocaleString('en-US') + '</b> WORDS</span>' +
  '<span><b>' + STATS.avgPerEntry + '</b> WORDS PER ENTRY, ON AVERAGE</span>' +
  '<span><b>' + STATS.scans + '</b> SCAN PAGES</span>' +
  '<span>OCT 26 – NOV 25, 2026</span>';

// static-fallback CSS: the template styles .item/.back-btn generically, but
// .prevnext only styles <button>s — the static pages use real <a> links, so
// they need the button-equivalent rules, plus link colour/decoration resets.
const STATIC_CSS = '\n      /* static no-JS fallback: list items + prev/next are real links */\n' +
  '      .list a.item, a.back-btn { color: inherit; text-decoration: none; }\n' +
  '      .prevnext a { flex: 1; background: var(--panel); border: 1px solid var(--line); border-radius: 10px; padding: 12px 16px; min-height: 52px; text-align: left; box-shadow: var(--shadow); color: inherit; text-decoration: none; }\n' +
  '      .prevnext a.next { text-align: right; }\n' +
  '      .prevnext .pn-disabled { flex: 1; background: var(--panel); border: 1px solid var(--line); border-radius: 10px; padding: 12px 16px; min-height: 52px; text-align: left; opacity: .38; box-shadow: none; }\n' +
  '      .prevnext .pn-disabled.next { text-align: right; }\n';

function fillTemplate(base, entry) {
  let page = template;
  // idempotent: the CSS block is injected only once
  if (!page.includes('static no-JS fallback')) {
    page = replaceOnce(page, '</style>', STATIC_CSS + '    </style>', 'style close');
  }
  // element-content replacements (idempotent: match whatever is inside now)
  page = replaceElement(page,
    /(<div class="stats" id="stats">)[\s\S]*?(<\/div>)/,
    statsHtml, 'stats');
  page = replaceElement(page,
    /(<span class="count-note" id="countNote" aria-live="polite">)[\s\S]*?(<\/span>)/,
    merged.length + ' of ' + merged.length + ' entries', 'countNote');
  page = replaceElement(page,
    /(<nav class="list" id="list" aria-label="Journal entries">)[\s\S]*?(<\/nav>)/,
    listHtml(entry.slug, base), 'list');
  page = replaceElement(page,
    /(<main class="reader" id="reader" aria-label="Entry">)[\s\S]*?(<\/main>)/,
    readerHtml(entry, base), 'reader');
  return page;
}

// ================= index =================
let index = fillTemplate('', merged[0]);
// index keeps the default init (no hash → first entry) and data-view="list".
fs.writeFileSync(path.join(DIR, 'index.html'), index);

// ================= per-entry pages =================
fs.mkdirSync(path.join(DIR, 'entries'), { recursive: true });
const initStart = template.indexOf('/* ---------- init ---------- */');
const initEnd = template.indexOf('})();', initStart);
if (initStart < 0 || initEnd < 0) fail('init block markers not found');
for (const e of merged) {
  let page = fillTemplate('../', e);
  page = replaceOnce(page, '<title>journal reader</title>',
    '<title>' + esc(e.title) + ' — journal reader</title>', 'title ' + e.slug);
  page = replaceOnce(page, '<body data-view="list">',
    '<body data-view="entry">', 'body ' + e.slug);
  // ENTRY payload: this entry ONLY (text/meta/telemetry for the JS
  // re-render). No other entry's body may appear on this page — the
  // verification section below counts "text": occurrences per page.
  const payload = {
    slug: e.slug, title: e.title, source: e.source,
    dateISO: e.dateISO, dateLabel: e.dateLabel, dayLabel: e.dayLabel,
    words: e.words, mins: e.mins, scans: e.scans, showScans: e.showScans,
  };
  if (e.telemetry !== undefined) payload.telemetry = e.telemetry;
  if (e.meta !== undefined) payload.meta = e.meta;
  payload.text = e.text;
  page = replaceOnce(page, 'var ENTRY = null;',
    'var ENTRY = ' + JSON.stringify(payload) + ';', 'ENTRY ' + e.slug);
  // JS-on load: open this entry in place instead of the default first entry.
  const origInit = template.slice(initStart, initEnd);
  const newInit = '/* ---------- init ---------- */\n' +
    '        /* static page: open this entry directly (no-JS shows it too) */\n' +
    '        renderList();\n' +
    '        select(' + JSON.stringify(e.slug) + ', false);\n      ';
  page = replaceOnce(page, origInit, newInit, 'init ' + e.slug);
  fs.writeFileSync(path.join(DIR, 'entries', e.slug + '.html'), page);
}

// ================= publish scans, drop stale pages =================
// remove entry pages for renamed/merged/dropped slugs, then publish only
// the scans cleared to show (a hidden scan is never copied into the site)
const entriesDir = path.join(DIR, 'entries');
for (const f of fs.readdirSync(entriesDir)) {
  if (f.endsWith('.html') && !merged.some((e) => e.slug + '.html' === f)) {
    fs.unlinkSync(path.join(entriesDir, f));
    console.log('journal-reader static build: removed stale page ' + f);
  }
}
const scansDir = path.join(DIR, 'scans');
fs.rmSync(scansDir, { recursive: true, force: true });
fs.mkdirSync(scansDir, { recursive: true });
const shownScans = new Set();
for (const e of merged) {
  if (!e.showScans) continue;
  for (const f of e.scans) {
    if (shownScans.has(f)) continue;
    shownScans.add(f);
    const srcFile = path.join(CORPUS, 'human', 'images', f);
    if (!fs.existsSync(srcFile)) fail('shown scan missing from corpus images: ' + f);
    fs.copyFileSync(srcFile, path.join(scansDir, f));
  }
}
for (const e of merged) {
  if (e.showScans) continue;
  for (const f of e.scans) {
    if (!fs.existsSync(path.join(CORPUS, 'human', 'images', f))) {
      warn('scan file missing on disk (entry hidden, not published): ' + f + ' (' + e.slug + ')');
    }
  }
}

// ================= verification =================
function checkScripts(file) {
  const html = fs.readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  for (const src of blocks) {
    try { new Function(src); }
    catch (err) { fail(file + ': script syntax error: ' + err.message); }
  }
}
function unescapeHtml(s) {
  return s.replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
}
function checkPage(file, entry, base) {
  const html = fs.readFileSync(file, 'utf8');
  if (/googleapis|fonts\.gstatic/.test(html)) fail(file + ': Google Fonts link present');
  checkScripts(file);
  // entry text: the <div class="entry-text" id="entryText"> holds prose <p>
  // blocks and T-chart <table> blocks; reconstruct the corpus text.
  // (Outer pipes on a table line — "| Isolation | Connection |" — are a
  // transcription quirk, not content: both sides are normalized before
  // comparing, so the table round-trips.)
  const m = html.match(/<div class="entry-text" id="entryText">([\s\S]*?)<\/div>/);
  if (!m) fail(file + ': no static entry text');
  // reverse the inline markdown rendering so the round-trip compares
  // against the corpus text (same patterns as mdInline, in reverse)
  const unmd = (s) => s
    .replace(/<s>([\s\S]*?)<\/s>/g, '~~$1~~')
    .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
    .replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**')
    .replace(/<em>([\s\S]*?)<\/em>/g, '*$1*')
    .replace(/<a href="([^"]*)">([\s\S]*?)<\/a>/g, '[$2]($1)');
  const stripBars = (s) => unmd(unescapeHtml(s.replace(/<span class="redact" role="img" aria-label="redacted"><\/span>/g, BAR)));
  const normPipes = (s) => s.split('\n').map((l) => l.includes(' | ') ? l.replace(/^\|\s+/, '').replace(/\s+\|$/, '') : l).join('\n');
  const stripSeps = (s) => s.split('\n').filter((l) => {
    const cells = l.split('|').map((c) => c.trim()).filter((c) => c !== '');
    return !(cells.length >= 2 && cells.every((c) => /^:?-+:?$/.test(c)));
  }).join('\n');
  const blocks = [...m[1].matchAll(/<p>([\s\S]*?)<\/p>|<table class="t-chart">([\s\S]*?)<\/table>/g)];
  if (!blocks.length) fail(file + ': no static entry blocks');
  const parts = blocks.map((b) => {
    if (b[1] !== undefined) return stripBars(b[1]);
    const rows = [...b[2].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((rm) =>
      [...rm[1].matchAll(/<(?:th|td)>([\s\S]*?)<\/(?:th|td)>/g)].map((cm) => stripBars(cm[1])).join(' | ').replace(/\s+$/, ''));
    return rows.join('\n');
  });
  const rendered = parts.join('\n\n');
  if (/<\/?[a-zA-Z][^>]*>/.test(rendered)) fail(file + ': unexpected markup inside entry text');
  if (normPipes(stripSeps(rendered)) !== normPipes(stripSeps(entry.text))) fail(file + ': static entry text != corpus text');
  // scans: shown scans must be <img> links; hidden ones must not appear
  if (entry.showScans && entry.scans.length) {
    for (const f of entry.scans) {
      if (!html.includes('src="' + base + 'scans/' + f + '"')) fail(file + ': shown scan missing img ' + f);
    }
  } else {
    for (const f of entry.scans) {
      if (html.includes('scans/' + f)) fail(file + ': hidden scan leaked into page: ' + f);
    }
  }
  if (!html.includes('href="' + base + 'entries/' + entry.slug + '.html"') && base !== '') {
    // (entry pages link to themselves from the list; index links every entry)
  }
  if (entry.telemetry) {
    const t = html.match(/<p class="telemetry-text" id="telemetryText">([\s\S]*?)<\/p>/);
    if (!t) fail(file + ': telemetry panel missing');
    const teleRendered = unescapeHtml(t[1].replace(/<span class="redact" role="img" aria-label="redacted"><\/span>/g, BAR));
    if (teleRendered !== entry.telemetry) fail(file + ': static telemetry != corpus telemetry');
  }
}
checkPage(path.join(DIR, 'index.html'), merged[0], '');
for (const e of merged) checkPage(path.join(DIR, 'entries', e.slug + '.html'), e, '../');
// no-replication guards (oz, Dec 5 2026): the index must carry no body at
// all; each entry page must carry exactly one body — its own ENTRY payload.
// ("text": appears only as the ENTRY payload's key; the static HTML holds
// the entry text as markup, never as a JSON key.)
const countTextKeys = (file) => (fs.readFileSync(file, 'utf8').match(/"text":/g) || []).length;
if (countTextKeys(path.join(DIR, 'index.html')) !== 0) fail('index.html carries an entry body ("text": key present)');
for (const e of merged) {
  const f = path.join(DIR, 'entries', e.slug + '.html');
  if (countTextKeys(f) !== 1) fail(f + ': expected exactly 1 entry body, found ' + countTextKeys(f));
  const html = fs.readFileSync(f, 'utf8');
  if (!html.includes('var ENTRY = {"slug":' + JSON.stringify(e.slug))) {
    fail(f + ': ENTRY payload is not this entry');
  }
}
// index links every entry
const idxHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
for (const e of merged) {
  if (!idxHtml.includes('href="entries/' + e.slug + '.html"')) fail('index missing link for ' + e.slug);
}
console.log('journal-reader static build OK: ' + merged.length + ' entries, ' +
  totalWords.toLocaleString('en-US') + ' words, index + ' + merged.length + ' pages' +
  (newSlugs.length ? ' (NEW: ' + newSlugs.join(', ') + ')' : ''));

#!/usr/bin/env node
/**
 * Structural parity check: live hub vs programmatic preview.
 *
 *   node verify-hub-preview.js [liveUrl] [previewUrl]
 *
 * Defaults: https://casuconsulto.click/ and
 * https://casuconsulto.click/api/hub-preview
 *
 * Compares stats, count line, chips, featured, every card (number,
 * title, categories, links), github rows, and now rows. Structural
 * mismatches (missing/extra cards, wrong counts or links) fail the
 * run. GitHub row order and description copy are reported as
 * deltas, not failures: the live rows are hand-ordered and
 * hand-described, the preview computes both — those are cutover
 * decisions (registry overrides), and this script's job is to list
 * exactly what they are.
 */
'use strict';

const liveUrl = process.argv[2] || 'https://casuconsulto.click/';
const previewUrl = process.argv[3] || 'https://casuconsulto.click/api/hub-preview';

function decode(s) {
  return s.replace(/&mdash;/g, '—').replace(/&rsquo;/g, '’')
    .replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”')
    .replace(/&#9679;/g, '●').replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

/** Extract the comparable structure from a hub page. */
function structure(html) {
  const stats = [...html.matchAll(/<div class="stat"><b>([^<]*)<\/b><span>([^<]*)<\/span><\/div>/g)]
    .map(m => decode(m[1]) + '|' + decode(m[2]));
  const countLine = (html.match(/id="countLine"[^>]*>([^<]*)</) || [])[1] || '';
  const metaCounts = [...html.matchAll(/— (\d+) projects and works in progress/g)].map(m => m[1]);
  const chips = [...html.matchAll(/<button class="chip-btn" data-filter="([^"]*)" aria-pressed="(true|false)">([^<]*)<\/button>/g)]
    .map(m => m[1] + '|' + m[3] + '|' + m[2]);

  const cards = [];
  const cardRe = /<article class="(card|featured)" data-card="" data-cat="([^"]*)" data-search="[^"]*">([\s\S]*?)<\/article>/g;
  for (const m of html.matchAll(cardRe)) {
    const body = m[3];
    const num = (body.match(/<span class="num">([^<]*)<\/span>/) || [])[1] || '';
    const title = decode((body.match(/<h3>([^<]*)<\/h3>/) || [])[1] || '');
    const links = [...body.matchAll(/<a class="proj-link" href="([^"]*)"[^>]*>(?:<svg[\s\S]*?<\/svg>)?([^<]*)<\/a>/g)]
      .map(a => decode(a[2]) + ' -> ' + a[1]);
    cards.push({ kind: m[1], cat: m[2], num, title, links });
  }

  function rowsIn(sectionId) {
    const start = html.indexOf('id="' + sectionId + '"');
    if (start === -1) return [];
    const end = html.indexOf('</section>', start);
    const region = html.slice(start, end);
    return [...region.matchAll(/<div class="row">\s*<div class="when">([^<]*)<\/div>\s*<div>\s*<h3>(?:<a href="([^"]*)"[^>]*>)?([^<]*)(?:<\/a>)?<\/h3>\s*<p>([\s\S]*?)<\/p>/g)]
      .map(m => ({
        when: decode(m[1]), url: m[2] || '', title: decode(m[3]),
        text: decode(m[4].replace(/<[^>]+>/g, '')).trim(),
      }));
  }

  return {
    stats, countLine: decode(countLine), metaCounts, chips, cards,
    github: rowsIn('github-projects'),
    now: rowsIn('now'),
  };
}

async function main() {
  const [liveRes, prevRes] = await Promise.all([fetch(liveUrl), fetch(previewUrl)]);
  console.log('live:    ' + liveRes.status + ' ' + liveUrl);
  console.log('preview: ' + prevRes.status + ' ' + previewUrl +
    ' (github source: ' + (prevRes.headers.get('x-hub-github-source') || '?') + ')');
  if (!liveRes.ok || !prevRes.ok) process.exit(1);
  const live = structure(await liveRes.text());
  const prev = structure(await prevRes.text());

  let failures = 0;
  function cmp(label, a, b) {
    const ok = JSON.stringify(a) === JSON.stringify(b);
    console.log((ok ? '  ok   ' : '  FAIL ') + label);
    if (!ok) {
      failures++;
      console.log('    live:    ' + JSON.stringify(a).slice(0, 400));
      console.log('    preview: ' + JSON.stringify(b).slice(0, 400));
    }
    return ok;
  }

  console.log('structural parity:');
  cmp('stats', live.stats, prev.stats);
  cmp('count line', live.countLine, prev.countLine);
  cmp('meta counts', live.metaCounts, prev.metaCounts);
  cmp('chips', live.chips, prev.chips);
  cmp('cards (' + live.cards.length + ')', live.cards, prev.cards);
  cmp('now rows', live.now, prev.now);

  console.log('github section (computed vs hand-maintained):');
  const liveNames = live.github.map(r => r.title);
  const prevNames = prev.github.map(r => r.title);
  cmp('row set (' + liveNames.length + ' rows)',
    liveNames.slice().sort(), prevNames.slice().sort());
  const liveByName = Object.fromEntries(live.github.map(r => [r.title, r]));
  const prevByName = Object.fromEntries(prev.github.map(r => [r.title, r]));
  cmp('row urls', liveNames.map(n => liveByName[n].url), liveNames.map(n => (prevByName[n] || {}).url));

  const langDeltas = liveNames.filter(n => prevByName[n] && liveByName[n].when !== prevByName[n].when);
  console.log('  ' + (langDeltas.length ? 'delta' : 'ok   ') + ' row languages' +
    (langDeltas.length ? ' — hand label vs github primaryLanguage (registry override territory)' : ''));
  langDeltas.forEach(n => console.log('    ' + n + ': live ' + liveByName[n].when + ', preview ' + prevByName[n].when));

  const orderSame = JSON.stringify(liveNames) === JSON.stringify(prevNames);
  console.log('  ' + (orderSame ? 'ok   ' : 'delta') + ' row order' +
    (orderSame ? '' : ' — live is hand-ordered, preview is newest-push-first'));
  if (!orderSame) {
    console.log('    live:    ' + liveNames.join(', '));
    console.log('    preview: ' + prevNames.join(', '));
  }
  const copyDeltas = liveNames.filter(n => prevByName[n] && liveByName[n].text !== prevByName[n].text);
  console.log('  ' + (copyDeltas.length ? 'delta' : 'ok   ') + ' row descriptions' +
    (copyDeltas.length ? ' — ' + copyDeltas.length + ' differ (hand copy vs github api description; registry overrides are the cutover fix)' : ''));
  copyDeltas.forEach(n => {
    console.log('    ' + n + ':');
    console.log('      live:    ' + liveByName[n].text.slice(0, 140));
    console.log('      preview: ' + (prevByName[n].text || '(empty)').slice(0, 140));
  });

  console.log(failures ? failures + ' structural FAILURE(S)' : 'structural parity: clean');
  process.exit(failures ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });

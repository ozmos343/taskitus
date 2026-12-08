// populate-search.js — build the journal search index in Vercel KV.
//
// Reads search-source.json (written by build_static.js on every rebuild:
// [{slug, title, text}], corpus-verified) and writes an inverted index
// into the shared hardchats-kv store (Upstash Redis, zero-dependency REST):
//   journal:search:<term> -> JSON [{slug, title, excerpt}]
//   journal:search:manifest -> JSON [terms...] (lets a re-run delete stale keys)
// Excerpt: ~140 chars of plain text around the first occurrence of the term
// in that entry (the title, when the term occurs only in the title).
//
// Tokenization (must match api/search.js): lowercase, split on
// non-alphanumeric, drop empty tokens. AND semantics server-side.
//
// Usage — run on every rebuild, AFTER linking the KV store to the
// journal-reader Vercel project (env vars KV_REST_API_URL /
// KV_REST_API_TOKEN, or UPSTASH_REDIS_REST_*):
//   cd ~/workspace/vercel-apps/journal-reader
//   node build_static.js
//   vercel env pull .env.local --environment=production   # writes KV_REST_API_*
//   node --env-file=.env.local populate-search.js
// Or export KV_REST_API_URL / KV_REST_API_TOKEN in the shell and run:
//   node populate-search.js
// Never put the credentials in a file of your own; .env.local is written by
// `vercel env pull` and is gitignored.
'use strict';
const fs = require('fs');
const path = require('path');
const { kvPipeline } = require('./api/_lib');

const PREFIX = 'journal:search:';
const MANIFEST_KEY = PREFIX + 'manifest';
const EXCERPT_LEN = 140;
const BATCH = 100;

function kvConfigured() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  return Boolean(url && token);
}

function tokenize(s) {
  return String(s || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

// ~140 chars of plain text around the first occurrence of `term` in `text`
// (whitespace collapsed); '…' marks a cut boundary.
function excerptFor(text, term) {
  const flat = String(text || '').replace(/\s+/g, ' ').trim();
  const idx = flat.toLowerCase().indexOf(term);
  if (idx < 0) return '';
  const half = Math.floor(EXCERPT_LEN / 2);
  let start = Math.max(0, idx - half);
  let end = Math.min(flat.length, start + EXCERPT_LEN);
  if (end - start < EXCERPT_LEN) start = Math.max(0, end - EXCERPT_LEN);
  let out = flat.slice(start, end);
  if (start > 0) out = '…' + out;
  if (end < flat.length) out = out + '…';
  return out;
}

async function main() {
  if (!kvConfigured()) {
    console.error('populate-search: FAIL: KV_REST_API_URL / KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_*) are not set.');
    console.error('Link the hardchats-kv store to the journal-reader Vercel project, then:');
    console.error('  vercel env pull .env.local --environment=production && node --env-file=.env.local populate-search.js');
    process.exit(1);
  }
  const source = JSON.parse(fs.readFileSync(path.join(__dirname, 'search-source.json'), 'utf8'));
  // term -> [{slug, title, excerpt}]
  const index = new Map();
  for (const entry of source) {
    const terms = new Set([...tokenize(entry.title), ...tokenize(entry.text)]);
    for (const term of terms) {
      let excerpt = excerptFor(entry.text, term);
      if (!excerpt) excerpt = entry.title;
      if (!index.has(term)) index.set(term, []);
      index.get(term).push({ slug: entry.slug, title: entry.title, excerpt });
    }
  }
  const terms = [...index.keys()].sort();
  // Replace the previous index: delete keys from the old manifest first,
  // so terms that no longer occur stop matching.
  const old = await kvPipeline([['GET', MANIFEST_KEY]]);
  let oldTerms = [];
  try { oldTerms = old[0] ? JSON.parse(old[0]) : []; } catch { oldTerms = []; }
  const stale = oldTerms.filter((t) => !index.has(t));
  for (let i = 0; i < stale.length; i += BATCH) {
    await kvPipeline(stale.slice(i, i + BATCH).map((t) => ['DEL', PREFIX + t]));
  }
  const sets = terms.map((t) => ['SET', PREFIX + t, JSON.stringify(index.get(t))]);
  for (let i = 0; i < sets.length; i += BATCH) {
    await kvPipeline(sets.slice(i, i + BATCH));
  }
  await kvPipeline([['SET', MANIFEST_KEY, JSON.stringify(terms)]]);
  console.log('populate-search: OK: ' + source.length + ' entries, ' + terms.length + ' terms, ' + stale.length + ' stale keys removed');
}

main().catch((err) => { console.error('populate-search: FAIL: ' + (err && err.message ? err.message : err)); process.exit(1); });

// populate-search.js — essays-reader search index populate.
// Builds the inverted index for /api/search from essays-source.json
// (the same source build_static.js reads) and writes it into the shared
// hardchats-kv store (Upstash Redis) under the essays:search: prefix:
//   essays:search:<term> -> JSON array of { slug, title, excerpt }
//   essays:search:_meta  -> { essays, terms, updatedAt }
// Excerpt: ~140 chars of plain text around the first occurrence of the
// term in that essay (a term that only occurs in the title falls back
// to the opening ~140 chars of the body). Tokenizer (must match
// api/search.js and the index page): lowercase, split on
// non-alphanumeric, drop empty tokens. One entry per (term, essay);
// hits are stored in title order. The run clears all previous
// essays:search:* keys first, so it is a full refresh — safe to run on
// every rebuild.
//
// Usage (from this directory; needs the KV env vars in the environment):
//   node populate-search.js
// The vars live on the projects-hub project; pull + populate + shred in
// one shell so no copy is left lying around (values are never printed):
//   F=$(mktemp /tmp/kv-pull-XXXXXX) && chmod 600 "$F" && \
//   (cd ../projects-hub && \
//    ~/workspace/vercel-cli/node_modules/.bin/vercel env pull "$F" \
//      --environment=production -y </dev/null >/dev/null 2>&1) && \
//   set -a && . <(grep -E '^KV_REST_API_(URL|TOKEN)=' "$F") && set +a && \
//   node populate-search.js; shred -u "$F" 2>/dev/null; rm -f "$F"
'use strict';
const fs = require('fs');
const path = require('path');
const { kv, kvPipeline, kvConfigured } = require('./api/_lib');

const DIR = __dirname;
const PREFIX = 'essays:search:';
const EXCERPT_CHARS = 140;

function fail(msg) { console.error('populate-search: FAIL: ' + msg); process.exit(1); }

function tokenize(text) {
  return String(text || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

// same plain-text helper as the reader: strip markdown markers/links.
function plainText(md) {
  return md
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>]/g, '')
    .replace(/\|/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function excerptFor(plain, term) {
  const idx = plain.toLowerCase().indexOf(term);
  if (idx === -1) {
    const head = plain.slice(0, EXCERPT_CHARS);
    return plain.length > EXCERPT_CHARS ? head + '…' : head;
  }
  const half = Math.floor(EXCERPT_CHARS / 2);
  const start = Math.max(0, idx - half);
  const end = Math.min(plain.length, idx + term.length + half);
  return (start > 0 ? '…' : '') + plain.slice(start, end) + (end < plain.length ? '…' : '');
}

async function main() {
  if (!kvConfigured()) fail('KV_REST_API_URL / KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_*) not set in environment');
  const essays = JSON.parse(fs.readFileSync(path.join(DIR, 'essays-source.json'), 'utf8'));
  if (!Array.isArray(essays) || essays.length !== 23) fail('expected 23 essays in essays-source.json');
  const byTitle = essays.slice().sort((a, b) =>
    a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
  const index = new Map(); // term -> Map slug -> {slug,title,excerpt}
  for (const e of byTitle) {
    const plain = plainText(e.md);
    const terms = new Set(tokenize(e.title + ' ' + plain));
    for (const t of terms) {
      if (!index.has(t)) index.set(t, new Map());
      index.get(t).set(e.slug, { slug: e.slug, title: e.title, excerpt: excerptFor(plain, t) });
    }
  }
  // full refresh: clear previous essays:search:* keys, then write.
  const oldKeys = await kv('KEYS', PREFIX + '*');
  const keys = Array.isArray(oldKeys) ? oldKeys : [];
  for (let i = 0; i < keys.length; i += 200) {
    await kvPipeline(keys.slice(i, i + 200).map((k) => ['DEL', k]));
  }
  const entries = [...index.entries()];
  for (let i = 0; i < entries.length; i += 100) {
    const chunk = entries.slice(i, i + 100);
    await kvPipeline(chunk.map(([term, hits]) => ['SET', PREFIX + term, JSON.stringify([...hits.values()])]));
  }
  await kv('SET', PREFIX + '_meta', JSON.stringify({
    essays: essays.length, terms: entries.length, updatedAt: new Date().toISOString(),
  }));
  console.log('populate-search OK: ' + entries.length + ' terms, ' + essays.length +
    ' essays, cleared ' + keys.length + ' old keys');
}

main().catch((err) => fail(err.message || String(err)));

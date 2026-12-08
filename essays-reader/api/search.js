// api/search.js — essays-reader full-text search.
// GET /api/search?q=<query>
// Tokenizes the query the same way the populate step tokenizes bodies
// (lowercase, split on non-alphanumeric, drop empty tokens); AND
// semantics: an essay must contain ALL query terms. Reads the inverted
// index from the shared hardchats-kv store (Upstash Redis, linked to
// the projects-hub Vercel project and shared here via KV_REST_API_URL /
// KV_REST_API_TOKEN), key prefix essays:search: —
//   essays:search:<term> -> JSON array of { slug, title, excerpt }
// Excerpts come from the index (see populate-search.js); the client
// highlights the matched terms in them.
// Zero dependencies: kv goes through ./_lib.js (Upstash REST + fetch),
// copied verbatim from projects-hub/api/bouncer/_lib.js.
// Returns { results: [{ slug, title, excerpt }] }; 400 on empty query,
// 503 when the KV store is not configured.
'use strict';
const { kvPipeline, kvConfigured, sendJson, sendError, queryOf } = require('./_lib');

const PREFIX = 'essays:search:';

function tokenize(q) {
  return String(q || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') { sendError(res, 405, 'method not allowed'); return; }
  const terms = [...new Set(tokenize(queryOf(req).q))];
  if (!terms.length) { sendError(res, 400, 'empty query'); return; }
  if (!kvConfigured()) { sendError(res, 503, 'search index not configured'); return; }
  let lists;
  try {
    lists = await kvPipeline(terms.map((t) => ['GET', PREFIX + t]));
  } catch (err) {
    sendError(res, err.status || 502, 'search index unavailable');
    return;
  }
  const parsed = lists.map((raw) => {
    if (!raw) return [];
    try {
      const v = JSON.parse(raw);
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  });
  if (parsed.some((l) => l.length === 0)) { sendJson(res, 200, { results: [] }); return; }
  const restSets = parsed.slice(1).map((l) => new Set(l.map((h) => h.slug)));
  const results = parsed[0].filter((h) => restSets.every((s) => s.has(h.slug)));
  sendJson(res, 200, { results });
};

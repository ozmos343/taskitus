// GET /api/music/counts — public, no auth.
// consolidated dec 11, 2026: underscore module dispatched by router.js;
// the public url is unchanged (vercel.json rewrite).
// returns { ok: true, total: 626, withDescription, withNotes } by scanning
// the music:notes:* keys and counting non-empty fields.

const lib = require('./_lib');
const KNOWN_IDS = require('./_ids');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.kvConfigured()) return lib.sendError(res, 503, 'kv not configured');
  try {
    // scan all music:notes:* keys (upstash rest scan returns [cursor, keys])
    const keys = [];
    let cursor = '0';
    do {
      const path = `/scan/${cursor}/match/${encodeURIComponent(lib.NOTES_KEY_PREFIX + '*')}/count/100`;
      const result = await lib.kvRaw(path);
      cursor = String(result[0]);
      for (const k of result[1] || []) keys.push(k);
    } while (cursor !== '0');

    let withDescription = 0;
    let withNotes = 0;
    if (keys.length) {
      // fetch in pipeline batches of 100
      for (let i = 0; i < keys.length; i += 100) {
        const batch = keys.slice(i, i + 100);
        const values = await lib.kvPipeline(batch.map((k) => ['GET', k]));
        for (const raw of values) {
          if (!raw) continue;
          try {
            const stored = JSON.parse(raw);
            if (typeof stored.description === 'string' && stored.description.trim()) withDescription++;
            if (typeof stored.notes === 'string' && stored.notes.trim()) withNotes++;
          } catch { /* skip malformed values */ }
        }
      }
    }
    return lib.sendJson(res, 200, {
      ok: true,
      total: KNOWN_IDS.size,
      withDescription,
      withNotes,
    });
  } catch (e) {
    return lib.sendError(res, e.status || 502, 'kv unavailable');
  }
};

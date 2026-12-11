// GET /api/music/notes?sc_id=... — public, no auth.
// consolidated dec 11, 2026: underscore module dispatched by router.js;
// the public url is unchanged (vercel.json rewrite).
// returns { ok: true, sc_id, notes, description } (empty strings when unset).
// POST /api/music/notes — public, no auth (oz, Dec 7, 2026: the music
// explorer doesn't need a passcode).
// body { sc_id, notes, description }. sc_id must be one of the known 626.
// writes kv key music:notes:<sc_id> = { notes, description, updatedAt }.

const lib = require('./_lib');
const KNOWN_IDS = require('./_ids');

const MAX_FIELD_CHARS = 20000;

function normalizeField(v) {
  if (v === undefined || v === null) return '';
  if (typeof v !== 'string') return null;
  if (v.length > MAX_FIELD_CHARS) return null;
  return v;
}

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    const scId = String(req.query.sc_id || '');
    if (!scId || !KNOWN_IDS.has(Number(scId))) {
      return lib.sendError(res, 404, 'unknown track');
    }
    if (!lib.kvConfigured()) return lib.sendError(res, 503, 'kv not configured');
    try {
      const raw = await lib.kv('GET', lib.NOTES_KEY_PREFIX + scId);
      if (raw === null || raw === undefined) {
        return lib.sendJson(res, 200, { ok: true, sc_id: scId, notes: '', description: '' });
      }
      let stored;
      try {
        stored = JSON.parse(raw);
      } catch {
        return lib.sendError(res, 502, 'stored notes are not valid json');
      }
      return lib.sendJson(res, 200, {
        ok: true,
        sc_id: scId,
        notes: typeof stored.notes === 'string' ? stored.notes : '',
        description: typeof stored.description === 'string' ? stored.description : '',
      });
    } catch (e) {
      return lib.sendError(res, e.status || 502, 'kv unavailable');
    }
  }

  if (req.method === 'POST') {
    let body;
    try {
      body = await lib.readJson(req);
    } catch (e) {
      return lib.sendError(res, e.status || 400, 'invalid json');
    }
    const scId = String(body.sc_id || '');
    if (!scId || !KNOWN_IDS.has(Number(scId))) {
      return lib.sendError(res, 400, 'unknown track');
    }
    const notes = normalizeField(body.notes);
    const description = normalizeField(body.description);
    if (notes === null || description === null) {
      return lib.sendError(res, 400, 'notes and description must be strings under 20000 characters');
    }
    if (!lib.kvConfigured()) return lib.sendError(res, 503, 'kv not configured');
    const value = JSON.stringify({ notes, description, updatedAt: new Date().toISOString() });
    try {
      await lib.kv('SET', lib.NOTES_KEY_PREFIX + scId, value);
      return lib.sendJson(res, 200, { ok: true, sc_id: scId });
    } catch (e) {
      return lib.sendError(res, e.status || 502, 'kv unavailable');
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return lib.sendError(res, 405, 'method not allowed');
};

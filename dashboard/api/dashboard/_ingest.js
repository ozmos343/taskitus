// POST /api/dashboard/ingest — refresh job -> kv. bearer DASHBOARD_REFRESH_TOKEN.
// consolidated dec 11, 2026: underscore module dispatched by router.js;
// the public url is unchanged (vercel.json rewrite).
// body: the dashboard data object (a plain json object).
// writes it to kv key `dashboard:data` (SET), overwriting the previous copy.
// 401 on a bad or missing token, 400 on an invalid body, 413 over the 1 MB
// cap, 503 when kv is not configured, 502 when kv errors.

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireRefresh(req, res)) return;
  if (!lib.kvConfigured()) return lib.sendError(res, 503, 'kv not configured');

  let body;
  try {
    body = await lib.readJson(req, lib.MAX_DASHBOARD_BODY_BYTES);
  } catch (e) {
    return lib.sendError(res, e.status || 400, 'invalid json');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return lib.sendError(res, 400, 'body must be a json object');
  }

  try {
    await lib.kv('SET', lib.DASHBOARD_DATA_KEY, JSON.stringify(body));
  } catch (e) {
    return lib.sendError(res, e.status || 502, 'kv unavailable');
  }
  return lib.sendJson(res, 200, { ok: true });
};

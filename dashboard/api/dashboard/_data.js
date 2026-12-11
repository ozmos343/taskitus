// GET /api/dashboard/data — ui -> kv. session cookie (or bearer session).
// consolidated dec 11, 2026: underscore module dispatched by router.js;
// the public url is unchanged (vercel.json rewrite).
// returns the dashboard data object stored at kv key `dashboard:data`.
// 401 when unauthenticated, 503 when kv is not configured, 502 when kv
// errors, 404 when no data has been ingested yet.

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireUi(req, res)) return;
  if (!lib.kvConfigured()) return lib.sendError(res, 503, 'kv not configured');
  try {
    const raw = await lib.kv('GET', lib.DASHBOARD_DATA_KEY);
    if (raw === null || raw === undefined) {
      return lib.sendError(res, 404, 'no data');
    }
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return lib.sendError(res, 502, 'stored data is not valid json');
    }
    return lib.sendJson(res, 200, { ok: true, data });
  } catch (e) {
    return lib.sendError(res, e.status || 502, 'kv unavailable');
  }
};

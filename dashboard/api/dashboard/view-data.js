// GET /api/dashboard/view-data — the read-only data route.
// auth: ?token=<view-token> or Authorization: Bearer <view-token>,
// timing-safe compared against the token stored in kv key
// `dashboard:view-token`. no dashboard session is accepted here, no
// session cookie is set, and the refresh token / bridge token are
// never accepted as a view token. returns { ok: true, data } exactly
// like data.js. 401 otherwise, 503 when kv is not configured, 404
// when no data has been ingested yet.

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.kvConfigured()) return lib.sendError(res, 503, 'kv not configured');
  let stored;
  try {
    stored = await lib.kv('GET', lib.DASHBOARD_VIEW_TOKEN_KEY);
  } catch (e) {
    return lib.sendError(res, e.status || 502, 'kv unavailable');
  }
  if (!stored) return lib.sendError(res, 401, 'unauthorized');
  const q = (req.query && req.query.token) || '';
  const auth = req.headers.authorization || '';
  const presented = q || (auth.startsWith('Bearer ') ? auth.slice(7).trim() : '');
  if (!presented || !lib.timingSafeEqual(presented, stored)) {
    return lib.sendError(res, 401, 'unauthorized');
  }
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

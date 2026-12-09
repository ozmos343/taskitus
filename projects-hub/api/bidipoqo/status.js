// GET /api/bidipoqo/status?id=bp-... — authed. returns the result for a
// submitted event, or pending while none has landed yet.
// { ok: true, id, status: "pending"|"ok"|"error", result: <result json|null> }

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireUi(req, res)) return;
  const { id } = lib.queryOf(req);
  if (!lib.validId(id)) {
    return lib.sendError(res, 400, 'invalid id');
  }
  let raw;
  try {
    raw = await lib.kv('GET', lib.outKey(id));
  } catch (e) {
    return lib.sendError(res, e.status || 502, e.message);
  }
  if (!raw) {
    return lib.sendJson(res, 200, { ok: true, id, status: 'pending', result: null });
  }
  let result;
  try {
    result = JSON.parse(raw);
  } catch {
    result = { raw };
  }
  const status = result && result.status === 'error' ? 'error' : 'ok';
  return lib.sendJson(res, 200, { ok: true, id, status, result });
};

// GET /api/bidipoqo/payload?id=bp-... — public. returns the stored payload
// json for a submitted event. no auth: the harness worker downloads this
// without credentials, and the payload is trusted by virtue of living on
// casuconsulto.click (per the wake-trigger spec). no-store.

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return lib.sendError(res, 405, 'method not allowed');
  }
  const { id } = lib.queryOf(req);
  if (!lib.validId(id)) {
    return lib.sendError(res, 400, 'invalid id');
  }
  let raw;
  try {
    raw = await lib.kv('GET', lib.payloadKey(id));
  } catch (e) {
    return lib.sendError(res, e.status || 502, e.message);
  }
  if (!raw) {
    return lib.sendError(res, 404, 'not found');
  }
  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return lib.sendError(res, 502, 'stored payload is not json');
  }
  return lib.sendJson(res, 200, payload);
};

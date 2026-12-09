// POST /api/bidipoqo/result — bridge. push a worker result back for the ui
// to poll. body: { "id": "bp-...", "result": { ... } }.
// SET bidipoqo:out:<id> <json>, EX 3600.
// authed by BIDIPOQO_BRIDGE_TOKEN (Authorization: Bearer <token>).

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireBridge(req, res)) return;
  let body;
  try {
    body = await lib.readJson(req);
  } catch (e) {
    return lib.sendError(res, e.status || 400, 'invalid json');
  }
  if (!lib.validId(body.id)) {
    return lib.sendError(res, 400, 'invalid id');
  }
  if (!body.result || typeof body.result !== 'object') {
    return lib.sendError(res, 400, 'result is required');
  }
  try {
    await lib.kv('SET', lib.outKey(body.id), JSON.stringify(body.result), 'EX', String(lib.EVENT_TTL_SECONDS));
  } catch (e) {
    return lib.sendError(res, e.status || 502, e.message);
  }
  return lib.sendJson(res, 200, { ok: true, id: body.id });
};

// POST /api/bidipoqo/claim — bridge. claim an event so it is not
// handed out twice. body: { "id": "bp-..." }.
// SADD bidipoqo:claimed <id>, SREM bidipoqo:pending <id>.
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
  try {
    await lib.kvPipeline([
      ['SADD', lib.CLAIMED_KEY, body.id],
      ['SREM', lib.PENDING_KEY, body.id],
    ]);
  } catch (e) {
    return lib.sendError(res, e.status || 502, e.message);
  }
  return lib.sendJson(res, 200, { ok: true, id: body.id });
};

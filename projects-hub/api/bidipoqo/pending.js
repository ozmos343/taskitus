// GET /api/bidipoqo/pending — bridge. returns unclaimed signed events.
// authed by BIDIPOQO_BRIDGE_TOKEN (Authorization: Bearer <token>).
// skips ids already in bidipoqo:claimed. { ok: true, events: [...] }

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireBridge(req, res)) return;
  let ids;
  try {
    [ids] = await lib.kvPipeline([['SMEMBERS', lib.PENDING_KEY]]);
  } catch (e) {
    return lib.sendError(res, e.status || 502, e.message);
  }
  ids = Array.isArray(ids) ? ids : [];
  if (ids.length === 0) {
    return lib.sendJson(res, 200, { ok: true, events: [] });
  }
  let claimed;
  let raws;
  try {
    [claimed, ...raws] = await lib.kvPipeline([
      ['SMEMBERS', lib.CLAIMED_KEY],
      ...ids.map((id) => ['GET', lib.eventKey(id)]),
    ]);
  } catch (e) {
    return lib.sendError(res, e.status || 502, e.message);
  }
  const claimedSet = new Set(Array.isArray(claimed) ? claimed : []);
  const events = [];
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    if (claimedSet.has(id)) continue;
    const raw = raws[i];
    if (!raw) continue;
    try {
      events.push(JSON.parse(raw));
    } catch {
      // skip a stored event that is not json
    }
  }
  return lib.sendJson(res, 200, { ok: true, events });
};

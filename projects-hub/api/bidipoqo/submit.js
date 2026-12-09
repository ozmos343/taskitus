// POST /api/bidipoqo/submit — authed. sign a freeform wake-trigger event.
// body: { "text": "..." } — max 2000 chars, control chars stripped.
// the job type is hardcoded "freeform" here; it is never taken from the client.
// stores the payload in kv, signs the event with the publisher ed25519 key,
// stores the signed event in kv and queues the id in bidipoqo:pending.
// returns 200 { ok: true, id }.

const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireUi(req, res)) return;
  let body;
  try {
    body = await lib.readJson(req);
  } catch (e) {
    return lib.sendError(res, e.status || 400, 'invalid json');
  }
  const text = lib.cleanText(body.text);
  if (text === null) {
    return lib.sendError(res, 400, 'text is required, max 2000 chars');
  }

  const now = new Date();
  const id = lib.newEventId(now);
  const timestamp = lib.isoUtc(now);
  const expiresAt = lib.isoUtc(new Date(now.getTime() + lib.EVENT_TTL_SECONDS * 1000));
  const payloadUrl = `https://casuconsulto.click/api/bidipoqo/payload?id=${id}`;
  const manifest = {
    inputs: [payloadUrl],
    outputs: [`~/hooks/spool/out/${id}.json`],
  };
  const fields = {
    id,
    type: 'freeform',
    timestamp,
    expires_at: expiresAt,
    manifest,
    payload_url: payloadUrl,
  };
  let signature;
  try {
    signature = lib.signEvent(fields);
  } catch (e) {
    return lib.sendError(res, e.status || 500, e.message);
  }
  const event = { ...fields, signature };
  const payload = { message: text };

  try {
    await lib.kvPipeline([
      ['SET', lib.payloadKey(id), JSON.stringify(payload), 'EX', String(lib.EVENT_TTL_SECONDS)],
      ['SET', lib.eventKey(id), JSON.stringify(event), 'EX', String(lib.EVENT_TTL_SECONDS)],
      ['SADD', lib.PENDING_KEY, id],
    ]);
  } catch (e) {
    return lib.sendError(res, e.status || 502, e.message);
  }
  return lib.sendJson(res, 200, { ok: true, id });
};

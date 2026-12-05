// api/_lib.js — shared helpers for the kinesys api.
// zero dependencies: kv goes through the upstash rest api with global
// fetch, so there is no persistent tcp socket anywhere in serverless
// (same pattern as the bouncer api on projects-hub).
//
// env:
//   KV_REST_API_URL / UPSTASH_REDIS_REST_URL
//   KV_REST_API_TOKEN / UPSTASH_REDIS_REST_TOKEN
//
// keys (all under the kinesys: prefix, so this store can share an
// upstash database with other projects without collisions):
//   kinesys:strategy:<id>   — json row {id, name, spec, created_at, updated_at}
//   kinesys:strategies:order — zset id -> updated_at ms (list order)
//   kinesys:strategy:next    — counter for new ids
//   kinesys:playbook:<id>, kinesys:playbooks:order, kinesys:playbook:next
//   (playbook rows also carry song_id)

const MAX_BODY_BYTES = 256 * 1024;

function kvConfig() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  return { url, token };
}

function kvConfigured() {
  const { url, token } = kvConfig();
  return Boolean(url && token);
}

// run one or more redis commands via the rest pipeline endpoint.
// commands: array of arrays, e.g. [['GET','kinesys:strategy:1'],['ZREVRANGE','kinesys:strategies:order','0','99']]
// returns the array of `result` values, in order.
async function kvPipeline(commands) {
  const { url, token } = kvConfig();
  if (!url || !token) throw Object.assign(new Error('kv not configured'), { status: 503 });
  const res = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
  });
  if (!res.ok) throw Object.assign(new Error(`kv pipeline failed: ${res.status}`), { status: 502 });
  const data = await res.json();
  if (data.error) throw Object.assign(new Error(`kv error: ${data.error}`), { status: 502 });
  return (Array.isArray(data) ? data : [data]).map((r) => (r && 'result' in r ? r.result : r));
}

async function kv(...command) {
  const [result] = await kvPipeline([command]);
  return result;
}

function sendJson(res, status, obj) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(obj);
}

function sendError(res, status, message) {
  sendJson(res, status, { ok: false, error: message });
}

// read a json body. vercel pre-parses req.body for application/json, but
// fall back to reading the stream so the handler also works under
// `vercel dev` and plain node.
async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') return req.body ? JSON.parse(req.body) : {};
    if (typeof req.body === 'object') return req.body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw Object.assign(new Error('body too large'), { status: 413 });
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  return JSON.parse(raw);
}

module.exports = { kv, kvPipeline, kvConfigured, sendJson, sendError, readJson };

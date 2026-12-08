// GET /api/iop/state — returns the shared slide number for the iop open mic deck.
// POST /api/iop/state {slide: N} — sets it. no auth, no login, no token.
// shared state via the hub's existing vercel kv (upstash rest), same zero-
// dependency pattern as api/bouncer/_lib.js: global fetch, no npm install.
const KEY = 'iop:slide';
const TOTAL = 26;

function kvConfig() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  return { url, token };
}

function sendJson(res, status, obj) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(obj);
}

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

async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') return req.body ? JSON.parse(req.body) : {};
    if (typeof req.body === 'object') return req.body;
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function clamp(n) {
  n = parseInt(n, 10);
  if (!Number.isFinite(n)) return 1;
  return Math.min(TOTAL, Math.max(1, n));
}

module.exports = async (req, res) => {
  if (!kvConfig().url || !kvConfig().token) return sendJson(res, 503, { ok: false, error: 'kv not configured' });
  try {
    if (req.method === 'GET') {
      const [raw] = await kvPipeline([['GET', KEY]]);
      return sendJson(res, 200, { ok: true, slide: clamp(raw), total: TOTAL });
    }
    if (req.method === 'POST') {
      const body = await readJson(req);
      const slide = clamp(body.slide);
      await kvPipeline([['SET', KEY, String(slide)]]);
      return sendJson(res, 200, { ok: true, slide, total: TOTAL });
    }
    res.setHeader('Allow', 'GET, POST');
    return sendJson(res, 405, { ok: false, error: 'method not allowed' });
  } catch (e) {
    return sendJson(res, e.status || 502, { ok: false, error: 'kv unavailable' });
  }
};

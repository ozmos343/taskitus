// api/bidipoqo/_lib.js — shared helpers for the bidipoqo poc api.
// adapted from api/bouncer/_lib.js (same kv + session-cookie pattern,
// renamed env vars / cookie name). zero dependencies: kv goes through
// the upstash rest api with global fetch, so there is no persistent tcp
// socket anywhere in serverless, and no npm install step.
//
// env:
//   KV_REST_API_URL / UPSTASH_REDIS_REST_URL
//   KV_REST_API_TOKEN / UPSTASH_REDIS_REST_TOKEN
//   BIDIPOQO_UI_PASSCODE_HASH — sha256 hex of the ui passcode (preferred)
//   BIDIPOQO_UI_PASSCODE      — ui passcode (plaintext, fallback)
//   BIDIPOQO_UI_SECRET        — hmac secret for session cookies (falls back
//                               to the passcode hash, then the passcode)
//   BIDIPOQO_PUBLISHER_PRIVATE_KEY_B64 — base64 of the ed25519 publisher
//                               private key PEM, used to sign events
//   BIDIPOQO_BRIDGE_TOKEN     — bearer token for the vm bridge endpoints

const crypto = require('crypto');

const MAX_TEXT = 2000;            // chars per submitted text
const MAX_BODY_BYTES = 256 * 1024;
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24h
const EVENT_TTL_SECONDS = 3600;   // 1h, matches the signed expires_at
const SESSION_COOKIE_NAME = 'bidipoqo_session';
const SESSION_COOKIE_PATH = '/api/bidipoqo';

const ID_RE = /^bp-\d{8}-\d{6}-[0-9a-f]{6}$/;

// ---------------------------------------------------------------- kv ---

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
// commands: array of arrays, e.g. [['SADD','bidipoqo:pending','bp-...'],['GET','bidipoqo:out:bp-...']]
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

// ---------------------------------------------------------------- http ---

function sendJson(res, status, obj) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(obj);
}

function sendError(res, status, message) {
  sendJson(res, status, { ok: false, error: message });
}

// read a json body. vercel pre-parses req.body for application/json, but
// fall back to reading the stream so the handlers also work under `vercel dev`
// and plain node.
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

function queryOf(req) {
  if (req.query && typeof req.query === 'object') return req.query;
  const host = req.headers.host || 'localhost';
  return Object.fromEntries(new URL(req.url || '/', `http://${host}`).searchParams);
}

// ------------------------------------------------------------- auth ---

function timingSafeEqual(a, b) {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function parseCookies(req) {
  const out = {};
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function sessionSecret() {
  return (
    process.env.BIDIPOQO_UI_SECRET ||
    process.env.BIDIPOQO_UI_PASSCODE_HASH ||
    process.env.BIDIPOQO_UI_PASSCODE ||
    ''
  );
}

function signSession(exp) {
  const payload = Buffer.from(JSON.stringify({ v: 1, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', sessionSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySession(token) {
  if (!token || !sessionSecret()) return false;
  const [payload, sig] = String(token).split('.');
  if (!payload || !sig) return false;
  const want = crypto.createHmac('sha256', sessionSecret()).update(payload).digest('base64url');
  if (!timingSafeEqual(sig, want)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.v === 1 && typeof data.exp === 'number' && data.exp > Date.now();
  } catch {
    return false;
  }
}

function sessionCookie(token, req) {
  const secure = isHttps(req) ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=${SESSION_COOKIE_PATH}; Max-Age=${SESSION_TTL_MS / 1000}${secure}`;
}

function clearSessionCookie(req) {
  const secure = isHttps(req) ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=${SESSION_COOKIE_PATH}; Max-Age=0${secure}`;
}

function isHttps(req) {
  const proto = req.headers['x-forwarded-proto'] || '';
  const host = req.headers.host || '';
  return proto === 'https' || (!host.startsWith('localhost') && !host.startsWith('127.'));
}

// the ui session: cookie first, bearer session token as a fallback.
function authedUi(req) {
  const cookies = parseCookies(req);
  if (verifySession(cookies[SESSION_COOKIE_NAME])) return true;
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ') && verifySession(auth.slice(7).trim())) return true;
  return false;
}

function requireUi(req, res) {
  if (authedUi(req)) return true;
  sendError(res, 401, 'unauthorized');
  return false;
}

// bridge endpoints: bearer token, timing-safe compare.
function authedBridge(req) {
  const token = process.env.BIDIPOQO_BRIDGE_TOKEN || '';
  if (!token) return false;
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return false;
  return timingSafeEqual(auth.slice(7).trim(), token);
}

function requireBridge(req, res) {
  if (authedBridge(req)) return true;
  sendError(res, 401, 'unauthorized');
  return false;
}

function passcodeMatches(passcode) {
  if (typeof passcode !== 'string' || !passcode) return false;
  const hash = process.env.BIDIPOQO_UI_PASSCODE_HASH;
  if (hash) {
    const digest = crypto.createHash('sha256').update(passcode).digest('hex');
    return timingSafeEqual(digest, hash.toLowerCase());
  }
  const plain = process.env.BIDIPOQO_UI_PASSCODE || '';
  if (!plain) return false;
  return timingSafeEqual(passcode, plain);
}

// ------------------------------------------------------- validation ---

function validId(id) {
  return typeof id === 'string' && ID_RE.test(id);
}

function cleanText(text) {
  if (typeof text !== 'string') return null;
  const t = text.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim();
  if (!t || t.length > MAX_TEXT) return null;
  return t;
}

function newEventId(now) {
  const d = now || new Date();
  const pad = (n, w) => String(n).padStart(w, '0');
  const stamp = `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1, 2)}${pad(d.getUTCDate(), 2)}-${pad(d.getUTCHours(), 2)}${pad(d.getUTCMinutes(), 2)}${pad(d.getUTCSeconds(), 2)}`;
  return `bp-${stamp}-${crypto.randomBytes(3).toString('hex')}`;
}

function isoUtc(date) {
  return date.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

// ------------------------------------------------- canonical + sign ---

// canonical json: json.dumps(obj, sort_keys=true, separators=(',', ':')),
// utf-8 bytes, no trailing newline. recursive sort-keys so nested objects
// (the manifest) canonicalize the same way python does.
function canonicalJson(obj) {
  if (obj === null || typeof obj !== 'object') return JSON.stringify(obj);
  if (Array.isArray(obj)) return `[${obj.map(canonicalJson).join(',')}]`;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(',')}}`;
}

function publisherPrivateKey() {
  const b64 = process.env.BIDIPOQO_PUBLISHER_PRIVATE_KEY_B64 || '';
  if (!b64) throw Object.assign(new Error('publisher key not configured'), { status: 503 });
  const pem = Buffer.from(b64, 'base64').toString('utf8');
  return crypto.createPrivateKey(pem);
}

// ed25519 sign over the canonical json of the event fields (no signature
// field included). returns base64, matching the harness's
// openssl pkeyutl -verify -rawin expectation.
function signEvent(eventFields) {
  const data = Buffer.from(canonicalJson(eventFields), 'utf8');
  const key = publisherPrivateKey();
  return crypto.sign(null, data, key).toString('base64');
}

// kv key helpers
function payloadKey(id) { return `bidipoqo:payload:${id}`; }
function eventKey(id) { return `bidipoqo:in:${id}`; }
function outKey(id) { return `bidipoqo:out:${id}`; }
const PENDING_KEY = 'bidipoqo:pending';
const CLAIMED_KEY = 'bidipoqo:claimed';

module.exports = {
  MAX_TEXT, SESSION_TTL_MS, EVENT_TTL_SECONDS,
  kv, kvPipeline, kvConfigured,
  sendJson, sendError, readJson, queryOf,
  timingSafeEqual, parseCookies, signSession, verifySession,
  sessionCookie, clearSessionCookie, isHttps,
  authedUi, requireUi, authedBridge, requireBridge, passcodeMatches,
  validId, cleanText, newEventId, isoUtc,
  canonicalJson, signEvent, publisherPrivateKey,
  payloadKey, eventKey, outKey, PENDING_KEY, CLAIMED_KEY,
};

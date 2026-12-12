// api/dashboard/_cadpems-live.js — live CADS/PEMS for the data routes.
//
// Dec 11, 2026 (oz): "cadpems should be live and computed rather
// than pretendered yes." Same pattern as _tasks-live.js: both data
// routes (authed _data.js, public _view-data.js) fetch entries live
// from the cads api at request time and compute the cadpems section
// (entries, measures, range, missed days, per-dimension latest,
// still-open problems ride inside entries) server-side per request.
// The KV snapshot's cadpems becomes fallback only — served marked
// stale (data.cadpemsLive.live=false, X-Dashboard-Cadpems:
// snapshot-stale), never silently as if live. The morning cron /
// dashboard_sync snapshot is no longer the cadpems source; it only
// refreshes the fallback copy (and the space surface, which cannot
// fetch server-side).
//
// Why: a problem closed at 18:24 (TextNow->Mint port) still showed
// open on the dashboard until the next snapshot refresh. Live fetch
// makes closes, new check-ins, and the ⏭️ skip series show at once.
//
// The cads api reads are public (oz's numbers are public by his own
// call; writes are bearer-gated upstream), so no token is needed or
// carried here. _view-data.js still runs its allowlist scrub over
// the merged payload. Entries are normalized to the snapshot shape
// the shell renderer already speaks: CADS (with Skip, null before
// Dec 11, 2026) plus legacy CAD {Cravings, Anxiety, Depression},
// PEMS always an object, everything else (process, note, problems,
// *_context keys) passed through verbatim.

const CADS_API_URL = 'https://api.casuconsulto.click/cads/entries.json';
const FETCH_TIMEOUT_MS = 4000;
const DIMENSIONS = ['Cravings', 'Anxiety', 'Depression', 'Skip'];

function isScore(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

// one api entry -> snapshot-shaped entry (renderer contract).
function shapeEntry(e) {
  const cads = (e && e.CADS) || {};
  const out = { ...e };
  out.CADS = {
    Cravings: isScore(cads.Cravings) ? cads.Cravings : null,
    Anxiety: isScore(cads.Anxiety) ? cads.Anxiety : null,
    Depression: isScore(cads.Depression) ? cads.Depression : null,
    // null before skip existed (Dec 11, 2026) — a gap, never a zero.
    Skip: isScore(cads.Skip) ? cads.Skip : null,
  };
  out.CAD = {
    Cravings: out.CADS.Cravings,
    Anxiety: out.CADS.Anxiety,
    Depression: out.CADS.Depression,
  };
  if (!out.PEMS || typeof out.PEMS !== 'object') out.PEMS = {};
  return out;
}

// YYYY-MM-DD -> next day's YYYY-MM-DD (utc math, dates are plain).
function nextDay(d) {
  const t = new Date(d + 'T00:00:00Z');
  t.setUTCDate(t.getUTCDate() + 1);
  return t.toISOString().slice(0, 10);
}

// api payload {entries, measures} -> computed cadpems section.
function shapeCadpems(payload) {
  const entries = (Array.isArray(payload && payload.entries)
    ? payload.entries : [])
    .filter((e) => e && typeof e.date === 'string')
    .map(shapeEntry)
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const measures = (payload && payload.measures) || {};
  if (!entries.length) {
    return { entries, measures, range: null, missed: [], latest: {},
      source: 'cads-api-live' };
  }
  const start = entries[0].date;
  const end = entries[entries.length - 1].date;
  const have = new Set(entries.map((e) => e.date));
  const missed = [];
  for (let d = start; d <= end; d = nextDay(d)) {
    if (!have.has(d)) missed.push(d);
  }
  // per-dimension latest: a partial entry (e.g. ⏭️-only) updates
  // only its own dimension, same as the api's /latest.json.
  const latest = {};
  for (const dim of DIMENSIONS) {
    let found = null;
    for (let i = entries.length - 1; i >= 0; i--) {
      if (isScore(entries[i].CADS[dim])) { found = entries[i]; break; }
    }
    latest[dim] = found
      ? { value: found.CADS[dim],
          timestamp: found.timestamp || null, date: found.date }
      : { value: null, timestamp: null, date: null };
  }
  return {
    entries,
    measures,
    range: { start, end },
    missed,
    latest,
    source: 'cads-api-live',
  };
}

async function fetchLiveCadpems(opts = {}) {
  const fetchImpl = opts.fetchImpl || fetch;
  const url = opts.url || CADS_API_URL;
  const timeoutMs = opts.timeoutMs ?? FETCH_TIMEOUT_MS;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  let res;
  try {
    res = await fetchImpl(url, {
      // the api sends s-maxage=300; live means live — ask caches
      // to revalidate rather than serving a 5-minute-old section.
      headers: { 'Cache-Control': 'no-cache' },
      signal: ctrl.signal,
    });
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) throw new Error(`cads api ${res.status}`);
  const body = await res.json();
  if (!body || !Array.isArray(body.entries)) {
    throw new Error('cads api bad payload');
  }
  return shapeCadpems(body);
}

// snapshot data -> data with live cadpems merged over it.
// never throws: on upstream failure the snapshot section is
// returned marked stale. returns { data, live }.
async function withLiveCadpems(data, opts = {}) {
  try {
    const cadpems = await fetchLiveCadpems(opts);
    return {
      live: true,
      data: {
        ...data,
        cadpems,
        cadpemsLive: { live: true, fetchedAt: new Date().toISOString() },
      },
    };
  } catch (e) {
    console.error('cadpems-live: falling back to snapshot:', e.message);
    return {
      live: false,
      data: {
        ...data,
        cadpemsLive: {
          live: false,
          stale: true,
          reason: 'cads api unreachable',
        },
      },
    };
  }
}

module.exports = {
  CADS_API_URL, DIMENSIONS, shapeEntry, shapeCadpems,
  fetchLiveCadpems, withLiveCadpems,
};

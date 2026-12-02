// api/queue.js — live queue snapshot from google drive, in the exact shape
// the agentic-queue card consumes (SNAP: { fetchedAt, queueFolderId,
// archiveFolderId, innovatorFolderId, innovatorFetchedAt, items, innovator }).
//
// GET /api/queue
//   live:  reads the queue + archive + innovator folders from drive (service
//          account, read-only), reads every .md file's full content, stores
//          the fresh snapshot in blob, returns { live: true, changed, ...SNAP }
//   down:  returns the blob-stored snapshot with { live: false } so the page
//          can show cached data instead of failing.
//   cold:  no live data and no cached snapshot yet -> live:false, empty lists.
//
// the page (a port of the agentic-queue artifact) fetches this first and
// falls back to its built-in assets/queue-snapshot.json when the call fails.
//
// env: GOOGLE_SERVICE_ACCOUNT_JSON (the service account key json, whole file as one value)
//      BLOB_READ_WRITE_TOKEN (auto-provisioned when a blob store is connected to the project)
const { put, head } = require('@vercel/blob');
const { createSign } = require('crypto');

const QUEUE_FOLDER = '16c0Hz-0j1k8ZdS3aQvj2fsn5JUzUBZzH';
const ARCHIVE_FOLDER = '1LnWIitZTs8E3DfdpXzcQMlkCi02ruZm7';
const INNOVATOR_FOLDER = '1e6MLAlXUF_WPG6qTtXXPGN78UWvG4TEI';
const SNAPSHOT_PATH = 'queue/snapshot.json';
// index/README are folder furniture, not queue items — the card's snapshot
// excludes them. pending-approvals.md and the discourse- files ARE items
// (the snapshot counts them), so they stay.
const ITEM_SKIP = new Set(['README.md', 'index.md']);

let tokenCache = null; // { token, expMs }

function b64url(input) {
  return Buffer.from(input).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getAccessToken() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error('no service account configured');
  if (tokenCache && tokenCache.expMs > Date.now() + 60000) return tokenCache.token;
  const sa = JSON.parse(raw);
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/drive.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  }));
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${claim}`);
  const sig = b64url(signer.sign(sa.private_key));
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${header}.${claim}.${sig}`,
  });
  if (!res.ok) throw new Error('token exchange failed: ' + res.status);
  const data = await res.json();
  tokenCache = { token: data.access_token, expMs: Date.now() + (data.expires_in - 60) * 1000 };
  return tokenCache.token;
}

async function driveList(token, folderId) {
  const q = encodeURIComponent(`'${folderId}' in parents and trashed=false`);
  const files = [];
  let pageToken = '';
  do {
    const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,mimeType,modifiedTime,webViewLink),nextPageToken&pageSize=100&orderBy=modifiedTime%20desc${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error('drive list failed: ' + res.status);
    const data = await res.json();
    files.push(...(data.files || []));
    pageToken = data.nextPageToken || '';
  } while (pageToken);
  return files;
}

async function driveRead(token, f) {
  const url = f.mimeType === 'application/vnd.google-apps.document'
    ? `https://www.googleapis.com/drive/v3/files/${f.id}/export?mimeType=text/plain`
    : `https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error('drive read failed: ' + f.name + ' (HTTP ' + res.status + ')');
  return await res.text();
}

function stamp(d) {
  // same human format the card's snapshot uses: "2026-11-23 22:15 CST"
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(d);
  const g = (t) => p.find((x) => x.type === t).value;
  return `${g('year')}-${g('month')}-${g('day')} ${g('hour')}:${g('minute')} CST`;
}

function diffSnapshots(prev, next) {
  if (!prev || !prev.items) return next.items.map((i) => i.name);
  const prevMap = new Map(prev.items.map((i) => [i.id, i.modified]));
  const changed = [];
  for (const item of next.items) {
    if (!prevMap.has(item.id) || prevMap.get(item.id) !== item.modified) changed.push(item.name);
  }
  for (const item of prev.items) {
    if (!next.items.find((i) => i.id === item.id)) changed.push(item.name + ' (removed)');
  }
  return changed;
}

async function readCached() {
  try {
    const h = await head(SNAPSHOT_PATH);
    const r = await fetch(h.url);
    if (r.ok) return await r.json();
  } catch (e) { /* no cache yet */ }
  return null;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const cached = await readCached();

  try {
    const token = await getAccessToken();
    const [queueFiles, archivedFiles, innovFiles] = await Promise.all([
      driveList(token, QUEUE_FOLDER),
      driveList(token, ARCHIVE_FOLDER),
      driveList(token, INNOVATOR_FOLDER),
    ]);

    // every .md file, full content, read in parallel. pending-approvals.md and
    // the discourse- files are queue items too — the card's snapshot counts
    // them (82 items = 5 active + 77 archived), so nothing is filtered here.
    // a failed read is kept as an item with readError set, so the page can
    // show the failure instead of an item with an empty body.
    const readAll = (files, folder, skip) => Promise.all(
      files.filter((f) => /\.md$/i.test(f.name) && !(skip && skip.has(f.name))).map(async (f) => {
        let content = '', readError = null;
        try { content = await driveRead(token, f); }
        catch (e) { readError = e.message; }
        return {
          id: f.id, name: f.name, folder,
          modified: f.modifiedTime, link: f.webViewLink || '',
          content,
          ...(readError ? { readError } : {}),
        };
      }),
    );
    const [active, archived, innovator] = await Promise.all([
      readAll(queueFiles, 'active', ITEM_SKIP),
      readAll(archivedFiles, 'archive', ITEM_SKIP),
      readAll(innovFiles, 'innovator', null),
    ]);

    const now = stamp(new Date());
    const snapshot = {
      fetchedAt: now,
      queueFolderId: QUEUE_FOLDER,
      archiveFolderId: ARCHIVE_FOLDER,
      innovatorFolderId: INNOVATOR_FOLDER,
      innovatorFetchedAt: now,
      items: [...active, ...archived].sort((a, b) => (b.modified || '').localeCompare(a.modified || '')),
      innovator,
    };
    const changed = diffSnapshots(cached, snapshot);
    try {
      await put(SNAPSHOT_PATH, JSON.stringify(snapshot), {
        access: 'public', addRandomSuffix: false, contentType: 'application/json',
      });
    } catch (e) { /* cache write is best-effort; the live answer still goes out */ }
    return res.status(200).json({ live: true, changed, ...snapshot });
  } catch (e) {
    if (cached) return res.status(200).json({ live: false, changed: [], ...cached });
    return res.status(200).json({
      live: false, changed: [], fetchedAt: null,
      queueFolderId: QUEUE_FOLDER, archiveFolderId: ARCHIVE_FOLDER,
      innovatorFolderId: INNOVATOR_FOLDER, innovatorFetchedAt: null,
      items: [], innovator: [],
      error: 'no live data and no cached snapshot yet',
    });
  }
};

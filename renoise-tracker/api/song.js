// Per-song OpenGraph cards (oz, Dec 11 2026 ~20:12 CST).
//
// A shared /player/carter-dead-feelings link unfurled as the
// generic "trackist player" card. This Vercel function serves
// the app html (player.html / index.html) with the song's
// title+artist and available metadata injected into <title>,
// og:*, twitter:* and meta description, so unfurls name the
// song. Rewrites in vercel.json route /player/:id, /:id and
// /tracker/:id here with ?mode=&id=; short, slug and semantic
// aliases all resolve, og:url is always the canonical short.
//
// Deploy staging: project rootDirectory is dist, so this file
// must land at dist/api/song.js with dist/api/song-data.json
// beside it (copy the whole api/ dir into dist/). Template
// html is read from ../player.html | ../index.html when the
// filesystem has it, else fetched from the deployment origin
// (static files, no recursion: /player.html and /index.html
// are not rewritten to this function).
//
// Unknown / reserved (p-, proj-) ids serve the generic
// template untouched; the app itself shows the not-found
// notice. Lowercase display typography throughout (oz rule,
// Dec 11); song data elsewhere keeps its casing.
'use strict';
const fs = require('fs');
const path = require('path');
const DATA = require('./song-data.json');

const ORIGIN = 'https://trackist.casuconsulto.click';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
const lower = (s) => String(s || '').trim().toLowerCase();

function songTitle(song, mode) {
  const name = lower(song.title) || 'untitled';
  const artist = lower(song.artist);
  const where = mode === 'player' ? 'trackist player' : 'trackist editor';
  return artist ? `${name} — ${artist} · ${where}` : `${name} · ${where}`;
}

function songDescription(song, mode) {
  const bits = [];
  if (song.format) bits.push(`${lower(song.format)} module`);
  if (song.channels) bits.push(`${song.channels} channels`);
  if (song.patterns) bits.push(`${song.patterns} patterns`);
  if (song.instruments) bits.push(`${song.instruments} instruments`);
  if (song.size) bits.push(`${Math.max(1, Math.round(song.size / 1024))} kb`);
  if (song.game) bits.push(`from ${lower(song.game)}`);
  let desc = bits.join(' · ');
  const verb = mode === 'player'
    ? 'listen in trackist player, multitrack exposed'
    : 'open in the trackist editor';
  desc = desc ? `${desc} — ${verb}.` : `${verb}.`;
  if (song.message) desc += ` “${lower(song.message)}”`;
  return desc.length > 300 ? desc.slice(0, 297).trimEnd() + '…' : desc;
}

function injectMeta(html, song, semanticId, mode) {
  const short = DATA.shortById[semanticId];
  const title = songTitle(song, mode);
  const desc = songDescription(song, mode);
  const url = mode === 'player' ? `${ORIGIN}/player/${short}` : `${ORIGIN}/${short}`;
  const image = mode === 'player'
    ? `${ORIGIN}/assets/og-image-player.png`
    : `${ORIGIN}/assets/og-image.png`;
  const set = (re, value) => { html = html.replace(re, value); };
  set(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  set(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  set(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(url)}$2`);
  set(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  set(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  set(/(<meta property="og:image" content=")[^"]*(")/, `$1${esc(image)}$2`);
  set(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  set(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
  set(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${esc(image)}$2`);
  return html;
}

async function template(mode, req) {
  const file = mode === 'player' ? 'player.html' : 'index.html';
  try {
    return fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  } catch (_) { /* not bundled: fetch the static file */ }
  const host = (req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || 'trackist.casuconsulto.click';
  const proto = (req.headers && req.headers['x-forwarded-proto']) || 'https';
  const res = await fetch(`${proto}://${host}/${file}`);
  if (!res.ok) throw new Error(`template fetch ${res.status}`);
  return res.text();
}

async function handler(req, res) {
  const url = new URL(req.url, ORIGIN);
  const mode = url.searchParams.get('mode') === 'player' ? 'player' : 'editor';
  const rawId = url.searchParams.get('id') || '';
  const semanticId = DATA.aliases[rawId] || null;
  const song = semanticId ? DATA.songs[semanticId] : null;
  let html = await template(mode, req);
  if (song) html = injectMeta(html, song, semanticId, mode);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.end(html);
}

module.exports = handler;
module.exports._test = { songTitle, songDescription, injectMeta, DATA };

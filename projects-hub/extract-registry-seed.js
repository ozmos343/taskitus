#!/usr/bin/env node
/**
 * Extract the hub registry seed from projects-hub/index.html.
 *
 * The hub page currently carries its content twice: the HUB_DATA store
 * in the inline script and the pre-rendered HTML. The programmatic hub
 * (see PROGRAMMATIC.md) replaces both with a registry + renderer.
 * This script lifts HUB_DATA verbatim into registry-seed.json so the
 * registry can be seeded from truth, whatever home it lands in
 * (shared database or json-in-repo — oz's call, still open).
 *
 * Run: node extract-registry-seed.js
 * Writes: registry-seed.json next to this script. Prints a validation
 * summary; exits non-zero if the seed looks wrong.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const here = __dirname;
const html = fs.readFileSync(path.join(here, 'index.html'), 'utf8');

const startMarker = 'var HUB_DATA = {';
const start = html.indexOf(startMarker);
if (start < 0) { console.error('HUB_DATA not found'); process.exit(1); }

// Brace-count from the opening {, skipping string literals.
let i = start + startMarker.length - 1; // at the {
let depth = 0, inStr = false, esc = false;
for (; i < html.length; i++) {
  const c = html[i];
  if (inStr) {
    if (esc) esc = false;
    else if (c === '\\') esc = true;
    else if (c === '"') inStr = false;
    continue;
  }
  if (c === '"') inStr = true;
  else if (c === '{') depth++;
  else if (c === '}') { depth--; if (depth === 0) break; }
}
if (depth !== 0) { console.error('unbalanced braces in HUB_DATA'); process.exit(1); }
const literal = html.slice(start + 'var HUB_DATA = '.length, i + 1);

// The literal is data-only (strings, arrays, objects) — evaluate it
// in isolation rather than parsing JS by hand.
const data = Function('"use strict"; return (' + literal + ');')();

const seed = {
  _meta: {
    source: 'projects-hub/index.html HUB_DATA, extracted verbatim',
    extracted: new Date().toISOString().slice(0, 10),
    note: 'seed for the programmatic hub registry; see PROGRAMMATIC.md',
  },
  updated: data.updated,
  stats: data.stats,
  categories: data.categories,
  projects: data.projects,
  now: data.now,
};

// --- validation: the seed must describe the live page ---
const problems = [];
const ids = seed.projects.map(p => p.id);
if (new Set(ids).size !== ids.length) problems.push('duplicate project ids');
const featured = seed.projects.filter(p => p.featured);
if (featured.length !== 1) problems.push(`featured count is ${featured.length}, expected 1`);
const catIds = new Set(seed.categories.map(c => c.id));
for (const p of seed.projects) {
  for (const c of p.categories) if (!catIds.has(c)) problems.push(`${p.id}: unknown category ${c}`);
  if (!p.title || !p.summary) problems.push(`${p.id}: missing title/summary`);
  if (p.repo && !/^https:\/\/github\.com\/ozmos343\//.test(p.repo.url)) problems.push(`${p.id}: repo url off-pattern`);
}
const withRepo = seed.projects.filter(p => p.repo).length;

const out = path.join(here, 'registry-seed.json');
fs.writeFileSync(out, JSON.stringify(seed, null, 2) + '\n');
console.log(`wrote ${out}`);
console.log(`projects: ${seed.projects.length} (${withRepo} with repo links, featured: ${featured[0] && featured[0].id})`);
console.log(`categories: ${seed.categories.map(c => c.id).join(', ')}`);
console.log(`now rows: ${seed.now.length}; stats: ${seed.stats.map(s => s.value).join(', ')}; updated: ${seed.updated}`);
if (problems.length) {
  console.error('PROBLEMS:\n - ' + problems.join('\n - '));
  process.exit(1);
}
console.log('validation: clean');

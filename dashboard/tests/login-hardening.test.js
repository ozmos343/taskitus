// login hardening checks (dec 11, 2026): oz pasted the passcode manually
// and submit appeared to do nothing. pins: server-side trim in
// passcodeMatches, client trim + error-above-form + visible load-failure
// errors in the shell builder and the generated shells.
// run: node --test tests/login-hardening.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const lib = require(path.join(ROOT, 'api/dashboard/_lib.js'));

test('passcodeMatches trims copy-paste whitespace', () => {
  const code = 'synthetic-test-passcode';
  process.env.DASHBOARD_UI_PASSCODE_HASH =
    crypto.createHash('sha256').update(code).digest('hex');
  assert.strictEqual(lib.passcodeMatches(code), true);
  assert.strictEqual(lib.passcodeMatches('  ' + code + '\n'), true);
  assert.strictEqual(lib.passcodeMatches('\t' + code + ' \r\n'), true);
  assert.strictEqual(lib.passcodeMatches(code + 'x'), false);
  assert.strictEqual(lib.passcodeMatches('   \n'), false);
  assert.strictEqual(lib.passcodeMatches(''), false);
  assert.strictEqual(lib.passcodeMatches(undefined), false);
  delete process.env.DASHBOARD_UI_PASSCODE_HASH;
});

test('shell builder carries the login hardening', () => {
  const src = fs.readFileSync(path.join(ROOT, 'build-shell.py'), 'utf8');
  assert.ok(src.includes('.value.trim()'), 'client trim');
  assert.ok(src.includes('.gate-err:not(:empty)'), 'error banner style');
  assert.ok(src.includes('failed to render'), 'visible render failure');
  assert.ok(src.includes("session didn't stick"), 'visible cookie failure');
});

test('generated gated shell: trim, error above form, no silent load', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.ok(html.includes('.value.trim()'), 'client trim in shell');
  assert.ok(html.indexOf('id="gateErr"') < html.indexOf('id="gateForm"'),
    'error element above the form');
  assert.ok(html.includes('wrong passcode'), 'wrong-passcode message');
  assert.ok(html.includes('failed to render'), 'render failure message');
});

test('generated view shell: load failure is visible, never blank', () => {
  const html = fs.readFileSync(path.join(ROOT, 'view.html'), 'utf8');
  assert.ok(html.includes('failed to render'), 'view render failure message');
  assert.ok(!html.includes('id="gate"'), 'view still gate-free');
});

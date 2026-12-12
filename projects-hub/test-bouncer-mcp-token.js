// test-bouncer-mcp-token.js — BOUNCER_MCP_TOKEN acceptance in
// api/bouncer/_lib.js authedUi (casu-mcp /bouncer endpoint, Dec 11
// 2026). run: node test-bouncer-mcp-token.js
const assert = require('assert');
const crypto = require('crypto');

process.env.BOUNCER_MCP_TOKEN = 'test-mcp-token';
process.env.BOUNCER_UI_PASSCODE_HASH =
  crypto.createHash('sha256').update('pw').digest('hex');

const lib = require('./api/bouncer/_lib.js');
const req = (t) => ({ headers: t ? { authorization: 'Bearer ' + t } : {} });

assert.strictEqual(lib.authedUi(req('test-mcp-token')), true,
  'dedicated mcp token accepted');
assert.strictEqual(lib.authedUi(req('wrong-token')), false,
  'wrong token rejected');
assert.strictEqual(lib.authedUi(req(null)), false, 'no auth rejected');
assert.strictEqual(lib.authedUi(req('')), false, 'empty bearer rejected');

// unset env must fail closed, never match an empty presented token
delete process.env.BOUNCER_MCP_TOKEN;
assert.strictEqual(lib.authedUi(req('test-mcp-token')), false,
  'token rejected when env unset');
assert.strictEqual(lib.authedUi(req('')), false,
  'empty bearer rejected when env unset');

console.log('test-bouncer-mcp-token: all pass');

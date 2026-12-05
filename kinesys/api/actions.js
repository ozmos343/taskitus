// POST /api/actions — the kinesys api for the prims playground.
//
// One endpoint, same shape as the space's action client: the client
// POSTs `{action, args}` and reads `{data}` on success, `{error}` on
// failure. The eight actions and their zod request schemas are copied
// from the original space's server/src/actions.ts; the storage behind
// them is Upstash Redis KV (see _lib.js) instead of sqlite.
//
// Rows keep the original shape: a strategy row is {id, name, spec,
// created_at, updated_at} with spec a JSON string (the client does
// JSON.parse(row.spec) on load); a playbook row adds song_id. Lists come
// back most recently updated first.

const { z } = require('zod');
const lib = require('./_lib');

// A spec number is a plain decimal or an exact rational
// { num, den } (the DSL's number model: 1/3 is exact, and the JSON
// carries the rational for the renderer to convert). `as` records
// the display form the value was written in (fraction / percent).
const rationalValue = z.object({
  num: z.number().int().min(-1000000000).max(1000000000),
  den: z.number().int().min(1).max(1000000000),
  as: z.enum(['fraction', 'percent']).optional(),
});

// A bounded spec number: a decimal in range, or a rational whose
// value is in range.
const numValueIn = (min, max) =>
  z.union([
    z.number().min(min).max(max),
    rationalValue.refine(
      (r) => {
        const v = r.num / r.den;
        return Number.isFinite(v) && v >= min && v <= max;
      },
      { message: `rational value must be between ${min} and ${max}` },
    ),
  ]);

const paramValue = z.union([z.string(), z.number(), z.boolean(), rationalValue]);

const easingSchema = z.enum([
  'linear',
  'easeIn',
  'easeOut',
  'easeInOut',
  'backOut',
  'snap',
]);

const targetSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('all') }),
  z.object({ kind: z.literal('word'), index: z.number().int().min(0).max(100000) }),
  z.object({ kind: z.literal('line'), index: z.number().int().min(0).max(100000) }),
  z.object({
    kind: z.literal('lineWord'),
    line: z.number().int().min(0).max(100000),
    word: z.number().int().min(0).max(100000),
  }),
  z.object({
    kind: z.literal('char'),
    word: z.number().int().min(0).max(100000),
    char: z.number().int().min(0).max(10000),
  }),
  z.object({ kind: z.literal('spawn'), directive: z.string().min(1).max(64) }),
  z.object({ kind: z.literal('group'), group: z.string().min(1).max(64) }),
]);

const moveSchema = z.object({
  id: z.string().min(1).max(64),
  prim: z.enum([
    'position',
    'scale',
    'rotation',
    'opacity',
    'color',
    'blur',
    'tracking',
    'kerning',
    'skew',
    'content',
  ]),
  granularity: z.enum(['char', 'word', 'line', 'block']),
  start: numValueIn(0, 7200),
  duration: numValueIn(0.05, 600),
  // How the duration reads against a unit with a real sung timing:
  // "stretch" runs across the unit's sung duration, "fixed" runs the
  // authored seconds from the unit's sung start. Absent = stretch.
  durationMode: z.enum(['fixed', 'stretch']).optional(),
  stagger: numValueIn(0, 1),
  easing: easingSchema,
  enabled: z.boolean(),
  params: z.record(z.string(), paramValue),
  target: targetSchema.optional(),
});

const directiveSchema = z.object({
  id: z.string().min(1).max(64),
  kind: z.literal('spawn'),
  unit: z.enum(['text', 'svg', 'shape']),
  text: z.string().max(200),
  svg: z.string().max(20000),
  shape: z.enum(['circle', 'rect', 'polygon', 'star', 'ring']),
  sides: z.number().int().min(3).max(24),
  x: numValueIn(-100, 200),
  y: numValueIn(-100, 200),
  size: numValueIn(0.1, 4),
  color: z.string().max(32),
  start: numValueIn(0, 7200),
  duration: numValueIn(0.05, 600),
  lifetime: numValueIn(0.1, 7200),
  easing: easingSchema,
  anchorWord: z.number().int().min(-1).max(100000).optional(),
  anchorDx: numValueIn(-2000, 2000).optional(),
  anchorDy: numValueIn(-2000, 2000).optional(),
});

// A condition link's trigger: a property of one addressed unit compared
// against a threshold ("word[3].opacity >= 0.5", "word[3] is visible").
// `visible` uses the is / is-not ops; value is unused there.
const linkConditionSchema = z.object({
  unit: targetSchema,
  attr: z.enum(['opacity', 'x', 'y', 'scale', 'rotation', 'visible']),
  op: z.enum(['==', '!=', '<', '<=', '>', '>=', 'is', 'is-not']),
  value: numValueIn(-1000000, 1000000),
});

const linkSchema = z.object({
  id: z.string().min(1).max(64),
  from: z.string().max(64),
  to: z.string().min(1).max(64),
  offset: numValueIn(-600, 600),
  condition: linkConditionSchema.optional(),
});

const groupSchema = z.object({
  id: z.string().min(1).max(64),
  name: z.string().max(60),
  kind: z.enum(['phrase', 'hook', 'call-response', 'custom']),
  lines: z.array(z.number().int().min(0).max(100000)).max(1000),
});

const specSchema = z.object({
  version: z.literal(2),
  moves: z.array(moveSchema).max(64),
  directives: z.array(directiveSchema).max(32).default([]),
  links: z.array(linkSchema).max(64).default([]),
  groups: z.array(groupSchema).max(32).default([]),
});

const playbookSpecSchema = z.object({
  version: z.literal(1),
  entries: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        strategyName: z.string().max(120),
        startLine: z.number().int().min(0).max(100000),
        endLine: z.number().int().min(0).max(100000),
        startChar: z.number().int().min(0).max(100000).optional(),
        endChar: z.number().int().min(0).max(100000).optional(),
        // Optional per-section scene settings from the section row's
        // expanded panel. Absent = inherit (the global default lines
        // per scene, the strategy's own duration modes, the ordinary
        // line layout, no word cap).
        maxLinesPerScene: z.number().int().min(1).max(12).optional(),
        wordBudget: z.number().int().min(1).max(999).optional(),
        durationModeOverride: z.enum(['stretch', 'fixed']).optional(),
        layout: z.enum(['line', 'center-stack']).optional(),
        start: z.number().min(0).max(7200),
        end: z.number().min(0).max(7200),
        spec: specSchema,
      }),
    )
    .max(500),
});

function formatIssues(error) {
  const issues = error && Array.isArray(error.issues) ? error.issues : [];
  if (issues.length === 0) return 'invalid request';
  return issues
    .map((i) => {
      const path = Array.isArray(i.path) && i.path.length ? i.path.join('.') : '(request)';
      return `${path}: ${i.message}`;
    })
    .join('; ');
}

function notFound(what) {
  return Object.assign(new Error(`no ${what} with that id`), { status: 404 });
}

// ------------------------------------------------------------------ kv ---

async function listRows(kind, limit) {
  const prefix = `kinesys:${kind}`;
  const ids = await lib.kv('ZREVRANGE', `${prefix}s:order`, 0, limit - 1);
  if (!ids || ids.length === 0) return [];
  const raws = await lib.kvPipeline([['MGET', ...ids.map((id) => `${prefix}:${id}`)]]);
  const rows = (raws[0] || []).filter(Boolean).map((r) => JSON.parse(r));
  // ZREVRANGE order is the source of truth; MGET preserves it.
  return rows.map((row) => {
    const out = { id: row.id, name: row.name, spec: row.spec, updated_at: row.updated_at };
    if (kind === 'playbook') out.song_id = row.song_id;
    return out;
  });
}

async function createRow(kind, fields) {
  const prefix = `kinesys:${kind}`;
  const id = await lib.kv('INCR', `${prefix}:next`);
  const now = new Date();
  const row = {
    id,
    ...fields,
    created_at: now.toISOString(),
    updated_at: now.toISOString(),
  };
  await lib.kvPipeline([
    ['SET', `${prefix}:${id}`, JSON.stringify(row)],
    ['ZADD', `${prefix}s:order`, now.getTime(), String(id)],
  ]);
  return { id };
}

async function updateRow(kind, id, fields) {
  const prefix = `kinesys:${kind}`;
  const raw = await lib.kv('GET', `${prefix}:${id}`);
  if (!raw) throw notFound(kind);
  const row = JSON.parse(raw);
  const now = new Date();
  const next = { ...row, ...fields, updated_at: now.toISOString() };
  await lib.kvPipeline([
    ['SET', `${prefix}:${id}`, JSON.stringify(next)],
    ['ZADD', `${prefix}s:order`, now.getTime(), String(id)],
  ]);
  return { ok: true };
}

async function deleteRow(kind, id) {
  const prefix = `kinesys:${kind}`;
  await lib.kvPipeline([
    ['DEL', `${prefix}:${id}`],
    ['ZREM', `${prefix}s:order`, String(id)],
  ]);
  return { ok: true };
}

// -------------------------------------------------------------- actions ---

const ACTIONS = {
  listStrategies: {
    request: z.object({ limit: z.number().int().positive().max(200).default(100) }),
    handler: async (args) => ({ strategies: await listRows('strategy', args.limit) }),
  },
  createStrategy: {
    request: z.object({ name: z.string().trim().min(1).max(80), spec: specSchema }),
    handler: async (args) =>
      createRow('strategy', { name: args.name, spec: JSON.stringify(args.spec) }),
  },
  updateStrategy: {
    request: z.object({
      id: z.number().int().positive(),
      name: z.string().trim().min(1).max(80),
      spec: specSchema,
    }),
    handler: async (args) =>
      updateRow('strategy', args.id, { name: args.name, spec: JSON.stringify(args.spec) }),
  },
  deleteStrategy: {
    request: z.object({ id: z.number().int().positive() }),
    handler: async (args) => deleteRow('strategy', args.id),
  },
  listPlaybooks: {
    request: z.object({ limit: z.number().int().positive().max(200).default(100) }),
    handler: async (args) => ({ playbooks: await listRows('playbook', args.limit) }),
  },
  createPlaybook: {
    request: z.object({
      name: z.string().trim().min(1).max(80),
      songId: z.string().min(1).max(64),
      spec: playbookSpecSchema,
    }),
    handler: async (args) =>
      createRow('playbook', {
        name: args.name,
        song_id: args.songId,
        spec: JSON.stringify(args.spec),
      }),
  },
  updatePlaybook: {
    request: z.object({
      id: z.number().int().positive(),
      name: z.string().trim().min(1).max(80),
      songId: z.string().min(1).max(64),
      spec: playbookSpecSchema,
    }),
    handler: async (args) =>
      updateRow('playbook', args.id, {
        name: args.name,
        song_id: args.songId,
        spec: JSON.stringify(args.spec),
      }),
  },
  deletePlaybook: {
    request: z.object({ id: z.number().int().positive() }),
    handler: async (args) => deleteRow('playbook', args.id),
  },
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.kvConfigured()) return lib.sendError(res, 503, 'kv not configured');
  let body;
  try {
    body = await lib.readJson(req);
  } catch (e) {
    return lib.sendError(res, e.status || 400, e.message || 'invalid json');
  }
  const action = body && typeof body === 'object' ? body.action : undefined;
  const def = typeof action === 'string' ? ACTIONS[action] : undefined;
  if (!def) return lib.sendError(res, 404, `unknown action: ${String(action)}`);
  const parsed = def.request.safeParse(body.args ?? {});
  if (!parsed.success) return lib.sendError(res, 400, formatIssues(parsed.error));
  try {
    const data = await def.handler(parsed.data);
    return lib.sendJson(res, 200, { data });
  } catch (e) {
    return lib.sendError(res, e.status || 500, e.message || 'internal error');
  }
};

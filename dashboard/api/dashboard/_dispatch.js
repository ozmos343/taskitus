// POST /api/dashboard/dispatch — ui -> tasks api dispatch proxy.
// consolidated dec 11, 2026: underscore module dispatched by router.js;
// the public url is unchanged (vercel.json rewrite).
// body: { "task_id": "<id>", "instruction": "<oz's text>" }
// session cookie (or bearer session) required via requireUi. calls
// POST https://api.casuconsulto.click/tasks/<id>/dispatch with
// Authorization: Bearer <TASKS_BRIDGE_TOKEN> (env, Config-type) and
// returns the tasks api response verbatim. 401 without a dashboard
// session, 400 on a bad task_id / instruction, 503 when the bridge
// token is not configured, 502 when the tasks api is unreachable.

const lib = require('./_lib');

const TASKS_API_BASE = 'https://api.casuconsulto.click';
const TASK_ID_RE = /^[a-z0-9][a-z0-9\-_]*$/;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireUi(req, res)) return;
  const bridge = process.env.TASKS_BRIDGE_TOKEN || '';
  if (!bridge) return lib.sendError(res, 503, 'dispatch not configured');

  let body;
  try {
    body = await lib.readJson(req);
  } catch (e) {
    return lib.sendError(res, e.status || 400, 'invalid json');
  }
  const taskId = body && body.task_id;
  if (typeof taskId !== 'string' || !TASK_ID_RE.test(taskId)) {
    return lib.sendError(res, 400, 'invalid task_id');
  }
  const instruction = body && body.instruction;
  if (typeof instruction !== 'string' || !instruction || instruction.length > 2000) {
    return lib.sendError(res, 400, 'instruction required, max 2000 chars');
  }

  let upstream;
  try {
    upstream = await fetch(`${TASKS_API_BASE}/tasks/${taskId}/dispatch`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${bridge}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ instruction }),
    });
  } catch {
    return lib.sendError(res, 502, 'tasks api unreachable');
  }
  const text = await upstream.text();
  let parsed = null;
  try { parsed = JSON.parse(text); } catch { /* pass raw text through */ }
  res.setHeader('Cache-Control', 'no-store');
  if (parsed !== null) {
    res.setHeader('Content-Type', 'application/json');
    return res.status(upstream.status).json(parsed);
  }
  res.setHeader('Content-Type', 'text/plain');
  return res.status(upstream.status).send(text);
};

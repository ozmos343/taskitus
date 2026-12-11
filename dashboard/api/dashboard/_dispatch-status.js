// GET /api/dashboard/dispatch-status?task_id=<id> — ui -> tasks api.
// consolidated dec 11, 2026: underscore module dispatched by router.js;
// the public url is unchanged (vercel.json rewrite).
// session cookie (or bearer session) required via requireUi. reads the
// task with Authorization: Bearer <TASKS_READ_TOKEN> (env, Config-type)
// and returns { ok: true, dispatch: { state, job_id, report,
// updated_at } }. 401 without a dashboard session, 400 on a bad
// task_id, 503 when the read token is not configured, 502 when the
// tasks api is unreachable. upstream errors are forwarded by status.

const lib = require('./_lib');

const TASKS_API_BASE = 'https://api.casuconsulto.click';
const TASK_ID_RE = /^[a-z0-9][a-z0-9\-_]*$/;

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return lib.sendError(res, 405, 'method not allowed');
  }
  if (!lib.requireUi(req, res)) return;
  const readToken = process.env.TASKS_READ_TOKEN || '';
  if (!readToken) return lib.sendError(res, 503, 'dispatch status not configured');

  const taskId = req.query && req.query.task_id;
  if (typeof taskId !== 'string' || !TASK_ID_RE.test(taskId)) {
    return lib.sendError(res, 400, 'invalid task_id');
  }

  let upstream;
  try {
    upstream = await fetch(`${TASKS_API_BASE}/tasks/${taskId}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${readToken}` },
    });
  } catch {
    return lib.sendError(res, 502, 'tasks api unreachable');
  }
  let task = null;
  try { task = await upstream.json(); } catch { /* fall through */ }
  if (!upstream.ok) {
    const msg = (task && task.error) || 'tasks api error';
    return lib.sendError(res, upstream.status, msg);
  }
  if (!task || typeof task !== 'object') {
    return lib.sendError(res, 502, 'tasks api returned an unexpected body');
  }
  return lib.sendJson(res, 200, {
    ok: true,
    dispatch: {
      state: task.dispatch_state ?? null,
      job_id: task.dispatch_job_id ?? null,
      report: task.dispatch_report ?? '',
      updated_at: task.dispatch_updated_at ?? null,
    },
  });
};

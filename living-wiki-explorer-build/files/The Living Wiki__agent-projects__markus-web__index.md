# markus-web — index

the markus assessment as a web app (gradio). built by tacitus 2026-11-12
from `markus.py` (v2) + the v3.1 spec. oz wants to show it to his peer
support specialist without a laptop or a cli.

## files

- `app.py` — the gradio app. mirror chat (streaming via `streamGenerateContent`
  SSE, fallback to the non-streaming call), 12 calibration probes (scored as
  that's me / close but off / caricature), subsystem inspectors, canon,
  positioning, system spec view. no conversation storage.
- `MARKUS_SYSTEM_SPEC.md` — the v3.1 spec bundled with the app.
- `requirements.txt` — `gradio==6.32.0`.
- `README.md` — hugging face space config (sdk gradio, sdk_version 6.32.0,
  app_file app.py).
- `DEPLOY.md` — deploy steps: get a free gemini api key → create a free HF
  space → upload the files → add `GEMINI_API_KEY` as a space secret → share
  the url. free spaces sleep after inactivity (~30–60s wake). vercel rejected
  (would need a JS frontend + serverless rewrite). local run instructions
  included.
- `test_app.py` — tests. passed 2026-11-12 (no-key path, SSE parser, spec
  load, 12 probes, live server HTTP 200, 76 components).

## status

- built and tested locally. **not hosted yet.**
- live gemini responses unverified — no api key on tacitus's VM.
- hugging face sync: in preparation (see the queue). markus is getting it
  ready; oz only provides what only he can (HF token, space name, the
  `GEMINI_API_KEY` space secret).

## notes

- local testing quirk (tacitus's VM only): gradio import fails with httpx
  `InvalidURL` unless all proxy env vars are unset. does not affect HF spaces.
- the zip `markus-web.zip` (6 files) lives with tacitus; this folder is the
  canonical drive copy.

---
name: path-traversal-boundary-audit
description: Identify and remediate path traversal flaws where standard library join functions strip base directories when supplied absolute paths.
source sessions: 2026-11-10 bounty training
---
## when to use
Use when reviewing filesystem-access APIs, static file handlers, or data storage wrappers that construct file paths from untrusted user inputs.

## procedure
1. Audit path construction functions: note that standard functions like Python's `os.path.join(base, input)` will completely discard `base` if `input` begins with a leading slash (`/path`).
2. Resolve canonical absolute paths using `os.path.realpath()` or `pathlib.Path.resolve()`.
3. Check containment strictly: ensure `resolved_path.startswith(base_directory + os.sep)`.
4. Reject or sanitize inputs containing directory traversal sequences (`..`), null bytes (`\0`), or absolute path prefixes before processing.

## gotchas
- Do not rely on simple string replacement like `.replace('../', '')` because nested sequences like `....//` collapse into `../`.
- Verify behavior across symlinks: resolved canonical paths outside the root must be rejected.

## example
From `bounty`: exploited an `os.path.join(DATA_STORE, name)` pattern where requesting `?name=/etc/passwd` discarded `DATA_STORE` to read arbitrary system files.

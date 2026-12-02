---
name: invariant-first-debugging
description: Pinpoint race conditions, off-by-one errors, and state mutations by checking contract invariants before tracing code paths.
source sessions: 2026-11-12 markus assessment trajectory
---
## when to use
Use when debugging concurrency anomalies, data corruption, silent data truncation, or unexpected state mutations.

## procedure
1. Define the system invariant (e.g. "every memory reference must point to the canonical instance", "all event bounds must be explicitly closed or rejected").
2. Check boundary transforms against the invariant (e.g. check array bounds, string length truncation when counter exceeds single digits).
3. Reject silent fallbacks or implicit default states: demand explicit error boundaries or sentinel values (e.g. `UNKNOWN`) rather than guessing missing bounds.
4. Verify multi-pass lifecycles: check whether shared references or stale copies are modified out-of-order.

## gotchas
- Do not patch symptoms by adding silent defaults or try/catch blocks that swallow context.
- Double-check buffer drain behaviors: verify whether items should drain contiguously or in batches.

## example
From the 2026-11-11 assessment: caught concurrency race conditions (lost updates from stale copies) across pointer lifecycle passes, identified multi-digit string compression truncation bugs, and insisted on explicit schema rejection instead of silent timestamp guessing.

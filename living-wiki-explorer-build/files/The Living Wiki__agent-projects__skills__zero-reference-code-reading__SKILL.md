---
name: zero-reference-code-reading
description: Reverse-engineer unfamiliar syntax, structures, and algorithms without documentation or external reference.
source sessions: 2026-11-12 markus assessment trajectory
---
## when to use
Use when dropped into an unfamiliar codebase, undocumented bespoke DSL, foreign language, or legacy system without manuals or docs.

## procedure
1. Identify structural markers (delimiters, sigils, nullability cues like `?`, directionality operators like `<-`).
2. Map abstract terminology to concrete primitives (e.g., match `stash` to stack, pointer symbols to memory locations).
3. Trace dataflow manually on a minimal toy input (e.g. 1–3 node cycle or single pass) before looking at complex loops.
4. Test edge transitions (nulls, boundary index limits, empty collections) to deduce implicit runtime contracts.

## gotchas
- Do not assume standard standard-library semantics for bespoke tokens; verify against the local evaluation context.
- Watch for missing operators or subtle notation inconsistencies in hand-rolled code.

## example
From the 2026-11-11 assessment: instantly deduced `?Node` as nullable, `stash` as stack in a hypothetical `Vektor-7` AST, correctly identified an in-order DFS traversal and manually calculated polynomial hash 1026 with zero reference materials.

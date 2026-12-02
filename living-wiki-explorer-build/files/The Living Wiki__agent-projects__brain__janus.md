# janus

antigravity router. the single point where antigravity calls are routed. permissions enforced at the router.

## identity

- name: janus, lowercase. approved by oz on 2026-11-15 13:51 CST as the name for the antigravity router.
- role: router for antigravity calls. diogenes (read-only) and eitri (write) both call antigravity through janus. permissions are enforced at the router.
- janus is a script/router, not an llm.

## what janus does

- routes antigravity calls. any agent that needs an antigravity instance calls through janus, not directly.
- enforces permissions at the router: read-only callers get read-only; write callers get write.
- janus is the single point where antigravity calls are routed. there is one router, not one per agent.

## read-only vs write

- diogenes calls through janus read-only. janus enforces `--mode plan` (read-only plan mode) on diogenes.
- eitri calls through janus with write privileges.
- the read/write split is enforced at janus, not by the calling agent. an agent cannot grant itself write by asking differently; janus decides.

## the diogenes write bug

- because janus enforces read-only `--mode plan` on diogenes, the diogenes llm instance cannot write findings to `innovator/*.md`. findings exist only in the llm's output and evaporate.
- this is a consequence of the permission model working as designed, not a failure of janus. the fix is not to change janus's permissions; it is to have the script (`diogenes.py`) do the writing, via hermes, while the headless instance stays read-only. see diogenes.md.
- do not change janus's permissions as part of the diogenes fix.

## naming

- the router script was `agy_router.py`, renamed to `janus.py`.
- the test was `test_agy_router.py`, renamed to `test_janus.py`.
- the project folder stays `agy-router` (descriptive name). project folders keep their names; new names apply to scripts and references only.
- the naming was approved by oz on 2026-11-15 13:51 CST.

## why a router

- diogenes and eitri both share a dependency: an antigravity call. diogenes is read-only, eitri has write privileges.
- rather than each agent managing its own antigravity access and permissions, the antigravity logic is extracted to the router, and both agents call through it, with permissions enforced at the router.
- this is the same pattern as hermes (centralize a capability, enforce permissions at the center) and the same pattern seneca uses for routing queue items.

## open / unknown

- the exact interface janus exposes (function signatures, how an agent invokes it, how it returns results) is not specified in the available context.
- how janus's permission configuration is stored and edited is not specified here.
- the exact mechanism janus uses to enforce `--mode plan` (a flag passed to antigravity, a wrapper, or another method) is not specified here.
- the file location of the live janus implementation is not specified in the available context beyond the `agy-router` project folder.

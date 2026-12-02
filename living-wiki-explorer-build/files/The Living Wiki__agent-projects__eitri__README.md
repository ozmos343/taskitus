# eitri — headless markus worker

`eitri` is the headless markus worker (named after the norse smith and the `aurelius`/`aurum` root). when `seneca` routes an item `to: eitri` (or `to: markus`), `eitri` executes it by calling `agy-router` with `caller="eitri"` (`write` permission).

## invocation

- routed automatically by `seneca` on `to: eitri` / `to: markus`.
- direct CLI:
  - `~/bin/eitri --item <queue-item.md>`
  - `~/bin/eitri --prompt "<task>"`

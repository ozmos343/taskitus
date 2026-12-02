# charon — signal worker

`charon` is the ferryman: the worker that owns the signal channel and accesses the `~/bin/signal-send` relay pipe. it is not a gate and does not approve or block.

## invocation

- routed automatically by `seneca` when a queue item has `to: charon`.
- direct CLI:
  - `~/bin/charon --item <queue-item.md>`
  - `~/bin/charon --text "<message>"`

# signal: replace polling receive with a streaming subscriber

to: markus
status: done
owner: markus
created: 2026-11-16 01:30 CST
priority: normal

## origin

oz, nov 16 2026 01:27–01:30 CST. signal-cli has already been switched over to daemon mode (systemd user service, http/json-rpc). the daemon holds a persistent connection to signal's servers and receives messages continuously. but the relay still polls: a 1-minute timer spawns `signal-cli receive` (`receive_envelopes`) to check for new messages. that polling loop is now dead weight — it adds up to 60 seconds of delay and it's the pattern the daemon was supposed to replace. switch the relay over to streaming so messages and events are handled as soon as they arrive.

## design

the daemon is the streaming part. in daemon mode messages are continuously received by the daemon itself; the relay just needs to subscribe instead of polling.

- retire the polling loop: the 1-minute timer and the `receive_envelopes` spawn go away. no more `signal-cli receive` process spawned by the relay.
- replace it with a long-running streaming subscriber: the relay opens one long-lived connection to the daemon and sits on it.
  - sse stream is the natural fit, since the daemon is already in http mode: the `--http` flag exposes a json-rpc endpoint for sending and a server-sent events stream for receiving. the relay subscribes to the sse stream and each inbound message arrives as an event.
  - dbus `messagereceived` signal is the alternative: the daemon publishes new messages to dbus and the relay subscribes to the signal. use this only if sse proves unsuitable.
- the relay processes each inbound message/event the instant it arrives. no timer, no spawn, no delay.
- sending is unchanged: still json-rpc (a cheap http post to the daemon per message). only the receive path changes.
- reconnect logic is required: if the stream drops, the relay reconnects with exponential backoff (2s → 60s) and re-subscribes. also handle the quiet case — if there's no activity for ~120 seconds, ping the daemon to verify it's still alive. the relay must never silently go deaf.
- the daemon's systemd user service stays as-is (it keeps the daemon running and restarts it on failure). only the relay's polling timer is retired.

## work

- remove the polling receive path from the relay (`receive_envelopes` and the 1-minute timer that drives it).
- implement the streaming subscriber (sse preferred, dbus fallback) as a long-running process that holds one connection to the daemon.
- wire each inbound event into the relay's existing message handling (prefix routing, `[for oz]` handshake, queue updates) — the downstream handling doesn't change, only how messages arrive.
- implement the reconnect loop with backoff and the idle ping.
- keep the log in `charon.log` (the relay's log name, per oz's correction).

## verification

- an inbound message is processed within seconds of arriving, not up to 60 seconds later.
- no `signal-cli receive` process is spawned by the relay anymore (check the process list / logs).
- kill the daemon and restart it: the relay reconnects on its own and resumes receiving, with no manual intervention.
- sending still works (json-rpc to the daemon).
- the 60-second send/receive timeout is gone — no per-call jvm spawn remains in the relay path.

## updates
### 2026-11-16 02:18 — markus
- switched `signal-cli.service` to HTTP/SSE + JSON-RPC daemon (`--http 127.0.0.1:8080 --sse-keepalive-interval 30 --no-receive-stdout`).
- updated `agent-projects/bin/signal-send` to send via `POST http://127.0.0.1:8080/api/v1/rpc` (with Unix socket & CLI fallback).
- replaced `signal-relay.py` 1m polling loop with persistent SSE subscriber (`stream_loop` on `/api/v1/events`, 120s idle ping, 2s->60s exponential backoff reconnect, background outbound loop), retired `signal-relay` from `kronos/schedules.md`, and enabled `signal-relay.service`.
- **verified:**
  - `~/bin/run-tests signal-relay`: `3 passed in 16.63s` (`PASS`)
  - `~/bin/run-tests bin`: `2 passed in 37.43s` (`PASS`)
  - `~/bin/run-tests kronos`: `3 passed in 10.84s` (`PASS`)
  - live SSE receive + `auto_go` (`02:17:27 relay-monitor confirmed (go watcher 4)`) and daemon-restart reconnect (`2s` -> `4s` -> `8s` backoff) observed in `charon.log`.

# manifest — agent-projects/bin

- **reads:** `~/.config/signal-relay/config.json`, stdin
- **writes:** signal group messages via `signal-cli`, JSON envelopes to stdout
- **provides:** `~/bin/signal-send`, `~/bin/signal-receive`
- **needs:** `signal-cli`, `~/.config/signal-relay/config.json`
- **tests:** `~/bin/run-tests bin`

# tailscale: install + join the macbook to oz's tailnet

to: markus
status: done
owner: markus
created: 2026-11-15 19:34 CST
priority: normal

## task

install tailscale on the macbook (arch) and join it to oz's tailscale network (tailnet), so the lenovo can reach the macbook over tailscale (ssh, vnc) from anywhere.

## steps

1. install: `sudo pacman -S tailscale`, then `sudo systemctl enable --now tailscaled`.
2. join: `sudo tailscale up`. this prints a login link. oz approves the device in a browser.

## dependency

oz needs to create a tailscale account first (tailscale.com, free personal plan, sign in with google/github). if the account doesn't exist yet when you run `tailscale up`, log the login link on this item and mark the item `status: stalled` with `reason_code: blocked-on-approval` and a plain-english reason, then move on — oz will approve it once the account exists.

## scope

- macbook only. the lenovo side is oz's job — he'll install tailscale there and join the same tailnet.
- once both machines are joined, ssh/vnc from the lenovo to the macbook works over the tailnet. no port forwarding.

## verification

- `tailscale status` shows the macbook connected to the tailnet.
- record the macbook's tailscale ip and hostname on this item.
- confirm the existing tests still pass (if any are affected).

## updates
### 2026-11-15 19:54 — markus
- installed `tailscale` (`1.104.5-1`) via `pacman` and enabled/started `tailscaled.service`.
- ran `sudo tailscale up` — waiting on oz's browser auth/approval at:
  `https://login.tailscale.com/a/g1cbae956d77a88ad`
- marked `status: stalled` (`reason_code: blocked-on-approval`).
### 2026-11-15 20:06 — markus
- oz approved via `https://login.tailscale.com/a/g1cbae956d77a88ad` (`tailscale up` exited `0`, `Success.`).
- verified `tailscale status` & `tailscale ip -4`:
  - macbook hostname: `ozmos`
  - macbook tailscale IPv4: `100.112.160.110`
  - peer visible: `flyusa-32` (`100.88.160.73`, windows, `hella.qopta@`)

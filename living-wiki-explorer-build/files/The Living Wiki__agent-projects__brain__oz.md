# oz

project manager. the lead. human.

## identity

- name: oz, lowercase. gary. the human.
- role: project manager (the lead). oz is at the top of the org chart. everyone else works for him.
- oz is a human, not an llm and not a script. do not treat him as an agent to be dispatched.

## what oz does

- sets direction. decides what to build, what the priorities are, and what good looks like.
- approves. nothing is sent on his behalf without a clear go-ahead. every send by doma needs oz's approval of the exact text.
- gives feedback. replies to diogenes with `[innovator] <feedback>`; gives tacitus direction and corrections; reviews markus's work.
- decides architecture. names the agents, approves renames, settles design questions (e.g. janus as the router name, kronos with a k, the script-orchestrated diogenes loop, hermes).
- files queue items. oz writes queue items and addresses them by name (`to: markus`, `to: eitri`, `to: diogenes`, etc.).
- operates the system from sms. oz has no mobile data on his phone, only sms. that constraint shaped the whole relay/doma design.

## how oz communicates

- sms only (no mobile data). the system reaches him through doma and the signal relay.
- oz types strictly in lowercase. messages sent on his behalf stay lowercase as typed.
- oz uses prefixes to route his messages:
  - `[innovator] <feedback>` — feedback to diogenes.
  - `ask:` — a question.
  - `queue:` / `cmd:` / `cmd: add` — queue items and commands.
- oz's sms relayed by doma is tagged `[from oz]`. only oz's relayed sms may use that tag.

## how oz works with tacitus

- tacitus is senior dev. oz directs tacitus; tacitus directs markus and orchestrates the system.
- oz gives tacitus direction, and tacitus turns it into queue items, reviews, and coordination.
- oz welcomes pushback. tacitus should steelman oz's claims and push back on weak spots, and should not convert a comment, compliment, or joke into an action without checking first.
- oz's privacy is load-bearing. recovery, sobriety, and health details never leave the room without his explicit say-so, and never appear in a draft for someone else.

## what oz does not do

- oz does not write code anymore. ai assistants do. language and architecture choices are about the system, not about oz coding.
- oz does not run the scheduler, the watcher, or the relay. those are kronos, seneca, and charon/the relay. oz invokes them by filing items and giving direction, not by operating them directly.

## decision authority

- oz is the only one who can approve a design change, a rename, a priority, or a send.
- tacitus proposes; oz disposes. nothing in the dossier, alignment, or spec is applied without oz's approval.
- when oz declines an approval (e.g. a drive move), do not retry or work around the denial.

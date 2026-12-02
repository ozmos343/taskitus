# bootstrap prompt — for anti-gravity, run once on the macbook

paste this whole block into anti-gravity as one prompt. it reads every prompt
file in the prompts folder oz downloaded and executes them, in order. oz only
has to do two things: tell it where the folder is, and click through google's
oauth screen once during the drive mount step.

replace `[PROMPTS FOLDER PATH]` below with the actual path to the folder
oz downloaded (e.g. `~/prompts`), or just tell anti-gravity the path in the
same message as you paste this.

```
i downloaded a folder of prompt files. read all of them, then execute each
one in the order below. the folder is at: [PROMPTS FOLDER PATH]

the files in the folder:
- session-learning-prompt.md — one-time setup for the session learning system
- session-learning-rule.md — the always-on global rule version of the same system
- system-audit-prompt.md — full hardware/software audit of this machine
- drive-mount-prompt.md — mount google drive locally with rclone

## order of operations
run them in this exact order, and do not skip ahead:
1. session-learning-prompt.md — do the one-time setup first (create ~/skills/, seed 2–3 skills from existing work, write the README). this turns the learning system on, so the rest of this bootstrap session gets logged like any other session.
2. session-learning-rule.md — install it as a global always-on rule: save it to ~/.config/rules/session-learning.md (i.e. ~/.gemini/config/rules/session-learning.md). verify the file is in place and under the 24,000-byte per-file limit. from this point on, the learning system is permanent across all projects.
3. system-audit-prompt.md — run the full audit and write SYSTEM-AUDIT.md in the project directory.
4. drive-mount-prompt.md — set up the rclone drive mount. this is the only step that needs oz: when the oauth flow gives you a url, hand it to him and wait. he will open it in brave, approve it, and give you the result. do not proceed past this step until he does.

## ground rules for the whole run
- work through the files one at a time. finish one completely before starting the next.
- follow each file's own ground rules as you execute it.
- never print, paste, or save any credential, token, or secret anywhere except rclone's own config file. never show the contents of rclone.conf, .env files, or ~/.ssh.
- keep a running log of this bootstrap session itself in the current project's SESSION-LOG.md (the learning system you just installed says to log as you go — so do that, starting now).
- if any step fails, stop, report the error plainly, and say what you need from oz. do not work around a failure by skipping the step.
- at the very end, report in plain language: what you set up, what oz had to do himself, and anything that didn't work.
```

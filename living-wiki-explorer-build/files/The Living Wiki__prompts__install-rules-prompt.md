# install rules prompt — for anti-gravity

paste this whole block into anti-gravity as one prompt. it installs every rule
file in the prompts directory as a global always-on rule, so future sessions
pick them up automatically. run it whenever a new rule file appears in the
prompts folder.

oz's drive mount point is `~/drive`, so the prompts directory is
`~/drive/RAG/The Living Wiki/prompts/`.

```
install the rule files in the prompts directory as global anti-gravity rules.

the prompts directory is: ~/drive/RAG/The Living Wiki/prompts/

## what to do
1. list the prompts directory. find every file whose name ends in `-rule.md`.
   those are rule files. (other files — `*-prompt.md`, `bootstrap-prompt.md` —
   are prompts, not rules. do not install those as rules.)
2. for each rule file:
   - read it. it names its own install location in its header
     (e.g. `~/.gemini/config/rules/living-wiki.md`).
   - check whether that file already exists with identical content.
     if yes, skip it and say so.
   - if no, copy it to the install location. create the directory first if
     it doesn't exist: `mkdir -p ~/.gemini/config/rules/`.
   - verify: the installed file is under the 24,000-byte per-file limit, and
     it starts with the expected frontmatter (`trigger: always_on`).
3. do not install anything else. do not modify the rule files' contents.

## report
- for each rule file: installed, skipped (already installed), or failed (with the error).
- end with a short summary of which rules are now active globally.
```

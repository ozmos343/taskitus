# trash manifest — 2026-11-12

everything moved out of the living wiki during the redundancy fix sweep (`redundancy-fixes-prompt.md`) lives in `~/drive/ToTrash/` instead of being hard-deleted.

## summary by bucket

| bucket | original location | reason | items |
| --- | --- | --- | --- |
| `assessment-antigravity-prompts/` | `agent-projects/assessment/antigravity-prompts.md` | duplicate of wiki-root `antigravity-prompts.md` (B3) | `antigravity-prompts.md` |
| `assessment-writings/docx/` | `agent-projects/assessment/writings/docx/` | 19 essay `.docx` duplicates; canonical `.docx` in `Essays & Compendiums/`, `.md` in `Essays & Compendiums/md/` (B1/B2) | 19 `.docx` essay files |
| `assessment-writings/markdown/` | `agent-projects/assessment/writings/markdown/` | 19 essay `.md` duplicates; canonical `.md` in `Essays & Compendiums/md/` (B1/B2) | 19 `.md` essay files |
| `assessment-writings/lyrics/` | `agent-projects/assessment/writings/lyrics/` | 161 lyric `.md` duplicates; canonical tracks in `creative/music/`, replaced by `lyrics-manifest.md` (B1) | 161 `track-*.md` files |
| `bounty-targets/` | `agent-projects/bounty/targets/` | third-party git clones synced accidentally; canonical clones live locally on laptop (A1) | `targets/mage-ai/` tree |
| `mobile-games-empty/` | `agent-projects/mobile-games/` | empty leaf placeholder directories (A2) | `general/`, `peglin-orbs/`, `peglin-relics/`, `spincraft-relics/`, `spincraft-symbols/`, `ultra-blade-failed/`, `ultra-blade-wins/` |
| `night-packet-csvs/` | wiki root | duplicate Notion CSV exports; canonical copies in `Night Packets/` and `Night Packet — Topic Queue/` (A4) | `Night Packets e6124d99ba4d41ca867466712a7093ed_all.csv`, `Night Packet — Topic Queue 695136fc56174388b0db7b0d5e23d000_all.csv` |
| `plates-duplicates/` | `creative/plates/` | superseded draft plate index `.docx` files (D1–D4) | `index-superseded-21.md.docx`, `index-superseded-22.md.docx`, `index-superseded-23-bundles.md.docx`, `index-superseded-23-now.md.docx`, `index-superseded-monolithic.md.docx` |
| `raw-sources-proposals/` | `Raw Sources/` | duplicate proposal exports also present in canonical locations (B4) | `2+1 Structural Hypothesis (raw) 37cec7a2f9b2818ab612d52542e5771c.md`, `2-plus-1-Proposal 381ec7a2f9b281d89bb2e56273ded1e6.md`, `BDE-Proposal 381ec7a2f9b281cbaa7ddf6c3bb958b4.md`, `ELS-Proposal 381ec7a2f9b281799858e6ffa269349a.md` |
| `superseded-2026-11-12-*.md` | various | superseded index/changelog/queue drafts replaced during agent setup | `superseded-2026-11-12-agent-projects-index.md`, `superseded-2026-11-12-changelog.md`, `superseded-2026-11-12-queue-index.md`, `superseded-2026-11-12-queue-README.md` |
| empty placeholder dirs | `~/drive/ToTrash/` | staging buckets created during sweep (`assessment-writings-essays/`, `assessment-writings-lyrics/`, `csv-duplicates/`, `gemini-hex-renames/`, `ipso-fable-empty/`, `ipso-fable-wiki-empty/`, `prompts-duplicate/`, `raw-sources-dupes/`) | 0 files |

total files staged in `~/drive/ToTrash/`: **236** (verified via `find /home/markus/drive/ToTrash/ -type f | wc -l`).

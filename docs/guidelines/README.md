# Guidelines: working style
Status: accepted
Date: 2026-12-20
Owner: coordinator

Index of the documents that define how Claude sessions work in this project. New documents are added to the table.

| Doc | Topic | Status | Last updated |
|-----|-------|--------|--------------|
| [english-only.md](english-only.md) | English-only rule for files, PRs and commits; the check, the allowlist, the owner's approval flow, making it a required check | accepted | 2026-12-20 |
| [pr-owner-brief.md](pr-owner-brief.md) | PR owner brief and critical topics (AUTH, HARNESS): what the owner should look at in a PR (English in the PR, owner's language in chat) | accepted | 2026-12-20 |
| [git-in-cloud-sessions.md](git-in-cloud-sessions.md) | Git in cloud sessions: the "no remote branch" fix, checks before every commit, branch and PR rules | accepted | 2026-12-20 |
| [github-workflow-recommendations.md](github-workflow-recommendations.md) | GitHub settings, branch and PR handling for many parallel agents, deterministic scripts instead of LLM work, new-project checklist | draft | 2026-12-20 |

## Rules
- All documentation and guidelines are written in English.
- Structure and naming follow [../CONVENTIONS.md](../CONVENTIONS.md): lowercase English file names, header block, changelog.
- A new document: add a row to the table here and a row in [../README.md](../README.md).
- Do not duplicate decisions here; they live in [../decisions/log.md](../decisions/log.md).

## Changelog
- 2026-12-20: First index; guidelines adopted from an earlier project of the owner (cflow), see D-002.

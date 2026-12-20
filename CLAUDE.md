# CommunityNiggunim: guidance for Claude sessions

A community website for the Chabad niggunim a community learned together: information about each niggun, links to good performances (YouTube), and metadata such as when it was learned. Later: an account per community with its own data, and a public portal of recommended niggunim from many communities. The UI is Hebrew (RTL).

- Everything official is English only: docs, guidelines, code comments, commit messages, branch names, PR title and description (including the owner brief). Chat may use Hebrew. CI enforces it; see `docs/guidelines/english-only.md`.
- Before committing anything: run `scripts/check-english-only.py`. If it finds Hebrew, stop and show the owner the findings in chat; never decide alone, never add the `hebrew-approved` label or allowlist words yourself.
- Before committing: `python3 -I scripts/check-secrets.py` must pass and `scripts/check-docs-sensitive.sh` must print `ok`. No real personal data or secrets anywhere (sensitive-data rule in `docs/CONVENTIONS.md`); `.env.example` holds placeholders only.
- Start from `docs/README.md` (index) and `docs/CONVENTIONS.md` (doc rules). Working-style guidelines: `docs/guidelines/README.md`. Decisions: `docs/decisions/log.md`.
- Every PR you open must carry an owner brief (English in the PR description, the owner's language in chat): `docs/guidelines/pr-owner-brief.md`.
- Critical topics: a PR that touches AUTH (sign-in, sessions, permissions, community-admin accounts, isolation between communities) or HARNESS (CLAUDE.md, guidelines, CI and checks, scripts, settings, hooks, branch/merge rules, deploy controls) must start its description with a `## Critical topics` section before the brief: what exactly changed, why it matters, what the owner should verify; the brief level is never "No need to look". CI runs `scripts/check-critical-topics.py` on every PR.
- Git in cloud sessions: right after cloning run `git config remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*'`, otherwise the Stop hook reports "unpushed commits and no remote branch" for a branch that is already on GitHub. Details: `docs/guidelines/git-in-cloud-sessions.md`. Never edit `~/.claude/stop-hook-git-check.sh`.
- Never push to `main` directly; work on a branch and open a PR. GitHub settings and conflict handling: `docs/guidelines/github-workflow-recommendations.md`.

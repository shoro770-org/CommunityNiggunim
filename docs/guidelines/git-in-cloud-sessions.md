# Git in cloud sessions
Status: accepted
Date: 2026-12-20
Owner: coordinator

Practical git rules for Claude sessions that run in a cloud container. Learned in an earlier project of the owner (cflow).

## 1. "Unpushed commits and no remote branch"

- **Symptom.** After a turn the Stop hook says "Branch 'X' has N unpushed commit(s) and no remote branch. Please push", although `git ls-remote origin refs/heads/X` already shows the same commit as `git rev-parse HEAD`.
- **Root cause.** The clone is made with `git clone --depth 1`, which implies `--single-branch`: `remote.origin.fetch` is only `+refs/heads/main:refs/remotes/origin/main`. A push updates a remote-tracking ref only when the fetch refspec covers the pushed branch, so pushing a new branch never creates `origin/X`. The hook (`~/.claude/stop-hook-git-check.sh`) looks for `origin/X`, does not find it, falls back to `origin/HEAD` (main), and counts every commit of the branch as unpushed.
- **Fix, once per clone, right after cloning:** `git config remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*'`. Pushes then create `origin/<branch>` and the hook stays silent. (A global wildcard refspec is NOT a fix: together with the clone's own `main` refspec it makes `git fetch` fail with "multiple updates for ref".)
- **If you forgot:** `git fetch origin <branch>:refs/remotes/origin/<branch>` creates the missing ref for that branch.
- **Do not** edit the hook script, and do not push empty commits to satisfy it. Verify the real state with `git ls-remote origin refs/heads/<branch>` against `git rev-parse HEAD`.
- **Cost:** a later `git fetch` fetches all branches (shallow); fine for a small repository.

## 2. Before every commit

Run, from the repository root:

```bash
scripts/check-english-only.py        # Hebrew the change adds; on a finding stop and ask the owner
python3 -I scripts/check-secrets.py  # credentials in tracked files
scripts/check-docs-sensitive.sh      # must print ok
```

## 3. Branches and pull requests

- Never push to `main` directly; work on a branch and open a pull request.
- Branch names, commit messages and the PR title and description are English ([english-only.md](english-only.md)).
- Every PR carries an owner brief, and a `## Critical topics` section when it touches AUTH or HARNESS ([pr-owner-brief.md](pr-owner-brief.md)).
- Keep PRs small, one slice each; avoid long-lived branches. Repository settings and conflict handling: [github-workflow-recommendations.md](github-workflow-recommendations.md).

## Changelog
- 2026-12-20: First version (section 1 from cflow `all-roles.md` section 7; sections 2 and 3 collect the commit and PR rules in one place).

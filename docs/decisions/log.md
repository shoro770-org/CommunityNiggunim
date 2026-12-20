# Decision log
Status: accepted
Date: 2026-12-20
Owner: coordinator

Product and process decisions, `D-NNN`, append-only. Format: [../CONVENTIONS.md](../CONVENTIONS.md), section "Templates".

## D-001 Official artifacts are English only
Status: accepted
Date: 2026-12-20
Area: process
Decision: Documentation, guidelines, code comments, commit messages, branch names and everything in a pull request are English. Chat with the owner may be Hebrew. Exempt paths: the glossary, Hebrew translation files (`locales/he`), and test fixtures with invented Hebrew strings.
Rationale / consequences: Enforced by `scripts/check-english-only.py` and the "English-only check" workflow; the owner decides on any Hebrew a change adds. Details: `guidelines/english-only.md`.

## D-002 Git and PR guidelines adopted from cflow
Status: accepted
Date: 2026-12-20
Area: process
Decision: The git, PR and documentation rules of the owner's earlier project (cflow) apply here, adapted: English only, PR owner brief, critical topics (AUTH, HARNESS), sensitive-data and secret checks, git fixes for cloud sessions, GitHub workflow recommendations.
Owner's answer: asked to copy every relevant guideline from cflow (2026-12-20).
Rationale / consequences: cflow's role guides (coordinator, architect, QA, UX, builder) and finance-specific rules were not copied; they can be added when the project needs them.

## D-003 Niggun content lives in the repository for M1
Status: accepted
Date: 2026-12-20
Area: content
Decision: Until communities need self-service accounts, niggun content and community settings are files under `content/`, edited through Pages CMS. `content/**` is an exempt path of the English-only check.
Owner's answer: approved the static-site plan with content as files, and chose to exempt the content folder from the English-only check (2026-12-20).
Rationale / consequences: Supersedes the note in `guidelines/english-only.md` that niggun content lives only in a database. Details: ADR 0001.

# Documentation conventions
Status: accepted
Date: 2026-12-20
Owner: coordinator

Lean documentation rules for a small community project. Only create a file when it has real content. Adopted from an earlier project of the owner (cflow), D-002.

## Folder tree

Folders are added as they get real content. The intended shape:

```
docs/
  README.md                    index
  CONVENTIONS.md               this file
  product/
    goal.md
    PRD.md
  architecture/
    overview.md
    adr/NNNN-slug.md
  decisions/
    log.md
  guidelines/                  working style for Claude sessions
  reference/
    glossary.md
    hebrew-allowlist.txt
  milestones/
    Mn-slug.md
  risks.md                     risk register (R-NNN)
```

## Document types

| Type | Content | Change behavior |
|------|---------|-----------------|
| Goal | Why, for whom, non-goals | Rarely changes |
| PRD | Requirements with stable IDs (`FR-AREA-NN`), business rules, acceptance criteria, V1 vs later | Living |
| Architecture overview | Current shape of the system | Living; always describes the present |
| ADR | One technical decision: context, options, decision, why, consequences, optional critical question | Immutable once accepted |
| Decision log | Product and process decisions, `D-NNN`, 4-8 lines each | Append-only |
| Glossary | Hebrew term, transliteration, English meaning, where used | Living |
| Milestone plan | One end-to-end slice: goal, scope, tasks, done criteria, outcome notes | Outcome notes filled after the milestone |
| Risk register | `risks.md`: `R-NNN` with status, mitigation, next action | Living |

## Where things go

- What the product does, or a business rule: PRD (plus the decision log if it was a real choice).
- How / with what we build: ADR, and update the overview.
- Meaning of a Hebrew or Chabad term: glossary.
- Unsure: decision log; promote to an ADR only if it is technical and costly to reverse.

## Language

All documentation and guidelines are written in English (Hebrew terms are explained in the glossary). The same applies to code comments, commit messages, branch names and everything in a pull request (title, description, owner brief). Chat with the owner may use Hebrew; files in the repo do not. The site's UI is Hebrew: its texts live in translation files with English keys. The rule is enforced by `scripts/check-english-only.py` and a CI check; allowed Hebrew words live in `reference/hebrew-allowlist.txt`. Details: [guidelines/english-only.md](guidelines/english-only.md).

## Naming

- Lowercase, hyphenated English file names.
- ADRs: `NNNN-slug.md`, sequential, numbers never reused.
- Decisions `D-NNN`; milestones `M1`, `M2`, ...; questions `Q-NNN`; risks `R-NNN`.
- Requirement IDs are stable and never renumbered (retire instead).

## Header block and lifecycle

Every doc starts with:

```
Status: draft | accepted | superseded | rejected
Date: YYYY-MM-DD
Owner: <role, not a personal name>
```

- Living docs carry a **Changelog** at the bottom: one dated line per change, with the reason.
- Lifecycle: `draft` -> `accepted` (the owner approved) -> `superseded`. `rejected` is for considered-and-declined proposals worth remembering.
- Only accepted content is a source of truth for builders.

## Superseding, never deleting

- Make a new decision with a new number stating `Supersedes: <id>`.
- The old item gets `Status: superseded` and `Superseded by: <id>`; its body is not edited.
- Update the PRD / overview and add a changelog line.
- Fix only typos and links in place.

Record only final decisions, plus the answer to a critical question when it genuinely shaped the decision. Not brainstorming, not every Q&A.

## Consistency with code

- A change that alters behavior, structure or a format updates the matching doc in the same commit.
- If code and an accepted doc disagree, treat it as a bug in one of them and decide which is right.
- At each milestone close, skim the overview, PRD changelog and open questions for staleness.

## Sensitive data rule

Docs and the repository must NEVER contain:

- Credentials, tokens, API keys (including YouTube or hosting keys), session cookies, or anything that gives access to an account or a database.
- Personal details of community members or other people: names tied to a real community, phone numbers, emails, addresses, IDs (use roles such as "owner", "community admin", "member").
- Real exports of the app's data (member lists, database dumps).

Niggun content and community data are user data kept in the app, not in the repo. Docs describe structure and rationale with invented, obviously fake examples. Public facts about a niggun (its name, a public YouTube link) are not sensitive.

If something sensitive lands in the repo by accident, remove it and treat it as exposed: rewrite history if it was pushed; rotate it if it was a credential.

### Pre-commit checklist

- [ ] Run `scripts/check-docs-sensitive.sh` (flags 9+ digit sequences and secret-like strings in `docs/`; must print `ok`).
- [ ] Run `python3 -I scripts/check-secrets.py` (credential patterns in tracked files).
- [ ] Run `scripts/check-english-only.py` (finds Hebrew your change adds; on a finding, stop and ask the owner, see [guidelines/english-only.md](guidelines/english-only.md)).
- [ ] Header block present; changelog line added for living docs.
- [ ] Matching docs updated for any behavior/structure/format change.

## Templates

### ADR template (`architecture/adr/NNNN-slug.md`)

```
# NNNN <Title>
Status: draft | accepted | superseded | rejected
Date: YYYY-MM-DD
Owner: <role>
Supersedes: <id, optional>
Superseded by: <id, only when superseded>

## Context
## Options considered
## Decision
## Why
## Consequences
## Critical question (optional)
Question, and the owner's answer, if it shaped the decision.
```

### Decision-log entry (`decisions/log.md`)

```
## D-NNN <Short title>
Status: accepted
Date: YYYY-MM-DD
Area: <e.g. content, communities, portal, process>
Decision: <one or two lines>
Critical question: <optional>
Owner's answer: <optional>
Rationale / consequences: <1-3 lines>
```

### Milestone template (`milestones/Mn-slug.md`)

```
# Mn <Title>
Status: draft | accepted
Date: YYYY-MM-DD
Owner: <role>

## Goal
One end-to-end slice, in a sentence or two.
## Scope
In / out.
## Tasks
- [ ] ...
## Done criteria
- ...
## Outcome notes
(Filled after the milestone: what shipped, what diverged, follow-ups.)
```

## Changelog
- 2026-12-20: Adopted from cflow and adapted to this project (D-002): community data instead of financial data in the sensitive-data rule; secret scan added to the checklist; finance-specific document types removed.

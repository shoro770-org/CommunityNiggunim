# Architecture overview
Status: draft
Date: 2026-12-20
Owner: architect

The current shape of the site (M1: one community, static site).

## Parts

| Part | Where | What it does |
|------|-------|--------------|
| Static site | `src/` (Astro) | Builds plain HTML pages, right-to-left Hebrew UI. Home page (teal theme): niggunim as notes on a staff, the chain of generations (Rebbeim lane and chassidim lane), and a quick-listening list that plays YouTube in a side player without leaving the page. One page per niggun and the about page use the cream theme. |
| UI texts | `src/locales/he.json` | Hebrew UI strings with English keys, read through `t()` in `src/i18n.ts`. |
| Content | `content/niggunim/*.md`, `content/community.json` | One Markdown file per niggun (front matter + story), plus community settings. Schema: `src/content.config.ts`. |
| Niggun of the week | `src/weekly.ts`, `src/pages/week/`, `src/components/WeeklyCard.astro`, `tools/weekly/` | A weekly featured niggun: landing page `/week/<id>/`, archive `/week/`, a band on the home page, and a tool that renders the WhatsApp image and message. Process: [../processes/weekly-niggun.md](../processes/weekly-niggun.md). |
| Editing UI | `.pages.yml` (Pages CMS) | Admins sign in with GitHub at app.pagescms.org and edit content through forms; each save is a commit. |
| Hosting | `.github/workflows/deploy.yml` | Every push to `main` builds the site and publishes it to GitHub Pages (free, public repository). |

## Niggun fields

`title`, `pageAddress` (English URL name, equals the file name), `summary`, `composer`, `seferHaniggunim`, `learnedOn` (optional), `rebbeVideo` (optional video of the niggun at the Rebbe's farbrengen, shown highlighted, with a heading choice), `performances` (title + YouTube link, embedded with youtube-nocookie), `chabadpedia`, `lyrics`, `lyricsSource`, `tags`, `era` (generation on the chain), `lane` (`rebbeim` or `chassidim`), `origin` (one line for the chain), `color` (note color), `mood`, `sources` (title + link), `weekly` (date, optional week label and opening line, when it is or was the niggun of the week), `draft`, and the Markdown body (story and background).

Other content files: `content/sayings.json` (chassidic sayings about niggunim with their sources; the one marked `hero` is the home page headline) and `content/rebbeim.json` (the Rebbeim on the chain: names, Hebrew dates of birth and passing with civil years, and a picture or book title page linked from Wikimedia Commons with its credit).

## Path to many communities

Not built yet. The intended step: one folder per community under `content/communities/<community>/` with its own `community.json`, pages under `/<community>/...`, and a portal page that lists featured niggunim across communities. If communities need self-service sign-up and private data, this moves to a hosted database; see ADR 0001, "Consequences".

## Changelog
- 2026-12-20: Niggun of the week: landing pages, archive, home page band, share-image tool, `weekly` field.
- 2026-12-20: New home page design chosen by the owner (staff, chain of generations, quick listening); new niggun fields for the chain.
- 2026-12-20: Second round of owner feedback: sayings with sources, a chain grid with one column per Rebbe (eight generations, with threads to the niggunim), highlighted Rebbe videos, a prominent sources panel, and whole-row selection in quick listening.
- 2026-12-20: Sheet-music links removed at the owner's request (no permission to show the sheets).
- 2026-12-20: First version (M1 static site).

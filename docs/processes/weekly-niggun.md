# Niggun of the week
Status: draft
Date: 2026-12-20
Owner: coordinator

Every week the owner picks a niggun the site does not have yet. A Claude session researches it, adds it to the site with a landing page, and prepares a WhatsApp message with a designed image that links to that page.

## What the owner gives

The name of the niggun, and optionally: performances they like, a personal opening line, the date the message goes out, and anything the community should know.

## What gets built

| Output | Where | Notes |
|--------|-------|-------|
| Niggun content | `content/niggunim/<id>.md` | All the usual fields plus a `weekly` block: `date`, optional `weekLabel` (for example the Torah portion), optional `intro`. |
| Landing page | `/week/<id>/` (`src/pages/week/[id].astro`) | Hero with the week label, the featured video, the full story, a "challenge of the week", links to the full niggun page and the archive. Link preview uses the OG image. |
| Home page feature | `src/pages/index.astro` | The niggun with the latest `weekly.date` is shown under the headline, with "listen now" (plays in the quick-listening player) and a link to its landing page. |
| Archive | `/week/` | All niggunim of the week, newest first. |
| Square image (1080x1080) | `public/weekly/<id>.png` | Sent in WhatsApp together with the message as its caption. |
| Link-preview image (1200x630) | `public/weekly/<id>-og.png` | `og:image` of the landing page. |
| WhatsApp message | `weekly-out/<id>/message.txt` (not committed) | WhatsApp formatting (`*bold*`, `_italic_`); texts in `src/locales/he.json` (`weekly.*`). |

The image design is `src/components/WeeklyCard.astro`; the message is built by `whatsappMessage()` in `src/weekly.ts`.

## Steps for the session

1. **Research** the niggun from at least two independent sources: Chabadpedia, Chabad.org (Chabad Melodies / Nichoach pages), A Chassidisher Derher, Anash.org, COLlive, Chabad.info. Collect: composer and era, the Sefer HaNiggunim number (check the Hebrew-letter form, sources often disagree), the story, the Chabad history (which Rebbe sang or taught it, when), customs of when it is sung, and one or two related stories. Write the body in your own words, with the facts you could confirm; leave out claims with a single weak source.
2. **Pick performances**: two to four YouTube videos. Prefer a video of the Rebbe or a farbrengen (`rebbeVideo`), a well-known performer, a classic Nichoach-style recording, and one instrumental. Confirm every video ID from a search result or an article that embeds it; never guess an ID.
3. **Write the content file** `content/niggunim/<id>.md` (copy the shape of an existing one). Set `era`, `lane`, `origin`, `color` (a palette color not used by the neighbors), `mood`, `tags`, `sources` (links you actually read), and the `weekly` block. For `weekLabel`, look up the Torah portion of that week; when unsure, leave it out and the Hebrew date is shown.
4. **Make the share material**: `node tools/weekly/make-weekly.mjs <id>` (needs Playwright with Chromium). Look at both images; fix long-title or layout problems in `WeeklyCard.astro`, not by hand.
5. **Check**: `npm run build`, open `/week/<id>/` and the home page (desktop and phone width), then the repo checks (`scripts/check-english-only.py`, `python3 -I scripts/check-secrets.py`, `scripts/check-docs-sensitive.sh`).
6. **PR**: one PR with the content file and the two images, with the owner brief. Give the owner, in chat: the square image, the message text, the chosen performances with a line on each, and any fact that could not be confirmed.
7. **Send**: the owner sends the message only after the PR is merged and the site has redeployed (the link works only then). In WhatsApp: attach the square image and paste the message as its caption.

## Notes

- The landing page and home feature need nothing else: they read the `weekly` block.
- Admins can also set the `weekly` block in Pages CMS ("Niggun of the week"), but the images are made by the tool.
- WhatsApp caches link previews; if the image changes after the link was shared, the old preview may still show.

## Changelog
- 2026-12-20: First version, with the first niggun of the week (Reb Michel of Zlotchov).

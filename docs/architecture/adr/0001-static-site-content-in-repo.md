# 0001 Static site with niggun content as files in the repository
Status: draft
Date: 2026-12-20
Owner: architect

## Context
The owner wants a free site for one community as fast as possible, edited by two admins, with a later option for many communities and a public portal. There is no budget and no domain.

## Options considered
1. Static site (Astro) with content as Markdown files in the repository, edited through a Git-based CMS (Pages CMS), hosted on GitHub Pages.
2. Web app with a hosted database (for example Supabase or Firebase) and an admin area with sign-in.

## Decision
Option 1 for M1.

## Why
Free, no servers or accounts to run, no sign-in code to secure (admins use their GitHub accounts), every change is versioned and reversible, and it ships today. Option 2 is only needed once communities must sign up and manage private data on their own.

## Consequences
- Niggun content (Hebrew) lives in `content/`; the English-only check needs `content/**` as an exempt path (owner decision, see D-003).
- Admins need a GitHub account with write access to the repository.
- Moving to option 2 later means importing the Markdown files into the database; the field list in `src/content.config.ts` is the migration map.

## Critical question (optional)
Owner's answer (2026-12-20, in chat): approved the plan of a simple free static site where each niggun is a small text file in the repository, with a form-based editor for admins.

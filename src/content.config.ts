import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// A link with a visible label (sources, further reading).
const link = z.object({
  title: z.string(),
  url: z.url(),
});

// One niggun = one Markdown file in content/niggunim/.
// The file name (without .md) is the page address, so keep it short, English and hyphenated.
// The Markdown body is the free-text story / background of the niggun.
const niggunim = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/niggunim' }),
  schema: z.object({
    title: z.string(),
    // Same as the file name; the editing interface uses it to name new files.
    pageAddress: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).optional(),
    composer: z.string().optional(),
    // A short one- or two-sentence summary shown on the list page.
    summary: z.string(),
    // Number of the niggun in Sefer HaNiggunim, when it has one.
    seferHaniggunim: z.number().int().optional(),
    chabadpedia: z.url().optional(),
    performances: z
      .array(z.object({ title: z.string(), youtube: z.url() }))
      .default([]),
    lyrics: z.string().optional(),
    lyricsSource: z.string().optional(),
    // When the community learned the niggun. Optional on purpose.
    learnedOn: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    sheetMusic: z.url().optional(),
    sources: z.array(link).default([]),
    draft: z.boolean().default(false),
  }),
});

// Community-level settings (name, intro text). One file for now; one per community later.
const community = defineCollection({
  loader: file('./content/community.json'),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    intro: z.string(),
  }),
});

export const collections = { niggunim, community };

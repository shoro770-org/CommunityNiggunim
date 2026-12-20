import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// The generations on the chain, in order. Each one has an entry in content/rebbeim.json.
export const ERAS = [
  'besht',
  'alter-rebbe',
  'mitteler-rebbe',
  'tzemach-tzedek',
  'maharash',
  'rashab',
  'rayatz',
  'rebbe',
] as const;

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
    // A video of the niggun sung by the Rebbe or at his farbrengen, shown highlighted above the others.
    rebbeVideo: z
      .object({
        label: z.enum(['rebbe-sings', 'sung-by-rebbe', 'farbrengen']),
        title: z.string(),
        youtube: z.url(),
      })
      .optional(),
    lyrics: z.string().optional(),
    lyricsSource: z.string().optional(),
    // When the community learned the niggun. Optional on purpose.
    learnedOn: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Where the niggun sits on the chain of generations shown on the home page.
    era: z.enum(ERAS).optional(),
    // "rebbeim": composed or taught by the Rebbeim; "chassidim": a niggun of chassidim.
    lane: z.enum(['rebbeim', 'chassidim']).default('rebbeim'),
    // One short line on where the niggun comes from (shown on the chain).
    origin: z.string().optional(),
    // Note color on the home page; a palette color is used when missing.
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
    // A short mood word shown in the quick-listening list.
    mood: z.string().optional(),
    sources: z.array(link).default([]),
    // Set when the niggun is (or was) the "niggun of the week". The one with the latest date is
    // the current one: it is featured on the home page and gets a landing page at /week/<id>/.
    // Process: docs/processes/weekly-niggun.md.
    weekly: z
      .object({
        // The date the week starts (or the day the message goes out).
        date: z.coerce.date(),
        // Optional label for the week, for example the weekly Torah portion.
        weekLabel: z.string().optional(),
        // Optional personal opening line, used in the WhatsApp message and on the landing page.
        intro: z.string().optional(),
      })
      .optional(),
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

// Short chassidic sayings about niggunim, with their source. The one marked "hero" is the home page headline.
const sayings = defineCollection({
  loader: file('./content/sayings.json'),
  schema: z.object({
    order: z.number().int(),
    hero: z.boolean().default(false),
    text: z.string(),
    source: z.string(),
  }),
});

// The Rebbeim on the chain: names, dates and a picture (or a book title page when there is no photo).
const rebbeim = defineCollection({
  loader: file('./content/rebbeim.json'),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    fullName: z.string(),
    // Hebrew date of birth and of passing (day, month and year), plus the civil years only.
    born: z.string(),
    bornYear: z.number().int(),
    passed: z.string().optional(),
    passedYear: z.number().int().optional(),
    image: z.union([z.url(), z.literal('')]).default(''),
    imageKind: z.enum(['portrait', 'title-page']).default('portrait'),
    imageCaption: z.string().default(''),
    imageSource: z.union([z.url(), z.literal('')]).default(''),
    imageCredit: z.string().default(''),
  }),
});

export const collections = { niggunim, community, sayings, rebbeim };

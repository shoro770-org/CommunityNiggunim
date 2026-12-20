import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { t } from './i18n';
import { youtubeId } from './youtube';

// "Niggun of the week" helpers. Process: docs/processes/weekly-niggun.md.

export type Niggun = CollectionEntry<'niggunim'>;
export type WeeklyNiggun = Niggun & { data: Niggun['data'] & { weekly: NonNullable<Niggun['data']['weekly']> } };

/** All niggunim that were a niggun of the week, newest week first. */
export async function getWeeklyNiggunim(): Promise<WeeklyNiggun[]> {
  const all = await getCollection('niggunim', ({ data }) => !data.draft && Boolean(data.weekly));
  return (all as WeeklyNiggun[]).sort((a, b) => b.data.weekly.date.getTime() - a.data.weekly.date.getTime());
}

/** The current niggun of the week (the latest date), if there is one. */
export async function getCurrentWeekly(): Promise<WeeklyNiggun | undefined> {
  return (await getWeeklyNiggunim())[0];
}

const base = () => import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path of the landing page, relative to the site root (includes the base path). */
export function landingPath(id: string): string {
  return `${base()}/week/${id}/`;
}

/** Absolute URL of a path on the deployed site (for WhatsApp links and link previews). */
export function absoluteUrl(path: string): string {
  return new URL(path, import.meta.env.SITE).toString();
}

/** Path of the generated share images (committed under public/weekly/). */
export function cardImagePath(id: string, format: 'square' | 'og'): string {
  return `${base()}/weekly/${id}${format === 'og' ? '-og' : ''}.png`;
}

/** The video to feature: the Rebbe video when there is one, else the first performance. */
export function featuredVideo(data: Niggun['data']): { id: string; title: string; url: string } | undefined {
  const candidates = [
    ...(data.rebbeVideo ? [{ title: data.rebbeVideo.title, url: data.rebbeVideo.youtube }] : []),
    ...data.performances.map((p) => ({ title: p.title, url: p.youtube })),
  ];
  for (const c of candidates) {
    const id = youtubeId(c.url);
    if (id) return { id, ...c };
  }
  return undefined;
}

/** A number in Hebrew letters with gershayim (16 is written 9+7, 787 as 400+300+80+7). */
export function hebrewNumeral(n: number): string {
  // The letters come from the locale file: units 1-9, tens 10-90, hundreds 100-400.
  const units = t('numerals.units');
  const tens = t('numerals.tens');
  const hundreds = t('numerals.hundreds');
  let h = Math.floor((n % 1000) / 100);
  let s = '';
  while (h > 4) {
    s += hundreds[3];
    h -= 4;
  }
  if (h) s += hundreds[h - 1];
  const rest = n % 100;
  // 15 and 16 are written as 9+6 and 9+7, never as a divine name.
  if (rest === 15 || rest === 16) s += units[8] + units[rest - 10];
  else {
    if (rest >= 10) s += tens[Math.floor(rest / 10) - 1];
    if (rest % 10) s += units[(rest % 10) - 1];
  }
  return s.length > 1 ? `${s.slice(0, -1)}\u05F4${s.slice(-1)}` : `${s}\u05F3`;
}

/** A Hebrew date in letters: day, month name and year without the thousands. */
export function hebrewDate(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const month = new Intl.DateTimeFormat('he-u-ca-hebrew', { month: 'long', timeZone: 'UTC' }).format(date);
  return `${hebrewNumeral(Number(get('day')))} ${month} ${hebrewNumeral(Number(get('year')))}`;
}

/** The label shown for the week: the weekLabel when given, else the Hebrew date. */
export function weekLabel(n: WeeklyNiggun): string {
  return n.data.weekly.weekLabel ?? hebrewDate(n.data.weekly.date);
}

/**
 * The WhatsApp message for a weekly niggun. WhatsApp formatting: *bold*, _italic_.
 * The texts live in src/locales/he.json; this only puts them together.
 */
export async function whatsappMessage(n: WeeklyNiggun): Promise<string> {
  const community = await getEntry('community', 'main');
  const lines = [
    `🎶 *${t('weekly.kicker')}: ${n.data.title}*`,
    `_${weekLabel(n)}_`,
    '',
  ];
  if (n.data.weekly.intro) lines.push(n.data.weekly.intro, '');
  lines.push(n.data.summary, '');
  lines.push(`▶️ ${t('weekly.message.cta')}`, absoluteUrl(landingPath(n.id)), '');
  lines.push(`${t('weekly.message.signoff')}`);
  if (community?.data.name) lines.push(`${community.data.name} 🎵`);
  return lines.join('\n');
}

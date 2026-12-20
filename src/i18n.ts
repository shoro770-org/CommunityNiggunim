import he from './locales/he.json';

export type MessageKey = keyof typeof he;

/** Returns the Hebrew UI text for a key. Keys are English; values live in src/locales/he.json. */
export function t(key: MessageKey): string {
  return he[key];
}

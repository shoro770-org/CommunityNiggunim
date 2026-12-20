/** Extracts the video id from the common YouTube URL shapes (watch, youtu.be, shorts, embed). */
export function youtubeId(url: string): string | undefined {
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1) || undefined;
    if (u.searchParams.get('v')) return u.searchParams.get('v') ?? undefined;
    const m = u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{6,})/);
    return m?.[1];
  } catch {
    return undefined;
  }
}

// The WhatsApp message as plain text, built only when WEEKLY_CARDS=1 (by tools/weekly/make-weekly.mjs), never deployed.
import type { APIRoute } from 'astro';
import { getWeeklyNiggunim, whatsappMessage, type WeeklyNiggun } from '../../../weekly';

export async function getStaticPaths() {
  if (process.env.WEEKLY_CARDS !== '1') return [];
  return (await getWeeklyNiggunim()).map((n) => ({ params: { id: n.id }, props: { niggun: n } }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await whatsappMessage((props as { niggun: WeeklyNiggun }).niggun), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });

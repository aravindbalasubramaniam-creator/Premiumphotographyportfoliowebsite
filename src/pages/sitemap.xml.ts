import type { APIRoute } from 'astro';
import { getSessions, getPosts, journalVisible } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const paths = ['/', '/sessions/', '/about/', '/services/', '/enquiry/', '/privacy/'];
  for (const s of await getSessions()) paths.push(`/sessions/${s.id}/`);
  if (await journalVisible()) {
    paths.push('/journal/');
    for (const p of await getPosts()) paths.push(`/journal/${p.id}/`);
  }
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

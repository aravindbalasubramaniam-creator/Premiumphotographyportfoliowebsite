import type { APIRoute } from 'astro';

// Search engines are kept out until launch. Set PUBLIC_ALLOW_INDEXING=true to open the site.
export const GET: APIRoute = ({ site }) => {
  const open = import.meta.env.PUBLIC_ALLOW_INDEXING === 'true';
  const body = open
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', site)}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

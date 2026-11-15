import type { APIRoute } from 'astro';

// Blocks crawlers on the vercel.app staging site; allows them once SITE_URL is accountspoint.com.
export const GET: APIRoute = ({ site }) => {
  const indexable = site?.hostname === 'accountspoint.com';
  const body = indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};

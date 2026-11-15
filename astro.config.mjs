// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL decides canonical URLs and whether search engines may index the site.
// Leave it unset while the site lives on vercel.app (pages are marked noindex);
// set SITE_URL=https://accountspoint.com in Vercel when the domain moves.
const site = process.env.SITE_URL || 'https://accountspoint-website.vercel.app';

export default defineConfig({
  site,
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'never',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  // Old URLs from the previous site, so existing links and rankings carry over.
  redirects: {
    '/why-choose-us': '/about',
    '/career': '/careers',
    '/contact-us': '/contact',
    '/blogs': '/',
    '/resources': '/',
  },
});

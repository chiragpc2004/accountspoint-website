// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// SITE_URL decides canonical URLs and whether search engines may index the site.
// Leave it unset while the site lives on vercel.app (pages are marked noindex);
// set SITE_URL=https://accountspoint.com in Vercel when the domain moves.
const site = process.env.SITE_URL || 'https://accountspoint-website.vercel.app';

export default defineConfig({
  site,
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'never',
  // The kit's markup relies on spaces between inline elements.
  compressHTML: false,
  integrations: [sitemap()],
  // The site is one page. Old URLs (previous site and the first rebuild) land on its sections.
  redirects: {
    '/services': '/#services',
    ...Object.fromEntries(
      [
        'accounting-bookkeeping',
        'bank-reconciliations',
        'bas-preparation',
        'budgeting-forecasting',
        'income-tax-returns',
        'invoice-management',
        'month-year-end-reporting',
        'payroll-processing',
        'receivables-payables',
        'superannuation',
      ].map((s) => [`/services/${s}`, '/#services']),
    ),
    '/about': '/#team',
    '/why-choose-us': '/#team',
    '/careers': '/#contact',
    '/career': '/#contact',
    '/contact': '/#consult',
    '/contact-us': '/#consult',
    '/blogs': '/',
    '/resources': '/',
  },
});

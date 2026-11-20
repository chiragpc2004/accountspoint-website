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
  // Old URLs (previous site and the first rebuild) land on the matching page or section.
  redirects: {
    '/services': '/#services',
    '/services/bas-preparation': '/services/tax-returns-bas',
    '/services/income-tax-returns': '/services/tax-returns-bas',
    '/services/receivables-payables': '/services/accounts-payable-receivable',
    '/services/invoice-management': '/services/accounts-payable-receivable',
    '/services/month-year-end-reporting': '/services/month-end-close',
    '/services/payroll-processing': '/services/payroll-stp',
    '/services/superannuation': '/services/payroll-stp',
    '/services/budgeting-forecasting': '/services/management-reporting-virtual-cfo',
    '/about': '/#team',
    '/why-choose-us': '/how-we-work',
    '/careers': '/#careers',
    '/career': '/#careers',
    '/contact': '/#consult',
    '/contact-us': '/#consult',
    '/blogs': '/',
    '/resources': '/',
  },
});

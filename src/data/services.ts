import { getCollection } from 'astro:content';

export const serviceGroups = {
  books: {
    title: 'Bookkeeping & accounts',
    intro: 'The day-to-day record keeping that everything else depends on.',
  },
  payroll: {
    title: 'Payroll & compliance',
    intro: 'Pay your people correctly and stay on the right side of the regulator.',
  },
  tax: {
    title: 'Tax & planning',
    intro: 'Pay exactly what’s required, nothing more, and plan ahead with confidence.',
  },
} as const;

export async function getServices() {
  const all = await getCollection('services');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const industries = [
  'Creative, marketing & advertising',
  'Manufacturing & production',
  'Logistics & supply chain',
  'Legal & advisory',
  'Hospitality & tourism',
  'Real estate & rentals',
  'Educational institutions',
  'Non-profit organisations',
];

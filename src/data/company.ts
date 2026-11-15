// Single source of truth for company facts. Change a number here and every page updates.
export const company = {
  name: 'Accounts Point',
  tagline: 'Outsourced accounting for growing businesses',
  email: 'info@accountspoint.com',
  phones: [
    { label: 'India', display: '+91 99803 31886', tel: '+919980331886' },
    { label: 'Australia', display: '+61 3 9013 7786', tel: '+61390137786' },
  ],
  address: {
    street: '1466, 14th Main Rd, near Shankar Mutt Rd',
    locality: 'Mahalakshmipuram',
    city: 'Bengaluru',
    region: 'Karnataka',
    country: 'India',
    countryCode: 'IN',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Accounts+Point+Mahalakshmipuram+Bengaluru',
  stats: {
    clients: '200+',
    projects: '500+',
    years: '15+',
    tools: '10+',
    countries: '7',
  },
  countries: [
    'Australia',
    'India',
    'United States',
    'United Kingdom',
    'Singapore',
    'UAE',
    'New Zealand',
  ],
  pricing: {
    currency: 'US$',
    bookkeepingFrom: 10,
    taxReturnsFrom: 15,
  },
  replyPromise: 'within one working day',
  social: {
    linkedin: 'https://www.linkedin.com/company/accounts-point/',
    instagram: 'https://www.instagram.com/accountspoint_/',
    facebook: 'https://www.facebook.com/people/Accounts-Point/100075747411020/',
  },
} as const;

// What the firm does, grouped into the rows the home page lists (from the previous site's ten services).
export const services = [
  {
    name: 'Bookkeeping',
    line: 'Sales, purchases and expenses recorded as they happen',
    value: 'from US$10 an hour',
  },
  {
    name: 'Bank reconciliations',
    line: 'Every bank and card line matched to the ledger',
    value: '',
  },
  {
    name: 'Month and year-end close',
    line: 'Accruals, depreciation and a clean set of reports',
    value: '',
  },
  {
    name: 'Payables and receivables',
    line: 'Bills scheduled, invoices sent and chased',
    value: '',
  },
  {
    name: 'Payroll and superannuation',
    line: 'Pay runs, leave and super through clearing houses',
    value: '',
  },
  { name: 'BAS and GST', line: 'Prepared and reconciled before lodgement', value: '' },
  {
    name: 'Income tax returns',
    line: 'Individuals, companies and trusts',
    value: 'from US$15 an hour',
  },
] as const;

// The three partners, from the previous site.
export const team = [
  {
    name: 'Chidanand Poojarikodi',
    initials: 'CP',
    years: '15+ years',
    line: 'Accounts, audit and tax across IT, FMCG and manufacturing.',
  },
  {
    name: 'Chandrakanth Mendon',
    initials: 'CM',
    years: '13 years',
    line: 'Leads the finance directors who report to clients.',
  },
  {
    name: 'N. Raveendranath Kaushik',
    initials: 'RK',
    years: '11+ years',
    line: 'Costing, budgets, MIS and system migrations.',
  },
] as const;

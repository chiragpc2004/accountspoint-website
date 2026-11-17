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
  replyPromise: 'within one working day',
  social: {
    linkedin: 'https://www.linkedin.com/company/accounts-point/',
    instagram: 'https://www.instagram.com/accountspoint_/',
    facebook: 'https://www.facebook.com/people/Accounts-Point/100075747411020/',
  },
} as const;

// What the firm does, grouped into the rows the home page lists (from the previous site's ten services).
// No prices anywhere on the site: fees are agreed on the free call.
export const services = [
  {
    name: 'Bookkeeping',
    icon: 'book-open',
    line: 'Sales, purchases and expenses recorded as they happen',
  },
  {
    name: 'Bank reconciliations',
    icon: 'landmark',
    line: 'Every bank and card line matched to the ledger',
  },
  {
    name: 'Month and year-end close',
    icon: 'calendar-check',
    line: 'Accruals, depreciation and a clean set of reports',
  },
  {
    name: 'Payables and receivables',
    icon: 'receipt-text',
    line: 'Bills scheduled, invoices sent and chased',
  },
  {
    name: 'Payroll and superannuation',
    icon: 'users',
    line: 'Pay runs, leave and super through clearing houses',
  },
  { name: 'BAS and GST', icon: 'badge-percent', line: 'Prepared and reconciled before lodgement' },
  {
    name: 'Income tax returns',
    icon: 'file-check',
    line: 'Individuals, companies and trusts',
  },
] as const;

// The partners. Bios are from the previous site's About page (N. Raveendranath Kaushik has left the
// firm). years: the figure shown large, with "years in practice"; works: tags taken from the bio.
export const team = [
  {
    name: 'Chidanand Poojarikodi',
    initials: 'CP',
    years: '15+',
    bio: 'Experienced across IT, FMCG and manufacturing, Chidanand specialises in accounts, auditing, taxation and financial services, and helps businesses move their accounting to us smoothly.',
    works: ['Accounts', 'Audit', 'Tax', 'Financial services', 'IT', 'FMCG', 'Manufacturing'],
    linkedin: 'https://in.linkedin.com/in/chidanand-poojarikodi',
  },
  {
    name: 'Chandrakanth Mendon',
    initials: 'CM',
    years: '13',
    bio: 'Chandrakanth brings finance leadership experience helping companies scale. He leads our team of finance directors, improving visibility, efficiency and growth for clients.',
    works: ['Finance leadership', 'Finance directors', 'Scaling companies'],
    linkedin: 'https://in.linkedin.com/in/chandrakanth-mendon-45754b14',
  },
] as const;

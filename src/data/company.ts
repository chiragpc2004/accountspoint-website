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
    currency: '$',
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

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
] as const;

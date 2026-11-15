// Client quotes from the previous site. `featured` ones appear on the home page.
export type Testimonial = { quote: string; name: string; org: string; featured?: boolean };

export const testimonials: Testimonial[] = [
  {
    quote:
      'We were very happy with Accounts Point’s responsiveness, speed and accuracy. They are a pleasure to work with and come highly recommended.',
    name: 'Maja Antonic',
    org: 'Camp California',
    featured: true,
  },
  {
    quote:
      'I am very pleased with Accounts Point. They are professional in their work and very fast in responding. You can always catch hold of them online.',
    name: 'Yee Meng Kum David',
    org: 'Advance Management Consultant, Singapore',
    featured: true,
  },
  {
    quote: 'Great service and good knowledge of Australian organisations. Will use again.',
    name: 'Ronmac Holdings Pty Ltd',
    org: 'Australia',
    featured: true,
  },
  {
    quote: 'Great service provider. Responsive, and provided more than expected.',
    name: 'Jag Karnan',
    org: 'Databacx Pte Ltd, Singapore',
    featured: true,
  },
  {
    quote: 'Excellent and quick service! Everything was delivered as promised.',
    name: 'David',
    org: 'PO Boys Restaurant, USA',
  },
  {
    quote:
      'It has been a pure pleasure to work with Accounts Point. Response time has been fast and all issues are solved professionally.',
    name: 'Luontolife',
    org: 'Michigan, USA',
  },
];

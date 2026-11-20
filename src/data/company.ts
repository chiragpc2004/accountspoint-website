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

// What the firm does: the client's eight services (Services.docx, November 2026). Each has its own
// page at /services/<slug>; the home page shows them as cards. No prices anywhere on the site: fees
// are agreed on the free call. seo: the client's page title and meta description. draft: copy we
// wrote for the client to approve.
export const services = [
  {
    slug: 'accounting-bookkeeping',
    name: 'Bookkeeping',
    title: 'Day-to-day accounting and bookkeeping',
    icon: 'book-open',
    group: 'books',
    tagline: 'Your ledgers, up to date every week, in the software you already use.',
    body: [
      'We handle the routine bookkeeping that keeps a business running: coding bank feeds, entering bills and sales, and filing receipts.',
      'We work directly in QuickBooks, Xero, MYOB, NetSuite, HandiLedger or Wave, so your books are always current and nothing piles up at month-end or tax time.',
    ],
    included: [
      'Daily or weekly coding of bank and card transactions',
      'Entering supplier bills, sales invoices and expense receipts',
      'Maintaining the chart of accounts and GST or sales tax coding',
      'A query list for anything we can’t code with confidence',
    ],
    software: ['QuickBooks', 'Xero', 'MYOB', 'NetSuite', 'HandiLedger', 'Wave'],
    seo: {
      title: 'Outsourced bookkeeping services | Accounts Point',
      description:
        'Day-to-day bookkeeping for Australian and US businesses, in Xero, QuickBooks, MYOB, NetSuite and Wave. Kept up to date every week and reviewed before it reaches you.',
    },
  },
  {
    slug: 'tax-returns-bas',
    name: 'Tax returns and BAS',
    title: 'Tax returns and periodic BAS and IAS',
    icon: 'file-check',
    group: 'tax',
    tagline:
      'Returns and activity statements prepared, checked and ready for you to review and lodge.',
    body: [
      'We prepare Australian tax returns and monthly or quarterly BAS and IAS, in HandiTax, HandiLedger, Xero or MYOB, with full workpapers.',
      'Everything arrives ready for you or your tax agent to review, sign off and lodge.',
    ],
    included: [
      'Individual, sole trader, company, trust and partnership tax returns',
      'Monthly and quarterly BAS, plus IAS for PAYG withholding and instalments',
      'GST reconciliations and supporting workpapers',
      'Year-end tax adjustments and depreciation schedules',
    ],
    software: ['HandiTax', 'HandiLedger', 'Xero', 'MYOB'],
    seo: {
      title: 'Tax return, BAS and IAS preparation | Accounts Point',
      description:
        'Tax returns, BAS and IAS prepared for Australian businesses, with workpapers, in your software and ready for you or your tax agent to review and lodge.',
    },
  },
  {
    slug: 'bank-reconciliations',
    name: 'Bank and account reconciliations',
    title: 'Bank and account reconciliations',
    icon: 'landmark',
    group: 'books',
    tagline: 'Every balance tied out, so you can trust the numbers.',
    body: [
      'We reconcile bank, credit card, loan and clearing accounts every month and investigate anything that doesn’t match.',
      'You get balances that agree to statements, plus a short list of the items that still need an answer.',
    ],
    included: [
      'Bank and credit card reconciliations',
      'Loan, merchant, payment gateway and clearing account reconciliations',
      'Intercompany and suspense account clean-up',
      'A reconciliation report with outstanding items listed',
    ],
    software: ['Xero', 'QuickBooks', 'MYOB', 'NetSuite'],
    seo: {
      title: 'Bank and account reconciliations | Accounts Point',
      description:
        'Monthly bank, credit card, loan and clearing account reconciliations in Xero, QuickBooks, MYOB and NetSuite, with clear reports of outstanding items.',
    },
  },
  {
    slug: 'accounts-payable-receivable',
    name: 'Accounts payable and receivable',
    title: 'Accounts payable and receivable',
    icon: 'receipt-text',
    group: 'books',
    tagline: 'Pay suppliers on time and get paid faster.',
    body: [
      'We manage both sides of cash flow. Supplier bills are checked, approved and scheduled for payment.',
      'Customer invoices go out on time, and overdue balances are followed up. You always know who you owe and who owes you.',
    ],
    included: [
      'Supplier bill entry, matching and payment run preparation',
      'Vendor statement reconciliations',
      'Customer invoicing and receipt allocation',
      'Aged payables and receivables reports, plus debtor follow-up',
    ],
    software: ['Xero', 'QuickBooks', 'MYOB'],
    seo: {
      title: 'Outsourced accounts payable and receivable | Accounts Point',
      description:
        'Outsourced accounts payable and receivable for Australian and US businesses: bills, payment runs, invoicing and debtor follow-up.',
    },
  },
  {
    slug: 'month-end-close',
    name: 'Month-end close and financials',
    title: 'Month-end close and financials',
    icon: 'calendar-check',
    group: 'books',
    tagline: 'A clean close and monthly financials, ready within days of month-end.',
    body: [
      'We close your books every month using a set checklist: accruals, prepayments, depreciation and journal entries, followed by a final review.',
      'You get a profit and loss, a balance sheet and supporting schedules you can rely on, whether for US GAAP or Australian reporting.',
    ],
    included: [
      'Accruals, prepayments, depreciation and adjusting journals',
      'Balance sheet account reconciliations and schedules',
      'Monthly profit and loss, balance sheet and cash flow',
      'Year-end financial statements and workpapers for your accountant or auditor',
    ],
    software: ['QuickBooks', 'Xero', 'NetSuite'],
    seo: {
      title: 'Month-end close and financial statements | Accounts Point',
      description:
        'Month-end close and monthly financial statements for Australian and US businesses, in QuickBooks, Xero and NetSuite. Checklist-driven and reviewed.',
    },
  },
  {
    slug: 'catch-up-clean-up',
    name: 'Catch-up and clean-up',
    title: 'Catch-up and clean-up bookkeeping',
    icon: 'history',
    group: 'books',
    tagline: 'Months behind or a mess to untangle? We fix it.',
    body: [
      'When books have fallen behind or been set up badly, we work through the backlog, correct past errors and rebuild clean, reconciled records.',
      'We also move files from desktop to cloud or between packages, such as QuickBooks to Xero. Clients have told us we fixed long-standing problems that others had given up on.',
    ],
    included: [
      'Catch-up of months or years of unrecorded transactions',
      'Correction of miscoded entries, duplicates and unreconciled balances',
      'Rebuilding the chart of accounts and opening balances',
      'Software conversion and migration, such as desktop to cloud or QuickBooks to Xero',
    ],
    software: ['Xero', 'QuickBooks', 'MYOB'],
    seo: {
      title: 'Catch-up and clean-up bookkeeping | Accounts Point',
      description:
        'Behind on your books? We clear backlogs, fix errors and migrate files to Xero, QuickBooks or MYOB, so your accounts are clean and reconciled again.',
    },
  },
  {
    slug: 'payroll-stp',
    name: 'Payroll and STP',
    title: 'Payroll and Single Touch Payroll',
    icon: 'users',
    group: 'tax',
    tagline: 'Accurate pay runs and compliant reporting, every pay cycle.',
    body: [
      'We process weekly, fortnightly or monthly payroll and prepare Single Touch Payroll (STP) reporting for Australian employers. For US businesses, we handle payroll accounting from ADP and similar providers.',
      'Staff are paid correctly, and payroll costs, super and leave are posted accurately in your books.',
    ],
    included: [
      'Pay run processing and payslips',
      'STP reporting and end-of-year finalisation (Australia)',
      'Superannuation, PAYG withholding and leave reconciliations',
      'Payroll journals and reconciliations from ADP and other providers (US)',
    ],
    software: ['Xero', 'MYOB', 'ADP'],
    seo: {
      title: 'Outsourced payroll and STP | Accounts Point',
      description:
        'Outsourced payroll processing and Single Touch Payroll (STP) for Australian employers, plus payroll accounting for US businesses using ADP.',
    },
  },
  {
    slug: 'management-reporting-virtual-cfo',
    name: 'Management reporting and virtual CFO',
    title: 'Management reporting and virtual CFO',
    icon: 'chart-line',
    group: 'tax',
    tagline: 'Monthly numbers that tell you what’s happening, and what to do next.',
    body: [
      'We turn your monthly accounts into a clear management pack: key figures, trends, budget against actual, and commentary on what changed.',
      'For businesses that need more, we act as a part-time finance controller: budgets, forecasts, revenue recognition and working with your external CPA or auditor, without the cost of a full-time hire.',
    ],
    // draft: the client's document has no list, title or description for this service yet
    included: [
      'A monthly management pack with key figures, trends and commentary',
      'Budget against actual, with what changed and why',
      'Budgets, forecasts and revenue recognition',
      'Working with your external CPA or auditor',
    ],
    software: [],
    seo: {
      title: 'Management reporting and virtual CFO | Accounts Point',
      description:
        'Monthly management packs, budgets, forecasts and part-time finance controller support for growing businesses, without the cost of a full-time hire.',
    },
    draft: true,
  },
] as const;

// Every accounting package the site names, in one list: the home page's software answer uses it, so it
// always covers what the service pages list. Payroll providers (ADP) are named on the payroll page only.
export const software = [
  'Xero',
  'QuickBooks',
  'MYOB',
  'NetSuite',
  'Sage',
  'Zoho Books',
  'FreshBooks',
  'Odoo',
  'Wave',
  'Saasu',
  'Access',
  'HandiLedger',
  'HandiTax',
] as const;

export type Service = (typeof services)[number];
export const serviceUrl = (s: { slug: string }) => `/services/${s.slug}`;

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

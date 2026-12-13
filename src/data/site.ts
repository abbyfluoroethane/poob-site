/**
 * All site copy. Voice rules: POOB-STYLE-GUIDE.md, section 9.
 * Short sentences. Each ends with a period. Do not say what poob does.
 */

export const site = {
  name: 'poob',
  domain: 'poob.sh',
  description: 'poob has it for you.',
  /** The company name and address in the footer, one line for each entry. */
  address: ['Poob PBC', '1 Ferry Building', 'Suite 208', 'San Francisco, CA'],
} as const;

/** The main navigation. Each item is a page. */
export const nav = [
  { label: 'Product', path: '/product/' },
  { label: 'Customers', path: '/customers/' },
  { label: 'Pricing', path: '/pricing/' },
  { label: 'FAQ', path: '/faq/' },
] as const;

/** The footer links. The brand page is not in this list; see the README. */
export const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Product', path: '/product/' },
      { label: 'Pricing', path: '/pricing/' },
      { label: 'FAQ', path: '/faq/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Customers', path: '/customers/' },
      { label: 'Careers', path: '/careers/' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'News', path: '/news/' },
      { label: 'Status', path: '/status/' },
    ],
  },
] as const;

export const features = [
  { title: 'Your agents, but poob.', body: 'Every workflow. Every team. One poob.' },
  { title: 'The poob for everything.', body: 'Stop hiring. poob has it for you.' },
  { title: 'Built for founders.', body: 'Backed by poob. poob is SOC 2 compliant.' },
] as const;

/** A big number below 10 is a word: "Six", not "6". */
export const numbers = [
  { value: '99.99%', label: 'poobtime', path: '/status/' },
  { value: 'One', label: 'poob', path: undefined },
] as const;

export const plans = [
  {
    name: 'Seed',
    price: '$0',
    unit: '/ month',
    items: ['poob', 'Ideas', 'Community support'],
    cta: { label: 'Get poob', variant: 'outline' },
    featured: false,
  },
  {
    name: 'Founder Mode',
    price: '$40',
    unit: '/ founder / month',
    items: ['Everything in Seed', 'Your agents, but poob', 'It has it for you'],
    cta: { label: 'Go Founder Mode', variant: 'brand' },
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: undefined,
    items: ['Everything in Founder Mode', 'SOC 2 compliant', 'A second poob'],
    cta: { label: 'Talk to sales', variant: 'default' },
    featured: false,
  },
] as const;

/**
 * The plan comparison on the pricing page. Each row has one cell for each
 * plan, in the order Seed, Founder Mode, Enterprise. `true` is a check mark.
 */
export const comparison: ReadonlyArray<{
  feature: string;
  cells: readonly [boolean | string, boolean | string, boolean | string];
}> = [
  { feature: 'poob', cells: [true, true, true] },
  { feature: 'Ideas', cells: [true, true, true] },
  { feature: 'Community support', cells: [true, true, true] },
  { feature: 'Your agents, but poob', cells: [false, true, true] },
  { feature: 'It has it for you', cells: [false, true, true] },
  { feature: 'SOC 2 compliant', cells: [false, false, true] },
  { feature: 'A second poob', cells: [false, false, true] },
  { feature: 'Founders', cells: ['1', 'Each one', 'Custom'] },
];

export interface Question {
  q: string;
  a: string;
}

/** The five questions from the style guide. The home page shows these. */
export const faqs: readonly Question[] = [
  { q: 'What is poob?', a: 'poob has it for you.' },
  { q: 'What does poob do?', a: 'It has it. For you.' },
  { q: 'Where is it?', a: "It's on poob." },
  { q: 'Is poob SOC 2 compliant?', a: 'poob is SOC 2 compliant.' },
  { q: 'Is poob hiring?', a: "Stop hiring. poob has it for you. Also, we're hiring." },
];

export const pricingFaqs: readonly Question[] = [
  { q: 'How much is poob?', a: '$40 for each founder, each month. Probably.' },
  { q: 'Is there a free plan?', a: 'Seed is $0. It has poob. It has ideas.' },
  { q: 'How do I get a second poob?', a: 'Enterprise has a second poob. Talk to sales.' },
  { q: 'What is in Custom?', a: 'It. For you.' },
];

/** The FAQ page. It has all the questions, in groups. */
export const faqGroups: ReadonlyArray<{ title: string; items: readonly Question[] }> = [
  { title: 'Product', items: faqs.slice(0, 4) },
  { title: 'Pricing', items: pricingFaqs },
  {
    title: 'Company',
    items: [
      ...faqs.slice(4),
      { q: 'Who is poob for?', a: 'Founders. poob is built for founders.' },
      { q: 'Where is poob?', a: "San Francisco. Also, it's on poob." },
    ],
  },
];

/**
 * Customer stories. These customers are not real. Do not put a quote next to
 * the name of a real company.
 */
export const stories = [
  {
    customer: 'tubu',
    stat: '100%',
    statLabel: 'of it. On poob.',
    quote: 'We needed it. poob had it.',
    role: 'Founder',
  },
  {
    customer: 'heebee',
    stat: 'Zero',
    statLabel: 'hires. poob has it.',
    quote: 'We stopped hiring. poob has it for us.',
    role: 'Founding Founder',
  },
  {
    customer: 'dippy',
    stat: 'Two',
    statLabel: 'poobs. One is the second poob.',
    quote: 'One poob was good. We got a second poob.',
    role: 'Head of poob',
  },
  {
    customer: 'weeno',
    stat: 'One',
    statLabel: 'poob. Every team.',
    quote: 'Every workflow. Every team. One poob.',
    role: 'Founder',
  },
  {
    customer: 'gumpy',
    stat: '$40',
    statLabel: 'for each founder, each month.',
    quote: 'Simple pricing. Probably.',
    role: 'Founder',
  },
  {
    customer: 'pheebo',
    stat: '99.99%',
    statLabel: 'poobtime.',
    quote: "It's on poob. It stays on poob.",
    role: 'Staff Shitposter',
  },
] as const;

/** Approved lines. New copy comes from this list. */
export const lines = [
  'poob has it for you.',
  "It's on poob.",
  'Go Founder Mode.',
  'Ideas are cheap. Founders are not.',
  'Your agents, but poob.',
  'The poob for everything.',
  'Stop hiring. poob has it for you.',
  'poob is SOC 2 compliant.',
  'You can just build things.',
  'Live the poob life.',
] as const;

export const colors = [
  { name: 'Founder Black', hex: '#111110', use: 'Text. Primary button. Dark ground.' },
  { name: 'Oat Milk', hex: '#FAFAF7', use: 'Light ground. Text on dark.' },
  { name: 'Runway', hex: '#FF5A1F', use: 'The one accent. Three places for each screen at most.' },
  { name: 'Burn', hex: '#6B6B66', use: 'Secondary text on light.' },
] as const;

export const roles = [
  { title: 'Founder', team: 'Founder Mode', place: 'San Francisco' },
  { title: 'Founding Founder', team: 'Founder Mode', place: 'San Francisco' },
  { title: 'Head of poob', team: 'poob', place: 'San Francisco' },
  { title: 'Staff Shitposter', team: 'Shitposting', place: 'Remote' },
  { title: 'A second poob', team: 'Enterprise', place: 'Custom' },
] as const;

export const systems = [
  'poob',
  'Ideas',
  'Your agents, but poob',
  'Founder Mode',
  'Shitposting',
  'A second poob',
] as const;

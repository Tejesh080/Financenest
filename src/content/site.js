// Curated site configuration. Every fact here is taken from the live
// financenest.au site (captured 1 December 2026).
import { PAGES } from './pages.generated.js';
import { CALCULATOR_CONTENT } from './calculators.generated.js';

export const SITE = {
  name: 'The Finance Nest',
  tagline: 'Your Trusted Finance Partners',
  local: 'Your local brokers',
  live: 'https://www.financenest.au',
  phone: { display: '08 8332 0857', tel: 'tel:0883320857' },
  email: 'enquiries@financenest.au',
  office: {
    label: 'Ashford, Adelaide',
    address: '69 Anzac Hwy, Ashford SA 5035, Australia',
    directions: 'https://www.google.com/maps/dir//69+Anzac+Hwy%2c+Ashford+SA+5035%2c+Australia',
    embed: 'https://www.google.com/maps?q=69+Anzac+Hwy,+Ashford+SA+5035,+Australia&z=16&output=embed',
  },
  kyabram: {
    label: 'Kyabram',
    phone: '03 5852 1432', tel: 'tel:0358521432', email: 'kyabram@financenest.au',
    hours: [['Monday to Friday', '9am - 5pm'], ['Weekends', 'Closed']],
    maps: 'https://maps.app.goo.gl/hAVyvhjqE1sw6WRz8',
  },
  serviceAreas: 'Ashford, Adelaide, Wayville, Goodwood and surrounds',
  getStarted: 'https://applynow.finance/31828/the-finance-nest/b99120c5-f45a-434d-bf5b-8dbcb5fb9da9#/get-started',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61565120768475',
    instagram: 'https://www.instagram.com/thefinancenestadelaide/?locale=sl&hl=en',
    google: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0x6ab0cff32d52bbed:0x9f334a0144f94a81?source=g.page.m._',
  },
  instagramHandle: '@thefinancenestadelaide',
  instagramUrl: 'https://www.instagram.com/thefinancenestadelaide',
  youtube: 'https://www.youtube.com/channel/UCJes288IQ-PIQ1XJhQGYvjg',
  googleReviews: 'https://search.google.com/local/reviews?placeid=ChIJ7btSLfPPsGoRgUr5RAFKM58',
  hashtag: '#BROKERSWORKFORYOU',
  legal: {
    licence: 'Simply Freedom Pty Ltd ABN 71 665 875 203 is authorised under BLSSA Pty Ltd Australian Credit Licence 391237',
    terms: 'https://lmg-broker.s3.ap-southeast-2.amazonaws.com/brokers/www.financenest.com.au/ngdppgi3.ubz.pdf',
    disclaimer: 'The information provided on this site is on the understanding that it is for illustrative and discussion purposes only. Whilst all care and attention is taken in its preparation any party seeking to rely on its content or otherwise should make their own enquiries and research to ensure its relevance to your specific personal and business requirements and circumstances. Terms, conditions, fees and charges may apply. Normal lending criteria apply. Rates subject to change. Approved applicants only.',
  },
  formSources: ['Google (online search)', 'Customer review site', 'Social media', 'Referred by someone I know', 'Local event', 'Existing customer', 'Other'],
  calcNote: 'Note: The results from this calculator should be used as an indication only. Results do not represent either quotes or pre-qualifications for a loan. The specific details of your loan will be provided to you in your loan contract. It is advised that you get in touch with us before taking out a loan so that we can provide you with advice that is tailored to your situation.',
  calcNoteAdviser: 'Note: The results from this calculator should be used as an indication only. Results do not represent either quotes or pre-qualifications for a loan. The specific details of your loan will be provided to you in your loan contract. It is advised that you consult your financial adviser before taking out a loan.',
};

// Services ------------------------------------------------------------------
const lead = (path) => {
  const p = PAGES[path];
  const t = (p?.hero?.html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return t && t.length <= 190 ? t : (p?.description || '').trim();
};

export const SERVICES = [
  { id: 'first-home-loans', group: 'home', path: '/home-loans/first-home-loans', title: 'First Home Loans', icon: 'key' },
  { id: 'next-home-loans', group: 'home', path: '/home-loans/next-home-loans', title: 'Next Home Loans', icon: 'homeUp' },
  { id: 'refinancing', group: 'home', path: '/home-loans/refinancing', title: 'Refinancing', icon: 'refresh' },
  { id: 'investment-loans', group: 'home', path: '/home-loans/investment-loans', title: 'Investment Loans', icon: 'chart' },
  { id: 'pre-approval', group: 'home', path: '/home-loans/pre-approval', title: 'Pre-approval', icon: 'badge' },
  { id: 'self-employed', group: 'home', path: '/home-loans/self-employed', title: 'Self Employed', icon: 'briefcase' },
  { id: 'personal-loans', group: 'other', path: '/other-loans/personal-loans', title: 'Personal Loans', icon: 'wallet' },
  { id: 'commercial-loans', group: 'other', path: '/other-loans/commercial-loans', title: 'Commercial Loans', icon: 'building' },
  { id: 'asset-finance', group: 'other', path: '/other-loans/asset-finance', title: 'Asset Finance', icon: 'tool' },
  { id: 'car-loans', group: 'other', path: '/other-loans/car-loans', title: 'Car Loans', icon: 'car' },
  { id: 'business-loans', group: 'other', path: '/other-loans/business-loans', title: 'Business Loans', icon: 'store' },
  { id: 'construction-loans', group: 'other', path: '/other-loans/construction-loans', title: 'Construction Loans', icon: 'crane' },
  { id: 'smsf-loans', group: 'other', path: '/other-loans/smsf-loans', title: 'SMSF Loans', icon: 'nest' },
].map((s) => ({ ...s, blurb: lead(s.path), image: PAGES[s.path]?.hero?.image || null }));

export const GROUPS = {
  home: { title: 'Home Loans', path: '/home-loans' },
  other: { title: 'Other Loans', path: '/other-loans' },
};

// Calculators ---------------------------------------------------------------
const CALC_META = [
  ['borrowing-power-calculator', 'borrowing-power', 'home', 'scale'],
  ['extra-mortgage-repayments-calculator', 'extra-repayments', 'home', 'plusCircle'],
  ['loan-comparison-calculator', 'loan-comparison', 'home', 'compare'],
  ['honeymoon-rate-loan-calculator', 'honeymoon', 'home', 'spark'],
  ['loan-repayment-calculator', 'loan-repayment', 'home', 'calendar'],
  ['mortgage-offset-calculator', 'mortgage-offset', 'home', 'shield'],
  ['lump-sum-repayment-calculator', 'lump-sum', 'home', 'coins'],
  ['split-loan-calculator', 'split-loan', 'home', 'split'],
  ['budget-planner-calculator', 'budget-planner', 'budget', 'pie'],
  ['stamp-duty-calculator', 'stamp-duty', 'budget', 'stamp'],
  ['savings-planner-calculator', 'savings-planner', 'budget', 'piggy'],
  ['personal-loan-repayment-calculator', 'personal-loan', 'personal', 'wallet'],
  ['credit-card-calculator', 'credit-card', 'personal', 'card'],
  ['car-loan-calculator', 'car-loan', 'other', 'car'],
  ['income-tax-calculator', 'income-tax', 'other', 'receipt'],
  ['balloon-payment-calculator', 'balloon-payment', 'other', 'balloon'],
];

export const CALCULATORS = CALC_META.map(([slug, engine, cat, icon]) => {
  const c = CALCULATOR_CONTENT.pages[slug];
  const short = CALCULATOR_CONTENT.hub.groups.flatMap((g) => g.items).find((i) => i.href.endsWith(slug));
  return {
    slug, engine, cat, icon, path: `/calculators-tools/${slug}`,
    name: short ? short.title : c.h1, summary: short ? short.text : '', ...c,
  };
});

export const CALC_GROUPS = [
  { id: 'home', title: 'Home loan calculators', label: 'Home Loan Calculators' },
  { id: 'budget', title: 'Budgeting calculators', label: 'Budgeting Calculators' },
  { id: 'personal', title: 'Personal loan calculators', label: 'Personal Loan Calculators' },
  { id: 'other', title: 'Other calculators', label: 'Other Calculators' },
];
// The live hub lists some calculators in two groups; keep the same membership.
export const CALC_HUB = CALCULATOR_CONTENT.hub;

// Navigation --------------------------------------------------------------
export const NAV = [
  { id: 'home', label: 'Home Loans', kind: 'mega', group: 'home' },
  { id: 'other', label: 'Other Loans', kind: 'mega', group: 'other' },
  {
    id: 'tools', label: 'Calculators & Tools', kind: 'mega',
    links: [
      { title: 'Compare Rates', path: '/calculators-tools/compare-rates', icon: 'percent', d: 'Compare the lowest rates from over 60 banks and lenders.' },
      { title: 'Calculators', path: '/calculators-tools/calculators', icon: 'calculator', d: 'Use our selection of home and personal loan calculators to help you calculate how much you can borrow, figure out how much you need to set aside for stamp duty and more.' },
      { title: 'Financial Difficulty and Hardship Hub', path: '/calculators-tools/financial-difficulty-and-hardship-hub', icon: 'lifebuoy', d: 'Have your home loan repayments increased to a level you are no longer comfortable with? Get in touch.' },
    ],
  },
  {
    id: 'about', label: 'About', kind: 'mega',
    links: [
      { title: 'Our Team', path: '/about/our-team', icon: 'users' },
      { title: 'Working With A Broker', path: '/about/working-with-a-broker', icon: 'handshake' },
      { title: 'Our Partners', path: '/about/our-partners', icon: 'link' },
      { title: 'Kyabram', path: '/about/kyabram', icon: 'pin' },
      { title: 'Hundred For Our Homeless', path: '/about/hundred-for-our-homeless', icon: 'heart' },
    ],
  },
  {
    // Secondary resources, grouped so they are easy to find (the live site keeps
    // Podcast and Q & A under About and Blog and FAQs in the footer).
    id: 'resources', label: 'Resources', kind: 'mega',
    links: [
      { title: 'Blog', path: '/blog', icon: 'doc', d: 'Read the latest tips, tricks and insights into home loans, mortgages, the property market and finance.' },
      { title: 'Frequently Asked Questions', path: '/frequently-asked-questions', icon: 'info', d: 'All your questions answered (jargon free).' },
      { title: 'Podcast', path: '/about/podcast', icon: 'mic', d: 'Conversations, insights, and stories from the world of finance, business, and community.' },
      { title: 'Q & A', path: '/about/q-and-a', icon: 'video', d: 'Q & A with the team at The Finance Nest' },
    ],
  },
  { id: 'contact', label: 'Contact', kind: 'link', path: '/contact' },
];

export const FOOTER_COLS = [
  { title: 'Home Loans', links: SERVICES.filter((s) => s.group === 'home').map((s) => ({ label: s.title, path: s.path })) },
  { title: 'Other Loans', links: SERVICES.filter((s) => s.group === 'other').map((s) => ({ label: s.title, path: s.path })) },
  { title: 'Calculators & Tools', links: [
    { label: 'Compare Rates', path: '/calculators-tools/compare-rates' },
    { label: 'Calculators', path: '/calculators-tools/calculators' },
    { label: 'Financial Difficulty and Hardship Hub', path: '/calculators-tools/financial-difficulty-and-hardship-hub' },
  ] },
  { title: 'About', links: [
    { label: 'Our Team', path: '/about/our-team' },
    { label: 'Working With A Broker', path: '/about/working-with-a-broker' },
    { label: 'Our Partners', path: '/about/our-partners' },
    { label: 'Podcast', path: '/about/podcast' },
    { label: 'Jenna Devenport', path: '/about/jenna-devenport-' },
    { label: 'Dustin McMahon', path: '/about/dustin-mcmahon' },
    { label: 'Denholm Ashton', path: '/about/denholm-ashton' },
    { label: 'Peter Bardadyn', path: '/about/peter-bardadyn' },
    { label: 'Alberto Curiel', path: '/about/alberto-curiel' },
    { label: 'Ritesh Sharma', path: '/about/ritesh-sharma' },
  ] },
  { title: 'More', links: [
    { label: 'Blog', path: '/blog' },
    { label: 'Frequently Asked Questions', path: '/frequently-asked-questions' },
    { label: 'Feedback and Complaints', path: '/feedback-and-complaints' },
    { label: 'Get started', path: 'https://applynow.finance/31828/the-finance-nest/b99120c5-f45a-434d-bf5b-8dbcb5fb9da9#/get-started' },
  ] },
];

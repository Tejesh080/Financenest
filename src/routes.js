// Route table: every page of the live site plus the two loan hubs.
import { SERVICES, CALCULATORS } from './content/site.js';
import { TEAM } from './content/team.generated.js';
import { homePage, homeMeta } from './pages/home.js';
import { servicePage, serviceMeta, loansHub } from './pages/loans.js';
import { calcHubPage, calcHubMeta, calcPage, calcMeta } from './pages/calculators.js';
import { ratesPage, ratesMeta } from './pages/rates.js';
import { teamPage, teamMeta, profilePage, profileMeta } from './pages/team.js';
import { brokerPage, partnersPage, kyabramPage, homelessPage, podcastPage, qaPage, aboutMeta } from './pages/about.js';
import { blogPage, blogMeta, faqPage, faqMeta, contactPage, contactMeta, legalPage, legalMeta, hardshipPage, hardshipMeta, notFoundPage } from './pages/resources.js';

const R = new Map();
const add = (path, render, meta, section = '') => R.set(path, { path, render, meta, section });

add('/', homePage, () => homeMeta, '');
add('/home-loans', () => loansHub('home'), () => ({ title: 'Home Loans | The Finance Nest', description: 'Like the homes on your wishlist, no two loans are the same.' }), 'home');
add('/other-loans', () => loansHub('other'), () => ({ title: 'Other Loans | The Finance Nest', description: 'Access over 100 lenders in one place.' }), 'other');
for (const s of SERVICES) add(s.path, () => servicePage(s.path), () => serviceMeta(s.path), s.group);

add('/calculators-tools/calculators', calcHubPage, calcHubMeta, 'tools');
for (const c of CALCULATORS) add(c.path, () => calcPage(c.slug), () => calcMeta(c.slug), 'tools');
add('/calculators-tools/compare-rates', ratesPage, ratesMeta, 'tools');
add('/calculators-tools/financial-difficulty-and-hardship-hub', hardshipPage, hardshipMeta, 'tools');

add('/about/our-team', teamPage, teamMeta, 'about');
for (const m of TEAM.filter((x) => x.profile)) add(m.profile.path, () => profilePage(m.id), () => profileMeta(m.id), 'about');
add('/about/working-with-a-broker', brokerPage, aboutMeta.broker, 'about');
add('/about/our-partners', partnersPage, aboutMeta.partners, 'about');
add('/about/kyabram', kyabramPage, aboutMeta.kyabram, 'about');
add('/about/hundred-for-our-homeless', homelessPage, aboutMeta.homeless, 'about');
add('/about/podcast', podcastPage, aboutMeta.podcast, 'about');
add('/about/q-and-a', qaPage, aboutMeta.qa, 'about');

add('/blog', blogPage, blogMeta, 'more');
add('/frequently-asked-questions', faqPage, faqMeta, 'more');
add('/contact', contactPage, contactMeta, 'contact');
add('/feedback-and-complaints', () => legalPage('/feedback-and-complaints', 'Feedback and Complaints'), () => legalMeta('/feedback-and-complaints'), 'more');
add('/franchise-privacy-policy', () => legalPage('/franchise-privacy-policy', 'Privacy Policy'), () => legalMeta('/franchise-privacy-policy'), 'more');

export const ROUTES = R;
export const NOT_FOUND = { path: '/404', render: notFoundPage, meta: () => ({ title: 'Page not found | The Finance Nest', description: '' }), section: '' };

/** Normalise a path: drop trailing slash (except root) and query strings. */
export function normalise(p) {
  let path = (p || '/').split('?')[0];
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, '');
  // The live site uses a trailing hyphen in one profile URL; accept both forms.
  if (!R.has(path) && R.has(`${path}-`)) path = `${path}-`;
  return path;
}

export function resolve(p) {
  const path = normalise(p);
  return R.get(path) || { ...NOT_FOUND, render: () => notFoundPage(path) };
}

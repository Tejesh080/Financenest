// Site search (command palette). Indexes pages, loans, calculators, team,
// FAQs and blog articles from the same content modules the pages use.
import { html, href, strip } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { SITE, SERVICES, CALCULATORS, NAV } from '../content/site.js';
import { TEAM } from '../content/team.generated.js';
import { FAQ_GROUPS } from '../content/faqs.generated.js';
import { BLOG } from '../content/blog.generated.js';

let INDEX = null;
const norm = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '');

function build() {
  const items = [];
  const push = (o) => items.push({ ...o, hay: norm(`${o.t} ${o.d || ''} ${o.k || ''}`) });
  push({ kind: 'Page', ico: 'home', t: 'Home', d: SITE.tagline, to: '/' });
  push({ kind: 'Page', ico: 'grid', t: 'Home Loans', d: 'All home loans', to: '/home-loans' });
  push({ kind: 'Page', ico: 'grid', t: 'Other Loans', d: 'All other loans', to: '/other-loans' });
  for (const s of SERVICES) push({ kind: s.group === 'home' ? 'Home loan' : 'Other loan', ico: s.icon, t: s.title, d: s.blurb, to: s.path });
  for (const c of CALCULATORS) push({ kind: 'Calculator', ico: c.icon, t: c.name, d: c.summary, k: c.h1, to: c.path });
  for (const n of NAV) for (const l of n.links || []) push({ kind: 'Page', ico: l.icon || 'arrow', t: l.title, d: l.d || '', to: l.path });
  push({ kind: 'Page', ico: 'doc', t: 'Blog', d: 'Homes, Loans & Mortgages Blog', to: '/blog' });
  push({ kind: 'Page', ico: 'info', t: 'Frequently Asked Questions', d: 'Your questions answered', to: '/frequently-asked-questions' });
  push({ kind: 'Page', ico: 'mail', t: 'Contact', d: `${SITE.phone.display} · ${SITE.email}`, k: SITE.office.address, to: '/contact' });
  push({ kind: 'Page', ico: 'scale', t: 'Feedback and Complaints', d: 'What to do if you have a dispute or complaint?', to: '/feedback-and-complaints' });
  push({ kind: 'Page', ico: 'shield', t: 'Privacy Policy', d: 'How we collect and manage personal information', to: '/franchise-privacy-policy' });
  for (const m of TEAM) push({ kind: 'Team', ico: 'users', t: m.name, d: m.role, k: `${m.email} ${m.mobile}`, to: m.profile ? m.profile.path : `/about/our-team~${m.id}` });
  FAQ_GROUPS.forEach((g) => g.items.forEach((it) => push({ kind: 'FAQ', ico: 'info', t: it.q, d: strip(it.a_html).slice(0, 120), to: '/frequently-asked-questions', faq: it.q })));
  for (const p of BLOG.posts) push({ kind: 'Article', ico: 'doc', t: p.title, d: 'Opens on financenest.au', to: p.href, ext: true });
  return items;
}

export function search(q, limit = 24) {
  if (!INDEX) INDEX = build();
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) {
    const featured = ['Borrowing power calculator', 'Compare Rates', 'First Home Loans', 'Refinancing', 'Stamp duty calculator', 'Our Team', 'Contact'];
    return INDEX.filter((it) => featured.some((f) => norm(it.t) === norm(f))).slice(0, 8);
  }
  const scored = [];
  for (const it of INDEX) {
    if (!terms.every((t) => it.hay.includes(t))) continue;
    const title = norm(it.t);
    let s = 0;
    for (const t of terms) {
      if (title.startsWith(t)) s += 6;
      else if (title.includes(` ${t}`)) s += 4;
      else if (title.includes(t)) s += 2;
      else s += 0.5;
    }
    s += { Page: 3, 'Home loan': 3, 'Other loan': 3, Calculator: 2.5, Team: 2, FAQ: 1, Article: 0 }[it.kind] || 0;
    scored.push([s, it]);
  }
  return scored.sort((a, b) => b[0] - a[0]).slice(0, limit).map((x) => x[1]);
}

export function renderResults(list, q) {
  if (!list.length) return html`<p class="empty">No results for “${q}”. Try “refinance”, “stamp duty” or a broker's name.</p>`;
  const groups = new Map();
  for (const it of list) {
    const g = it.kind === 'Home loan' || it.kind === 'Other loan' ? 'Loans' : it.kind === 'Page' ? 'Pages' : it.kind === 'Calculator' ? 'Calculators' : it.kind === 'Team' ? 'Team' : it.kind === 'FAQ' ? 'FAQs' : 'Articles';
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(it);
  }
  let i = 0;
  return html`${[...groups].map(([g, items]) => html`<p class="group">${q ? g : 'Popular'}</p>${items.map((it) => {
    const id = `res-${i++}`;
    const target = it.ext ? html` href="${it.to}" target="_blank" rel="noopener"` : html` href="${href(it.to)}"`;
    return html`<a class="res" role="option" id="${id}" aria-selected="false"${target}${it.faq ? html` data-faq="${it.faq}"` : ''}>
      <span class="ico">${icon(it.ico || 'arrow')}</span>
      <span style="min-width:0"><span class="t">${it.t}</span>${it.d ? html`<span class="d">${it.d}</span>` : ''}</span>
      <span class="kind">${it.ext ? html`${it.kind} ${icon('arrowUpRight')}` : it.kind}</span>
    </a>`;
  })}`)}`;
}

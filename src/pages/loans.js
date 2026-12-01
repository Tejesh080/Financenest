// Service pages (Home Loans and Other Loans) and the two loan hubs.
import { html } from '../lib/html.js';
import { SITE, SERVICES, GROUPS, CALCULATORS } from '../content/site.js';
import { PAGES } from '../content/pages.generated.js';
import { TEAM } from '../content/team.generated.js';
import { renderBlocks } from '../components/blocks.js';
import { ctaBand, sectionHead, enquiryForm, teamFaces, toolCard } from '../components/ui.js';
import { pageHero, relatedServices, svcRow, HOME_CRUMB, callFloat, phoneAfter } from './shared.js';

export function servicePage(path) {
  const p = PAGES[path];
  const svc = SERVICES.find((s) => s.path === path);
  const g = GROUPS[svc.group];
  const trail = [HOME_CRUMB, { label: g.title, path: g.path }, { label: svc.title, path }];
  return html`${pageHero({
    trail,
    eyebrow: g.title,
    title: p.hero.h1,
    leadHtml: p.hero.html,
    buttons: p.hero.buttons,
    image: p.hero.image,
    float: callFloat(),
    after: phoneAfter(),
  })}
  ${renderBlocks(p.blocks)}
  ${relatedServices(svc)}
  ${ctaBand()}`;
}

const HUB_LEAD = {
  home: 'Like the homes on your wishlist, no two loans are the same.',
  other: 'Access over 100 lenders in one place.',
};
const HUB_CALCS = {
  home: ['borrowing-power', 'loan-repayment', 'stamp-duty', 'extra-repayments'],
  other: ['personal-loan', 'car-loan', 'balloon-payment', 'credit-card'],
};

export function loansHub(group) {
  const g = GROUPS[group];
  const list = SERVICES.filter((s) => s.group === group);
  const calcs = HUB_CALCS[group].map((e) => CALCULATORS.find((c) => c.engine === e));
  return html`${pageHero({
    trail: [HOME_CRUMB, { label: g.title, path: g.path }],
    eyebrow: SITE.local,
    title: g.title,
    lead: HUB_LEAD[group],
    buttons: [{ label: 'Get Started', href: SITE.getStarted }, { label: 'Ask a question', href: '#/contact~questionform' }],
    after: phoneAfter(),
  })}
  <section class="section-tight bg-paper" aria-label="${g.title}">
    <div class="container">
      <ul class="svc-list">${list.map((s, i) => svcRow(s, i))}</ul>
    </div>
  </section>
  <section class="section bg-band">
    <div class="container">
      ${sectionHead({ eyebrow: 'Calculators & Tools', title: 'Calculators', lead: 'Use our selection of home and personal loan calculators to help you calculate how much you can borrow, figure out how much you need to set aside for stamp duty and more.' })}
      <div class="tools-grid">${calcs.map((c) => toolCard({ title: c.name, text: c.summary, path: c.path }))}</div>
    </div>
  </section>
  ${enquiryForm({ heading: 'Get in touch with your local broker', sub: 'Your local expert will be in touch soon', anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-paper' })}
  ${ctaBand()}`;
}

export const serviceMeta = (path) => {
  const p = PAGES[path];
  return { title: p.title, description: p.description, footnotes: p.footnotes || [] };
};

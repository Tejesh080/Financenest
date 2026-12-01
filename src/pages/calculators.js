// Calculators hub and the 16 native calculator pages.
import { html, cx, linkAttrs, fixHtml } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { SITE, CALCULATORS, CALC_GROUPS, CALC_HUB } from '../content/site.js';
import { TEAM } from '../content/team.generated.js';
import { calcMount } from '../components/calc-ui.js';
import { ctaBand, enquiryForm, teamFaces, toolCard, btn } from '../components/ui.js';
import { pageHero, HOME_CRUMB, phoneAfter } from './shared.js';

const TOOLS = { label: 'Calculators & Tools', path: '/calculators-tools/calculators' };

export function calcHubPage() {
  const groups = CALC_HUB.groups.map((g, i) => ({ ...g, id: CALC_GROUPS[i] ? CALC_GROUPS[i].id : `g${i}` }));
  return html`${pageHero({
    trail: [HOME_CRUMB, TOOLS],
    eyebrow: 'Calculators & Tools',
    title: CALC_HUB.h1,
    leadHtml: CALC_HUB.html,
    buttons: CALC_HUB.buttons && CALC_HUB.buttons.length ? CALC_HUB.buttons : [{ label: 'Get started', href: SITE.getStarted }],
    after: phoneAfter(),
  })}
  ${groups.map((g, gi) => html`<section class="${cx('section', gi % 2 ? 'bg-band' : 'bg-paper')}" id="${g.id}" aria-labelledby="${g.id}-h">
    <div class="container">
      <header class="section-head solo reveal">
        <p class="eyebrow sh-label">${String(gi + 1).padStart(2, '0')} · Calculators</p>
        <div class="sh-title"><h2 class="h2" id="${g.id}-h">${g.title}</h2></div>
      </header>
      <div class="tools-grid">${g.items.map((it) => toolCard({ title: it.title, text: it.text, href: it.href }))}</div>
    </div>
  </section>`)}
  ${enquiryForm({ heading: 'Get in touch with your local broker', sub: 'Your local expert will be in touch soon', anchor: 'questionform', faces: teamFaces(TEAM), bg: groups.length % 2 ? 'bg-band' : 'bg-paper' })}
  ${ctaBand()}`;
}

export function calcPage(slug) {
  const c = CALCULATORS.find((x) => x.slug === slug);
  const related = CALCULATORS.filter((x) => x.cat === c.cat && x.slug !== slug).slice(0, 3);
  const more = related.length < 3 ? CALCULATORS.filter((x) => x.slug !== slug && !related.includes(x)).slice(0, 3 - related.length) : [];
  const form = c.form || { heading: 'Get in touch with your local broker', sub: 'Your local expert will be in touch soon' };
  return html`${pageHero({
    trail: [HOME_CRUMB, TOOLS, { label: c.h1, path: c.path }],
    eyebrow: CALC_GROUPS.find((g) => g.id === c.cat)?.label || 'Calculators',
    title: c.h1,
    leadHtml: c.lead_html,
    buttons: [{ label: 'Jump to calculator', href: `#${c.path}~calculator` }],
    after: phoneAfter(),
  })}
  <section class="section-tight bg-paper" id="calculator" aria-label="${c.h1}">
    <div class="container">${calcMount(c)}</div>
  </section>
  <section class="section bg-band">
    <div class="container">
      <div class="split">
        <div class="reveal">
          <p class="eyebrow">${c.name}</p>
          <h2 class="h2 about-h">${c.heading || c.h1}</h2>
          <div class="prose prose-lead">${fixHtml(c.body_html)}</div>
          <div class="cluster side-actions">${(c.buttons || []).map((b, i) => btn({ label: b.label, to: b.href, variant: i === 0 ? 'gold' : 'ghost', size: 'lg', ico: i === 0 ? 'arrowUpRight' : false }))}${phoneAfter()}</div>
        </div>
        <aside class="reveal" style="--d:120ms" aria-label="Other calculators">
          <p class="eyebrow">More calculators</p>
          <div class="tools-list">
            ${[...related, ...more].map((x) => toolCard({ title: x.name, text: x.summary, path: x.path }))}
          </div>
          <p class="all-link"><a class="link-arrow"${linkAttrs('/calculators-tools/calculators')}>All calculators ${icon('arrow')}</a></p>
        </aside>
      </div>
    </div>
  </section>
  ${enquiryForm({ heading: form.heading, sub: form.sub, anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-paper' })}
  ${ctaBand()}`;
}

export const calcHubMeta = () => ({ title: CALC_HUB.title, description: CALC_HUB.description });
export const calcMeta = (slug) => {
  const c = CALCULATORS.find((x) => x.slug === slug);
  return { title: c.title, description: c.description };
};

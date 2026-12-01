// Compare rates. The live page loads rates client-side from the Loan Market
// rates service; this concept shows the snapshot captured on 1 December 2026
// with the same fields and the same disclaimers.
import { html, raw, cx, linkAttrs, fixHtml } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { SITE } from '../content/site.js';
import { media } from '../lib/media.js';
import { PAGES } from '../content/pages.generated.js';
import { RATES } from '../content/rates.generated.js';
import { LOGO_TONE } from '../content/logo-tones.generated.js';
import { TEAM } from '../content/team.generated.js';
import { ctaBand, enquiryForm, teamFaces } from '../components/ui.js';
import { pageHero, HOME_CRUMB, phoneAfter } from './shared.js';

const P = PAGES['/calculators-tools/compare-rates'];
const fmtDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });

// The live site supplies reversed (mostly white) lender logos for dark tiles; the few dark or coloured marks get a light tile.
const logoTone = (url) => (!url ? 'tile-none' : LOGO_TONE[String(url).replace(/&amp;/g, '&').split('?')[0]] === 'dark' ? 'tile-light' : 'tile-dark');

export function rateRow(r, i) {
  const feats = r.features || [];
  return html`<article class="rate" data-i="${i}" data-type="${/fixed/i.test(r.rateType || '') ? 'fixed' : /variable/i.test(r.rateType || '') ? 'variable' : 'other'}" data-rate="${parseFloat(r.rate)}" data-comp="${parseFloat(r.comparison)}" data-monthly="${parseFloat(String(r.monthly).replace(/[^0-9.]/g, ''))}" data-offset="${String(feats.some((f) => /offset/i.test(f.label) && f.ok))}" data-redraw="${String(feats.some((f) => /redraw/i.test(f.label) && f.ok))}" data-name="${`${r.lender} ${r.product}`.toLowerCase()}">
    <div class="row">
      <div class="${cx('logo', logoTone(r.logo))}">${r.logo ? html`<img src="${media(r.logo)}" alt="" loading="lazy" data-fallback>` : ''}</div>
      <div class="prod">${r.tag ? html`<span class="tag">${r.tag}</span>` : ''}<b>${r.lender}</b><span>${r.product}</span></div>
      <div class="fig main"><b>${r.rate}</b><span>${(r.rateType || '').toLowerCase().replace(/^./, (c) => c.toUpperCase())} rate</span></div>
      <div class="fig"><b>${r.comparison}</b><span>Comparison rate*</span></div>
      <div class="fig"><b>${r.monthly}</b><span>Monthly repayments*</span></div>
      <button type="button" class="toggle" data-c="rate-toggle" aria-expanded="false" aria-controls="rate-more-${i}" aria-label="Show details for ${r.lender}">${icon('chevron')}</button>
    </div>
    <div class="figs-m" aria-hidden="true"><div class="fig"><b>${r.rate}</b><span>Rate</span></div><div class="fig"><b>${r.comparison}</b><span>Comparison*</span></div><div class="fig"><b>${r.monthly}</b><span>Monthly*</span></div></div>
    <div class="more" id="rate-more-${i}"><div><div class="in">
      <div>
        <p class="small kind"><strong>${r.repaymentType}</strong> · ${r.loans}</p>
        ${r.description ? html`<p class="small muted">${r.description}</p>` : ''}
        <div class="cluster"><a class="btn btn-gold btn-sm" href="${SITE.getStarted}" target="_blank" rel="noopener"><span>Get started</span>${icon('arrowUpRight')}</a><a class="btn btn-ghost btn-sm"${linkAttrs('/contact~questionform')}><span>Ask us about this loan</span>${icon('arrow')}</a></div>
      </div>
      <ul class="feat-list">${feats.map((f) => html`<li class="${f.ok ? 'ok' : 'no'}">${icon(f.ok ? 'check' : 'cross')}<span>${f.label}</span></li>`)}</ul>
    </div></div></div>
  </article>`;
}

export function ratesPage() {
  const crit = RATES.criteria.replace(/\.\.\.$/, '').split('|').map((s) => s.trim()).filter(Boolean);
  const form = P.blocks.find((b) => b.t === 'form');
  return html`${pageHero({
    trail: [HOME_CRUMB, { label: 'Calculators & Tools', path: '/calculators-tools/calculators' }, { label: 'Compare Rates', path: '/calculators-tools/compare-rates' }],
    eyebrow: 'Calculators & Tools',
    title: P.hero.h1,
    leadHtml: P.hero.html,
    buttons: P.hero.buttons && P.hero.buttons.length ? P.hero.buttons : [{ label: 'Get started', href: SITE.getStarted }],
    after: phoneAfter(),
  })}
  <section class="section-tight bg-paper" aria-label="Home loan rates">
    <div class="container" data-c="rates">
      <div class="snapshot-note reveal">${icon('info')}<p><strong>Snapshot captured ${fmtDate(RATES.captured)}.</strong> On the live site this table loads current rates from the Loan Market rates service each time the page opens. This concept shows ${RATES.records.length} results captured from that table so the layout can be reviewed.</p></div>
      <div class="criteria reveal" aria-label="Search criteria">${crit.map((c) => html`<span class="tag">${c}</span>`)}</div>
      <div class="rates-tools reveal">
        <div class="left">
          <div class="segmented" role="group" aria-label="Rate type">
            <button type="button" data-rtype="all" aria-pressed="true">All</button>
            <button type="button" data-rtype="variable" aria-pressed="false">Variable</button>
            <button type="button" data-rtype="fixed" aria-pressed="false">Fixed</button>
          </div>
          <button type="button" class="chip" data-rfeat="offset" aria-pressed="false">${icon('check')} Offset account</button>
          <button type="button" class="chip" data-rfeat="redraw" aria-pressed="false">${icon('check')} Redraw available</button>
        </div>
        <div class="left">
          <div class="searchbar">${icon('search')}<input class="input" type="search" placeholder="Search lenders" aria-label="Search lenders" data-rsearch></div>
          <label class="sr-only" for="rate-sort">Sort by</label>
          <select class="select sort" id="rate-sort" data-rsort>
            <option value="rate">Sort: Lowest Interest</option>
            <option value="comp">Sort: Comparison</option>
            <option value="monthly">Sort: Repayments</option>
          </select>
        </div>
      </div>
      <p class="small muted rcount" data-rcount aria-live="polite">Showing ${RATES.records.length} results</p>
      <div class="rate-list">${RATES.records.map(rateRow)}</div>
      <p class="calc-msg" data-rempty hidden>No loans match these filters. Try removing a filter.</p>
      <div class="prose small reveal rates-fine">${raw(fixHtml(RATES.disclaimer_html))}</div>
    </div>
  </section>
  ${enquiryForm({ heading: form ? form.heading : 'Ask us a question', sub: form ? form.sub : "We're here to help", anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-paper rule-top' })}
  ${ctaBand()}`;
}

export const ratesMeta = () => ({ title: P.title, description: P.description, footnotes: P.footnotes || [] });

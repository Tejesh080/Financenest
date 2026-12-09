// Home page, "Quiet ledger" direction.
// A short page built around three starting points (Buying, Refinancing, Investing).
// Order: hero, starting points with a compact loan index, how we work, calculator,
// trust (one client quote, then the lenders), about us with the team, FAQs, latest, contact.
// All copy comes from the live home page blocks or the live service pages. The parts that are
// shortened here (full roster, ten reviews, loan descriptions, Instagram grid) stay in full
// on their own pages.
import { html, raw, cx, linkAttrs, fixHtml, strip, href } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { asset } from '../lib/assets.js';
import { media } from '../lib/media.js';
import { SITE, SERVICES, GROUPS, CALCULATORS } from '../content/site.js';
import { PAGES } from '../content/pages.generated.js';
import { TEAM } from '../content/team.generated.js';
import { REVIEWS } from '../content/reviews.generated.js';
import { getStarted, btn, sectionHead, reviewFeature, enquiryForm, accordion, teamFaces, mark } from '../components/ui.js';
import { miniModel, MC_W, MC_H } from '../lib/minichart.js';
import { BLOG } from '../content/blog.generated.js';
import { INSTAGRAM } from '../content/instagram.js';
import { money } from '../lib/format.js';

const P = PAGES['/'];
const block = (t) => P.blocks.find((b) => b.t === t);
const svc = (id) => SERVICES.find((s) => s.id === id);
const pad = (n) => String(n).padStart(2, '0');
const FOOTNOTES = P.footnotes.map((f) => strip(f));
const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

// ---------------------------------------------------------------- 1. hero
function hero() {
  const b = block('hero');
  const words = b.h1.split(' ');
  const lines = [words.slice(0, 2).join(' '), words.slice(2).join(' ')];
  // Words first, centred on indigo: label, headline, lead, the main action, then three quick starts that open the matching
  // loan tab further down. The photograph follows as a rounded card. The floating header sits over the top of the indigo.
  // The canvas behind it all carries the strands (see strands() in behaviors.js). It is decoration, so it is hidden from
  // assistive technology and stays empty without script.
  return html`<section class="hero on-dark" id="hero" aria-labelledby="hero-title">
    <canvas class="strands" data-c="strands" data-set="hero" aria-hidden="true"></canvas>
    <div class="hero-inner container">
      <div class="hero-head">
        <p class="eyebrow fade-up"><span class="nw">${SITE.local}</span><span class="sep" aria-hidden="true">/</span><span class="nw">${SITE.office.label}</span></p>
        <h1 class="display" id="hero-title"><span class="ln"><span class="ln-in" style="--d:90ms">${mark(lines[0], 'Trusted')}</span></span> <span class="ln"><span class="ln-in" style="--d:200ms">${lines[1]}</span></span></h1>
      </div>
      <div class="hero-side fade-up" style="--d:340ms">
        <p class="hero-sub">${b.sub}</p>
        <div class="hero-actions">
          ${getStarted('gold', 'lg')}
          ${b.buttons.map((x) => btn({ label: x.label, to: x.href, variant: 'ghost', size: 'lg', ico: false, cls: 'hero-ask' }))}
          <a class="hero-phone" href="${SITE.phone.tel}">${icon('phone')}<span>Or call ${SITE.phone.display}</span></a>
        </div>
        <div class="hero-starts" role="group" aria-label="Jump to our loans">
          ${STARTS.map((st, i) => btn({ label: st.label, to: '/~loans', variant: 'peri', ico: false, cls: 'hero-start', attrs: ` data-anchor="loans" data-start="${i}"` }))}
        </div>
      </div>
    </div>
    <figure class="hero-media container">
      <div class="hero-card"><img src="${asset('adelaide-riverbank')}" alt="Mortgage and Finance Brokers in Ashford" width="1440" height="380" fetchpriority="high" decoding="async"></div>
      <figcaption class="figcap hero-cap"><span>${SITE.office.label}</span><span>${SITE.serviceAreas}</span></figcaption>
    </figure>
  </section>`;
}

// ---------------------------------------------------------------- 2. three starting points, then every loan by name
// The question on each photograph is the opening line of the live service page it leads to.
// The tools are the links those live pages already show.
const BORROW = ['How much can I borrow?', '/calculators-tools/borrowing-power-calculator'];
const DUTY = ['How much is Stamp Duty?', '/calculators-tools/stamp-duty-calculator'];
const STARTS = [
  { label: 'Buying', q: 'Buying your first or next home?', ids: ['first-home-loans', 'next-home-loans'], pos: '50% 0%', tools: [BORROW, DUTY] },
  { label: 'Refinancing', q: 'Looking to refinance your home loan?', ids: ['refinancing'], pos: '43% 50%', tools: [['How much could I save by switching loans?', '/calculators-tools/loan-comparison-calculator'], ['Compare rates', '/calculators-tools/compare-rates']] },
  { label: 'Investing', q: 'Sliding into your second property?', ids: ['investment-loans'], pos: '47% 50%', tools: [BORROW, DUTY] },
];

function startTab(st, i) {
  return html`<button type="button" class="pc-tab" role="tab" id="pc-tab-${i}" aria-selected="${String(i === 0)}" aria-controls="pc-panel-${i}" tabindex="${i === 0 ? '0' : '-1'}">
    <span class="n">${pad(i + 1)}</span>
    <span class="tt">${st.label}</span>
    <span class="go" aria-hidden="true">${icon('arrow')}</span>
  </button>`;
}

function startPanel(st, i) {
  const items = st.ids.map(svc);
  const on = i === 0;
  return html`<div class="pc-panel" role="tabpanel" id="pc-panel-${i}" aria-labelledby="pc-tab-${i}" data-on="${String(on)}"${on ? '' : raw(' inert')} style="--pos:${st.pos}">
    <div class="pc-photo"><img src="${media(items[0].image.src)}" alt="" width="1750" height="460" loading="lazy" decoding="async"><p class="pc-q">${st.q}</p></div>
    <div class="pc-body">
      <ul class="pc-items">
        ${items.map((s) => html`<li class="pc-item">
          <h3><a${linkAttrs(s.path)}><span>${s.title}</span>${icon('arrow')}</a></h3>
          <p>${s.blurb}</p>
        </li>`)}
      </ul>
      <div class="pc-aside">
        <p class="label">Calculators and tools</p>
        <ul class="pc-tools">
          ${st.tools.map(([t, to]) => html`<li><a${linkAttrs(to)}><span>${t}</span>${icon('arrow')}</a></li>`)}
        </ul>
        ${getStarted('gold')}
      </div>
    </div>
  </div>`;
}

function loanIndex() {
  const col = (key) => {
    const g = GROUPS[key];
    const list = SERVICES.filter((s) => s.group === key);
    // The link to the whole group is the last cell. When the loans fill whole rows it gets a row of its own,
    // so the two lists end together and no cell is left empty.
    const all = html`<li class="${cx('lx-all', list.length % 2 === 0 && 'lx-all-wide')}"><a class="lx-row"${linkAttrs(g.path)}><span class="ico" aria-hidden="true">${icon('grid')}</span><span class="lx-t">All ${g.title.toLowerCase()}</span>${icon('arrow')}</a></li>`;
    return html`<section aria-labelledby="lx-${key}">
      <header class="lx-head"><h3 id="lx-${key}">${g.title}</h3></header>
      <ul class="lx-list">
        ${list.map((s) => html`<li><a class="lx-row"${linkAttrs(s.path)}><span class="ico" aria-hidden="true">${icon(s.icon)}</span><span class="lx-t">${s.title}</span>${icon('arrow')}</a></li>`)}
        ${all}
      </ul>
    </section>`;
  };
  return html`<div class="lx reveal">${col('home')}${col('other')}</div>`;
}

// The live home page describes each loan in one short paragraph. They stay on the page, one click away,
// so the index above can stay a plain list of names.
function loanNotes() {
  const items = block('loanTypes').items;
  return html`<details class="lx-notes reveal">
    <summary><span>About each loan</span><span class="pm" aria-hidden="true"></span></summary>
    <ul class="lx-notes-list">
      ${items.map((it) => html`<li><h4><a${linkAttrs(it.href)}>${it.title}</a></h4><p>${it.text}</p></li>`)}
    </ul>
  </details>`;
}

function paths() {
  return html`<section class="section-tight paths-sec" id="loans" aria-labelledby="loans-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'Our loans', titleHtml: '<span id="loans-h">Like the homes on your wishlist, <em class="mk">no two loans</em> are the same.</span>' })}
      <div class="pc reveal" data-c="paths">
        <div class="pc-tabs" role="tablist" aria-label="Choose where you are starting">${STARTS.map(startTab)}</div>
        <div class="pc-stage">${STARTS.map(startPanel)}</div>
      </div>
      ${loanIndex()}
      ${loanNotes()}
    </div>
  </section>`;
}

// ---------------------------------------------------------------- 3. process
function process() {
  const b = block('process');
  return html`<section class="section-tight bg-accent process" id="how" aria-labelledby="px-h">
    <div class="container">
      ${sectionHead({ eyebrow: 'How we work', titleHtml: `<span id="px-h">${b.heading}</span>`, leadHtml: b.html })}
      <ol class="steps">
        ${b.items.map((it, i) => html`<li class="step reveal" style="--d:${i * 80}ms">
          <span class="n"><span class="num">${pad(i + 1)}</span></span>
          <h3>${it.title}${i === 3 ? html`<sup>2</sup>` : ''}</h3>
          <div class="prose">${fixHtml(it.html.replace(/^<li>\s*|\s*<\/li>$/g, ''))}</div>
        </li>`)}
      </ol>
      <p class="fine"><sup>2</sup>${FOOTNOTES[1].replace(/^2\s*/, '')}</p>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- 4. calculator
function miniCalc() {
  const c = CALCULATORS.find((x) => x.engine === 'loan-repayment');
  const s = { amount: 400000, rate: 5, years: 25 };
  const m = miniModel(s);
  const range = (key, label, v, min, max, step, shown) => html`<div class="mc-field">
    <div class="mc-top"><label for="mc-${key}">${label}</label><output data-out="${key}" for="mc-${key}">${shown}</output></div>
    <input class="range" type="range" id="mc-${key}" data-key="${key}" min="${min}" max="${max}" step="${step}" value="${v}" style="--p:${((v - min) / (max - min)) * 100}%">
  </div>`;
  return html`<section class="section-tight calc-sec" id="calc" aria-labelledby="mc-h">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Calculator',
        titleHtml: `<span id="mc-h">${c.h1}</span>`,
        leadHtml: c.lead_html,
        actions: html`<a class="link-arrow"${linkAttrs('/calculators-tools/calculators')}>All ${CALCULATORS.length} calculators ${icon('arrow')}</a>`,
      })}
      <div class="mini-calc reveal" data-c="mini-calc">
        <div class="mc-in">
          ${range('amount', 'Loan amount', s.amount, 50000, 2000000, 5000, money(s.amount))}
          ${range('rate', 'Interest rate', s.rate, 1, 12, 0.05, `${s.rate.toFixed(2)}%`)}
          ${range('years', 'Loan term', s.years, 5, 30, 1, `${s.years} years`)}
          <p class="fine">Principal and interest, repayments monthly. ${SITE.calcNote}</p>
        </div>
        <div class="mc-out">
          <p class="label">Monthly repayments</p>
          <p class="fig" data-res="payment" aria-live="polite">${money(m.payment)}</p>
          <dl class="stats">
            <div><dt>Total interest payable</dt><dd data-res="interest">${money(m.totalInterest)}</dd></div>
            <div><dt>Total repayments</dt><dd data-res="total">${money(m.total)}</dd></div>
          </dl>
          <figure class="mc-chart">
            <svg viewBox="0 0 ${MC_W} ${MC_H}" preserveAspectRatio="none" role="img" aria-label="Loan balance falling to zero over the term">
              <path data-area d="${m.area}"/>
              <path data-line d="${m.line}" fill="none" vector-effect="non-scaling-stroke"/>
            </svg>
            <figcaption><span>Today</span><span>Loan balance</span><span data-res="years">${m.years} years</span></figcaption>
          </figure>
          <a class="btn btn-ghost btn-lg btn-block"${linkAttrs(c.path)}><span>Open the full calculator</span>${icon('arrow')}</a>
        </div>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- 5. trust: one client quote, then the lenders
// One of the ten live Google reviews is set large, in full and unaltered. All ten are on the About and Our team pages.
const QUOTE_BY = 'Patrick Strolz';

function trust() {
  const b = block('lenders');
  const r = REVIEWS.find((x) => x.name === QUOTE_BY);
  return html`<section class="section bg-ink on-dark trust" id="lenders" aria-labelledby="lenders-h">
    <canvas class="strands" data-c="strands" data-set="band" aria-hidden="true"></canvas>
    <div class="container">
      ${r ? html`<div class="pull reveal">
        <p class="eyebrow">Client stories</p>
        ${reviewFeature(r)}
      </div>` : ''}
      <div class="lenders-grid">
        <div class="lenders-copy reveal">
          <p class="eyebrow">Choice</p>
          <h2 class="h2" id="lenders-h">Access over <em class="mk">100 lenders</em> in one place.<sup>1</sup></h2>
          <div class="cluster">${btn({ label: 'Compare rates', to: '/calculators-tools/compare-rates', variant: 'ghost', size: 'lg' })}</div>
          <p class="fine"><sup>1</sup>${FOOTNOTES[0].replace(/^1\s*/, '')}</p>
        </div>
        <figure class="board reveal" style="--d:120ms" data-c="board">
          <img src="${media(b.img)}" alt="Logos of lenders on the Loan Market panel" width="1000" height="500" loading="lazy" decoding="async" data-fallback>
          <p class="fallback">The lender panel image loads from financenest.au when you are online.</p>
        </figure>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- 6. about us, with the team as faces
function people() {
  const t = block('team-overview');
  const about = P.blocks.find((x) => x.t === 'html' && /About The Finance Nest/.test(x.html));
  const paras = (about.html.match(/<p>[\s\S]*?<\/p>/g) || []).filter((p) => !/Phone:|Email:/.test(p));
  const heading = strip((t.html.match(/<h2>(.*?)<\/h2>/) || [])[1] || 'Meet your team of local brokers.');
  const names = [...t.html.matchAll(/<h5>(.*?)<\/h5>/g)].map((m) => strip(m[1]));
  const team = names.map((n) => TEAM.find((m) => m.name === n)).filter(Boolean);
  const face = (m, i) => html`<li class="crew-m reveal" style="--d:${(i % 5) * 50}ms">
    <a${linkAttrs(m.profile ? m.profile.path : `/about/our-team~${m.id}`)}>
      <span class="photo ph">${m.photo ? html`<img src="${asset(m.photo)}" alt="" width="220" height="220" loading="lazy" decoding="async">` : html`<span class="mono" aria-hidden="true">${initials(m.name)}</span>`}</span>
      <span class="nm">${m.name}</span>
    </a>
  </li>`;
  return html`<section class="section-tight people" id="about" aria-labelledby="about-h">
    <div class="container">
      <div class="about-grid reveal">
        <p class="eyebrow ag-label">About us</p>
        <div class="ag-main">
          <h2 class="h2" id="about-h">About The Finance Nest</h2>
          <figure class="team-photo"><img src="${asset('team-group')}" alt="The Finance Nest team" width="1100" height="615" loading="lazy" decoding="async"></figure>
        </div>
        <div class="ag-side">
          <div class="prose">${fixHtml(paras.join(''))}</div>
          <div class="about-contact">
            <h3 class="h4">Get in Touch</h3>
            <p>Phone: <a href="${SITE.phone.tel}">${SITE.phone.display}</a></p>
            <p>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
          </div>
        </div>
      </div>
      <div class="crew-head reveal">
        <h3 class="h3" id="tm-h">${heading}</h3>
        <a class="link-arrow"${linkAttrs('/about/our-team')}>Roles and contact details ${icon('arrow')}</a>
      </div>
      <ul class="crew" aria-labelledby="tm-h">${team.map(face)}</ul>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- 7. FAQ
function faq() {
  const b = block('faq');
  const more = (b.buttons && b.buttons[0]) || { label: 'View more FAQs', href: '#/frequently-asked-questions' };
  return html`<section class="section-tight bg-band faq-sec" id="faqs" aria-labelledby="fq-h">
    <div class="container">
      <div class="faq-grid reveal">
        <header class="faq-head">
          <p class="eyebrow">FAQs</p>
          <h2 class="h2" id="fq-h">${b.heading}</h2>
          ${btn({ label: more.label, to: more.href, variant: 'ghost' })}
        </header>
        <div class="faq-list">${accordion(b.items, { id: 'home-faq' })}</div>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- 8. latest: three articles beside the Instagram posts (six, then six more behind a toggle)
function latest() {
  const blog = block('blogTeaser');
  const article = (it, i) => html`<li class="article reveal" style="--d:${i * 70}ms">
    <a href="${it.href}" target="_blank" rel="noopener">
      <span class="photo"><img src="${media(it.img)}" alt="" width="360" height="240" loading="lazy" decoding="async"></span>
      <span class="t">${it.title}</span>
      <span class="m">Read more ${icon('arrowUpRight')}</span>
    </a>
  </li>`;
  const I = INSTAGRAM;
  const tile = (p) => html`<li><a class="ig-tile" href="https://www.instagram.com/p/${p.id}" target="_blank" rel="noopener" aria-label="${p.caption} (opens Instagram)">
    <img src="${asset(p.img)}" alt="" width="432" height="498" loading="lazy" decoding="async">
    <span class="kind" aria-hidden="true">${icon(p.kind === 'video' ? 'play' : 'instagram')}</span>
    <span class="cap" aria-hidden="true">${p.caption}</span>
  </a></li>`;
  return html`<section class="section-tight latest" id="latest" aria-labelledby="ar-h">
    <div class="container">
      <div class="latest-grid">
        <div>
          <header class="lt-head reveal">
            <div><p class="eyebrow">News and insights</p><h2 class="h3" id="ar-h">${blog.heading}</h2></div>
            <a class="link-arrow"${linkAttrs('/blog')}>Browse all ${BLOG.posts.length} articles ${icon('arrow')}</a>
          </header>
          <ul class="articles">${blog.items.map(article)}</ul>
        </div>
        <div>
          <header class="lt-head reveal">
            <div><p class="eyebrow">${SITE.hashtag}</p><h3 class="h3">Follow us on Instagram</h3></div>
            <a class="link-arrow" href="${I.url}" target="_blank" rel="noopener">${I.handle} ${icon('arrowUpRight')}</a>
          </header>
          <ul class="ig-grid reveal">${I.posts.slice(0, 6).map(tile)}</ul>
          ${I.posts.length > 6 ? html`<details class="ig-more">
            <summary><span>More posts</span><span class="pm" aria-hidden="true"></span></summary>
            <ul class="ig-grid">${I.posts.slice(6).map(tile)}</ul>
          </details>` : ''}
        </div>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- where you are (wide screens with a pointer only)
// A small column of dots at the right edge. The one you are in is filled; hover or focus names it. Out of sight over the opening photograph.
const RAIL = [['hero', 'Top'], ['loans', 'Our loans'], ['how', 'How we work'], ['calc', 'Calculator'], ['lenders', 'Lenders'], ['about', 'About us'], ['faqs', 'FAQs'], ['latest', 'News and insights'], ['questionform', 'Ask a question']];
function rail() {
  return html`<nav class="rail" aria-label="On this page" data-c="rail"><ol>${RAIL.map(([id, label]) => html`<li><a href="${href('/~' + id)}" data-anchor="${id}"><span>${label}</span></a></li>`)}</ol></nav>`;
}

export function homePage() {
  const form = block('form');
  return html`<div class="home">
    ${hero()}
    ${paths()}
    ${process()}
    ${miniCalc()}
    ${trust()}
    ${people()}
    ${faq()}
    ${latest()}
    ${enquiryForm({ heading: form.heading, sub: form.sub, anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-band', markWord: 'question' })}
    ${rail()}
  </div>`;
}

export const homeMeta = { title: P.title, description: P.description, footnotes: P.footnotes };

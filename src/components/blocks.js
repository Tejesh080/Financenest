// Renders the typed content blocks extracted from each live page.
// Text is used verbatim; only presentation changes.
import { html, raw, cx, href, linkAttrs, fixHtml, strip, esc } from '../lib/html.js';
import { icon } from './icons.js';
import { media } from '../lib/media.js';
import { asset } from '../lib/assets.js';
import { SITE, CALCULATORS } from '../content/site.js';
import { TEAM } from '../content/team.generated.js';
import { btn, sectionHead, accordion, reviewsSection, enquiryForm, toolCard, img, teamFaces, demoNote } from './ui.js';
import { calcMount } from './calc-ui.js';

const calcByPath = (p) => CALCULATORS.find((c) => p && (p.endsWith(c.slug) || p.endsWith(c.slug + '/')));
const btns = (list = [], first = '') => list.map((b, i) => btn({ label: b.label, to: b.href, variant: i === 0 ? first : 'ghost' }));
const cleanLi = (h) => String(h || '').replace(/^<li>\s*|\s*<\/li>$/g, '');

function intro(b, fallbackTitle = '') {
  const it = b.intro;
  const title = it ? strip(it.title_html || it.title) : '';
  const lead = it?.html || '';
  if (!title && !fallbackTitle) return '';
  return { title: title || fallbackTitle, lead };
}

// ------------------------------------------------------------------ prose
// A text block that opens with a heading reads as a set of titled rows: each heading sits in the
// left column and its text in the right, divided by fine rules. Source headings use whatever level
// the CMS author picked (h3 to h5), so they are all set as section headings here. Blocks that do
// not open with a heading keep the single text column.
function splitRows(h) {
  const src = String(h || '').trim();
  if (!/^<h[1-6]\b/i.test(src) || /<(div|section|table|blockquote|figure)\b/i.test(src)) return null;
  const parts = src.split(/(<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>)/i);
  const rows = [];
  for (let i = 1; i < parts.length; i += 2) {
    const title = strip(parts[i]);
    const body = parts[i + 1] || '';
    if (!title && rows.length) rows[rows.length - 1].body += body;
    else if (title) rows.push({ title, body });
  }
  return rows.length ? rows : null;
}

function prose(b, bg) {
  const rows = !b.intro ? splitRows(b.html) : null;
  if (rows) {
    const extra = (b.images && b.images.length) || (b.buttons && b.buttons.length);
    return html`<section class="${cx('section block-prose', bg)}">
      <div class="container">
        <div class="bp-rows">
          ${rows.map((r) => html`<div class="bp-row reveal"><h2 class="${cx('h3', r.title.length > 70 && 'is-long')}">${r.title}</h2>${strip(r.body) ? html`<div class="prose">${fixHtml(r.body)}</div>` : ''}</div>`)}
        </div>
        ${extra ? html`<div class="bp solo"><div class="bp-body reveal">
          ${(b.images || []).map((im) => html`<figure class="photo bp-img">${img(im.src, im.alt)}</figure>`)}
          ${b.buttons?.length ? html`<div class="cluster bp-actions">${btns(b.buttons, '')}</div>` : ''}
        </div></div>` : ''}
      </div>
    </section>`;
  }
  const hasHeadingFirst = /^<h[2-6]/.test(b.html || '');
  return html`<section class="${cx('section block-prose', bg)}">
    <div class="container">
      <div class="${cx('bp', !b.intro && 'solo')}">
        ${b.intro ? html`<div class="bp-side reveal"><p class="eyebrow">${strip(b.intro.title_html)}</p></div>` : ''}
        <div class="${cx('bp-body reveal')}">
          <div class="${cx('prose', !hasHeadingFirst && 'prose-lead')}">${fixHtml(b.html)}</div>
          ${(b.images || []).map((im) => html`<figure class="photo bp-img">${img(im.src, im.alt)}</figure>`)}
          ${b.buttons?.length ? html`<div class="cluster bp-actions">${btns(b.buttons, '')}</div>` : ''}
        </div>
      </div>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ steps
// Some source blocks give the same call to action twice: once as a link inside the lead
// text and once as a button. The button is kept, the repeated link is dropped.
const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
function dropRepeatedLinks(h, buttons = []) {
  if (!h || !buttons.length) return h || '';
  const labels = new Set(buttons.map((x) => plain(x.label)));
  return String(h)
    .replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, (m, inner) => (labels.has(plain(inner)) ? '' : m))
    .replace(/<p>\s*<\/p>/g, '')
    .trim();
}

// The source export flattens nested lists, so a nested item appears twice: inside its parent and again on
// its own. An untitled item whose text already sits inside an earlier item is that second copy and is dropped.
function dedupeItems(items = []) {
  const seen = [];
  return items.filter((it) => {
    const text = plain(it.html);
    const dup = !it.title && text && seen.some((t) => t.includes(text));
    seen.push(plain(`${it.title} ${it.html}`));
    return !dup;
  });
}

function steps(b, bg) {
  const variant = (b.variant || []).join(' ');
  const items = dedupeItems(b.items);
  const title = strip(b.heading_html || b.heading) || (b.intro && strip(b.intro.title_html)) || '';
  const lead = dropRepeatedLinks(b.html || (b.intro && b.intro.html) || '', b.buttons);
  const side = (eyebrow) => html`<div class="sticky reveal">
    ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ''}
    <h2 class="h2">${title}</h2>
    ${lead ? html`<div class="lead prose">${fixHtml(lead)}</div>` : ''}
    ${b.buttons?.length ? html`<div class="cluster side-actions">${btns(b.buttons, '')}</div>` : ''}
  </div>`;
  if (variant.includes('bullets-num')) {
    return html`<section class="${cx('section', bg)}">
      <div class="container">
        <div class="split">
          ${side(b.intro && b.heading ? strip(b.intro.title_html) : 'Step by step')}
          <ol class="nlist">
            ${items.map((it, i) => html`<li class="reveal">
              <span class="n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
              <div><h3>${it.title}</h3><div class="prose">${fixHtml(cleanLi(it.html))}</div></div>
            </li>`)}
          </ol>
        </div>
      </div>
    </section>`;
  }
  if (variant.includes('bullets-ticks')) {
    return html`<section class="${cx('section', bg)}">
      <div class="container">
        <div class="split">
          ${side('')}
          <div class="ticks">${items.map((it) => html`<div class="tick-item reveal"><span class="mark">${icon('check')}</span><div><h3>${it.title}</h3><div class="prose">${fixHtml(cleanLi(it.html))}</div></div></div>`)}</div>
        </div>
      </div>
    </section>`;
  }
  // plain / lined
  const lined = b.heading_html ? esc(strip(b.heading_html)).match(/^(.*?):\s*(.*)$/) : null;
  return html`<section class="${cx('section', bg)}">
    <div class="container">
      <div class="split">
        <div class="sticky reveal">
          ${lined ? html`<p class="eyebrow">${lined[1]}</p>` : ''}
          <h2 class="h2">${lined ? raw(lined[2]) : title}</h2>
          ${lead ? html`<div class="lead prose">${fixHtml(lead)}</div>` : ''}
          ${b.buttons?.length ? html`<div class="cluster side-actions">${btns(b.buttons, '')}</div>` : ''}
        </div>
        <div class="plain-list">${items.map((it) => html`<div class="plain-item reveal"><h3>${it.title}</h3><div class="prose">${fixHtml(cleanLi(it.html))}</div></div>`)}</div>
      </div>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ cards: explorer (tabs) or commitment list
let exCount = 0;
function cards(b, bg) {
  const it = intro(b);
  const title = it ? it.title : strip(b.heading_html || b.heading);
  const items = b.items.filter((x) => x.title);
  const asGrid = /ethic|commit/i.test(title + (b.heading || ''));
  const head = sectionHead({ title, leadHtml: it?.lead || '', eyebrow: asGrid ? 'Our commitment' : 'Know your options' });
  if (asGrid) {
    return html`<section class="${cx('section', bg)}"><div class="container">${head}
      <div class="feature-grid">${items.map((x, i) => html`<article class="feature-card reveal" style="--d:${i * 60}ms"><span class="k">${String(i + 1).padStart(2, '0')}</span><h3>${x.title}</h3><div class="prose">${fixHtml(x.html)}</div></article>`)}</div>
      ${b.buttons?.length ? html`<div class="cluster side-actions">${btns(b.buttons, '')}</div>` : ''}
    </div></section>`;
  }
  const data = items.map((x) => ({ t: x.title, h: String(fixHtml(x.html)) }));
  const ex = `ex${++exCount}`;
  return html`<section class="${cx('section', bg)}">
    <div class="container">
      ${head}
      <div class="explorer reveal" data-c="explorer">
        <div class="tabs" role="tablist" aria-label="${title}">
          ${items.map((x, i) => html`<button type="button" class="tab" role="tab" id="${ex}-tab-${i}" aria-selected="${String(i === 0)}" aria-controls="${ex}-panel" data-i="${i}"><span class="idx">${String(i + 1).padStart(2, '0')}</span><span class="tt">${x.title}</span>${icon('arrow')}</button>`)}
        </div>
        <div class="panel" id="${ex}-panel" role="tabpanel" aria-labelledby="${ex}-tab-0" aria-live="polite">
          <div class="swap">
            <span class="count">${String(1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}</span>
            <h3>${items[0].title}</h3>
            <div class="prose">${fixHtml(items[0].html)}</div>
          </div>
          <div class="ex-nav"><button type="button" data-step="-1" aria-label="Previous">${icon('arrowLeft')}</button><button type="button" data-step="1" aria-label="Next">${icon('arrow')}</button></div>
          <script type="application/json" data-items>${raw(JSON.stringify(data).replace(/</g, '\\u003c'))}</script>
        </div>
      </div>
      ${b.buttons?.length ? html`<div class="cluster reveal side-actions">${btns(b.buttons, '')}</div>` : ''}
    </div>
  </section>`;
}

// ------------------------------------------------------------------ quicklinks
function quicklinks(b, bg) {
  const it = intro(b);
  const items = b.items.map((x) => {
    const c = calcByPath(x.href);
    return { ...x, icon: c ? c.icon : x.href.includes('compare-rates') ? 'percent' : x.href.includes('calculators') ? 'calculator' : x.href.includes('contact') ? 'mail' : 'arrow', isCalc: !!c };
  });
  if (!items.some((x) => x.text)) {
    return html`<section class="${cx('section-tight', bg)}"><div class="container"><ul class="quick-list">
      ${items.map((x, i) => html`<li class="reveal" style="--d:${i * 60}ms"><a class="quick"${linkAttrs(x.href)}><span class="t">${x.title}</span>${icon('arrow')}</a></li>`)}
    </ul></div></section>`;
  }
  return html`<section class="${cx('section', bg)}">
    <div class="container">
      ${it ? sectionHead({ eyebrow: items.every((x) => x.isCalc) ? 'Calculators' : 'Learn more', title: it.title, leadHtml: it.lead }) : ''}
      <div class="tools-grid">${items.map((x) => toolCard({ ...x, href: x.href, text: x.text }))}</div>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ faq
// A stable id taken from the questions, so a page builds to the same markup every time.
const faqId = (items) => 'faq-' + [...items.map((x) => x.q).join('|')].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7).toString(36);

function faq(b, bg) {
  const it = intro(b);
  // Some pages put a titled text block directly above their FAQs (for example the refinancing page,
  // where it follows the calculator). It keeps its own title and sits above the FAQ heading.
  const own = !!(it && b.heading && it.title && strip(it.title) !== strip(b.heading));
  return html`<section class="${cx('section', bg)}">
    <div class="container">
      ${own ? html`<div class="bp-rows faq-intro"><div class="bp-row reveal"><h2 class="h3">${it.title}</h2>${it.lead ? html`<div class="prose">${fixHtml(it.lead)}</div>` : ''}</div></div>` : ''}
      <div class="faq-layout">
        <div class="sticky reveal">
          <p class="eyebrow">FAQs</p>
          <h2 class="h2">${b.heading || (it && it.title) || 'Frequently Asked Questions'}</h2>
          ${b.html ? html`<div class="lead prose">${fixHtml(b.html)}</div>` : ''}
          ${!own && it && it.lead ? html`<div class="lead prose">${fixHtml(it.lead)}</div>` : ''}
          ${b.buttons?.length ? html`<div class="cluster side-actions">${btns(b.buttons, '')}</div>` : ''}
        </div>
        <div class="reveal" style="--d:100ms">${accordion(b.items, { id: faqId(b.items) })}</div>
      </div>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ embedded calculator
function calculator(b, bg) {
  const it = intro(b);
  const c = CALCULATORS.find((x) => x.engine === b.calc);
  const hm = (b.html || '').match(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/);
  const heading = b.heading || (hm ? strip(hm[1]) : (c && c.name) || '');
  const actions = html`${btns(b.buttons || [], '')}${c ? html`<a class="link-arrow"${linkAttrs(c.path)}>Full calculator ${icon('arrow')}</a>` : ''}`;
  return html`<section class="${cx('section', bg)}" id="calculator">
    <div class="container">
      ${sectionHead({ eyebrow: it ? it.title : 'Calculator', title: heading, leadHtml: b.html ? b.html.replace(/<h[2-4][^>]*>.*?<\/h[2-4]>/, '') : '', actions })}
      ${c ? calcMount(c) : ''}
    </div>
  </section>`;
}

// ------------------------------------------------------------------ lenders
export function lenders(b = {}, bg = 'bg-band') {
  const title = b.title_html ? strip(b.title_html) : 'Access over 100 lenders in one place.';
  const src = b.img || 'https://www.financenest.au/media/zn4i211g/loan-market-lender-panel-october-2026.gif?&width=1000&height=500&mode=crop&quality=80';
  return html`<section class="${cx('section lenders', bg)}" aria-label="Lender panel">
    <div class="container lenders-grid">
      <div class="lenders-copy reveal">
        <p class="eyebrow">Choice</p>
        <h2 class="h2">${title}<sup>1</sup></h2>
        <div class="cluster">${btn({ label: 'Compare rates', to: '/calculators-tools/compare-rates', variant: 'ghost', size: 'lg' })}</div>
        <p class="fine"><sup>1</sup>Not all lenders are available to all brokers. The exact details of the lenders your broker has access to is disclosed within the Credit Guide your broker gives to you when providing credit assistance or is available upon request.</p>
      </div>
      <figure class="board reveal" style="--d:120ms" data-c="board">
        <img src="${media(src)}" alt="Logos of lenders on the Loan Market panel" width="1000" height="500" loading="lazy" decoding="async" data-fallback>
        <p class="fallback">The lender panel image loads from financenest.au when you are online.</p>
      </figure>
    </div>
  </section>`;
}

// ------------------------------------------------------------------ blog teaser
export function blogTeaser(items, title = 'Read more from our blog', bg = 'bg-band') {
  return html`<section class="${cx('section', bg)}">
    <div class="container">
      ${sectionHead({ eyebrow: 'News and insights', title, actions: btn({ label: 'View all articles', to: '/blog', variant: 'ghost' }) })}
      <div class="post-grid">${items.map((p, i) => postCard(p, i))}</div>
    </div>
  </section>`;
}

export function postCard(p, i = 0) {
  const url = p.href.startsWith('#') ? `https://www.financenest.au${p.href.slice(1)}/` : p.href;
  return html`<a class="post reveal" style="--d:${(i % 3) * 70}ms" href="${url}" target="_blank" rel="noopener">
    <span class="${cx('photo thumb', !p.img && 'is-mark')}">${p.img ? html`<img src="${media(p.img)}" alt="${p.alt || ''}" loading="lazy" decoding="async" data-fallback>` : html`<img class="mark" src="${asset('logo-mark')}" alt="" loading="lazy" decoding="async">`}</span>
    <h3>${p.title}</h3>
    <span class="meta"><span>Read more</span>${icon('arrowUpRight')}<span class="sr-only"> (opens the article on financenest.au in a new tab)</span></span>
  </a>`;
}

// ------------------------------------------------------------------ comparison
function comparison(b, bg) {
  // The source wraps each row label in its own <td>, which would split the row when placed inside a <th>.
  const label = (h) => String(h || '').replace(/^\s*<td\b[^>]*>/i, '').replace(/<\/td>\s*$/i, '').trim();
  const mark = (v) => (v === 'tick' ? html`<span class="yes" aria-hidden="true">${icon('check')}</span><span class="sr-only">Yes</span>` : v === 'cross' ? html`<span class="no" aria-hidden="true">${icon('cross')}</span><span class="sr-only">No</span>` : '');
  return html`<section class="${cx('section', bg)}">
    <div class="container">
      ${sectionHead({ eyebrow: 'Broker vs bank', title: b.heading })}
      <div class="compare-table reveal" tabindex="0" role="region" aria-label="${strip(b.heading)}">
        <table>
          <thead><tr><th scope="col"><span class="sr-only">Feature</span></th><th scope="col" class="c us">${b.cols[1]}</th><th scope="col" class="c">${b.cols[2]}</th></tr></thead>
          <tbody>${b.rows.map((r) => html`<tr><th scope="row"><div class="prose">${fixHtml(label(r.html))}</div></th><td class="c us">${mark(r.a)}</td><td class="c">${mark(r.b)}</td></tr>`)}</tbody>
        </table>
      </div>
      ${b.buttons?.length ? html`<div class="cluster reveal side-actions">${btns(b.buttons, '')}</div>` : ''}
    </div>
  </section>`;
}

// ------------------------------------------------------------------ banner (standalone)
function banner(b, bg) {
  return html`<section class="${cx('section-tight banner-block', bg)}"><div class="container reveal">
    <h2 class="h2">${strip(b.title_html || b.title)}</h2>
    ${b.html ? html`<div class="lead prose">${fixHtml(b.html)}</div>` : ''}
  </div></section>`;
}

// ------------------------------------------------------------------ ebook (lead magnet)
function ebook(b, bg) {
  const doc = new RegExp('<h2>(.*?)</h2>\\s*<p>(.*?)</p>', 's').exec(b.html || '');
  const title = doc ? strip(doc[1]) : '5 steps to doing your first home loan right.';
  const text = doc ? strip(doc[2]) : '';
  return html`<section class="${cx('section', bg)}">
    <div class="container">
      <div class="split split-even">
        <div class="reveal">
          <p class="eyebrow">Free guide</p>
          <h2 class="h2 ebook-title">${title}</h2>
          <p class="lead">${text}</p>
        </div>
        <div class="form-card reveal" style="--d:120ms">
          <form class="form-body" data-c="form" novalidate aria-describedby="eb-demo">
            <div id="eb-demo">${demoNote('guide form')}</div>
            <p class="h4 form-title">5 steps to doing your first home loan right.</p>
            <p class="muted small form-sub">Download our Ultimate First Home Buyers Guide.</p>
            <div class="form-grid">
              <div class="field"><label for="eb-first">First name <span class="req">*</span></label><input class="input" id="eb-first" name="first" required autocomplete="given-name"><span class="error">Please complete this field.</span></div>
              <div class="field"><label for="eb-last">Surname <span class="req">*</span></label><input class="input" id="eb-last" name="surname" required autocomplete="family-name"><span class="error">Please complete this field.</span></div>
              <div class="field full"><label for="eb-email">Email <span class="req">*</span></label><input class="input" id="eb-email" name="email" type="email" required autocomplete="email"><span class="error">Please enter a valid email.</span></div>
              <div class="field full"><label for="eb-phone">Phone <span class="req">*</span></label><input class="input" id="eb-phone" name="phone" type="tel" required autocomplete="tel"><span class="error">Please enter a valid phone number.</span></div>
            </div>
            <div class="form-actions">
              <p class="form-fineprint">By submitting this form I am accepting the <a href="${SITE.legal.terms}" target="_blank" rel="noopener">Terms and Conditions</a> and <a href="${href('/franchise-privacy-policy')}">Privacy Policy</a></p>
              <button class="btn btn-gold btn-lg" type="submit"><span>Download your guide</span>${icon('download')}</button>
            </div>
          </form>
          <div class="form-success" role="status" aria-live="polite"><div class="tick">${icon('check')}</div><h3 class="h3">Thanks<span data-name></span>.</h3><p class="lead">On the live site the guide is emailed to you. This concept is a demonstration, so nothing was sent.</p></div>
        </div>
      </div>
    </div>
  </section>`;
}

function imageBlock(b, bg) {
  return html`<section class="${cx('section-tight', bg)}"><div class="container"><figure class="photo wide reveal">${img(b.src, b.alt)}</figure></div></section>`;
}

// ------------------------------------------------------------------ dispatcher
/** Backgrounds alternate paper / band from the first block. */
export function blockBgs(blocks, startBg = 'bg-paper') {
  let last = startBg === 'bg-paper' ? 'bg-band' : 'bg-paper';
  return blocks.map(() => (last = last === 'bg-paper' ? 'bg-band' : 'bg-paper'));
}
/** The background a section placed after these blocks should take to keep the alternation. */
export function bgAfter(blocks, startBg = 'bg-paper') {
  const bgs = blockBgs(blocks, startBg);
  const last = bgs.length ? bgs[bgs.length - 1] : (startBg === 'bg-paper' ? 'bg-band' : 'bg-paper');
  return last === 'bg-paper' ? 'bg-band' : 'bg-paper';
}

export function renderBlocks(blocks, { startBg = 'bg-paper' } = {}) {
  const bgs = blockBgs(blocks, startBg);
  return blocks.map((b, i) => {
    const bg = bgs[i];
    switch (b.t) {
      case 'rich': return prose(b, bg);
      case 'process': return steps(b, bg);
      case 'cards': return cards(b, bg);
      case 'quicklinks': return quicklinks(b, bg);
      case 'faq': return faq(b, bg);
      case 'calculator': return calculator(b, bg);
      case 'reviews': return reviewsSection({ bg });
      case 'form': return enquiryForm({ heading: b.heading || 'Ask us a question', sub: b.sub || "We're here to help", anchor: 'questionform', faces: teamFaces(TEAM), bg });
      case 'lenders': return lenders(b, bg);
      case 'blogTeaser': return blogTeaser(b.items, b.heading || 'More from our blog', bg);
      case 'comparison': return comparison(b, bg);
      case 'banner': return banner(b, bg);
      case 'ebook': return ebook(b, bg);
      case 'image': return imageBlock(b, bg);
      case 'html': return b.html ? prose({ html: b.html, images: b.images }, bg) : '';
      default: return '';
    }
  });
}

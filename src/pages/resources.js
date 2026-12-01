// Blog, FAQs, Contact, Privacy Policy, Feedback and Complaints, Hardship Hub, 404.
import { html, raw, linkAttrs, fixHtml, strip, slugify, href } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { SITE } from '../content/site.js';
import { media } from '../lib/media.js';
import { PAGES } from '../content/pages.generated.js';
import { TEAM } from '../content/team.generated.js';
import { BLOG } from '../content/blog.generated.js';
import { FAQ_GROUPS } from '../content/faqs.generated.js';
import { renderBlocks, postCard } from '../components/blocks.js';
import { ctaBand, enquiryForm, teamFaces, reviewsSection, accordion, sectionHead, officeCard, btn } from '../components/ui.js';
import { pageHero, HOME_CRUMB, phoneAfter, roster } from './shared.js';

const meta = (path) => ({ title: PAGES[path].title, description: PAGES[path].description, footnotes: PAGES[path].footnotes || [] });
export const BLOG_PAGE_SIZE = 12;

// ---------------------------------------------------------------- Blog
export function blogPage() {
  const posts = BLOG.posts;
  const first = posts.slice(0, BLOG_PAGE_SIZE);
  return html`${pageHero({ trail: [HOME_CRUMB, { label: 'Blog', path: '/blog' }], eyebrow: 'Blog', title: 'Homes, Loans & Mortgages Blog', lead: BLOG.description.trim(), after: phoneAfter() })}
  <section class="section-tight bg-paper" aria-label="Articles" data-c="blog">
    <div class="container">
      <div class="list-tools">
        <div class="searchbar">${icon('search')}<input class="input" type="search" placeholder="Search ${posts.length} articles" aria-label="Search articles" data-bsearch></div>
        <p class="small muted" data-bcount aria-live="polite">${posts.length} articles. They open on financenest.au.</p>
      </div>
      <div class="post-grid" data-bgrid>${first.map((p, i) => postCard(p, i))}</div>
      <p class="calc-msg" data-bempty hidden>No articles match your search.</p>
      <nav class="pager" aria-label="Blog pages" data-bpager></nav>
      <script type="application/json" data-posts>${raw(JSON.stringify(posts.map((p) => ({ t: p.title, h: p.href, i: media(p.img) || '', a: p.alt || '' }))).replace(/</g, '\\u003c'))}</script>
    </div>
  </section>
  ${ctaBand()}`;
}
export const blogMeta = () => ({ title: BLOG.title, description: BLOG.description.trim(), footnotes: [] });

// ---------------------------------------------------------------- FAQs
export function faqPage() {
  const path = '/frequently-asked-questions';
  const p = PAGES[path];
  const form = p.blocks.find((b) => b.t === 'form');
  const total = FAQ_GROUPS.reduce((n, g) => n + g.items.length, 0);
  return html`${pageHero({ trail: [HOME_CRUMB, { label: 'Frequently Asked Questions', path }], eyebrow: 'FAQs', title: p.hero.h1, leadHtml: p.hero.html, after: phoneAfter() })}
  <section class="section-tight bg-paper" data-c="faq" aria-label="Questions">
    <div class="container">
      <div class="faq-layout">
        <aside class="sticky faq-aside">
          <div class="searchbar">${icon('search')}<input class="input" type="search" placeholder="Search ${total} questions" aria-label="Search questions" data-fsearch></div>
          <div class="faq-topics" role="group" aria-label="Filter by topic">
            <button type="button" class="chip is-active" data-fgroup="all" aria-pressed="true"><span>All questions</span><span class="count">${total}</span></button>
            ${FAQ_GROUPS.map((g, i) => html`<button type="button" class="chip" data-fgroup="${i}" aria-pressed="false"><span>${g.title}</span><span class="count">${g.items.length}</span></button>`)}
          </div>
          <div class="note-block">
            <p><strong>Can't find your answer?</strong></p>
            <div class="stack" style="--stack:.6rem"><a class="link-arrow"${linkAttrs(`${path}~questionform`)}>Ask us a question ${icon('arrow')}</a><a class="link-arrow" href="${SITE.phone.tel}">${icon('phone')} ${SITE.phone.display}</a></div>
          </div>
        </aside>
        <div class="faq-groups">
          ${FAQ_GROUPS.map((g, i) => html`<div class="faq-group" data-group="${i}">
            <h2 class="h3">${g.title}</h2>
            ${g.intro ? html`<div class="prose">${fixHtml(g.intro)}</div>` : ''}
            ${accordion(g.items, { id: `faq${i}`, openFirst: i === 0 })}
          </div>`)}
          <p class="calc-msg" data-fempty hidden>No questions match your search. Try another word, or ask us directly.</p>
        </div>
      </div>
    </div>
  </section>
  ${enquiryForm({ heading: form.heading, sub: form.sub, anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-band' })}
  ${ctaBand()}`;
}
export const faqMeta = () => meta('/frequently-asked-questions');

// ---------------------------------------------------------------- Contact
export function contactPage() {
  const path = '/contact';
  const p = PAGES[path];
  const form = p.blocks.find((b) => b.t === 'form');
  const sub = strip((p.hero.h1_html.match(/<h6>(.*?)<\/h6>/) || [])[1] || '');
  const k = SITE.kyabram;
  const way = (label, value, attrs) => html`<li class="reveal"><a class="way" ${raw(attrs)}><span class="l">${label}</span><span class="v">${value}</span><span class="go" aria-hidden="true">${icon('arrow')}</span></a></li>`;
  // The source heading reads "Contact Our Mortgage Brokers in Ashford, Adelaide, ..." as one sentence.
  const heading = html`Contact Our Mortgage Brokers${sub ? html` <span class="h1-sub">${sub}</span>` : ''}`;
  return html`${pageHero({ trail: [HOME_CRUMB, { label: 'Contact', path }], titleHtml: heading, buttons: [{ label: 'Get Started', href: SITE.getStarted }], after: phoneAfter() })}
  <section class="section-tight bg-paper" aria-label="Ways to get in touch">
    <div class="container">
      <ul class="ways">
        ${way('Call Us', SITE.phone.display, `href="${SITE.phone.tel}"`)}
        ${way('Ask us a question', "We're here to help", `href="${href('/contact~questionform')}"`)}
        ${way('Email', SITE.email, `href="mailto:${SITE.email}"`)}
        ${way('Kyabram', html`<span class="ln">${k.phone}</span><span class="ln">${k.email}</span>`, `href="${href('/about/kyabram')}"`)}
      </ul>
    </div>
  </section>
  <section class="section bg-band" aria-label="Our office"><div class="container">${officeCard()}</div></section>
  <section class="section bg-paper" aria-labelledby="contact-team-h">
    <div class="container">
      <header class="section-head reveal solo">
        <p class="eyebrow sh-label">Our team</p>
        <div class="sh-title"><h2 class="h2" id="contact-team-h">Meet your team of local brokers.</h2></div>
      </header>
      ${roster(TEAM, { id: 'contact-team', labelledby: 'contact-team-h' })}
    </div>
  </section>
  ${reviewsSection({ bg: 'bg-band' })}
  ${enquiryForm({ heading: form.heading, sub: form.sub, anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-paper' })}`;
}
export const contactMeta = () => meta('/contact');

// ---------------------------------------------------------------- Legal pages (TOC built from the policy's own headings)
function legalBody(source) {
  const toc = [];
  // One pass over both heading styles, so the contents list follows the order of the page.
  const body = String(source).replace(/<p><strong>([^<]{3,120}?)\s*<\/strong><\/p>|<h2><strong>([^<]{3,160}?)\s*<\/strong><\/h2>/g, (_, a, b) => {
    const t = (a || b).trim();
    const id = slugify(t);
    toc.push([id, t]);
    return `<h2 id="${id}">${t}</h2>`;
  });
  return { toc, body };
}

export function legalPage(path, label) {
  const p = PAGES[path];
  const src = p.blocks.filter((b) => b.t === 'rich').map((b) => b.html).join('');
  const { toc, body } = legalBody(src);
  return html`${pageHero({ trail: [HOME_CRUMB, { label, path }], eyebrow: 'Legal', title: p.hero ? strip(p.hero.h1) : label, leadHtml: p.hero ? p.hero.html : '' })}
  <section class="section-tight bg-paper">
    <div class="container">
      <div class="legal" data-c="toc">
        ${toc.length > 1 ? html`<nav class="toc" aria-label="On this page">${toc.map(([id, t]) => html`<a href="#${id}" data-anchor="${id}">${t}</a>`)}</nav>` : html`<div></div>`}
        <div class="prose">${fixHtml(body)}</div>
      </div>
    </div>
  </section>
  ${ctaBand()}`;
}
export const legalMeta = (path) => meta(path);

// ---------------------------------------------------------------- Hardship hub
export function hardshipPage() {
  const path = '/calculators-tools/financial-difficulty-and-hardship-hub';
  const p = PAGES[path];
  const banner = p.blocks.find((b) => b.t === 'banner');
  return html`${pageHero({ trail: [HOME_CRUMB, { label: 'Calculators & Tools', path: '/calculators-tools/calculators' }, { label: 'Financial Difficulty and Hardship Hub', path }], eyebrow: 'Calculators & Tools', title: banner ? banner.title : 'Financial Difficulty and Hardship Hub.', buttons: [{ label: 'Get in touch', href: '#/calculators-tools/financial-difficulty-and-hardship-hub~questionform' }], after: phoneAfter() })}
  ${renderBlocks(p.blocks.filter((b) => b.t !== 'banner'))}
  ${ctaBand()}`;
}
export const hardshipMeta = () => meta('/calculators-tools/financial-difficulty-and-hardship-hub');

// ---------------------------------------------------------------- 404
export function notFoundPage(path = '') {
  const picks = [['First Home Loans', '/home-loans/first-home-loans'], ['Refinancing', '/home-loans/refinancing'], ['Investment Loans', '/home-loans/investment-loans'], ['Calculators', '/calculators-tools/calculators'], ['Contact', '/contact']];
  return html`<section class="section bg-paper notfound">
    <div class="container nf">
      <div class="nf-main">
        <p class="eyebrow">Page not found</p>
        <h1>We couldn't find that page</h1>
        <p class="lead">${path ? html`There is no page at <code>${path}</code> in this concept.` : 'This page does not exist.'} Try the search, or head back home.</p>
        <div class="cluster">${btn({ label: 'Back to home', to: '/', variant: 'gold', size: 'lg' })}<button type="button" class="btn btn-ghost btn-lg" data-c="open-search">${icon('search')}<span>Search the site</span></button></div>
      </div>
      <nav class="nf-links" aria-label="Popular pages">
        <p class="eyebrow">Popular pages</p>
        <ul>${picks.map(([t, to]) => html`<li><a${linkAttrs(to)}><span>${t}</span>${icon('arrow')}</a></li>`)}</ul>
      </nav>
    </div>
  </section>`;
}

// Our Team page and the six broker profile pages.
import { html } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { asset } from '../lib/assets.js';
import { SITE } from '../content/site.js';
import { PAGES } from '../content/pages.generated.js';
import { TEAM } from '../content/team.generated.js';
import { ctaBand, enquiryForm, teamFaces, reviewsSection, liteYT, sectionHead, personPhoto, btn } from '../components/ui.js';
import { pageHero, HOME_CRUMB, memberCard, roster, callFloat } from './shared.js';

const P = PAGES['/about/our-team'];
const ABOUT = { label: 'About', path: '/about/our-team' };
const tel = (n) => `tel:${String(n).replace(/[^0-9]/g, '')}`;

export function teamPage() {
  const form = P.blocks.find((b) => b.t === 'form');
  return html`${pageHero({
    trail: [HOME_CRUMB, ABOUT, { label: 'Our Team', path: '/about/our-team' }],
    eyebrow: SITE.local,
    title: P.hero.h1,
    leadHtml: P.hero.html,
    buttons: P.hero.buttons,
    // Same photo as the live hero, served from the bundle so it also shows offline.
    image: P.hero.image ? { src: asset('team-hero'), alt: P.hero.image.alt || 'The Finance Nest team', cutout: true } : null,
    float: callFloat(),
  })}
  <section class="section bg-band" id="team" aria-label="Our team">
    <div class="container">
      ${sectionHead({ eyebrow: 'Our team', title: 'Meet your team of local brokers.' })}
      <div class="team-grid">${TEAM.map(memberCard)}</div>
    </div>
  </section>
  ${reviewsSection({ bg: 'bg-paper' })}
  ${enquiryForm({ heading: form.heading, sub: form.sub, anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-band' })}
  ${ctaBand()}`;
}

export function profilePage(id) {
  const m = TEAM.find((x) => x.id === id);
  const p = m.profile;
  const first = m.name.split(' ')[0];
  const socIcon = { LinkedIn: 'linkedin', Facebook: 'facebook', Instagram: 'instagram', YouTube: 'youtube' };
  const others = TEAM.filter((x) => x.profile && x.id !== id);
  const hasVideos = Boolean(p.videos && p.videos.length);
  const lines = (cls) => html`<ul class="${cls}">
    ${m.mobile ? html`<li><a class="link-line" href="${tel(m.mobile)}">${icon('phone')}<span>${m.mobile}</span></a></li>` : ''}
    ${m.phone ? html`<li><a class="link-line" href="${tel(m.phone)}">${icon('building')}<span>${m.phone}</span></a></li>` : ''}
    ${m.email ? html`<li><a class="link-line" href="mailto:${m.email}">${icon('mail')}<span>${m.email}</span></a></li>` : ''}
  </ul>`;

  // Section backgrounds alternate from the hero; the last section before the call-to-action band stays on paper.
  let bg = 'bg-paper';
  const next = () => (bg = bg === 'bg-paper' ? 'bg-band' : 'bg-paper');

  const about = next();
  const videosBg = hasVideos ? next() : '';
  const reviewsBg = next();
  const formBg = next();
  const teamBg = formBg === 'bg-paper' ? 'bg-paper rule-top' : 'bg-paper';

  return html`${pageHero({
    trail: [HOME_CRUMB, ABOUT, { label: 'Our Team', path: '/about/our-team' }, { label: m.name, path: p.path }],
    eyebrow: p.titleLine,
    title: p.h1,
    lead: p.quote || '',
    buttons: [{ label: 'Get started', href: p.apply || SITE.getStarted }, { label: 'Get in touch', href: `${p.path}~questionform` }],
    aside: lines('contact-lines'),
    image: p.banner ? { src: asset(p.banner), alt: `${m.name}, ${p.titleLine}` } : null,
  })}
  <section class="${`section ${about}`}" aria-labelledby="about-${id}">
    <div class="container">
      <div class="split">
        <div class="reveal">
          <p class="eyebrow">About ${first}</p>
          <h2 class="h2 about-h" id="about-${id}">${p.aboutHeading || `A little more about ${first}`}</h2>
          <div class="prose prose-lead">${p.bio.map((para) => html`<p>${para}</p>`)}</div>
          ${p.knowHeading ? html`<h3 class="h3 know-h">${p.knowHeading}</h3>${p.knowSub && p.knowSub.length ? html`<div class="prose">${p.knowSub.map((x) => html`<p>${x}</p>`)}</div>` : ''}` : ''}
        </div>
        <aside class="profile-card reveal" style="--d:120ms" aria-label="Contact ${m.name}">
          <div class="top"><div class="photo">${personPhoto(m)}</div><div><p class="name">${m.name}</p><p class="role">${m.role}</p></div></div>
          ${lines('contact')}
          <div class="pc-actions">
            ${btn({ label: 'Get started', to: p.apply || SITE.getStarted, variant: 'gold', ico: 'arrowUpRight', cls: 'btn-block' })}
          </div>
          ${m.socials && m.socials.length ? html`<div class="soc">${m.socials.map((s) => html`<a href="${s.href}" target="_blank" rel="noopener" aria-label="${m.name} on ${s.kind}">${icon(socIcon[s.kind] || 'link')}</a>`)}</div>` : ''}
        </aside>
      </div>
    </div>
  </section>
  ${hasVideos ? html`<section class="${`section ${videosBg}`}" aria-label="Videos">
    <div class="container">
      ${p.videos.length > 1
        ? html`${sectionHead({ eyebrow: 'Watch', title: `Videos with ${first}` })}
          <div class="video-grid">${p.videos.map((v) => html`<div class="reveal">${liteYT({ id: v.id, title: v.title, short: v.short, caption: v.label || '' })}</div>`)}</div>`
        : html`<div class="split">
          <div class="reveal"><p class="eyebrow">Watch</p><h2 class="h2 about-h">Videos with ${first}</h2></div>
          <div class="reveal" style="--d:120ms">${p.videos.map((v) => liteYT({ id: v.id, title: v.title, short: v.short, caption: v.label || '' }))}</div>
        </div>`}
    </div>
  </section>` : ''}
  ${reviewsSection({ bg: reviewsBg })}
  ${enquiryForm({ heading: 'Get in touch', sub: '', anchor: 'questionform', faces: m.photo ? [asset(m.photo)] : [], bg: formBg })}
  <section class="${`section ${teamBg}`}" aria-labelledby="more-team-h">
    <div class="container">
      <header class="section-head reveal">
        <p class="eyebrow sh-label">Our team</p>
        <div class="sh-title"><h2 class="h2" id="more-team-h">Meet your team of local brokers.</h2></div>
        <div class="sh-side"><div class="cluster">${btn({ label: 'Meet the team', to: '/about/our-team', variant: 'ghost' })}</div></div>
      </header>
      ${roster(others)}
    </div>
  </section>
  ${ctaBand()}`;
}

export const teamMeta = () => ({ title: P.title, description: P.description, footnotes: P.footnotes || [] });
export const profileMeta = (id) => {
  const m = TEAM.find((x) => x.id === id);
  return { title: m.profile.meta?.title || m.name, description: m.profile.meta?.description || `Meet ${m.name}` };
};

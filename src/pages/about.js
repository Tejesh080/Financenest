// About section pages: Working With A Broker, Our Partners, Kyabram,
// Hundred For Our Homeless, Podcast and Q & A.
import { html, raw, linkAttrs, fixHtml, strip } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { asset } from '../lib/assets.js';
import { media } from '../lib/media.js';
import { SITE } from '../content/site.js';
import { PAGES } from '../content/pages.generated.js';
import { TEAM } from '../content/team.generated.js';
import { CHARITIES } from '../content/charities.generated.js';
import { PODCAST } from '../content/podcast.generated.js';
import { VIDEOS } from '../content/videos.generated.js';
import { renderBlocks, bgAfter } from '../components/blocks.js';
import { ctaBand, enquiryForm, teamFaces, reviewsSection, liteYT, sectionHead, btn } from '../components/ui.js';
import { pageHero, HOME_CRUMB, phoneAfter, callFloat } from './shared.js';

const ABOUT = { label: 'About', path: '/about/our-team' };
const meta = (path) => ({ title: PAGES[path].title, description: PAGES[path].description, footnotes: PAGES[path].footnotes || [] });
const formOf = (path) => PAGES[path].blocks.find((b) => b.t === 'form' && (b.heading || b.sub)) || PAGES[path].blocks.find((b) => b.t === 'form');

// ---------------------------------------------------------------- Working with a broker
export function brokerPage() {
  const path = '/about/working-with-a-broker';
  const p = PAGES[path];
  return html`${pageHero({ trail: [HOME_CRUMB, ABOUT, { label: 'Working With A Broker', path }], eyebrow: 'Working With A Broker', title: p.hero.h1, leadHtml: p.hero.html, buttons: p.hero.buttons, image: p.hero.image, float: callFloat(), after: phoneAfter() })}
  ${renderBlocks(p.blocks)}
  ${ctaBand()}`;
}

// ---------------------------------------------------------------- Our partners
export function partnersPage() {
  const path = '/about/our-partners';
  const p = PAGES[path];
  return html`${pageHero({ trail: [HOME_CRUMB, ABOUT, { label: 'Our Partners', path }], eyebrow: 'About', title: p.hero.h1, leadHtml: p.hero.html, buttons: p.hero.buttons, after: phoneAfter() })}
  ${renderBlocks(p.blocks)}
  ${ctaBand()}`;
}

// ---------------------------------------------------------------- Kyabram
export function kyabramPage() {
  const path = '/about/kyabram';
  const p = PAGES[path];
  const k = SITE.kyabram;
  const card = html`<div class="branch-card">
    <p class="eyebrow">${k.label}</p>
    <p class="h3">The Finance Nest Kyabram</p>
    <ul class="office-lines">
      <li><a class="link-line" href="${k.tel}">${icon('phone')}<span>${k.phone}</span></a></li>
      <li><a class="link-line" href="mailto:${k.email}">${icon('mail')}<span>${k.email}</span></a></li>
    </ul>
    <dl class="hours">${k.hours.map(([d, t]) => html`<div><dt>${d}</dt><dd>${t}</dd></div>`)}</dl>
    <div class="cluster"><a class="btn btn-ghost" href="${k.maps}" target="_blank" rel="noopener"><span>Get directions</span>${icon('arrowUpRight')}</a></div>
  </div>`;
  const rich = p.blocks.filter((b) => b.t === 'rich');
  const form = formOf(path);
  return html`${pageHero({ trail: [HOME_CRUMB, ABOUT, { label: 'Kyabram', path }], eyebrow: SITE.local, title: p.hero.h1, leadHtml: p.hero.html, buttons: [{ label: 'Get Started', href: SITE.getStarted }], after: html`<a class="hero-phone" href="${k.tel}">${icon('phone')}<span>${k.phone}</span></a>`, aside: card })}
  ${renderBlocks(rich)}
  ${enquiryForm({ heading: form && form.heading ? form.heading : 'Ask us a question', sub: form && form.sub ? form.sub : "We're here to help", anchor: 'questionform', faces: teamFaces(TEAM), bg: bgAfter(rich) })}
  ${ctaBand()}`;
}

// ---------------------------------------------------------------- Hundred For Our Homeless
export function homelessPage() {
  const path = '/about/hundred-for-our-homeless';
  const intro = CHARITIES.intro_html;
  const title = strip((intro.match(/<strong>(.*?)<\/strong>/) || [])[1] || 'Hundred For Our Homeless');
  const body = intro.replace(/^\s*<strong>.*?<\/strong>\s*/, '');
  const video = (PODCAST.videos || []).find((v) => v.id === 'Brxssv62nPQ');
  const peter = TEAM.find((m) => m.id === 'peter');
  return html`${pageHero({ trail: [HOME_CRUMB, ABOUT, { label: 'Hundred For Our Homeless', path }], eyebrow: 'Hundred For Our Homeless', title, buttons: [{ label: 'Meet Peter', href: '#/about/peter-bardadyn' }], after: phoneAfter() })}
  <section class="section-tight bg-paper">
    <div class="container">
      <div class="split">
        <div class="prose prose-lead reveal">${fixHtml(body)}</div>
        <div class="stack reveal" style="--d:120ms">
          ${video ? liteYT({ id: video.id, title: video.title }) : ''}
          ${peter ? html`<a class="person-row"${linkAttrs(peter.profile.path)}>
            <span class="photo"><img src="${asset(peter.photo)}" alt="" loading="lazy" decoding="async"></span>
            <span class="t">${peter.name}</span>
            <span class="d">${peter.role}</span>
            <span class="go"><span>View profile</span>${icon('arrow')}</span>
          </a>` : ''}
        </div>
      </div>
    </div>
  </section>
  <section class="section bg-band" aria-label="The charities">
    <div class="container">
      ${sectionHead({ eyebrow: 'The charities', title: 'Five homeless charities' })}
      <ul class="charities">${CHARITIES.items.map((c, i) => html`<li class="charity reveal" style="--d:${(i % 3) * 60}ms">
        <div class="logo">${c.logo ? html`<img src="${asset(c.logo)}" alt="" loading="lazy">` : ''}</div>
        <div class="c-body"><h3 class="c-name">${c.name}</h3><div class="prose">${fixHtml(c.html)}</div></div>
        ${c.url ? html`<a class="link-arrow" href="${c.url}" target="_blank" rel="noopener" aria-label="View Website: ${c.name}">View Website ${icon('arrowUpRight')}</a>` : ''}
      </li>`)}</ul>
    </div>
  </section>
  ${enquiryForm({ heading: 'Ask us a question', sub: "We're here to help", anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-paper' })}
  ${ctaBand()}`;
}

// ---------------------------------------------------------------- Podcast
export function podcastPage() {
  const path = '/about/podcast';
  const p = PAGES[path];
  const rich = p.blocks.filter((b) => b.t === 'rich');
  const [aboutPod, comingSoon] = rich;
  // Split the live 'About the Podcast' block: the intro sits beside the video, the partner list below.
  const parts = aboutPod ? aboutPod.html.split(/(?=<h3>)/) : [];
  const podIntro = parts[0] && /About the Podcast/.test(parts[0]) ? parts[0] : '';
  const podPartners = parts.slice(1).join('');
  const feature = PODCAST.videos.find((v) => v.heading === PODCAST.videoHeading) || PODCAST.videos[0];
  const promos = PODCAST.videos.filter((v) => v !== feature);
  const form = formOf(path);
  const eps = PODCAST.episodes;
  // The live page closes its player block with a line of its own. The flattened embed block carries it as its last paragraph.
  const embed = p.blocks.find((b) => b.t === 'html' && /<h2>Hatched Idea To Impact<\/h2>/.test(b.html));
  const epsNote = embed ? ((embed.html.match(/<p>\s*([^<]*?)\s*<\/p>\s*$/) || [])[1] || '').trim() : '';
  return html`${pageHero({ trail: [HOME_CRUMB, ABOUT, { label: 'Podcast', path }], eyebrow: 'Hatched- Idea to Impact', title: PODCAST.intro.h1, leadHtml: PODCAST.intro.html, buttons: eps.length ? [{ label: 'Play the latest episode', href: `#${path}~episodes` }] : [] })}
  <section class="section-tight bg-paper" aria-label="${PODCAST.videoHeading}">
    <div class="container">
      <div class="split split-even center">
        <div class="reveal">${liteYT({ id: feature.id, title: feature.title })}</div>
        <div class="reveal" style="--d:120ms">
          <p class="eyebrow">Watch</p>
          <h2 class="h2 about-h">${PODCAST.videoHeading}</h2>
          ${podIntro ? html`<div class="prose">${fixHtml(podIntro)}</div>` : ''}
        </div>
      </div>
    </div>
  </section>
  <section class="section bg-band" id="episodes" aria-label="Episodes" data-c="podcast">
    <div class="container">
      ${sectionHead({ eyebrow: `${eps.length} episodes`, title: 'Listen to the latest episodes' })}
      <div class="episodes">
        ${eps.map((e, i) => html`<article class="episode reveal" data-ep="${i}">
          <div class="photo art">${e.artwork ? html`<img src="${media(e.artwork)}" alt="" loading="lazy" data-fallback>` : ''}</div>
          <div class="ep-main">
            <p class="meta"><span>${e.show}</span><span>${e.date}</span>${e.duration ? html`<span>${e.duration}</span>` : ''}${e.hosts ? html`<span>${e.hosts}</span>` : ''}</p>
            <h3>${e.title}</h3>
            ${e.notes_html ? html`<button type="button" class="link-line notes-btn" data-c="bio" aria-expanded="false" aria-controls="ep-notes-${i}">Episode notes ${icon('chevron')}</button>` : ''}
          </div>
          <div class="play-col"><button type="button" class="btn btn-ghost play-btn" data-c="play" data-ep="${i}" aria-label="Play ${e.title}">${icon('play')}<span>Play</span></button></div>
          ${e.notes_html ? html`<div class="notes bio" id="ep-notes-${i}"><div><div class="prose">${fixHtml(e.notes_html)}${e.page ? html`<p><a href="${e.page}" target="_blank" rel="noopener">Open on Buzzsprout</a></p>` : ''}</div></div></div>` : ''}
        </article>`)}
      </div>
      ${epsNote ? html`<p class="eps-note">${epsNote}</p>` : ''}
      <script type="application/json" data-episodes>${raw(JSON.stringify(eps.map((e) => ({ t: e.title, a: e.audio, art: media(e.artwork), s: e.show }))).replace(/</g, '\\u003c'))}</script>
    </div>
  </section>
  <section class="section bg-paper" aria-label="About the podcast">
    <div class="container">
      <div class="split">
        <div class="prose reveal">${fixHtml(podPartners)}</div>
        <div class="reveal" style="--d:120ms">${comingSoon ? html`<div class="note-block"><div class="prose">${fixHtml(comingSoon.html)}</div></div>` : ''}</div>
      </div>
    </div>
  </section>
  ${promos.length ? html`<section class="section bg-band" aria-label="Promo Clips">
    <div class="container">
      ${sectionHead({ eyebrow: 'Watch', title: 'Promo Clips', actions: btn({ label: 'YouTube channel', to: SITE.youtube, variant: 'ghost', ico: 'youtube' }) })}
      <div class="video-grid">${promos.map((v) => html`<div class="reveal">${liteYT({ id: v.id, title: v.title, short: v.short })}</div>`)}</div>
    </div>
  </section>` : ''}
  ${enquiryForm({ heading: form && form.heading ? form.heading : 'Ask a question', sub: form && form.sub ? form.sub : '', anchor: 'questionform', faces: teamFaces(TEAM), bg: promos.length ? 'bg-paper' : 'bg-band' })}
  ${ctaBand()}`;
}

// ---------------------------------------------------------------- Q & A
export function qaPage() {
  const path = '/about/q-and-a';
  const p = PAGES[path];
  const image = p.blocks.find((b) => b.t === 'image');
  const cta = p.blocks.find((b) => b.t === 'broker-cta');
  const title = strip((cta.html.match(/<strong>(.*?)<\/strong>/) || [])[1] || 'Q & A with the Finance Nest');
  const lead = strip((cta.html.match(/<p>(.*?)<\/p>/) || [])[1] || '');
  return html`${pageHero({ trail: [HOME_CRUMB, ABOUT, { label: 'Q & A', path }], eyebrow: 'Q & A', title, lead, buttons: [{ label: 'Ask us a question', href: `#${path}~questionform` }], image: image ? { src: asset('qa-hero') || image.src, alt: image.alt } : null, float: callFloat(), after: phoneAfter() })}
  <section class="section bg-paper" aria-label="Videos">
    <div class="container">
      <div class="video-grid">
        ${VIDEOS.qa.map((v, i) => html`<div class="reveal" style="--d:${i * 100}ms"><h2 class="h3 video-h">${v.heading}</h2>${liteYT({ id: v.id, title: v.title })}</div>`)}
      </div>
    </div>
  </section>
  ${reviewsSection({ bg: 'bg-band' })}
  ${enquiryForm({ heading: 'Ask us a question', sub: "We're here to help", anchor: 'questionform', faces: teamFaces(TEAM), bg: 'bg-paper' })}
  ${ctaBand()}`;
}

export const aboutMeta = {
  broker: () => meta('/about/working-with-a-broker'),
  partners: () => meta('/about/our-partners'),
  kyabram: () => meta('/about/kyabram'),
  homeless: () => ({ title: CHARITIES.title, description: CHARITIES.description, footnotes: [] }),
  podcast: () => ({ title: PODCAST.title, description: PODCAST.description, footnotes: [] }),
  qa: () => meta('/about/q-and-a'),
};

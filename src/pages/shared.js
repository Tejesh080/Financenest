// Page-level building blocks shared by the route modules.
import { html, raw, cx, linkAttrs, fixHtml, isExternal } from '../lib/html.js';
import { icon } from '../components/icons.js';
import { asset } from '../lib/assets.js';
import { media } from '../lib/media.js';
import { SITE, SERVICES, GROUPS } from '../content/site.js';
import { btn, crumbs, img, accent, sectionHead, personPhoto } from '../components/ui.js';

export const HOME_CRUMB = { label: 'Home', path: '/' };
const tel = (n) => `tel:${String(n).replace(/[^0-9]/g, '')}`;

export function heroButtons(buttons = []) {
  return buttons.map((b, i) => btn({
    label: b.label,
    to: b.href,
    variant: i === 0 ? 'gold' : 'ghost',
    size: 'lg',
    ico: i === 0 ? (isExternal(b.href) ? 'arrowUpRight' : 'arrow') : false,
  }));
}

/**
 * Standard page hero: breadcrumb, label, H1 on the left, the verbatim lead and
 * actions on the right, then an optional photograph. One layout for every page.
 */
export function pageHero({ trail = [], eyebrow = '', title = '', titleHtml = '', leadHtml = '', lead = '', buttons = [], image = null, float = null, after = '', aside = '' }) {
  const hasSide = Boolean(lead || leadHtml || buttons.length || after || aside);
  // Three or more actions are links to parts of the page (the calculator groups). They read as a ruled
  // list of jump links, not a ragged run of buttons of different widths.
  const jump = buttons.length > 2;
  return html`<section class="${cx('page-hero', !hasSide && 'solo')}">
    <div class="container">
      ${trail.length ? crumbs(trail) : ''}
      <div class="pg">
        <div class="pg-main fade-up">
          ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ''}
          <h1>${titleHtml ? raw(titleHtml) : accent(title)}</h1>
        </div>
        ${hasSide ? html`<div class="pg-side fade-up" style="--d:120ms">
          ${lead ? html`<p class="hero-lead">${lead}</p>` : ''}
          ${leadHtml ? html`<div class="hero-lead">${fixHtml(leadHtml)}</div>` : ''}
          ${jump ? html`<ul class="jump-list">${buttons.map((b) => html`<li><a class="jump-link"${linkAttrs(b.href)}><span>${b.label}</span>${icon('chevron')}</a></li>`)}</ul>` : ''}
          ${(!jump && buttons.length) || after ? html`<div class="actions">${jump ? '' : heroButtons(buttons)}${after}</div>` : ''}
          ${aside ? html`<div class="pg-aside">${aside}</div>` : ''}
        </div>` : ''}
      </div>
      ${image && image.src ? html`<figure class="${cx('hero-strip fade-up', image.cutout && 'is-cutout')}" style="--d:200ms">
        <div class="photo"><img src="${media(image.src)}" alt="${image.alt || ''}" loading="eager" fetchpriority="high" decoding="async" data-fallback></div>
        ${float ? html`<figcaption class="figcap"><span>${SITE.local}</span><a class="link-arrow" href="${float.href || SITE.phone.tel}">${icon(float.icon || 'phone')}<span>${float.title}</span></a></figcaption>` : ''}
      </figure>` : ''}
    </div>
  </section>`;
}

export const callFloat = () => ({ icon: 'phone', title: SITE.phone.display, text: SITE.local, href: SITE.phone.tel });
export const phoneAfter = () => html`<a class="hero-phone" href="${SITE.phone.tel}">${icon('phone')}<span>${SITE.phone.display}</span></a>`;

/** One row of the service index: title, the page's own blurb, arrow. */
export function idxRow(s, text) {
  return html`<li><a class="idx-row"${linkAttrs(s.path)}>
    <span class="t">${s.title}</span>
    <span class="d">${text || s.blurb}</span>
    <span class="go" aria-hidden="true">${icon('arrow')}</span>
  </a></li>`;
}

/** Service row with a photograph, used on the two loan hubs. Services without a photograph on the live site keep an empty cell. */
export function svcRow(s, i = 0) {
  return html`<li class="reveal" style="--d:${(i % 3) * 60}ms"><a class="${cx('svc-row', !s.image && 'no-photo')}"${linkAttrs(s.path)}>
    <span class="${cx('photo', !s.image && 'none')}">${s.image ? img(s.image.src, '') : ''}</span>
    <span class="t">${s.title}</span>
    <span class="d">${s.blurb}</span>
    <span class="go"><span>Learn more</span>${icon('arrow')}</span>
  </a></li>`;
}

/** Sibling services for the bottom of a service page. Uses each page's own lead text. */
export function relatedServices(current) {
  const group = current ? current.group : 'home';
  const list = SERVICES.filter((s) => s.group === group && (!current || s.id !== current.id));
  const g = GROUPS[group];
  const intro = group === 'home' ? 'Like the homes on your wishlist, no two loans are the same.' : 'Access over 100 lenders in one place.';
  return html`<section class="section bg-band" aria-label="More ${g.title.toLowerCase()}">
    <div class="container">
      ${sectionHead({ eyebrow: g.title, title: intro, actions: btn({ label: `All ${g.title.toLowerCase()}`, to: g.path, variant: 'ghost' }) })}
      <ul class="idx-list idx-2 reveal">${list.slice(0, 4).map((s) => idxRow(s))}</ul>
    </div>
  </section>`;
}

/** The team as a roster: portrait, name, role and every phone number and email from the live site. */
export function roster(team, { id = '', labelledby = '' } = {}) {
  const phones = (m) => [...new Set([m.mobile, m.phone].filter(Boolean))];
  return html`<ul class="roster"${id ? raw(` id="${id}"`) : ''}${labelledby ? raw(` aria-labelledby="${labelledby}"`) : ''}>
    ${team.map((m, i) => html`<li class="person reveal" style="--d:${(i % 5) * 50}ms">
      <div class="photo ph">${personPhoto(m)}</div>
      <p class="nm">${m.profile ? html`<a${linkAttrs(m.profile.path)}>${m.name}</a>` : m.name}</p>
      ${m.role ? html`<p class="rl">${m.role}</p>` : ''}
      <p class="ct">${phones(m).map((n) => html`<a href="${tel(n)}">${n}</a>`)}${m.email ? html`<a href="mailto:${m.email}" title="${m.email}">Email me</a>` : ''}</p>
    </li>`)}
  </ul>`;
}

/** Full team member entry (Our Team page). Every contact detail from the live page. */
export function memberCard(m, i = 0) {
  const socIcon = { LinkedIn: 'linkedin', Facebook: 'facebook', Instagram: 'instagram', YouTube: 'youtube' };
  const first = m.name.split(' ')[0];
  return html`<article class="member reveal" style="--d:${(i % 3) * 70}ms" id="${m.id}">
    <div class="photo">${personPhoto(m)}</div>
    <div class="body">
      <h3 class="name">${m.name}</h3>
      <p class="role">${m.role}</p>
      <div class="contact">
        ${m.mobile ? html`<a href="${tel(m.mobile)}">${icon('phone')}${m.mobile}</a>` : ''}
        ${m.phone ? html`<a href="${tel(m.phone)}">${icon('building')}${m.phone}</a>` : ''}
        ${m.email ? html`<a href="mailto:${m.email}">${icon('mail')}${m.email}</a>` : ''}
      </div>
      ${m.bio && m.bio.length ? html`<button type="button" class="bio-toggle" data-c="bio" aria-expanded="false" aria-controls="bio-${m.id}">About ${first}${icon('chevron')}</button>
        <div class="bio" id="bio-${m.id}"><div><div class="prose">${m.bio.map((p) => html`<p>${p}</p>`)}</div></div></div>` : ''}
      <div class="foot">
        <div class="foot-actions">
          ${m.profile ? html`<a class="link-line"${linkAttrs(m.profile.path)}>View profile ${icon('arrow')}</a>` : ''}
          ${m.apply ? html`<a class="link-line" href="${m.apply}" target="_blank" rel="noopener">Get started ${icon('arrowUpRight')}</a>` : ''}
        </div>
        ${m.socials && m.socials.length ? html`<div class="soc">${m.socials.map((x) => html`<a href="${x.href}" target="_blank" rel="noopener" aria-label="${m.name} on ${x.kind}">${icon(socIcon[x.kind] || 'link')}</a>`)}</div>` : ''}
      </div>
    </div>
  </article>`;
}

export { asset };

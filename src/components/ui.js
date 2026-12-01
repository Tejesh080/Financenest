// Reusable presentational building blocks.
import { html, raw, cx, esc, href, linkAttrs, fixHtml, isExternal, strip } from '../lib/html.js';
import { icon } from './icons.js';
import { asset } from '../lib/assets.js';
import { media, ytThumb } from '../lib/media.js';
import { SITE, CALCULATORS } from '../content/site.js';
import { REVIEWS } from '../content/reviews.generated.js';
import { COUNTRIES } from '../content/countries.generated.js';

/** Wrap the last word of a heading in <em> for the italic gold accent. Text is unchanged. */
export function accent(text) {
  // The restyle drops the italic accent word; headings render as plain text.
  return html`${String(text || '').trim()}`;
}

/** Set one phrase of a heading as the accent word: true italic, accent colour, and an underline drawn once as it arrives.
 *  The text itself is unchanged; the phrase is only wrapped. If the phrase is not in the text, nothing is marked. */
export function mark(text, phrase) {
  const t = String(text || '').trim();
  const i = phrase ? t.indexOf(phrase) : -1;
  if (i < 0) return html`${t}`;
  return html`${t.slice(0, i)}<em class="mk">${phrase}</em>${t.slice(i + phrase.length)}`;
}

export function btn({ label, to, variant = '', size = '', ico, attrs = '', cls = '' }) {
  const ext = isExternal(to);
  const i = ico === false ? '' : ico || (ext ? 'external' : 'arrow');
  return html`<a class="${cx('btn', variant && `btn-${variant}`, size && `btn-${size}`, cls)}"${linkAttrs(to)}${raw(attrs)}><span>${label}</span>${i ? icon(i) : ''}</a>`;
}

export const getStarted = (variant = 'gold', size = '', to = SITE.getStarted, label = 'Get Started') => btn({ label, to, variant, size, ico: 'arrowUpRight' });

export function phoneLink(cls = 'link-arrow') {
  return html`<a class="${cls}" href="${SITE.phone.tel}">${icon('phone')}<span>Call ${SITE.phone.display}</span></a>`;
}

export function sectionHead({ eyebrow, title, titleHtml, lead, leadHtml, center = false, actions = '', level = 2, cls = '' }) {
  const tag = `h${level}`;
  const hasSide = Boolean(lead || leadHtml || actions);
  return html`<header class="${cx('section-head', !hasSide && 'solo', cls, 'reveal')}">
    ${eyebrow ? html`<p class="eyebrow sh-label">${eyebrow}</p>` : ''}
    <div class="sh-title">${raw(`<${tag} class="h2">`)}${titleHtml ? raw(titleHtml) : accent(title)}${raw(`</${tag}>`)}</div>
    ${hasSide ? html`<div class="sh-side">
      ${lead ? html`<p class="lead">${lead}</p>` : ''}
      ${leadHtml ? html`<div class="lead prose">${fixHtml(leadHtml)}</div>` : ''}
      ${actions ? html`<div class="cluster">${actions}</div>` : ''}
    </div>` : ''}
  </header>`;
}

export function crumbs(items) {
  return html`<nav class="crumbs" aria-label="Breadcrumb">
    ${items.map((it, i) => (i < items.length - 1
      ? html`<a href="${href(it.path)}">${it.label}</a><span class="sep" aria-hidden="true">/</span>`
      : html`<span aria-current="page">${it.label}</span>`))}
  </nav>`;
}

export function img(src, alt = '', attrs = '') {
  if (!src) return '';
  return html`<img src="${media(src)}" alt="${alt}" loading="lazy" decoding="async" data-fallback${raw(attrs ? ' ' + attrs : '')}>`;
}

export function stars(n = 5) {
  return html`<div class="stars" role="img" aria-label="${n} star review">${Array.from({ length: n }, () => icon('star'))}</div>`;
}

export function liteYT({ id, title = '', short = false, caption = '' }) {
  return html`<button type="button" class="${cx('lite-yt', short && 'short')}" data-c="yt" data-id="${id}" data-title="${title}"
      style="background-image:url('${ytThumb(id)}')" aria-label="Play video: ${title}">
    <span class="play">${icon('play')}</span>
    <span class="cap">${caption ? html`<small>${caption}</small>` : ''}${title}</span>
  </button>`;
}

const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

/** One Google review, shown in full. Reviews never scroll or clip. */
export function reviewCard(r) {
  return html`<article class="review">
    ${stars()}
    <blockquote>${r.text}</blockquote>
    <footer>
      <b>${r.name}</b>
      <a href="${SITE.googleReviews}" target="_blank" rel="noopener" aria-label="Read this review on Google">${icon('google')} Google review</a>
    </footer>
  </article>`;
}

/** One Google review set large, in full, as a pull quote. The text is the live review, unaltered. */
export function reviewFeature(r) {
  return html`<figure class="pull-fig">
    <blockquote class="pull-q">${r.text}</blockquote>
    <figcaption>
      <div class="who">${stars()}<b>${r.name}</b></div>
      <a class="link-arrow" href="${SITE.googleReviews}" target="_blank" rel="noopener">Read all our reviews on Google ${icon('arrowUpRight')}</a>
    </figcaption>
  </figure>`;
}

export function reviewsSection({ eyebrow = 'Client stories', title = 'Google reviews', bg = 'bg-band' } = {}) {
  return html`<section class="${cx('section reviews', bg)}" aria-label="Google reviews">
    <div class="container">
      ${sectionHead({ eyebrow, title, actions: html`<a class="link-arrow" href="${SITE.googleReviews}" target="_blank" rel="noopener">Read all our reviews on Google ${icon('arrowUpRight')}</a>` })}
      <div class="reviews-wall">${REVIEWS.map(reviewCard)}</div>
    </div>
  </section>`;
}

export function accordion(items, { id = 'acc', openFirst = false } = {}) {
  return html`<div class="acc" data-c="acc">
    ${items.map((it, i) => {
      const bid = `${id}-b${i}`;
      const pid = `${id}-p${i}`;
      const open = openFirst && i === 0;
      return html`<div class="${cx('acc-item', open && 'is-open')}"${it.anchor ? raw(` id="${esc(it.anchor)}"`) : ''}>
        <h3 style="margin:0"><button type="button" class="acc-btn" id="${bid}" aria-expanded="${openFirst && i === 0 ? 'true' : 'false'}" aria-controls="${pid}">
          <span>${it.q}</span><span class="pm" aria-hidden="true"></span>
        </button></h3>
        <div class="acc-panel" id="${pid}" role="region" aria-labelledby="${bid}"><div><div class="prose">${fixHtml(it.a_html)}</div></div></div>
      </div>`;
    })}
  </div>`;
}

export function officeCard() {
  return html`<div class="office-card reveal">
    <div class="info">
      <p class="eyebrow">Visit us</p>
      <h3 class="h3">${SITE.office.address}</h3>
      <ul class="office-lines">
        <li><a class="link-line" href="${SITE.phone.tel}">${icon('phone')}<span>${SITE.phone.display}</span></a></li>
        <li><a class="link-line" href="mailto:${SITE.email}">${icon('mail')}<span>${SITE.email}</span></a></li>
      </ul>
      <div class="cluster"><a class="btn btn-ghost" href="${SITE.office.directions}" target="_blank" rel="noopener"><span>Get directions</span>${icon('arrowUpRight')}</a></div>
    </div>
    <div class="map" data-c="map" data-src="${SITE.office.embed}">
      <button type="button" class="load" aria-label="Load interactive map">
        <span class="pin">${icon('pin')}</span>
        <span class="addr">69 Anzac Hwy, Ashford SA 5035</span>
        <span class="tag">Tap to load map</span>
      </button>
    </div>
  </div>`;
}

export function ctaBand() {
  return html`<section class="cta-band" aria-label="Get in touch">
    <div class="container">
      <div class="reveal tagcol">
        <p class="eyebrow">We're here to help</p>
        <p class="hashtag">#BROKERS<span>WORK</span>FORYOU</p>
      </div>
      <div class="actions reveal" style="--d:120ms">
        <p>We're here to help. Contact us or call <span class="nb">${SITE.phone.display}</span>.</p>
        <div class="cluster">
          ${btn({ label: 'Contact us', to: '/contact', variant: 'gold', size: 'lg' })}
          <a class="btn btn-ghost btn-lg" href="${SITE.phone.tel}">${icon('phone')}<span>Call ${SITE.phone.display}</span></a>
        </div>
      </div>
    </div>
  </section>`;
}

// Enquiry form (demo: validates and confirms, sends nothing) ------------------
let formCount = 0;

/** Plain notice shown above every form so the demo behaviour is clear before anything is typed. */
export const demoNote = (what = 'form') => html`<p class="demo-note" role="note"><span><b>Demonstration only.</b> This concept ${what} checks your entries but does not send them anywhere. To reach the team now, call <a href="${SITE.phone.tel}">${SITE.phone.display}</a> or email <a href="mailto:${SITE.email}">${SITE.email}</a>.</span></p>`;

export function enquiryForm({ heading = 'Ask us a question', sub = "We're here to help", anchor = '', faces = [], bg = 'bg-paper', markWord = '' } = {}) {
  const id = `f${++formCount}`;
  const fld = (name, label, type = 'text', extra = '', full = false) => html`<div class="${cx('field', full && 'full')}">
    <label for="${id}-${name}">${label} <span class="req" aria-hidden="true">*</span></label>
    <input class="input" id="${id}-${name}" name="${name}" type="${type}" required ${raw(extra)}>
    <span class="error" id="${id}-${name}-err">Please complete this field.</span>
  </div>`;
  return html`<section class="${cx('section enquiry-sec', bg)}" ${anchor ? raw(`id="${anchor}"`) : ''} aria-labelledby="${id}-h">
    <div class="container">
      <div class="enquiry">
        <div class="aside reveal">
          ${faces.length ? html`<div class="faces" aria-hidden="true">${faces.map((f) => (f ? html`<img src="${f}" alt="">` : ''))}</div>` : ''}
          <p class="eyebrow">Your local brokers</p>
          <h2 class="h2" id="${id}-h">${markWord ? mark(heading, markWord) : accent(heading)}</h2>
          ${sub ? html`<p class="lead">${sub}</p>` : ''}
          <div class="callout">
            <div class="row">${icon('phone')}<div><small>Want to speak with someone right now?</small><a href="${SITE.phone.tel}">Call ${SITE.phone.display}</a></div></div>
            <div class="row">${icon('mail')}<div><small>Prefer email?</small><a href="mailto:${SITE.email}">${SITE.email}</a></div></div>
          </div>
        </div>
        <div class="form-card reveal" style="--d:120ms">
          <form class="form-body" data-c="form" novalidate aria-describedby="${id}-demo ${id}-fine">
            <div id="${id}-demo">${demoNote()}</div>
            <div class="form-grid">
              ${fld('first', 'First name', 'text', 'autocomplete="given-name"')}
              ${fld('surname', 'Surname', 'text', 'autocomplete="family-name"')}
              ${fld('email', 'Email', 'email', 'autocomplete="email"', true)}
              <div class="field full">
                <label for="${id}-phone">Phone <span class="req" aria-hidden="true">*</span></label>
                <div class="phone">
                  <select class="select" aria-label="Country code" name="cc">${COUNTRIES.map(([n, c]) => html`<option value="+${c}" ${n === 'Australia' ? raw('selected') : ''}>${n} +${c}</option>`)}</select>
                  <input class="input" id="${id}-phone" name="phone" type="tel" required autocomplete="tel-national" inputmode="tel">
                </div>
                <span class="error">Please enter a valid phone number.</span>
              </div>
              <div class="field full">
                <label for="${id}-msg">I would like to know... <span class="req" aria-hidden="true">*</span></label>
                <textarea class="textarea" id="${id}-msg" name="message" required></textarea>
                <span class="error">Please tell us what you would like to know.</span>
              </div>
              <div class="field full">
                <label for="${id}-src">How did you find us? <span class="muted">(Optional)</span></label>
                <select class="select" id="${id}-src" name="source"><option value="">How did you find us? - Optional</option>${SITE.formSources.map((s) => html`<option>${s}</option>`)}</select>
              </div>
            </div>
            <div class="form-actions">
              <p class="form-fineprint" id="${id}-fine">By submitting this form I am accepting the <a href="${SITE.legal.terms}" target="_blank" rel="noopener">Terms and Conditions</a> and <a href="${href('/franchise-privacy-policy')}">Privacy Policy</a></p>
              <button class="btn btn-gold btn-lg" type="submit"><span>Submit</span>${icon('arrow')}</button>
            </div>
          </form>
          <div class="form-success" role="status" aria-live="polite">
            <div class="tick">${icon('check')}</div>
            <h3 class="h3">Thanks<span data-name></span>.</h3>
            <p class="lead">On the live site this sends your question to The Finance Nest team. This concept is a demonstration, so nothing was sent.</p>
            <p style="margin-top:1.5rem">${phoneLink()}</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export const personPhoto = (m, cls = '') => (m.photo ? html`<img class="${cls}" src="${asset(m.photo)}" alt="${m.name}" loading="lazy" decoding="async">` : html`<span class="mono" aria-hidden="true">${initials(m.name)}</span>`);
export const teamFaces = (team) => team.filter((m) => m.photo).slice(0, 5).map((m) => asset(m.photo));

/** One tool or calculator as a flat row: title, one line of text, arrow. */
const calcIcon = (p) => (CALCULATORS.find((c) => p && (p.endsWith(c.slug) || p.endsWith(c.slug + '/'))) || {}).icon;

export function toolCard(it) {
  const cta = it.cta || (it.isCalc === false ? 'Learn more' : 'Open calculator');
  const to = it.href || it.path;
  // A calculator shows its own icon; anything else shows the icon it was given, or a plain document.
  const ic = (it.icon && it.icon !== 'arrow' ? it.icon : calcIcon(to)) || 'doc';
  return html`<a class="tool-card reveal"${linkAttrs(to)}>
    <span class="ico" aria-hidden="true">${icon(ic)}</span>
    <span class="t">${it.title}</span>
    <span class="d">${it.text}</span>
    <span class="go"><span>${cta}</span>${icon('arrow')}</span>
  </a>`;
}

export { strip, esc };

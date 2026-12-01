import { html, raw, href, linkAttrs, fixHtml } from '../lib/html.js';
import { icon } from './icons.js';
import { asset } from '../lib/assets.js';
import { SITE, FOOTER_COLS } from '../content/site.js';

/** Footer with the full compliance block. Page-specific footnotes come from the live page. */
export function footer(footnotes = []) {
  return html`<footer class="site-footer" role="contentinfo">
    <div class="container">
      <div class="footer-hero">
        <p class="eyebrow">We're here to help</p>
        <a class="footer-phone" href="${SITE.phone.tel}">${SITE.phone.display}</a>
        <a class="footer-mail" href="mailto:${SITE.email}">${SITE.email}</a>
      </div>
      <div class="top">
        <div>
          <a class="brand" href="${href('/')}" aria-label="The Finance Nest, home"><img src="${asset('logo-full')}" alt="The Finance Nest. Your trusted finance partners." width="209" height="82"></a>
          <div class="footer-contact">
            <a href="${SITE.office.directions}" target="_blank" rel="noopener">${icon('pin')}<span>${SITE.office.address}<small>Get directions</small></span></a>
            <a href="${href('/about/kyabram')}">${icon('pin')}<span>Kyabram · ${SITE.kyabram.phone}<small>Monday to Friday: 9am - 5pm</small></span></a>
          </div>
        </div>
        <nav class="footer-cols" aria-label="Footer">
          ${FOOTER_COLS.map((c) => html`<div><h3>${c.title}</h3><ul>${c.links.map((l) => html`<li><a${linkAttrs(l.path)}>${l.label}</a></li>`)}</ul></div>`)}
        </nav>
      </div>
      <div class="footer-mid">
        <div class="socials">
          <a href="${SITE.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
          <a href="${SITE.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
          <a href="${SITE.social.google}" target="_blank" rel="noopener" aria-label="Google">${icon('google')}</a>
        </div>
        <p class="help-line">We're here to help. <span class="hl-links"><a class="text-link" href="${href('/contact')}">Contact us</a> <span class="sep" aria-hidden="true">|</span> <a class="text-link" href="${SITE.phone.tel}">Call ${SITE.phone.display}</a></span></p>
      </div>
      <div class="footer-legal">
        <p class="licence">${SITE.legal.licence}</p>
        <div class="links">
          <a href="${href('/franchise-privacy-policy')}">Privacy Policy</a>
          <a href="${SITE.legal.terms}" target="_blank" rel="noopener">Terms and conditions</a>
          <a href="${href('/feedback-and-complaints')}">Feedback and complaints</a>
        </div>
        <div class="notes">
          <p>${SITE.legal.disclaimer}</p>
          ${footnotes.map((n) => html`<div>${fixHtml(n)}</div>`)}
        </div>
        <p class="concept-note">Website redesign concept prepared for The Finance Nest. All business information, team details, reviews and compliance text are taken from financenest.au as at 1 December 2026. Enquiry forms in this concept are demonstrations and do not send data.</p>
      </div>
    </div>
  </footer>`;
}

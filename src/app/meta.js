// Per-route document metadata: title, description, canonical, Open Graph and
// structured data. Business facts come from the live site.
import { SITE } from '../content/site.js';

const setMeta = (sel, attr, key, value) => {
  let el = document.head.querySelector(sel);
  if (!el) { el = document.createElement(attr === 'link' ? 'link' : 'meta'); document.head.appendChild(el); }
  if (attr === 'link') { el.setAttribute('rel', key); el.setAttribute('href', value); } else { el.setAttribute(attr, key); el.setAttribute('content', value); }
};

export function structuredData(route, meta) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: SITE.name,
    slogan: SITE.tagline,
    url: SITE.live,
    telephone: SITE.phone.display,
    email: SITE.email,
    address: { '@type': 'PostalAddress', streetAddress: '69 Anzac Hwy', addressLocality: 'Ashford', addressRegion: 'SA', postalCode: '5035', addressCountry: 'AU' },
    areaServed: SITE.serviceAreas,
    sameAs: [SITE.social.facebook, SITE.instagramUrl, SITE.youtube],
  };
  const parts = route.path.split('/').filter(Boolean);
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.live}/` }, ...parts.map((p, i) => ({
      '@type': 'ListItem', position: i + 2, name: i === parts.length - 1 ? (meta.title || p).split('|')[0].trim() : p.replace(/-/g, ' '), item: `${SITE.live}/${parts.slice(0, i + 1).join('/')}/`,
    }))],
  };
  return route.path === '/' ? [org] : [org, crumbs];
}

export function pageMeta(route, meta) {
  const title = meta.title || SITE.name;
  document.title = title;
  setMeta('meta[name="description"]', 'name', 'description', meta.description || SITE.tagline);
  setMeta('link[rel="canonical"]', 'link', 'canonical', `${SITE.live}${route.path === '/' ? '/' : `${route.path}/`}`);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description || SITE.tagline);
  let ld = document.getElementById('ld-json');
  if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-json'; document.head.appendChild(ld); }
  ld.textContent = JSON.stringify(structuredData(route, meta));
}

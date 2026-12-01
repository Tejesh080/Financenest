import { html, raw, cx, href, linkAttrs } from '../lib/html.js';
import { icon } from './icons.js';
import { asset } from '../lib/assets.js';
import { SITE, NAV, SERVICES, GROUPS, CALCULATORS } from '../content/site.js';
import { TEAM } from '../content/team.generated.js';
import { getStarted } from './ui.js';

const megaLink = (l) => html`<a class="mega-link"${linkAttrs(l.path)} role="menuitem">
  <span class="ico">${icon(l.icon || 'arrow')}</span>
  <span><span class="t">${l.title}</span>${l.d ? html`<span class="d">${l.d}</span>` : ''}</span>
</a>`;

function megaFor(item) {
  if (item.group) {
    const g = GROUPS[item.group];
    const list = SERVICES.filter((s) => s.group === item.group);
    const calc = CALCULATORS.find((c) => c.engine === (item.group === 'home' ? 'borrowing-power' : 'personal-loan'));
    return html`<div class="mega" id="mega-${item.id}" data-mega="${item.id}" role="menu" aria-label="${g.title}">
      <div class="container">
        <div class="mega-intro">
          <span class="eyebrow">${g.title}</span>
          <p class="h3">${item.group === 'home' ? 'Like the homes on your wishlist, no two loans are the same.' : 'Access over 100 lenders in one place.'}</p>
          <div class="stack" style="--stack:.75rem;margin-top:1.25rem">
            <a class="link-arrow"${linkAttrs(g.path)}>View all ${g.title.toLowerCase()} ${icon('arrow')}</a>
            <a class="link-arrow" href="${SITE.phone.tel}">${icon('phone')} ${SITE.phone.display}</a>
          </div>
        </div>
        <div class="mega-links">${list.map((s) => megaLink({ title: s.title, path: s.path, icon: s.icon, d: s.blurb }))}</div>
        <a class="mega-feature"${linkAttrs(calc.path)}>
          <span class="eyebrow">Calculator</span>
          <span class="body"><span class="h4">${calc.name}</span><span class="small">${calc.summary}</span><span class="link-arrow">Try it now ${icon('arrow')}</span></span>
        </a>
      </div>
    </div>`;
  }
  if (item.id === 'tools') {
    return html`<div class="mega" id="mega-tools" data-mega="tools" role="menu" aria-label="Calculators and tools">
      <div class="container">
        <div class="mega-intro"><span class="eyebrow">Calculators & Tools</span><p class="h3">Calculators & Tools</p><p>Your borrowing power is a critical number to know because it helps you understand how much you can spend on a property.</p></div>
        <div class="mega-links one">${item.links.map(megaLink)}</div>
        <div class="mega-feature">
          <span class="eyebrow">Popular calculators</span>
          <div class="mega-mini">
            ${CALCULATORS.filter((c) => ['borrowing-power', 'loan-repayment', 'stamp-duty', 'extra-repayments', 'income-tax'].includes(c.engine)).map((c) => html`<a${linkAttrs(c.path)}>${icon(c.icon)}<span>${c.name}</span></a>`)}
          </div>
        </div>
      </div>
    </div>`;
  }
  if (item.id === 'about') {
    const brokers = TEAM.filter((m) => m.profile);
    return html`<div class="mega" id="mega-about" data-mega="about" role="menu" aria-label="About">
      <div class="container">
        <div class="mega-intro"><span class="eyebrow">About</span><p class="h3">About The Finance Nest</p><p>At The Finance Nest, we do more than find you a loan - we help you make smart, strategic financial decisions that move you forward.</p></div>
        <div class="mega-links">${item.links.map(megaLink)}</div>
        <div class="mega-feature">
          <span class="eyebrow">Meet the brokers</span>
          <div class="mega-people">${brokers.map((m) => html`<a class="mega-person"${linkAttrs(m.profile.path)}><img src="${asset(m.photo)}" alt="" loading="lazy"><span>${m.name}</span></a>`)}</div>
        </div>
      </div>
    </div>`;
  }
  if (item.id === 'resources') {
    return html`<div class="mega mega-two" id="mega-resources" data-mega="resources" role="menu" aria-label="Resources">
      <div class="container">
        <div class="mega-intro">
          <span class="eyebrow">Resources</span>
          <p class="h3">Blog, FAQs, podcast and Q & A</p>
          <div class="stack" style="--stack:.75rem;margin-top:1.25rem">
            <a class="link-arrow" href="#/contact~questionform">Ask a question ${icon('arrow')}</a>
            <a class="link-arrow" href="${SITE.phone.tel}">${icon('phone')} ${SITE.phone.display}</a>
          </div>
        </div>
        <div class="mega-links">${item.links.map(megaLink)}</div>
      </div>
    </div>`;
  }
  return '';
}

export function header() {
  return html`
  <a class="skip-link" href="#app-main" data-skip>Skip to content</a>
  <div class="route-progress" aria-hidden="true"></div>
  <div class="concept-bar" data-c="concept" role="note">
    <div class="container">
      <span><strong>Website redesign concept</strong> for The Finance Nest<span class="hide-sm">. Not the live website, and forms do not send data.</span></span>
      <a class="hide-sm" href="${SITE.live}" target="_blank" rel="noopener">View current site</a>
      <button type="button" data-c="concept-close" aria-label="Hide concept notice">${icon('close')}</button>
    </div>
  </div>
  <header class="site-header" data-c="header">
    <div class="bar">
      <div class="container">
        <a class="brand" href="${href('/')}" aria-label="The Finance Nest, home">
          <img src="${asset('logo-lockup')}" alt="The Finance Nest" width="188" height="61">
        </a>
        <nav class="nav" aria-label="Main navigation">
          ${NAV.map((n) => (n.kind === 'link'
            ? html`<div class="nav-item"><a class="nav-link" data-nav="${n.path}" href="${href(n.path)}">${n.label}</a></div>`
            : html`<div class="nav-item"><button type="button" class="nav-link" data-menu="${n.id}" aria-expanded="false" aria-controls="mega-${n.id}">${n.label}${icon('chevron')}</button></div>`))}
        </nav>
        <div class="header-actions">
          <a class="header-phone" href="${SITE.phone.tel}" aria-label="Call ${SITE.phone.display}" title="Call ${SITE.phone.display}">${icon('phone')}</a>
          <button type="button" class="search-trigger" data-c="open-search" aria-label="Search the site">${icon('search')}</button>
          ${getStarted('gold', 'sm')}
          <button type="button" class="icon-btn menu-toggle" data-c="open-drawer" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${icon('menu')}</button>
        </div>
      </div>
      ${NAV.filter((n) => n.kind === 'mega').map(megaFor)}
    </div>
  </header>
  ${drawer()}`;
}

function drawer() {
  const group = (id, title, links) => html`<div class="drawer-group">
    <button type="button" aria-expanded="false" aria-controls="dg-${id}">${title}${icon('plus')}</button>
    <div class="drawer-sub" id="dg-${id}"><div>${links.map((l) => html`<a${linkAttrs(l.path)}>${icon(l.icon || 'arrow')}${l.title}</a>`)}</div></div>
  </div>`;
  const home = SERVICES.filter((s) => s.group === 'home');
  const other = SERVICES.filter((s) => s.group === 'other');
  const tools = NAV.find((n) => n.id === 'tools').links;
  const about = NAV.find((n) => n.id === 'about').links;
  const resources = NAV.find((n) => n.id === 'resources').links;
  return html`<div class="drawer" id="drawer" data-c="drawer" aria-hidden="true">
    <div class="scrim" data-c="close-drawer"></div>
    <div class="panel" role="dialog" aria-modal="true" aria-label="Menu">
      <div class="drawer-head"><img src="${asset('logo-lockup')}" alt="The Finance Nest"><button type="button" class="icon-btn" data-c="close-drawer" aria-label="Close menu">${icon('close')}</button></div>
      <div class="drawer-body">
        ${group('home', 'Home Loans', [...home, { title: 'All home loans', path: '/home-loans', icon: 'grid' }])}
        ${group('other', 'Other Loans', [...other, { title: 'All other loans', path: '/other-loans', icon: 'grid' }])}
        ${group('tools', 'Calculators & Tools', tools)}
        ${group('about', 'About', [...about, ...TEAM.filter((m) => m.profile).map((m) => ({ title: m.name, path: m.profile.path, icon: 'users' }))])}
        ${group('resources', 'Resources', resources)}
        <div class="drawer-group"><a href="${href('/contact')}">Contact ${icon('arrow')}</a></div>
      </div>
      <div class="drawer-foot">
        ${getStarted('gold', 'lg')}
        <a class="btn btn-ghost btn-lg" href="${SITE.phone.tel}">${icon('phone')}<span>Call ${SITE.phone.display}</span></a>
      </div>
    </div>
  </div>`;
}

export function chrome() {
  return html`
  <div class="palette" data-c="palette" role="dialog" aria-modal="true" aria-label="Search the site">
    <div class="scrim" data-c="close-search"></div>
    <div class="box">
      <div class="search">${icon('search')}<input type="search" placeholder="Search loans, calculators, FAQs, team, articles" aria-label="Search" autocomplete="off" spellcheck="false"><span class="kbd">esc</span></div>
      <div class="results" role="listbox" aria-label="Results"></div>
      <div class="foot"><span>↑ ↓ to navigate</span><span>↵ to open</span><span>esc to close</span></div>
    </div>
  </div>
  <div class="toast" role="status" aria-live="polite">${icon('sparkle')}<span></span></div>
  <div class="mobile-cta" data-c="mobile-cta">
    <a class="btn btn-ghost" href="${SITE.phone.tel}">${icon('phone')}<span>Call</span></a>
    ${getStarted('gold')}
  </div>
  <button type="button" class="to-top" data-c="to-top" aria-label="Back to top">${icon('arrowUp')}</button>`;
}

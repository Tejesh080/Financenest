// Entry point. Two modes:
//  - SPA (single-file presentation build): hash routes like #/about/our-team~anchor
//  - static (pre-rendered multi-page export): pages already in the HTML, JS only hydrates
import { MODE, href } from './lib/html.js';
import { SITE } from './content/site.js';
import { header, chrome } from './components/header.js';
import { footer } from './components/footer.js';
import { resolve } from './routes.js';
import { initGlobal, hydrate, teardown, scrollToId } from './app/behaviors.js';
import { pageMeta } from './app/meta.js';

const isStatic = !!window.__TFN_STATIC__;
MODE.current = isStatic ? 'static' : 'spa';

function parseHash() {
  const h = decodeURIComponent(window.location.hash || '');
  if (!h.startsWith('#/')) return null;
  const [path, anchor] = h.slice(1).split('~');
  return { path: path || '/', anchor: anchor || '' };
}

function setCurrentNav(route) {
  document.querySelectorAll('[data-menu]').forEach((b) => b.classList.toggle('is-current', b.dataset.menu === route.section));
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const on = a.dataset.nav === route.path;
    a.classList.toggle('is-current', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

let currentPath = null;
let ui = null;

// A page change cross-fades where the browser supports view transitions and motion is welcome; elsewhere the new
// page fades in on its own (.page-enter), as before.
const canFade = () => typeof document.startViewTransition === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function render({ path, anchor }, { first = false } = {}) {
  const route = resolve(path);
  const main = document.getElementById('app-main');
  const foot = document.getElementById('app-footer');
  const meta = route.meta() || {};
  const samePage = currentPath === route.path && !first;
  const fade = !samePage && !first && canFade();
  const swap = () => {
    const progress = document.querySelector('.route-progress');
    progress?.classList.remove('run');
    void progress?.offsetWidth; // restart the animation
    progress?.classList.add('run');
    teardown();
    main.innerHTML = String(route.render());
    foot.innerHTML = String(footer(meta.footnotes || []));
    main.classList.remove('page-enter');
    if (!fade) {
      void main.offsetWidth;
      main.classList.add('page-enter');
    }
    pageMeta(route, meta);
    setCurrentNav(route);
    hydrate(main);
    hydrate(foot);
    ui?.closeMenus();
    currentPath = route.path;
    // The new page starts at the top, inside the transition, so the fade runs from where you were to where you land.
    if (fade && !anchor) window.scrollTo({ top: 0, behavior: 'auto' });
  };
  if (fade) {
    document.startViewTransition(swap).updateCallbackDone.then(() => settle(main, anchor, samePage, first), () => settle(main, anchor, samePage, first));
    return;
  }
  if (!samePage) swap();
  settle(main, anchor, samePage, first);
}

function settle(main, anchor, samePage, first) {
  requestAnimationFrame(() => {
    if (anchor && scrollToId(anchor, samePage)) return;
    if (!samePage) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (!first) {
        const h1 = main.querySelector('h1');
        if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
      }
    }
  });
}

function boot() {
  const shell = document.getElementById('app-shell');
  if (!isStatic) {
    shell.innerHTML = `${header()}<main id="app-main" tabindex="-1"></main><div id="app-footer"></div>${chrome()}`;
  }
  ui = initGlobal({ isSpa: !isStatic, navigate: (p) => { window.location.hash = href(p); } });
  if (isStatic) {
    setCurrentNav(resolve(window.location.pathname));
    hydrate(document.getElementById('app-main'));
    hydrate(document.getElementById('app-footer'));
    if (window.location.hash) scrollToId(window.location.hash.slice(1), false);
    return;
  }
  const initial = parseHash() || { path: '/', anchor: '' };
  render(initial, { first: true });
  window.addEventListener('hashchange', () => {
    const r = parseHash();
    if (r) render(r);
    else if (window.location.hash.length > 1) scrollToId(window.location.hash.slice(1));
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

export { SITE };

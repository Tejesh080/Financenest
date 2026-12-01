// Client behaviour. Elements opt in with data-c="..."; hydrate() runs after
// every render. Nothing here sends data anywhere.
import { bindCalc } from '../components/calc-ui.js';
import { postCard } from '../components/blocks.js';
import { icon } from '../components/icons.js';
import { search, renderResults } from './search.js';
import { BLOG_PAGE_SIZE } from '../pages/resources.js';
import { miniModel } from '../lib/minichart.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k) { try { return window.sessionStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { window.sessionStorage.setItem(k, v); } catch { /* storage unavailable */ } },
};
export const pending = { faq: '' };
let cleanups = [];
const onCleanup = (fn) => cleanups.push(fn);

// ------------------------------------------------------------------ toast
let toastTimer = 0;
export function toast(msg) {
  const t = $('.toast');
  if (!t) return;
  t.querySelector('span').textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 4200);
}

// ------------------------------------------------------------------ scrolling helpers
export function scrollToId(id, smooth = true) {
  const el = id && document.getElementById(decodeURIComponent(id));
  if (!el) return false;
  // Open an accordion item or team card if the target is inside one.
  const accItem = el.closest('.acc-item');
  if (accItem) setAcc(accItem.querySelector('.acc-btn'), true);
  el.scrollIntoView({ behavior: smooth && !reduced() ? 'smooth' : 'auto', block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  return true;
}

// ================================================================== global (once)
export function initGlobal({ navigate, isSpa }) {
  document.documentElement.classList.remove('no-js');

  // Header shadow + mobile CTA + back to top
  const header = $('[data-c="header"]');
  const mcta = $('[data-c="mobile-cta"]');
  const toTop = $('[data-c="to-top"]');
  // One main action per screen. Coral (.btn-gold) fills a single button at a time: the first
  // such button properly in view, else the sticky bar button, else the header button. The
  // class on <html> is set only here, so without script every one keeps its fill.
  const arbiter = (() => {
    let raf = 0;
    const inView = (el) => {
      const r = el.getBoundingClientRect();
      const top = header ? Math.max(header.getBoundingClientRect().bottom, 0) : 0;
      const bar = mcta && mcta.classList.contains('is-on') ? mcta.offsetHeight : 0;
      return Math.min(r.bottom, window.innerHeight - bar) - Math.max(r.top, top) >= r.height * 0.6;
    };
    const run = () => {
      raf = 0;
      if (!$('#app-main')?.firstElementChild) return;
      const drawerEl = $('[data-c="drawer"]');
      const shown = $$('.btn-gold').filter((el) => el.getClientRects().length);
      let pick = null;
      if (drawerEl?.classList.contains('is-open')) pick = shown.find((el) => drawerEl.contains(el)) || null;
      else {
        pick = shown.find((el) => !el.closest('.site-header, .mobile-cta, .drawer, .reveal:not(.is-in)') && inView(el))
          || shown.find((el) => mcta?.classList.contains('is-on') && mcta.contains(el))
          || shown.find((el) => header?.contains(el))
          || null;
      }
      shown.forEach((el) => el.classList.toggle('is-main', el === pick));
      document.documentElement.classList.add('has-main-cta');
      watcher.takeRecords();
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(run); };
    const watcher = new MutationObserver(schedule);
    const content = $('#app-main');
    if (content) watcher.observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    const drawerNode = $('[data-c="drawer"]');
    if (drawerNode) watcher.observe(drawerNode, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', schedule, { passive: true });
    return { run };
  })();
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 8);
    const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 420;
    mcta?.classList.toggle('is-on', y > 560 && !nearEnd);
    toTop?.classList.toggle('is-on', y > 900);
    arbiter.run();
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }));

  // Concept notice
  const concept = $('[data-c="concept"]');
  if (store.get('tfn-concept-hidden') === '1') concept?.setAttribute('hidden', '');
  $('[data-c="concept-close"]')?.addEventListener('click', () => { concept.setAttribute('hidden', ''); store.set('tfn-concept-hidden', '1'); });

  // Mega menus
  const menus = $$('[data-menu]');
  let hoverTimer = 0;
  const closeMenus = (except) => menus.forEach((b) => {
    if (b === except) return;
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls'))?.classList.remove('is-open');
  });
  const openMenu = (b) => {
    closeMenus(b);
    b.setAttribute('aria-expanded', 'true');
    document.getElementById(b.getAttribute('aria-controls'))?.classList.add('is-open');
  };
  menus.forEach((b) => {
    b.addEventListener('click', () => (b.getAttribute('aria-expanded') === 'true' ? closeMenus() : openMenu(b)));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); openMenu(b); document.getElementById(b.getAttribute('aria-controls'))?.querySelector('a')?.focus(); }
    });
    b.parentElement.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover)').matches) { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => openMenu(b), 90); } });
  });
  header?.addEventListener('mouseleave', () => { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => closeMenus(), 180); });
  header?.addEventListener('mouseenter', () => clearTimeout(hoverTimer));
  $$('.mega').forEach((m) => m.addEventListener('mouseenter', () => clearTimeout(hoverTimer)));
  document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) closeMenus(); });
  $$('.mega a').forEach((a) => a.addEventListener('click', () => closeMenus()));

  // Drawer
  const drawer = $('[data-c="drawer"]');
  const opener = $('[data-c="open-drawer"]');
  const setDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    opener?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) setTimeout(() => drawer.querySelector('.drawer-head button')?.focus(), 60);
    else opener?.focus({ preventScroll: true });
  };
  opener?.addEventListener('click', () => setDrawer(true));
  $$('[data-c="close-drawer"]').forEach((x) => x.addEventListener('click', () => setDrawer(false)));
  drawer?.addEventListener('click', (e) => {
    const g = e.target.closest('.drawer-group > button');
    if (g) { g.setAttribute('aria-expanded', String(g.getAttribute('aria-expanded') !== 'true')); return; }
    if (e.target.closest('a')) setDrawer(false);
  });

  // Search palette
  const pal = $('[data-c="palette"]');
  const input = pal?.querySelector('input');
  const results = pal?.querySelector('.results');
  let active = -1;
  const draw = () => {
    const q = input.value.trim();
    results.innerHTML = String(renderResults(search(q), q));
    active = -1;
    move(0);
  };
  const items = () => $$('.res', results);
  const move = (d) => {
    const list = items();
    if (!list.length) return;
    active = active < 0 ? 0 : (active + d + list.length) % list.length;
    list.forEach((el, i) => { el.classList.toggle('is-active', i === active); el.setAttribute('aria-selected', String(i === active)); });
    input.setAttribute('aria-activedescendant', list[active].id);
    list[active].scrollIntoView({ block: 'nearest' });
  };
  let lastFocus = null;
  const openPal = () => {
    lastFocus = document.activeElement;
    pal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    input.value = '';
    draw();
    setTimeout(() => input.focus(), 30);
  };
  const closePal = () => { pal.classList.remove('is-open'); document.body.style.overflow = ''; lastFocus?.focus?.({ preventScroll: true }); };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-c="open-search"]')) { e.preventDefault(); openPal(); } });
  $$('[data-c="close-search"]').forEach((x) => x.addEventListener('click', closePal));
  input?.addEventListener('input', draw);
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') { const el = items()[active]; if (el) { e.preventDefault(); el.click(); } }
  });
  results?.addEventListener('click', (e) => {
    const a = e.target.closest('.res');
    if (!a) return;
    if (a.dataset.faq) pending.faq = a.dataset.faq;
    closePal();
  });
  document.addEventListener('keydown', (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || '') || document.activeElement?.isContentEditable;
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); pal.classList.contains('is-open') ? closePal() : openPal(); return; }
    if (e.key === '/' && !typing && !pal.classList.contains('is-open')) { e.preventDefault(); openPal(); return; }
    if (e.key === 'Escape') {
      if (pal.classList.contains('is-open')) closePal();
      else if (drawer?.classList.contains('is-open')) setDrawer(false);
      else closeMenus();
    }
  });
  const kbd = $('.search-trigger .kbd');
  if (kbd && !/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) kbd.textContent = 'Ctrl K';

  // Broken external images fade out instead of showing a broken icon.
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img && img.tagName === 'IMG' && img.hasAttribute('data-fallback')) {
      img.classList.add('is-broken');
      img.closest('[data-c="board"]')?.classList.add('no-img');
    }
  }, true);

  // In-page anchors (#id) without leaving the hash route.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-anchor]');
    if (!a) return;
    if (scrollToId(a.dataset.anchor)) e.preventDefault();
  });

  return { closeMenus, setDrawer: (v) => drawer && setDrawer(v), closePal, isSpa, navigate };
}

// ================================================================== per render
/** Remove listeners registered by the previous page (call before replacing #app-main). */
export function teardown() {
  cleanups.forEach((fn) => { try { fn(); } catch { /* ignore */ } });
  cleanups = [];
}

// The single-file build already holds every photograph as a data URI, so lazy loading gains nothing there and
// a photograph can appear late while scrolling. Decode them when the browser is idle instead.
// (The multi-page export links real files, so it keeps lazy loading and this finds nothing.)
function warmImages(root) {
  const imgs = $$('img[src^="data:"]', root);
  if (!imgs.length) return;
  imgs.forEach((im) => { if (im.loading === 'lazy') im.loading = 'eager'; });
  let i = 0;
  let stopped = false;
  const idle = (fn) => ('requestIdleCallback' in window ? window.requestIdleCallback(fn, { timeout: 1500 }) : window.setTimeout(fn, 200));
  const next = () => {
    if (stopped || i >= imgs.length) return;
    const im = imgs[i++];
    Promise.resolve(im.decode ? im.decode() : null).catch(() => {}).then(() => idle(next));
  };
  idle(next);
  onCleanup(() => { stopped = true; });
}

export function hydrate(root) {
  reveal(root);
  warmImages(root);
  root.addEventListener('click', clicks);
  onCleanup(() => root.removeEventListener('click', clicks));
  $$('[data-c="explorer"]', root).forEach(explorer);
  $$('[data-c="paths"]', root).forEach(paths);
  $$('[data-c="form"]', root).forEach(form);
  $$('[data-c="calc"]', root).forEach((el) => { bindCalc(el); fillAmort(el); charts(el); });
  $$('[data-c="rates"]', root).forEach(rates);
  $$('[data-c="blog"]', root).forEach(blog);
  $$('[data-c="faq"]', root).forEach(faq);
  $$('[data-c="toc"]', root).forEach(toc);
  $$('[data-c="podcast"]', root).forEach(podcast);
  $$('[data-c="mini-calc"]', root).forEach(miniCalc);
  $$('[data-c="rail"]', root).forEach(homeRail);
}

// ------------------------------------------------------------------ reveal on scroll
let io = null;
export function reveal(root) {
  const els = $$('.reveal:not(.is-in)', root);
  if (reduced() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  if (!io) {
    // Reveal a little before a block reaches the screen, and straight away when it is already above it,
    // so scrolling in either direction never shows a blank gap.
    io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting || en.boundingClientRect.top < 0) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px 15% 0px', threshold: 0 });
  }
  els.forEach((e) => io.observe(e));
}

// ------------------------------------------------------------------ delegated clicks
function setAcc(btn, open) {
  if (!btn) return;
  btn.setAttribute('aria-expanded', String(open));
  btn.closest('.acc-item')?.classList.toggle('is-open', open);
}

function clicks(e) {
  const t = e.target;
  // accordion
  const accBtn = t.closest('.acc-btn');
  if (accBtn) { setAcc(accBtn, accBtn.getAttribute('aria-expanded') !== 'true'); return; }
  // bio / notes toggles
  const bio = t.closest('[data-c="bio"]');
  if (bio) {
    const open = bio.getAttribute('aria-expanded') !== 'true';
    bio.setAttribute('aria-expanded', String(open));
    document.getElementById(bio.getAttribute('aria-controls'))?.classList.toggle('is-open', open);
    return;
  }
  // lite YouTube
  const yt = t.closest('[data-c="yt"]');
  if (yt) {
    const wrap = document.createElement('div');
    wrap.className = `${yt.className} is-playing`;
    wrap.style.cssText = yt.style.cssText;
    wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt.dataset.id)}?autoplay=1&rel=0" title="${yt.dataset.title.replace(/"/g, '&quot;')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    yt.replaceWith(wrap);
    return;
  }
  // lazy map
  const mapBtn = t.closest('[data-c="map"] .load');
  if (mapBtn) {
    const box = mapBtn.closest('[data-c="map"]');
    box.innerHTML = `<iframe src="${box.dataset.src}" title="Map showing 69 Anzac Hwy, Ashford SA 5035" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    return;
  }
  // rate row details
  const rt = t.closest('[data-c="rate-toggle"]');
  if (rt) {
    const open = rt.getAttribute('aria-expanded') !== 'true';
    rt.setAttribute('aria-expanded', String(open));
    rt.closest('.rate')?.classList.toggle('is-open', open);
  }
}

// ------------------------------------------------------------------ explorer (tabbed cards)
function explorer(el) {
  const data = JSON.parse(el.querySelector('script[data-items]').textContent);
  const tabs = $$('.tab', el);
  const swap = el.querySelector('.swap');
  const panel = el.querySelector('.panel');
  let cur = 0;
  const show = (i, focus = false) => {
    cur = (i + data.length) % data.length;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === cur)); t.tabIndex = k === cur ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tabs[cur].id);
    swap.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: reduced() ? 0 : 380, easing: 'cubic-bezier(.2,.7,.2,1)' });
    swap.innerHTML = `<span class="count">${String(cur + 1).padStart(2, '0')} / ${String(data.length).padStart(2, '0')}</span><h3></h3><div class="prose">${data[cur].h}</div>`;
    swap.querySelector('h3').textContent = data[cur].t;
    if (focus) tabs[cur].focus();
    if (window.matchMedia('(max-width: 900px)').matches) tabs[cur].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced() ? 'auto' : 'smooth' });
  };
  tabs.forEach((t, i) => {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); show(cur + 1, true); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); show(cur - 1, true); }
    });
  });
  $$('[data-step]', el).forEach((b) => b.addEventListener('click', () => show(cur + Number(b.dataset.step))));
}

// ------------------------------------------------------------------ home page: where you are
// The section under a line a third of the way down the screen is the one you are in, so a link you have just used always lights its own dot, even for a short section. The column stays hidden while the opening photograph is.
function homeRail(el) {
  const links = $$('a[data-anchor]', el);
  const ids = links.map((a) => a.dataset.anchor);
  const secs = ids.map((id) => document.getElementById(id)).filter(Boolean);
  if (!secs.length || !('IntersectionObserver' in window)) return;
  const set = (id) => {
    links.forEach((a) => {
      const on = a.dataset.anchor === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    el.classList.toggle('is-on', id !== ids[0]);
  };
  const obs = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) set(en.target.id); }), { rootMargin: '-30% 0px -69% 0px' });
  secs.forEach((s) => obs.observe(s));
  onCleanup(() => obs.disconnect());
}

// ------------------------------------------------------------------ home page: three starting points
// Tabs with automatic activation. The panels are already in the page and stacked, so a change only
// swaps state (data-on, inert) and the stylesheet does the cross-fade; reduced motion turns it off there.
function paths(el) {
  const tabs = $$('.pc-tab', el);
  const panels = $$('.pc-panel', el);
  let cur = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
  const bar = $('.pc-tabs', el);
  bar?.style.setProperty('--i', String(cur));
  const show = (i, focus = false) => {
    cur = (i + tabs.length) % tabs.length;
    bar?.style.setProperty('--i', String(cur));
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === cur)); t.tabIndex = k === cur ? 0 : -1; });
    panels.forEach((p, k) => { p.dataset.on = String(k === cur); p.toggleAttribute('inert', k !== cur); });
    if (focus) tabs[cur].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', (e) => {
      const to = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      show(to, true);
    });
  });
  // The quick starts in the hero open the matching tab. This runs in the capture phase, so the tab is set before the page scrolls down to the loans.
  const onStart = (e) => {
    const a = e.target.closest && e.target.closest('a[data-start]');
    if (a) show(Number(a.dataset.start) || 0);
  };
  document.addEventListener('click', onStart, true);
  onCleanup(() => document.removeEventListener('click', onStart, true));
  // Fetch the other photographs once the page is idle, so a tab change never waits for one.
  const warm = () => $$('.pc-photo img', el).forEach((im) => { im.loading = 'eager'; });
  const idle = 'requestIdleCallback' in window ? window.requestIdleCallback(warm, { timeout: 3000 }) : window.setTimeout(warm, 1500);
  onCleanup(() => ('cancelIdleCallback' in window ? window.cancelIdleCallback(idle) : window.clearTimeout(idle)));
}

// ------------------------------------------------------------------ enquiry forms (demo)
function form(f) {
  const card = f.closest('.form-card') || f.parentElement;
  const check = (field) => {
    const box = field.closest('.field');
    const input = field;
    let ok = input.value.trim().length > 0;
    if (ok && input.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    if (ok && input.type === 'tel') ok = input.value.replace(/[^0-9]/g, '').length >= 8;
    box?.classList.toggle('has-error', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    const err = box?.querySelector('.error');
    if (err) { if (!err.id) err.id = `${input.id || input.name}-err`; input.setAttribute('aria-describedby', err.id); }
    return ok;
  };
  f.addEventListener('input', (e) => { if (e.target.closest('.field.has-error')) check(e.target); });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const req = $$('[required]', f);
    const bad = req.filter((x) => !check(x));
    if (bad.length) { bad[0].focus(); toast('Please complete the highlighted fields.'); return; }
    const first = (f.querySelector('[name="first"]') || {}).value || '';
    const nameEl = card.querySelector('[data-name]');
    if (nameEl) nameEl.textContent = first ? `, ${first.trim()}` : '';
    card.classList.add('is-sent');
    card.querySelector('.form-success')?.setAttribute('tabindex', '-1');
    card.querySelector('.form-success')?.focus();
    toast('Demo only: this concept does not send form data.');
  });
}

// ------------------------------------------------------------------ calculators: amortisation table + chart hover
function fillAmort(root) {
  const t = root.querySelector('[data-c="amort"]');
  if (!t || t.dataset.bound === String(t.dataset.rows.length)) return;
  const rows = JSON.parse(t.dataset.rows);
  const per = 10;
  let page = 0;
  const pages = Math.max(1, Math.ceil(rows.length / per));
  const fmt = (v) => `$${Math.round(v).toLocaleString('en-AU')}`;
  const draw = () => {
    t.querySelector('tbody').innerHTML = rows.slice(page * per, page * per + per).map((r) => `<tr><td>${r[0]}</td><td>${fmt(r[1])}</td><td>${fmt(r[2])}</td><td>${fmt(r[3])}</td></tr>`).join('');
    t.querySelector('[data-page]').textContent = `Years ${page * per + 1} to ${Math.min(rows.length, page * per + per)} of ${rows.length}`;
    const [back, next] = $$('[data-p]', t);
    back.disabled = page === 0;
    next.disabled = page >= pages - 1;
  };
  $$('[data-p]', t).forEach((b) => b.addEventListener('click', () => { page = Math.max(0, Math.min(pages - 1, page + Number(b.dataset.p))); draw(); }));
  t.dataset.bound = String(t.dataset.rows.length);
  draw();
}

function charts(root) {
  root.addEventListener('mousemove', (e) => {
    const svg = e.target.closest('svg[data-chart]');
    const box = e.target.closest('.calc-chart');
    if (!svg || !box) return;
    const d = JSON.parse(svg.dataset.chart);
    const r = svg.getBoundingClientRect();
    const sx = (e.clientX - r.left) * (d.W / r.width);
    const n = Math.max(...d.s.map((s) => s.v.length));
    const i = Math.max(0, Math.min(n - 1, Math.round(((sx - d.pl) / (d.W - d.pl - d.pr)) * (n - 1))));
    const x = d.pl + (i / Math.max(1, n - 1)) * (d.W - d.pl - d.pr);
    const tip = svg.querySelector('.tip');
    const line = tip.querySelector('line');
    tip.style.display = '';
    line.setAttribute('x1', x); line.setAttribute('x2', x);
    const card = box.querySelector('.chart-tip');
    card.innerHTML = `<b>Year ${i}</b>${d.s.map((s) => `<span><i style="background:${s.c}"></i>${s.n}: $${(s.v[i] ?? 0).toLocaleString('en-AU')}</span>`).join('')}`;
    card.style.display = 'grid';
    const bx = box.getBoundingClientRect();
    const px = (x / d.W) * r.width + (r.left - bx.left);
    card.style.left = `${Math.min(bx.width - card.offsetWidth - 8, Math.max(8, px + 12))}px`;
    card.style.top = `${r.top - bx.top + 12}px`;
  });
  root.addEventListener('mouseout', (e) => {
    const box = e.target.closest('.calc-chart');
    if (!box || box.contains(e.relatedTarget)) return;
    $$('.chart-tip', box).forEach((c) => { c.style.display = 'none'; });
    $$('svg[data-chart] .tip', box).forEach((c) => { c.style.display = 'none'; });
  });
  const onRender = (ev) => { if (root.contains(ev.detail)) { fillAmort(root); reveal(root); } };
  window.addEventListener('calc:render', onRender);
  onCleanup(() => window.removeEventListener('calc:render', onRender));
}

// ------------------------------------------------------------------ compare rates
function rates(el) {
  const list = el.querySelector('.rate-list');
  const rows = $$('.rate', list);
  const count = el.querySelector('[data-rcount]');
  const empty = el.querySelector('[data-rempty]');
  const st = { type: 'all', offset: false, redraw: false, q: '', sort: 'rate' };
  const apply = () => {
    const key = { rate: 'rate', comp: 'comp', monthly: 'monthly' }[st.sort];
    const sorted = rows.slice().sort((a, b) => Number(a.dataset[key]) - Number(b.dataset[key]));
    let shown = 0;
    sorted.forEach((r) => {
      const ok = (st.type === 'all' || r.dataset.type === st.type)
        && (!st.offset || r.dataset.offset === 'true')
        && (!st.redraw || r.dataset.redraw === 'true')
        && (!st.q || r.dataset.name.includes(st.q));
      r.hidden = !ok;
      if (ok) shown += 1;
      list.appendChild(r);
    });
    count.textContent = `Showing ${shown} of ${rows.length} results`;
    empty.hidden = shown > 0;
  };
  $$('[data-rtype]', el).forEach((b) => b.addEventListener('click', () => {
    st.type = b.dataset.rtype;
    $$('[data-rtype]', el).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply();
  }));
  $$('[data-rfeat]', el).forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.classList.toggle('is-active', on);
    st[b.dataset.rfeat] = on;
    apply();
  }));
  el.querySelector('[data-rsearch]').addEventListener('input', (e) => { st.q = e.target.value.trim().toLowerCase(); apply(); });
  el.querySelector('[data-rsort]').addEventListener('change', (e) => { st.sort = e.target.value; apply(); });
}

// ------------------------------------------------------------------ blog search + pagination
function blog(el) {
  const posts = JSON.parse(el.querySelector('script[data-posts]').textContent);
  const grid = el.querySelector('[data-bgrid]');
  const pager = el.querySelector('[data-bpager]');
  const count = el.querySelector('[data-bcount]');
  const empty = el.querySelector('[data-bempty]');
  let q = '';
  let page = 0;
  const filtered = () => (q ? posts.filter((p) => p.t.toLowerCase().includes(q)) : posts);
  const draw = (scroll = false) => {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / BLOG_PAGE_SIZE));
    page = Math.min(page, pages - 1);
    grid.innerHTML = list.slice(page * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE + BLOG_PAGE_SIZE).map((p, i) => String(postCard({ title: p.t, href: p.h, img: p.i, alt: p.a }, i))).join('');
    reveal(grid);
    count.textContent = q ? `${list.length} of ${posts.length} articles match` : `${posts.length} articles. They open on financenest.au.`;
    empty.hidden = list.length > 0;
    const btn = (label, p, cur = false, disabled = false) => `<button type="button" data-pg="${p}"${cur ? ' aria-current="page"' : ''}${disabled ? ' disabled' : ''}>${label}</button>`;
    const nums = [];
    for (let i = 0; i < pages; i += 1) {
      if (i === 0 || i === pages - 1 || Math.abs(i - page) <= 1) nums.push(btn(String(i + 1), i, i === page));
      else if (nums[nums.length - 1] !== '…') nums.push('…');
    }
    pager.innerHTML = pages > 1 ? `${btn('Previous', page - 1, false, page === 0)}${nums.map((x) => (x === '…' ? '<span aria-hidden="true">…</span>' : x)).join('')}${btn('Next', page + 1, false, page >= pages - 1)}` : '';
    if (scroll) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  };
  pager.addEventListener('click', (e) => { const b = e.target.closest('[data-pg]'); if (b && !b.disabled) { page = Number(b.dataset.pg); draw(true); } });
  el.querySelector('[data-bsearch]').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); page = 0; draw(); });
  draw();
}

// ------------------------------------------------------------------ FAQ search + topic filter
function faq(el) {
  const groups = $$('.faq-group', el);
  const input = el.querySelector('[data-fsearch]');
  const empty = el.querySelector('[data-fempty]');
  let g = 'all';
  const apply = () => {
    const q = input.value.trim().toLowerCase();
    let any = 0;
    groups.forEach((grp) => {
      const inGroup = g === 'all' || grp.dataset.group === g;
      let n = 0;
      $$('.acc-item', grp).forEach((it) => {
        const ok = inGroup && (!q || it.textContent.toLowerCase().includes(q));
        it.hidden = !ok;
        if (ok) n += 1;
      });
      grp.hidden = n === 0;
      any += n;
    });
    empty.hidden = any > 0;
  };
  $$('[data-fgroup]', el).forEach((b) => b.addEventListener('click', () => {
    g = b.dataset.fgroup;
    $$('[data-fgroup]', el).forEach((x) => { const on = x === b; x.setAttribute('aria-pressed', String(on)); x.classList.toggle('is-active', on); });
    apply();
  }));
  input.addEventListener('input', apply);
  if (pending.faq) {
    input.value = pending.faq;
    pending.faq = '';
    apply();
    const btn = $$('.acc-item:not([hidden]) .acc-btn', el)[0];
    if (btn) { setAcc(btn, true); setTimeout(() => btn.scrollIntoView({ block: 'center', behavior: 'auto' }), 60); }
  }
}

// ------------------------------------------------------------------ legal table of contents
function toc(el) {
  const links = $$('.toc a', el);
  if (!links.length || !('IntersectionObserver' in window)) return;
  const map = new Map(links.map((a) => [a.dataset.anchor, a]));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { links.forEach((a) => a.classList.remove('is-active')); map.get(en.target.id)?.classList.add('is-active'); }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  $$('h2[id]', el).forEach((h) => obs.observe(h));
  onCleanup(() => obs.disconnect());
}

// ------------------------------------------------------------------ podcast player
let player = null;
function ensurePlayer() {
  if (player) return player;
  const el = document.createElement('div');
  el.className = 'player';
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', 'Podcast player');
  el.innerHTML = `<div class="art"></div>
    <div style="min-width:0"><p class="t"></p><div class="bar"><span data-cur>0:00</span><input type="range" min="0" max="100" value="0" step="0.1" aria-label="Seek"><span data-dur>0:00</span></div></div>
    <div class="ctrl"><button type="button" data-a="back" aria-label="Back 15 seconds">${icon('rewind')}</button><button type="button" class="pp" data-a="pp" aria-label="Pause">${icon('pause')}</button><button type="button" data-a="fwd" aria-label="Forward 30 seconds">${icon('forward')}</button><button type="button" data-a="close" aria-label="Close player">${icon('close')}</button></div>`;
  document.body.appendChild(el);
  const audio = new Audio();
  audio.preload = 'none';
  const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
  const range = el.querySelector('input');
  const pp = el.querySelector('.pp');
  const setPP = () => { pp.innerHTML = String(icon(audio.paused ? 'play' : 'pause')); pp.setAttribute('aria-label', audio.paused ? 'Play' : 'Pause'); };
  audio.addEventListener('timeupdate', () => { el.querySelector('[data-cur]').textContent = fmt(audio.currentTime); if (audio.duration) range.value = String((audio.currentTime / audio.duration) * 100); });
  audio.addEventListener('loadedmetadata', () => { el.querySelector('[data-dur]').textContent = fmt(audio.duration); });
  audio.addEventListener('play', setPP);
  audio.addEventListener('pause', setPP);
  audio.addEventListener('error', () => toast('This episode could not load here. Use “Open on Buzzsprout” in the episode notes.'));
  range.addEventListener('input', () => { if (audio.duration) audio.currentTime = (Number(range.value) / 100) * audio.duration; });
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'pp') { audio.paused ? audio.play().catch(() => {}) : audio.pause(); }
    if (a === 'back') audio.currentTime = Math.max(0, audio.currentTime - 15);
    if (a === 'fwd') audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 30);
    if (a === 'close') { audio.pause(); el.classList.remove('is-on'); }
  });
  player = {
    el,
    audio,
    load(ep) {
      el.querySelector('.art').style.backgroundImage = ep.art ? `url("${ep.art}")` : '';
      el.querySelector('.t').textContent = ep.t;
      if (audio.src !== ep.a) { audio.src = ep.a; }
      el.classList.add('is-on');
      audio.play().catch(() => toast('Press play to start the episode.'));
    },
  };
  return player;
}
function podcast(el) {
  const eps = JSON.parse(el.querySelector('script[data-episodes]').textContent);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c="play"]');
    if (!b) return;
    ensurePlayer().load(eps[Number(b.dataset.ep)]);
  });
}

// ------------------------------------------------------------------ eased number change (home mini calculator)
function tween(el, to, fmt, dur = 900) {
  if (reduced()) { el.textContent = fmt(to); return; }
  const from = Number(el.dataset.v || 0);
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  el.dataset.v = String(to);
  requestAnimationFrame(step);
}
// ------------------------------------------------------------------ home mini repayment calculator
function miniCalc(el) {
  const money0 = (v) => `$${Math.round(v).toLocaleString('en-AU')}`;
  const st = { amount: 400000, rate: 5, years: 25 };
  const fig = el.querySelector('[data-res="payment"]');
  const line = el.querySelector('[data-line]');
  const area = el.querySelector('[data-area]');
  fig.dataset.v = String(miniModel(st).payment);
  let raf = 0;
  let touched = false;
  // The first time the card scrolls into view, the three figures count up from zero once. The live region is muted
  // while that runs, so a screen reader hears the final figure and not every step. Reduced motion skips all of it,
  // and if the person moves a slider mid-count they take over and the count stops.
  if (!reduced() && 'IntersectionObserver' in window) {
    const outs = [[fig, miniModel(st).payment], [el.querySelector('[data-res="interest"]'), miniModel(st).totalInterest], [el.querySelector('[data-res="total"]'), miniModel(st).total]];
    const live = (v) => fig.setAttribute('aria-live', v);
    const run = () => {
      const t0 = performance.now();
      const frame = (t) => {
        if (touched) { live('polite'); return; }
        const k = Math.min(1, (t - t0) / 1300);
        const e = 1 - Math.pow(1 - k, 3);
        outs.forEach(([n, v]) => { n.textContent = money0(v * e); n.dataset.v = String(v * e); });
        if (k < 1) requestAnimationFrame(frame); else live('polite');
      };
      requestAnimationFrame(frame);
    };
    // The figures are zeroed only while the card is about to arrive, and put back if it leaves again before it was seen,
    // so a page that is printed or captured without being scrolled to the card always carries the real numbers.
    const show = (k) => outs.forEach(([n, v]) => { n.textContent = money0(v * k); n.dataset.v = String(v * k); });
    let phase = 'idle'; // idle, zeroed, counting
    const ready = new IntersectionObserver((es) => {
      if (phase === 'counting' || touched) return;
      const near = es[es.length - 1].isIntersecting;
      if (near && phase === 'idle') { live('off'); show(0); phase = 'zeroed'; }
      else if (!near && phase === 'zeroed') { show(1); live('polite'); phase = 'idle'; }
    }, { rootMargin: '0px 0px 25% 0px' });
    const seen = new IntersectionObserver((es) => {
      if (!es.some((x) => x.isIntersecting)) return;
      seen.disconnect();
      ready.disconnect();
      phase = 'counting';
      run();
    }, { threshold: 0.4 });
    ready.observe(el);
    seen.observe(el);
    onCleanup(() => { ready.disconnect(); seen.disconnect(); });
  }
  const update = () => {
    const m = miniModel(st);
    tween(fig, m.payment, money0, 420);
    el.querySelector('[data-res="interest"]').textContent = money0(m.totalInterest);
    el.querySelector('[data-res="total"]').textContent = money0(m.total);
    el.querySelector('[data-res="years"]').textContent = `${m.years} years`;
    line?.setAttribute('d', m.line);
    area?.setAttribute('d', m.area);
  };
  el.addEventListener('input', (e) => {
    const t = e.target;
    if (!t.dataset.key) return;
    const v = Number(t.value);
    touched = true;
    fig.setAttribute('aria-live', 'polite');
    st[t.dataset.key] = v;
    t.style.setProperty('--p', `${((v - t.min) / (t.max - t.min)) * 100}%`);
    const out = el.querySelector(`[data-out="${t.dataset.key}"]`);
    out.textContent = t.dataset.key === 'amount' ? money0(v) : t.dataset.key === 'rate' ? `${v.toFixed(2)}%` : `${v} years`;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  });
}

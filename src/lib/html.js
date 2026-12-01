// Minimal, dependency-free HTML templating.
// html`` escapes interpolated values; raw() marks trusted markup (content
// extracted and sanitised from the live site, or markup built here).
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

class Raw {
  constructor(v) { this.v = v; }
  toString() { return this.v; }
}
export const raw = (v) => (v instanceof Raw ? v : new Raw(v == null ? '' : String(v)));

const flat = (v) => {
  if (v == null || v === false || v === true) return '';
  if (Array.isArray(v)) return v.map(flat).join('');
  if (v instanceof Raw) return v.v;
  return esc(v);
};

export function html(strings, ...vals) {
  let out = '';
  for (let i = 0; i < strings.length; i++) {
    out += strings[i];
    if (i < vals.length) out += flat(vals[i]);
  }
  return new Raw(out);
}

export const cx = (...a) => a.flat().filter(Boolean).join(' ');
export const attr = (name, value) => (value == null || value === false ? '' : raw(` ${name}="${esc(value)}"`));

// Link mode: 'spa' uses hash routes (works from a single file), 'static'
// uses real paths for the pre-rendered multi-page export.
export const MODE = { current: 'spa' };
export const isExternal = (h) => /^(https?:)?\/\//.test(h || '');

export function href(path) {
  if (!path) return '#/';
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  if (path.startsWith('#/')) path = path.slice(1);
  const [p, anchor] = path.split('~');
  if (MODE.current === 'static') {
    const clean = p === '/' ? '/' : p.replace(/\/?$/, '/');
    return clean + (anchor ? `#${anchor}` : '');
  }
  return `#${p}${anchor ? `~${anchor}` : ''}`;
}

// Fix links inside extracted rich text for the current mode, open external
// links in a new tab.
export function fixHtml(s) {
  if (!s) return raw('');
  let out = String(s).replace(/href="#(\/[^"]*)"/g, (_, p) => `href="${href(p)}"`);
  out = out.replace(/<a href="(https?:\/\/[^"]+)"( data-external)?>/g, (_, h) => `<a href="${h}" target="_blank" rel="noopener">`);
  out = out.replace(/<a href="(applynow[^"]+)"/g, '<a href="https://$1"');
  return raw(softenEmoji(keepNumbersTogether(out)));
}

// Decorative emoji that the source uses as heading and list markers stay in the text
// (verbatim) but are wrapped so the stylesheet can mute them to the palette.
const EMOJI = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu;
export function softenEmoji(s) {
  return String(s).split(/(<[^>]*>)/).map((part, i) => (i % 2 ? part : part.replace(EMOJI, (m) => `<span class="emj" aria-hidden="true">${m}</span>`))).join('');
}

// Phone numbers in running text must not break across lines. Only text outside
// tags is touched, so attributes such as href and aria-label are never altered.
const PHONE = /(\(0\d\) \d{4} \d{4}|\b0\d \d{4} \d{4}\b|\b0[45]\d{2} \d{3} \d{3}\b|\b1[38]00 \d{3} \d{3}\b)/g;
export function keepNumbersTogether(s) {
  return String(s).split(/(<[^>]*>)/).map((part, i) => (i % 2 ? part : part.replace(PHONE, '<span class="nb">$1</span>'))).join('');
}

export const linkAttrs = (h) => (isExternal(h) ? raw(` href="${esc(h)}" target="_blank" rel="noopener"`) : raw(` href="${esc(href(h))}"`));

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '\u2014', hellip: '…' };
/** Decode the entities that appear in extracted text. Output is plain text (escape before use in markup). */
export const decode = (s) => String(s || '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  return ENT[e.toLowerCase()] ?? m;
});
export const strip = (s) => decode(String(s || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
export const slugify = (s) => strip(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 64);

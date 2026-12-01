const aud0 = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 });
const aud2 = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num0 = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 0 });

export const money = (v) => (Number.isFinite(v) ? aud0.format(Math.round(v)) : '–');
export const money2 = (v) => (Number.isFinite(v) ? aud2.format(v) : '–');
export const number = (v) => (Number.isFinite(v) ? num0.format(v) : '–');
export const pct = (v, d = 2) => (Number.isFinite(v) ? `${v.toFixed(d)}%` : '–');
export const compact = (v) => {
  const a = Math.abs(v);
  if (a >= 1e6) return `$${(v / 1e6).toFixed(a >= 1e7 ? 0 : 1)}m`;
  if (a >= 1e3) return `$${Math.round(v / 1e3)}k`;
  return `$${Math.round(v)}`;
};
export function duration(periods, ppy) {
  const totalMonths = Math.round((periods / ppy) * 12);
  const y = Math.floor(totalMonths / 12);
  const m = totalMonths % 12;
  const parts = [];
  if (y) parts.push(`${y} ${y === 1 ? 'year' : 'years'}`);
  if (m || !y) parts.push(`${m} ${m === 1 ? 'month' : 'months'}`);
  return parts.join(' ');
}
export const parseNum = (s) => {
  const v = parseFloat(String(s).replace(/[^0-9.\-]/g, ''));
  return Number.isFinite(v) ? v : 0;
};

// Balance-over-time area chart for the home page mini calculator.
import { loanRepayment, yearly } from './finance.js';

export const MC_W = 640;
export const MC_H = 220;

export function miniModel({ amount, rate, years }) {
  const r = loanRepayment({ amount, rate, years });
  const pts = yearly(r.rows, r.ppy, amount).map((p) => p.balance);
  const max = Math.max(1, amount);
  const n = Math.max(1, pts.length - 1);
  const xy = pts.map((v, i) => [(i / n) * MC_W, MC_H - 12 - (v / max) * (MC_H - 28)]);
  const line = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');
  const area = `${line}L${MC_W},${MC_H}L0,${MC_H}Z`;
  return { ...r, line, area, end: xy[xy.length - 1], years: pts.length - 1 };
}

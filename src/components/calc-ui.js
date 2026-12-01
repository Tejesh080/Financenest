// Native calculator UI. Each calculator declares inputs, a compute function
// (from lib/finance.js) and a results view. Results re-render live on input.
import { html, raw, cx, esc } from '../lib/html.js';
import { icon } from './icons.js';
import { money, money2, pct, duration, compact, parseNum } from '../lib/format.js';
import * as F from '../lib/finance.js';
import { SITE } from '../content/site.js';
import { stampDuty, STAMP_CONFIG as SD } from '../lib/stamp-duty.js';

const FREQ = [['weekly', 'Weekly'], ['fortnightly', 'Fortnightly'], ['monthly', 'Monthly']];
const FREQ_A = [['annually', 'Annually'], ['monthly', 'Monthly'], ['fortnightly', 'Fortnightly'], ['weekly', 'Weekly']];
const per = (f) => ({ weekly: 'week', fortnightly: 'fortnight', monthly: 'month', annually: 'year' }[f] || 'month');

// ---------------------------------------------------------------- input widgets
const fmtInput = (kind, v) => (kind === 'money' ? Math.round(v).toLocaleString('en-AU') : kind === 'pct' ? (+v).toFixed(2).replace(/\.?0+$/, (m) => (m.includes('.') ? '' : m)) : String(v));
function field(kind, key, label, v, o = {}) {
  const min = o.min ?? 0; const max = o.max ?? 100; const step = o.step ?? 1;
  const p = Math.max(0, Math.min(100, ((v - min) / (max - min)) * 100));
  const pre = kind === 'money' ? '$' : '';
  const suf = kind === 'pct' ? '%' : kind === 'years' ? (v === 1 ? 'year' : 'years') : o.suffix || '';
  return html`<div class="cin" data-field="${key}" data-kind="${kind}">
    <div class="top"><label for="cf-${key}">${label}</label>${o.hint ? html`<span class="hint">${o.hint}</span>` : ''}</div>
    <div class="box">${pre ? html`<span class="affix">${pre}</span>` : ''}<input id="cf-${key}" inputmode="decimal" value="${fmtInput(kind, v)}" data-key="${key}" data-kind="${kind}" autocomplete="off">${suf ? html`<span class="affix" data-suffix>${suf}</span>` : ''}</div>
    ${o.slider === false ? '' : html`<input class="range" type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-key="${key}" data-kind="${kind}" style="--p:${p}%" aria-label="${label}" tabindex="-1">`}
  </div>`;
}
const money$ = (k, l, v, o) => field('money', k, l, v, o);
const pct$ = (k, l, v, o) => field('pct', k, l, v, { min: 0.5, max: 15, step: 0.05, ...o });
const years$ = (k, l, v, o) => field('years', k, l, v, { min: 1, max: 40, step: 1, ...o });
// hideLabel keeps the group's name for screen readers when the field beside it already supplies the visible context.
function seg(key, label, options, v, hideLabel = false) {
  return html`<div class="cin"><span class="${hideLabel ? 'label sr-only' : 'label'}" id="sl-${key}">${label}</span>
    <div class="segmented" role="group" aria-labelledby="sl-${key}">${options.map(([val, l]) => html`<button type="button" data-seg="${key}" data-val="${val}" aria-pressed="${String(String(v) === String(val))}">${l}</button>`)}</div></div>`;
}
function toggle(key, label, v) {
  return html`<label class="switch"><input type="checkbox" data-toggle="${key}" ${v ? raw('checked') : ''}><span class="track" aria-hidden="true"></span><span>${label}</span></label>`;
}
function select(key, label, options, v) {
  return html`<div class="cin"><label for="cs-${key}">${label}</label><select class="select" id="cs-${key}" data-select="${key}">${options.map(([val, l]) => html`<option value="${val}" ${String(v) === String(val) ? raw('selected') : ''}>${l}</option>`)}</select></div>`;
}
const group = (n, title, body) => html`<div class="group"><div class="group-title"><span class="n">${n}</span>${title}</div>${body}</div>`;

// ---------------------------------------------------------------- charts
const PALETTE = ['#f3eee6', '#a7a197', '#cfc9be', '#8a857b', '#e1dbcf'];
export function lineChart({ series, height = 230, area = 0, xLabel = (i) => `${i}y` }) {
  const W = 640; const H = height; const pl = 52; const pr = 12; const pt = 14; const pb = 28;
  const n = Math.max(...series.map((s) => s.values.length));
  if (!n) return '';
  const max = Math.max(1, ...series.flatMap((s) => s.values)) * 1.06;
  const x = (i) => pl + (i / Math.max(1, n - 1)) * (W - pl - pr);
  const y = (v) => pt + (1 - v / max) * (H - pt - pb);
  const ticks = 4;
  const grid = Array.from({ length: ticks + 1 }, (_, i) => (max / ticks) * i);
  const step = Math.max(1, Math.ceil(n / 7));
  const paths = series.map((s, si) => {
    const c = s.color || PALETTE[si];
    const d = s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    const fill = si === area ? `<path d="${d}L${x(s.values.length - 1).toFixed(1)},${y(0)}L${x(0)},${y(0)}Z" fill="url(#g${si})" opacity=".9"/>` : '';
    return `<defs><linearGradient id="g${si}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".38"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>${fill}<path d="${d}" fill="none" stroke="${c}" stroke-width="${si === area ? 2.4 : 1.8}" ${s.dash ? 'stroke-dasharray="5 5"' : ''} stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
  const data = JSON.stringify({ s: series.map((s) => ({ n: s.name, c: s.color || PALETTE[series.indexOf(s)], v: s.values.map((v) => Math.round(v)) })), pl, pr, pt, pb, W, H, max });
  return raw(`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.map((s) => s.name).join(' and '))} over time" data-chart='${esc(data)}'>
    <g class="grid">${grid.map((g) => `<line x1="${pl}" x2="${W - pr}" y1="${y(g).toFixed(1)}" y2="${y(g).toFixed(1)}"/>`).join('')}</g>
    <g class="axis">${grid.map((g) => `<text x="${pl - 8}" y="${(y(g) + 4).toFixed(1)}" text-anchor="end">${compact(g)}</text>`).join('')}
    ${Array.from({ length: n }, (_, i) => i).filter((i) => i % step === 0 || i === n - 1).map((i) => `<text x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${xLabel(i)}</text>`).join('')}</g>
    ${paths}
    <g class="tip" style="display:none"><line y1="${pt}" y2="${H - pb}" stroke="rgba(243,237,227,.35)" stroke-dasharray="3 3"/></g>
    <rect x="${pl}" y="${pt}" width="${W - pl - pr}" height="${H - pt - pb}" fill="transparent" data-hover/>
  </svg>`);
}
function chartBox(title, series, opts = {}) {
  return html`<div class="calc-chart" data-c="chart">
    <div class="head"><span class="kicker">${title}</span><div class="legend">${series.map((s, i) => html`<span><i style="background:${s.color || PALETTE[i]}"></i>${s.name}</span>`)}</div></div>
    ${lineChart({ series, ...opts })}
    <div class="chart-tip" style="position:absolute;pointer-events:none;display:none"></div>
  </div>`;
}
function donut(parts) {
  const total = parts.reduce((s, p) => s + p.v, 0);
  if (!total) return '';
  let a = -Math.PI / 2;
  const R = 70; const r = 46; const cx0 = 90; const cy0 = 90;
  const segs = parts.filter((p) => p.v > 0).map((p, i) => {
    const ang = (p.v / total) * Math.PI * 2;
    const a2 = a + ang;
    const large = ang > Math.PI ? 1 : 0;
    const P = (rad, rr) => `${(cx0 + rr * Math.cos(rad)).toFixed(2)},${(cy0 + rr * Math.sin(rad)).toFixed(2)}`;
    const d = ang >= Math.PI * 2 - 1e-6
      ? `M${P(a, R)}A${R},${R} 0 1 1 ${P(a + Math.PI, R)}A${R},${R} 0 1 1 ${P(a, R)}M${P(a, r)}A${r},${r} 0 1 0 ${P(a + Math.PI, r)}A${r},${r} 0 1 0 ${P(a, r)}Z`
      : `M${P(a, R)}A${R},${R} 0 ${large} 1 ${P(a2, R)}L${P(a2, r)}A${r},${r} 0 ${large} 0 ${P(a, r)}Z`;
    a = a2;
    return `<path d="${d}" fill="${p.c}"><title>${esc(p.n)}: ${money(p.v)}</title></path>`;
  }).join('');
  return raw(`<svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Expenses by category">${segs}</svg>`);
}

// ---------------------------------------------------------------- shared result pieces
const yearsSeries = (rows, ppy, start) => F.yearly(rows, ppy, start).map((p) => p.balance);
function amortTable(rows, ppy, start) {
  const y = F.yearly(rows, ppy, start).slice(1);
  const data = y.map((r) => [r.year, Math.round(r.principal), Math.round(r.interest), Math.round(r.balance)]);
  return html`<div class="calc-tablewrap" data-c="amort" data-rows='${JSON.stringify(data)}' hidden>
    <table class="calc-table"><thead><tr><th>Year</th><th>Principal paid</th><th>Interest paid</th><th>Balance</th></tr></thead><tbody></tbody></table>
    <div class="calc-table-pager"><button type="button" data-p="-1">Back</button><span data-page></span><button type="button" data-p="1">Next</button></div>
  </div>`;
}
const viewToggle = () => html`<div class="segmented" role="group" aria-label="View results as"><button type="button" data-view="graph" aria-pressed="true">Graph</button><button type="button" data-view="table" aria-pressed="false">Table</button></div>`;
const stat = (label, value, hl = false) => html`<div class="${cx('s', hl && 'hl')}"><span>${label}</span><b>${value}</b></div>`;
const note = (adviser = false) => html`<p class="calc-note">${adviser ? SITE.calcNoteAdviser : SITE.calcNote}</p>`;
const ctas = () => html`<div class="calc-cta"><a class="btn btn-gold" href="${SITE.getStarted}" target="_blank" rel="noopener"><span>Get started</span>${icon('arrowUpRight')}</a><a class="btn btn-ghost on-dark" href="${SITE.phone.tel}">${icon('phone')}<span>${SITE.phone.display}</span></a></div>`;
const loanBits = (s) => [money$('amount', 'Loan amount', s.amount, { min: 10000, max: 3000000, step: 5000 }), pct$('rate', 'Interest rate', s.rate), years$('years', 'Loan term', s.years, { max: 40 })];

// ---------------------------------------------------------------- calculator definitions
export const CALCS = {
  'loan-repayment': {
    defaults: { amount: 400000, rate: 5, years: 25, freq: 'monthly', type: 'pi' },
    inputs: (s) => [group(1, 'Your loan details', [...loanBits(s), seg('freq', 'Repayment frequency', FREQ, s.freq), seg('type', 'Repayment type', [['pi', 'Principal & interest'], ['io', 'Interest only']], s.type)])],
    results: (s) => {
      const r = F.loanRepayment(s);
      return html`<span class="kicker">${s.freq === 'monthly' ? 'Monthly' : s.freq === 'weekly' ? 'Weekly' : 'Fortnightly'} repayments</span>
        <div class="big">${money(r.payment)}<small>per ${per(s.freq)}</small></div>
        <div class="stats">${stat('Total interest payable', money(r.totalInterest), true)}${stat('Total repayments', money(r.total))}</div>
        <div class="cluster" style="justify-content:space-between"><span class="kicker" style="color:var(--on-dark-3)">Loan balance</span>${viewToggle()}</div>
        ${chartBox('Balance over time', [{ name: 'Loan balance', values: yearsSeries(r.rows, r.ppy, s.amount) }])}
        ${amortTable(r.rows, r.ppy, s.amount)}`;
    },
  },
  'extra-repayments': {
    defaults: { amount: 400000, rate: 5, years: 25, freq: 'monthly', extra: 100, startYears: 3 },
    inputs: (s) => [group(1, 'Your loan details', [...loanBits(s), seg('freq', 'Repayment frequency', FREQ, s.freq)]), group(2, 'Extra repayments', [money$('extra', `Extra repayment per ${per(s.freq)}`, s.extra, { min: 0, max: 5000, step: 10 }), years$('startYears', 'Start extra repayments after', s.startYears, { min: 0, max: 30 })])],
    results: (s) => {
      const r = F.extraRepayments(s);
      return html`<span class="kicker">Time saved</span>
        <div class="big good">${r.periodsSaved > 0 ? duration(r.periodsSaved, r.ppy) : 'No change'}</div>
        <div class="stats cols-3">${stat('Interest saved', money(r.interestSaved), true)}${stat(`Minimum repayments`, `${money(r.payment)}/${per(s.freq).slice(0, 2)}`)}${stat('Increased repayments', `${money(r.increased)}/${per(s.freq).slice(0, 2)}`)}</div>
        ${chartBox('Balance over time', [{ name: 'With extra repayments', values: yearsSeries(r.fast.rows, r.ppy, s.amount) }, { name: 'Minimum repayments only', values: yearsSeries(r.base.rows, r.ppy, s.amount), dash: true, color: '#8d877e' }])}`;
    },
  },
  'lump-sum': {
    defaults: { amount: 300000, rate: 5, years: 25, freq: 'monthly', lump: 10000, afterYears: 3 },
    inputs: (s) => [group(1, 'Your loan details', [...loanBits(s), seg('freq', 'Repayment frequency', FREQ, s.freq)]), group(2, 'Lump sum', [money$('lump', 'Lump sum amount', s.lump, { min: 0, max: 500000, step: 1000 }), years$('afterYears', 'Pay the lump sum after', s.afterYears, { min: 0, max: 30, hint: '0 = straight away' })])],
    results: (s) => {
      const r = F.lumpSum(s);
      return html`<span class="kicker">Time saved</span>
        <div class="big good">${r.periodsSaved > 0 ? duration(r.periodsSaved, r.ppy) : 'No change'}</div>
        <div class="stats">${stat('Interest saved', money(r.interestSaved), true)}${stat(`${s.freq[0].toUpperCase() + s.freq.slice(1)} repayments`, money(r.payment))}</div>
        ${chartBox('Balance over time', [{ name: 'With lump sum', values: yearsSeries(r.fast.rows, r.ppy, s.amount) }, { name: 'Without lump sum', values: yearsSeries(r.base.rows, r.ppy, s.amount), dash: true, color: '#8d877e' }])}`;
    },
  },
  'mortgage-offset': {
    defaults: { amount: 400000, rate: 5, years: 25, freq: 'monthly', offset: 20000, offsetAdd: 0 },
    inputs: (s) => [group(1, 'Your loan details', [...loanBits(s), seg('freq', 'Repayment frequency', FREQ, s.freq)]), group(2, 'Your offset account', [money$('offset', 'Offset account balance', s.offset, { min: 0, max: 500000, step: 1000 }), money$('offsetAdd', `Add to your offset each ${per(s.freq)}`, s.offsetAdd, { min: 0, max: 5000, step: 50 })])],
    results: (s) => {
      const r = F.offsetSavings(s);
      return html`<span class="kicker">Interest saved</span>
        <div class="big good">${money(r.interestSaved)}</div>
        <div class="stats">${stat('Time saved', r.periodsSaved > 0 ? duration(r.periodsSaved, r.ppy) : 'No change', true)}${stat(`Repayments per ${per(s.freq)}`, money(r.payment))}</div>
        ${chartBox('Balance over time', [{ name: 'With offset', values: yearsSeries(r.fast.rows, r.ppy, s.amount) }, { name: 'Without offset', values: yearsSeries(r.base.rows, r.ppy, s.amount), dash: true, color: '#8d877e' }])}`;
    },
  },
  'split-loan': {
    defaults: { amount: 300000, years: 25, splitPct: 50, fixedRate: 3.25, fixedYears: 5, variableRate: 5 },
    inputs: (s) => [group(1, 'Your loan details', [money$('amount', 'Loan amount', s.amount, { min: 10000, max: 3000000, step: 5000 }), years$('years', 'Loan term', s.years), field('num', 'splitPct', 'Fixed portion of the loan', s.splitPct, { min: 0, max: 100, step: 5, suffix: '%' })]),
      group(2, 'Rates', [pct$('fixedRate', 'Fixed interest rate', s.fixedRate), years$('fixedYears', 'Fixed term', s.fixedYears, { min: 1, max: 10 }), pct$('variableRate', 'Variable interest rate', s.variableRate)])],
    results: (s) => {
      const r = F.splitLoan(s);
      return html`<span class="kicker">Total monthly repayment</span>
        <div class="big">${money(r.total)}<small>per month</small></div>
        <div class="stats">${stat('Fixed repayment', money(r.fixedPay))}${stat('Variable repayment', money(r.varPay))}${stat('Total interest payable', money(r.totalInterest), true)}${stat('Total interest payable if loan was only at variable rate', money(r.allVarInterest))}</div>
        ${chartBox('Balance over time', [{ name: 'Split loan', values: yearsSeries(r.rows, 12, s.amount) }, { name: 'All variable', values: yearsSeries(r.allVarRows, 12, s.amount), dash: true, color: '#8d877e' }])}`;
    },
  },
  honeymoon: {
    defaults: { amount: 400000, years: 25, honeyRate: 2, honeyYears: 2, variableRate: 5 },
    inputs: (s) => [group(1, 'Your loan details', [money$('amount', 'Loan amount', s.amount, { min: 10000, max: 3000000, step: 5000 }), years$('years', 'Loan term', s.years)]), group(2, 'Rates', [pct$('honeyRate', 'Honeymoon rate', s.honeyRate), years$('honeyYears', 'Honeymoon period', s.honeyYears, { min: 1, max: 5 }), pct$('variableRate', 'Variable rate', s.variableRate)])],
    results: (s) => {
      const r = F.honeymoon(s);
      return html`<span class="kicker">Honeymoon repayment</span>
        <div class="big">${money(r.honeyPay)}<small>per month</small></div>
        <div class="stats">${stat('Variable repayment', money(r.afterPay))}${stat('Total interest payable', money(r.totalInterest), true)}${stat('Total interest payable if loan was only at variable rate', money(r.allVarInterest))}${stat('Interest difference', money(r.allVarInterest - r.totalInterest))}</div>
        ${chartBox('Balance over time', [{ name: 'Honeymoon loan', values: yearsSeries(r.rows, 12, s.amount) }, { name: 'Variable only', values: yearsSeries(r.allVarRows, 12, s.amount), dash: true, color: '#8d877e' }])}`;
    },
  },
  'loan-comparison': {
    defaults: { amount: 400000, years: 30, l1_upfront: 399, l1_rate: 5, l1_fee: 10, l1_feeFreq: 'monthly', l1_intro: false, l1_introRate: 1.5, l1_introYears: 2, l2_upfront: 399, l2_rate: 5, l2_fee: 10, l2_feeFreq: 'monthly', l2_intro: true, l2_introRate: 1.5, l2_introYears: 2 },
    inputs: (s) => {
      const loan = (k, t) => html`<div><h4>${t}</h4>
        ${money$(`${k}_upfront`, 'Upfront fees', s[`${k}_upfront`], { min: 0, max: 5000, step: 1 })}
        ${pct$(`${k}_rate`, 'Ongoing rate', s[`${k}_rate`])}
        ${money$(`${k}_fee`, 'Ongoing fees', s[`${k}_fee`], { min: 0, max: 500, step: 1 })}
        ${select(`${k}_feeFreq`, 'Ongoing fee frequency', FREQ_A, s[`${k}_feeFreq`])}
        ${toggle(`${k}_intro`, 'This loan has an introductory rate', s[`${k}_intro`])}
        ${s[`${k}_intro`] ? html`${pct$(`${k}_introRate`, 'Introductory rate', s[`${k}_introRate`])}${years$(`${k}_introYears`, 'Introductory term', s[`${k}_introYears`], { min: 1, max: 5 })}` : ''}
      </div>`;
      return [group(1, 'Common loan details', [money$('amount', 'Loan amount', s.amount, { min: 10000, max: 3000000, step: 5000 }), years$('years', 'Loan term', s.years)]), group(2, 'The two loans', html`<div class="loan-pair">${loan('l1', 'Loan #1')}${loan('l2', 'Loan #2')}</div>`)];
    },
    results: (s) => {
      const L = (k) => ({ upfront: s[`${k}_upfront`], rate: s[`${k}_rate`], ongoingFee: s[`${k}_fee`], feeFreq: s[`${k}_feeFreq`], hasIntro: s[`${k}_intro`], introRate: s[`${k}_introRate`], introYears: s[`${k}_introYears`] });
      const r = F.compareLoans({ amount: s.amount, years: s.years, loans: [L('l1'), L('l2')] });
      const [a, b] = r.res;
      const winner = r.saving >= 0 ? 'Loan #2' : 'Loan #1';
      const diff = a.cum.map((v, i) => Math.max(0, (r.saving >= 0 ? v - (b.cum[i] ?? b.cum[b.cum.length - 1]) : (b.cum[i] ?? 0) - v)));
      return html`<span class="kicker">${winner} will save you</span>
        <div class="big good">${money(Math.abs(r.saving))}</div>
        <div class="stats cols-3">
          ${stat('Intro repayment per month', html`#1 ${s.l1_intro ? money(a.introRepayment) : '–'}<br>#2 ${s.l2_intro ? money(b.introRepayment) : '–'}`)}
          ${stat('Ongoing repayment per month', html`#1 ${money(a.ongoingRepayment)}<br>#2 ${money(b.ongoingRepayment)}`)}
          ${stat('Total payable', html`#1 ${money(a.totalPayable)}<br>#2 ${money(b.totalPayable)}`, true)}
        </div>
        ${chartBox('Cumulative saving', [{ name: 'Amount saved', values: diff }])}`;
    },
  },
  'borrowing-power': {
    defaults: { salary: 85000, salaryFreq: 'annually', salaryTax: 'pre', other: 0, otherFreq: 'annually', otherTax: 'pre', hasPartner: false, partner: 60000, partnerFreq: 'annually', partnerTax: 'pre', expenses: 30000, carLoan: 0, carFreq: 'monthly', cardLimit: 0, otherPayments: 0, otherPayFreq: 'monthly', rate: 6, years: 30, buffer: 3, cardPct: 3 },
    inputs: (s) => [
      group(1, 'Your income details', [money$('salary', 'Salary', s.salary, { min: 0, max: 500000, step: 1000 }), html`<div class="inline">${seg('salaryTax', 'Salary is pre-tax or post-tax', [['pre', 'Pre-tax'], ['post', 'Post-tax']], s.salaryTax, true)}${select('salaryFreq', 'Paid', FREQ_A, s.salaryFreq)}</div>`,
        money$('other', 'Other income', s.other, { min: 0, max: 200000, step: 500 }), html`<div class="inline">${seg('otherTax', 'Other income is pre-tax or post-tax', [['pre', 'Pre-tax'], ['post', 'Post-tax']], s.otherTax, true)}${select('otherFreq', 'Received', FREQ_A, s.otherFreq)}</div>`,
        toggle('hasPartner', 'I have a partner', s.hasPartner),
        s.hasPartner ? html`${money$('partner', 'Secondary salary', s.partner, { min: 0, max: 500000, step: 1000 })}<div class="inline">${seg('partnerTax', 'Secondary salary is pre-tax or post-tax', [['pre', 'Pre-tax'], ['post', 'Post-tax']], s.partnerTax, true)}${select('partnerFreq', 'Paid', FREQ_A, s.partnerFreq)}</div>` : '']),
      group(2, 'Your expense details', [money$('expenses', 'Annual living expenses', s.expenses, { min: 0, max: 250000, step: 500, hint: 'Include costs for any dependants' }),
        money$('carLoan', 'Car loan repayment', s.carLoan, { min: 0, max: 5000, step: 10 }), select('carFreq', 'Car loan repayment frequency', FREQ_A, s.carFreq),
        money$('cardLimit', 'Credit card limit', s.cardLimit, { min: 0, max: 100000, step: 500 }),
        money$('otherPayments', 'Other payments', s.otherPayments, { min: 0, max: 10000, step: 10 }), select('otherPayFreq', 'Other payments frequency', FREQ_A, s.otherPayFreq)]),
      group(3, 'Loan details', [pct$('rate', 'Interest rate', s.rate), years$('years', 'Loan term', s.years, { max: 30 }),
        html`<details class="assumptions"><summary>Assessment assumptions ${icon('chevron')}</summary><div>
          ${pct$('buffer', 'Interest rate buffer', s.buffer, { min: 0, max: 5, step: 0.25, hint: 'APRA guidance is 3 percentage points' })}
          ${pct$('cardPct', 'Credit card commitment (per month, % of limit)', s.cardPct, { min: 0, max: 5, step: 0.1 })}
        </div></details>`]),
    ],
    results: (s) => {
      const r = F.borrowingPower(s);
      const monthlyRepay = r.repayment;
      return html`<span class="kicker">You could borrow up to</span>
        <div class="big good">${money(Math.floor(r.maxLoan / 1000) * 1000)}</div>
        <div class="stats">${stat('Monthly repayments', money(monthlyRepay), true)}${stat('Assessed at (rate + buffer)', pct(r.assessRate))}${stat('Net monthly income', money(r.netMonthly))}${stat('Monthly surplus before the loan', money(r.surplus))}</div>
        ${r.surplus <= 0 ? html`<p class="calc-msg">Your expenses and commitments are higher than your income in this scenario, so a lender is unlikely to approve a new loan. Speak with us about your options.</p>` : ''}
        <p class="calc-msg">Although this calculator will give you an indication as to how much you could borrow, your borrowing capacity between two banks could be thousands of dollars. Pre-tax income uses the 2026-2027 tax thresholds and excludes the Medicare levy and offsets.</p>
        ${chartBox('Loan balance at your borrowing limit', [{ name: 'Loan balance', values: yearsSeries(r.rows, 12, r.maxLoan) }])}`;
    },
  },
  'budget-planner': {
    defaults: { items: null },
    inputs: (s) => {
      const items = s.items || BUDGET_DEFAULT;
      const rows = (kind) => items.map((it, i) => (it.kind === kind ? html`<div class="budget-row"><label for="b-${i}">${it.label}</label><div class="cin"><div class="box"><span class="affix">$</span><input id="b-${i}" inputmode="decimal" value="${it.value ? Math.round(it.value).toLocaleString('en-AU') : ''}" placeholder="0" data-budget="${i}"><select class="select" style="border:0;background-color:transparent;min-height:0;height:100%;padding:0 1.6rem 0 .25rem;width:auto;font-size:.8rem" data-bfreq="${i}" aria-label="${it.label} frequency">${FREQ_A.map(([v, l]) => html`<option value="${v}" ${it.freq === v ? raw('selected') : ''}>${l.slice(0, 3)}</option>`)}</select></div></div></div>` : ''));
      return [group(1, 'Income', html`<div class="budget-rows">${rows('income')}</div>`), group(2, 'Expenses', html`<div class="budget-rows">${rows('expense')}</div>`)];
    },
    results: (s) => {
      const items = s.items || BUDGET_DEFAULT;
      const r = F.budget(items);
      const cats = Object.entries(r.byCat).map(([n, v], i) => ({ n, v, c: ['#f3eee6', '#8a857b', '#d4cec3', '#a09a90', '#e6e0d5', '#7a766d', '#bdb7ab', '#98938a', '#cdc7bb'][i % 9] }));
      return html`<span class="kicker">${r.surplus >= 0 ? 'Monthly surplus' : 'Monthly shortfall'}</span>
        <div class="${cx('big', r.surplus >= 0 && 'good')}">${money(Math.abs(r.surplus))}<small>per month</small></div>
        <div class="stats">${stat('Monthly income', money(r.income), true)}${stat('Monthly expenses', money(r.expenses))}</div>
        ${r.income === 0 && r.expenses === 0 ? html`<p class="calc-msg">Enter your income and expenses to see where your money goes each month.</p>` : html`<div class="calc-chart" style="display:grid;grid-template-columns:180px 1fr;gap:1.25rem;align-items:center">${donut(cats)}<div class="legend" style="display:grid;gap:.45rem">${cats.map((c) => html`<span style="display:flex;justify-content:space-between;gap:1rem"><span><i style="background:${c.c}"></i>${c.n}</span><b>${money(c.v)}</b></span>`)}</div></div>`}`;
    },
  },
  'stamp-duty': {
    // The live calculator defaults to QLD; this concept defaults to SA because the office is in Adelaide.
    defaults: { state: 'sa', value: 420000, type: 'ppr', desc: 'est', fhb: false },
    inputs: (s) => [group(1, SD.labels.controlsTitle, [select('state', SD.labels.stateTerritory, SD.states, s.state), money$('value', SD.labels.propertyValue, s.value, { min: 50000, max: 5000000, step: 5000 }),
      seg('type', SD.labels.propertyType, SD.propertyType, s.type),
      seg('desc', SD.labels.propertyDescription, SD.propertyDescription, s.desc),
      toggle('fhb', SD.labels.isFirstTimeBuyer, s.fhb)])],
    results: (s) => {
      const r = stampDuty(s);
      const L = SD.labels;
      const pairs = [];
      for (let i = 0; i < SD.phones.length; i += 2) pairs.push([SD.phones[i], SD.phones[i + 1]]);
      const tel = (p) => `tel:${p.replace(/[^0-9]/g, '')}`;
      return html`<span class="kicker">${L.resultsHeader}: ${L.total}</span>
        <div class="big">${money2(r.total)}</div>
        <div class="duty-rows">
          <div><span>${L.mortgageRegistrationFee}</span><b>${money2(r.mortgageRegistrationFee)}</b></div>
          <div><span>${L.transferFee}</span><b>${money2(r.transferFee)}</b></div>
          <div><span>${L.stampDutyOnProperty}</span><b>${money2(r.stampDuty)}</b></div>
          <div><span>${L.total}</span><b>${money2(r.total)}</b></div>
        </div>
        ${r.notes ? html`<p class="calc-msg"><strong>${r.name}:</strong> ${r.notes}</p>` : ''}
        <p class="calc-msg">${SD.eligibleMessage}</p>
        <table class="contacts-table" role="table"><tbody role="rowgroup">${pairs.map(([a, b]) => html`<tr role="row"><td role="cell">${a[0]}</td><td role="cell"><a href="${tel(a[1])}">${a[1]}</a></td><td role="cell">${b[0]}</td><td role="cell"><a href="${tel(b[1])}">${b[1]}</a></td></tr>`)}</tbody></table>
        <p class="calc-note">${SD.info}</p>`;
    },
  },
  'savings-planner': {
    defaults: { initial: 1000, regular: 500, freq: 'monthly', rate: 2, years: 3 },
    inputs: (s) => [group(1, 'Your savings', [money$('initial', 'Initial deposit', s.initial, { min: 0, max: 500000, step: 500 }), money$('regular', 'Regular deposit', s.regular, { min: 0, max: 10000, step: 50 }), seg('freq', 'Deposit frequency', [...FREQ, ['annually', 'Annually']], s.freq), pct$('rate', 'Interest rate', s.rate, { min: 0, max: 10 }), years$('years', 'Savings term', s.years, { max: 30 })])],
    results: (s) => {
      const r = F.savings(s);
      return html`<span class="kicker">Total at end of term</span>
        <div class="big good">${money(r.total)}</div>
        <div class="stats cols-3">${stat('Total amount invested', money(r.invested))}${stat('Total interest earned', money(r.interest), true)}${stat('Effective yield', `${r.effective.toFixed(2)}%`)}</div>
        ${chartBox('Savings growth', [{ name: 'Balance', values: r.pts }])}`;
    },
    adviserNote: true,
  },
  'personal-loan': {
    defaults: { amount: 10000, rate: 10, years: 5, freq: 'monthly' },
    inputs: (s) => [group(1, 'Your loan details', [money$('amount', 'Loan amount', s.amount, { min: 1000, max: 100000, step: 500 }), seg('freq', 'Payment frequency', FREQ, s.freq), pct$('rate', 'Interest rate', s.rate, { min: 1, max: 25, step: 0.1 }), years$('years', 'Loan term', s.years, { max: 7 })])],
    results: (s) => {
      const r = F.loanRepayment(s);
      return html`<span class="kicker">${s.freq[0].toUpperCase() + s.freq.slice(1)} repayments</span>
        <div class="big">${money(r.payment)}<small>per ${per(s.freq)}</small></div>
        <div class="stats">${stat('Total interest payable', money(r.totalInterest), true)}${stat('Total repayments', money(r.total))}</div>
        <div class="cluster" style="justify-content:space-between"><span class="kicker" style="color:var(--on-dark-3)">Amount owing</span>${viewToggle()}</div>
        ${chartBox('Amount owing', [{ name: 'Balance', values: yearsSeries(r.rows, r.ppy, s.amount) }])}
        ${amortTable(r.rows, r.ppy, s.amount)}`;
    },
  },
  'car-loan': {
    defaults: { amount: 10000, rate: 7, years: 5, freq: 'monthly' },
    inputs: (s) => [group(1, 'Your car loan', [money$('amount', 'Loan amount', s.amount, { min: 1000, max: 250000, step: 500 }), seg('freq', 'Payment frequency', FREQ, s.freq), pct$('rate', 'Interest rate', s.rate, { min: 1, max: 20, step: 0.1 }), years$('years', 'Loan term', s.years, { max: 7 })])],
    results: (s) => CALCS['personal-loan'].results(s),
    adviserNote: true,
  },
  'credit-card': {
    defaults: { balance: 5000, rate: 20, minPct: 2, minDollar: 25, repayment: 200 },
    inputs: (s) => [group(1, 'Your credit card', [money$('balance', 'Card balance', s.balance, { min: 100, max: 50000, step: 100 }), pct$('rate', 'Interest rate', s.rate, { min: 5, max: 30, step: 0.1 })]), group(2, 'Repayments', [field('num', 'minPct', 'Minimum repayment (% of balance)', s.minPct, { min: 1, max: 5, step: 0.5, suffix: '%' }), money$('minDollar', 'Minimum repayment floor', s.minDollar, { min: 0, max: 100, step: 5 }), money$('repayment', 'Your monthly repayment', s.repayment, { min: 10, max: 5000, step: 10 })])],
    results: (s) => {
      const r = F.creditCard(s);
      const t = (x) => (Number.isFinite(x.months) ? duration(x.months, 12) : 'Never repaid');
      return html`<span class="kicker">Repaid in</span>
        <div class="big good">${t(r.higher)}</div>
        <p class="sub">paying ${money(s.repayment)} a month, compared with ${t(r.minimum)} on minimum repayments.</p>
        <div class="stats">${stat('Interest with your repayment', Number.isFinite(r.higher.interest) ? money(r.higher.interest) : '–', true)}${stat('Interest with minimum repayments', Number.isFinite(r.minimum.interest) ? money(r.minimum.interest) : '–')}</div>
        ${!Number.isFinite(r.higher.months) ? html`<p class="calc-msg">Your repayment does not cover the monthly interest, so the balance would never be repaid. Try a higher repayment.</p>` : ''}
        ${chartBox('Balance by year', [{ name: 'Your repayment', values: r.higher.pts }, { name: 'Minimum repayments', values: r.minimum.pts.slice(0, 41), dash: true, color: '#8d877e' }])}`;
    },
  },
  'income-tax': {
    defaults: { income: 85000, freq: 'annually' },
    inputs: (s) => [group(1, 'Your income', [money$('income', 'Taxable income', s.income, { min: 0, max: 500000, step: 1000 }), select('freq', 'Paid', FREQ_A, s.freq)])],
    results: (s) => {
      const annual = F.annualise(s.income, s.freq);
      const tax = F.incomeTax(annual);
      const net = annual - tax;
      const band = F.bandFor(annual);
      return html`<span class="kicker">Net income per annum</span>
        <div class="big good">${money(net)}</div>
        <div class="stats">${stat('Tax on income', money(tax), true)}${stat('Net income per month', money(net / 12))}${stat('Net income per fortnight', money(net / 26))}${stat('Net income per week', money(net / 52))}</div>
        <div class="calc-chart"><span class="kicker">Current tax thresholds 2026-2027</span>
          <table class="tax-table" style="margin-top:.6rem"><thead><tr><th>Income range</th><th>Tax rate</th></tr></thead><tbody>
          ${F.TAX_BANDS.map((b, i) => html`<tr class="${i === band ? 'is-band' : ''}"><td>${money(b.from)} - ${Number.isFinite(b.to) ? money(b.to) : '+'}</td><td>${b.rate.toFixed(1)}%</td></tr>`)}
          </tbody></table></div>
        <p class="calc-msg">Uses the resident thresholds shown. Excludes the Medicare levy, offsets and other adjustments.</p>`;
    },
  },
  'balloon-payment': {
    defaults: { amount: 250000, rate: 5, years: 10, freq: 'monthly', hasBalloon: true, balloonPct: 25 },
    inputs: (s) => [group(1, 'Your loan details', [money$('amount', 'Loan amount', s.amount, { min: 5000, max: 2000000, step: 5000 }), pct$('rate', 'Interest rate', s.rate, { min: 1, max: 20, step: 0.05 }), years$('years', 'Loan term', s.years, { max: 15 }), seg('freq', 'Payment frequency', FREQ, s.freq), toggle('hasBalloon', 'Has balloon payment?', s.hasBalloon), s.hasBalloon ? field('num', 'balloonPct', 'Balloon payment percentage', s.balloonPct, { min: 5, max: 60, step: 1, suffix: '%' }) : ''])],
    results: (s) => {
      const r = F.balloon(s);
      return html`<span class="kicker">${s.freq[0].toUpperCase() + s.freq.slice(1)} payments</span>
        <div class="big">${money(r.payment)}<small>per ${per(s.freq)}</small></div>
        <div class="stats">${stat('Total interest payable', money(r.totalInterest), true)}${stat('Balloon payment', money(r.balloon))}</div>
        <div class="cluster" style="justify-content:space-between"><span class="kicker" style="color:var(--on-dark-3)">Amount owing</span>${viewToggle()}</div>
        ${chartBox('Amount owing', [{ name: 'Balance', values: yearsSeries(r.rows, r.ppy, s.amount) }])}
        ${amortTable(r.rows, r.ppy, s.amount)}`;
    },
  },
};

const BUDGET_DEFAULT = [
  { kind: 'income', label: 'Your take-home pay', value: 0, freq: 'monthly', cat: 'Income' },
  { kind: 'income', label: "Partner's take-home pay", value: 0, freq: 'monthly', cat: 'Income' },
  { kind: 'income', label: 'Other income', value: 0, freq: 'monthly', cat: 'Income' },
  { kind: 'expense', label: 'Rent or mortgage', value: 0, freq: 'monthly', cat: 'Housing' },
  { kind: 'expense', label: 'Utilities and phone', value: 0, freq: 'monthly', cat: 'Utilities' },
  { kind: 'expense', label: 'Groceries', value: 0, freq: 'weekly', cat: 'Food' },
  { kind: 'expense', label: 'Transport and fuel', value: 0, freq: 'weekly', cat: 'Transport' },
  { kind: 'expense', label: 'Insurance', value: 0, freq: 'monthly', cat: 'Insurance' },
  { kind: 'expense', label: 'Childcare and education', value: 0, freq: 'monthly', cat: 'Family' },
  { kind: 'expense', label: 'Loan and card repayments', value: 0, freq: 'monthly', cat: 'Debt' },
  { kind: 'expense', label: 'Entertainment and dining', value: 0, freq: 'weekly', cat: 'Lifestyle' },
  { kind: 'expense', label: 'Other spending', value: 0, freq: 'monthly', cat: 'Other' },
];

// ---------------------------------------------------------------- mount
export function calcMount(c) {
  const def = CALCS[c.engine];
  if (!def) return '';
  const s = structuredCloneSafe(def.defaults);
  if (c.engine === 'budget-planner') s.items = structuredCloneSafe(BUDGET_DEFAULT);
  return html`<div class="calc reveal" data-c="calc" data-engine="${c.engine}" data-state='${JSON.stringify(s)}'>
    <div class="calc-inputs" data-inputs>${def.inputs(s)}</div>
    <div class="calc-results on-dark" data-results aria-live="polite"><div class="calc-sticky"><div data-out>${def.results(s)}</div>${def.note === false ? '' : note(def.adviserNote)}${ctas()}</div></div>
  </div>`;
}
function structuredCloneSafe(o) { return JSON.parse(JSON.stringify(o)); }

// Client-side behaviour --------------------------------------------------------
export function bindCalc(root) {
  const engine = root.dataset.engine;
  const def = CALCS[engine];
  let s = JSON.parse(root.dataset.state);
  const inputsEl = root.querySelector('[data-inputs]');
  const out = root.querySelector('[data-out]');
  let view = 'graph';
  const renderOut = () => {
    out.innerHTML = String(def.results(s));
    applyView();
    window.dispatchEvent(new CustomEvent('calc:render', { detail: out }));
  };
  const renderInputs = () => {
    const focusKey = document.activeElement?.dataset?.key;
    inputsEl.innerHTML = String(def.inputs(s));
    if (focusKey) inputsEl.querySelector(`input[data-key="${focusKey}"]:not(.range)`)?.focus();
  };
  const applyView = () => {
    root.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    const t = root.querySelector('[data-c="amort"]');
    const ch = root.querySelector('[data-c="chart"]');
    if (t && ch) { t.hidden = view !== 'table'; ch.hidden = view === 'table'; }
  };
  const clampFor = (input, v) => {
    const range = inputsEl.querySelector(`.range[data-key="${input.dataset.key}"]`);
    if (!range) return v;
    return v;
  };
  let raf = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(renderOut); };
  inputsEl.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.budget != null) {
      s.items[+t.dataset.budget].value = parseNum(t.value);
      return schedule();
    }
    const key = t.dataset.key;
    if (!key) return;
    const v = parseNum(t.value);
    s[key] = clampFor(t, v);
    if (t.classList.contains('range')) {
      const box = inputsEl.querySelector(`input[data-key="${key}"]:not(.range)`);
      if (box) box.value = fmtInput(t.dataset.kind, v);
      t.style.setProperty('--p', `${((v - t.min) / (t.max - t.min)) * 100}%`);
      const suf = box?.parentElement.querySelector('[data-suffix]');
      if (suf && t.dataset.kind === 'years') suf.textContent = v === 1 ? 'year' : 'years';
    } else {
      const range = inputsEl.querySelector(`.range[data-key="${key}"]`);
      if (range) { range.value = v; range.style.setProperty('--p', `${Math.max(0, Math.min(100, ((v - range.min) / (range.max - range.min)) * 100))}%`); }
    }
    schedule();
  });
  inputsEl.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.bfreq != null) { s.items[+t.dataset.bfreq].freq = t.value; return schedule(); }
    if (t.dataset.select) { s[t.dataset.select] = t.value; renderInputs(); return schedule(); }
    if (t.dataset.toggle) { s[t.dataset.toggle] = t.checked; renderInputs(); return schedule(); }
    if (t.dataset.key && !t.classList.contains('range')) {
      t.value = fmtInput(t.dataset.kind, parseNum(t.value));
    }
  });
  inputsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-seg]');
    if (!b) return;
    s[b.dataset.seg] = b.dataset.val;
    renderInputs();
    schedule();
  });
  root.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]');
    if (v) { view = v.dataset.view; applyView(); }
  });
  applyView();
}

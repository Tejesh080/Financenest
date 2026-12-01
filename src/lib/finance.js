// Calculation engine for the native calculators. Pure functions, no DOM.
// Standard amortisation maths; results are indicative only (see each
// calculator's note, carried over verbatim from the live site).

export const PERIODS = { weekly: 52, fortnightly: 26, monthly: 12, annually: 1 };

/** Repayment per period for a loan of pv at rate r per period over n periods, leaving fv owing. */
export function pmt(r, n, pv, fv = 0) {
  if (n <= 0) return 0;
  if (r === 0) return (pv - fv) / n;
  const f = Math.pow(1 + r, n);
  return ((pv * f - fv) * r) / (f - 1);
}

/** Present value of n payments of p at rate r per period. */
export function pv(r, n, p) {
  if (n <= 0) return 0;
  if (r === 0) return p * n;
  return (p * (1 - Math.pow(1 + r, -n))) / r;
}

/**
 * Period-by-period simulation.
 * opts: principal, ratePct (annual), ppy, payment (per period), extra (per period),
 * lumps {periodIndex: amount}, offset (starting balance), offsetAdd (per period),
 * ratePctFn(i) optional per-period rate override, maxPeriods.
 */
export function simulate(opts) {
  const { principal, ppy, extra = 0, lumps = {}, offsetAdd = 0, maxPeriods = 100 * ppy } = opts;
  let balance = principal;
  let offset = opts.offset || 0;
  let totalInterest = 0;
  let totalPaid = 0;
  const rows = [];
  let i = 0;
  while (balance > 0.005 && i < maxPeriods) {
    const rPct = opts.ratePctFn ? opts.ratePctFn(i) : opts.ratePct;
    const r = rPct / 100 / ppy;
    const payment = opts.paymentFn ? opts.paymentFn(i, balance) : opts.payment;
    const interest = Math.max(0, balance - offset) * r;
    let pay = payment + extra + (lumps[i] || 0);
    if (pay <= interest && !opts.allowNegative) {
      return { periods: Infinity, totalInterest: Infinity, totalPaid: Infinity, rows, neverRepaid: true };
    }
    if (pay > balance + interest) pay = balance + interest;
    balance = balance + interest - pay;
    totalInterest += interest;
    totalPaid += pay;
    offset += offsetAdd;
    rows.push({ i, interest, principal: pay - interest, payment: pay, balance: Math.max(0, balance) });
    i++;
  }
  return { periods: rows.length, totalInterest, totalPaid, rows };
}

/** Collapse a period schedule into year-end points for charts and tables. */
export function yearly(rows, ppy, startBalance) {
  const out = [{ year: 0, balance: startBalance, interest: 0, principal: 0, cumInterest: 0 }];
  let cum = 0;
  let yi = 0;
  let yp = 0;
  rows.forEach((r, idx) => {
    yi += r.interest;
    yp += r.principal;
    cum += r.interest;
    const end = (idx + 1) % ppy === 0 || idx === rows.length - 1;
    if (end) {
      out.push({ year: Math.ceil((idx + 1) / ppy), balance: r.balance, interest: yi, principal: yp, cumInterest: cum });
      yi = 0;
      yp = 0;
    }
  });
  return out;
}

// ---------------------------------------------------------------- calculators

export function loanRepayment({ amount, rate, years, freq = 'monthly', type = 'pi' }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const r = rate / 100 / ppy;
  if (type === 'io') {
    const payment = amount * r;
    const rows = Array.from({ length: n }, (_, i) => ({ i, interest: payment, principal: 0, payment, balance: i === n - 1 ? 0 : amount }));
    rows[n - 1] = { i: n - 1, interest: payment, principal: amount, payment: payment + amount, balance: 0 };
    return { payment, totalInterest: payment * n, total: payment * n + amount, rows, ppy, n };
  }
  const payment = pmt(r, n, amount);
  const sim = simulate({ principal: amount, ratePct: rate, ppy, payment });
  return { payment, totalInterest: sim.totalInterest, total: sim.totalPaid, rows: sim.rows, ppy, n };
}

export function extraRepayments({ amount, rate, years, freq = 'monthly', extra, startYears = 0 }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const payment = pmt(rate / 100 / ppy, n, amount);
  const start = Math.round(startYears * ppy);
  const base = simulate({ principal: amount, ratePct: rate, ppy, payment });
  const fast = simulate({ principal: amount, ratePct: rate, ppy, paymentFn: (i) => payment + (i >= start ? extra : 0) });
  return {
    payment, increased: payment + extra, base, fast, ppy,
    periodsSaved: base.periods - fast.periods, interestSaved: base.totalInterest - fast.totalInterest,
  };
}

export function lumpSum({ amount, rate, years, freq = 'monthly', lump, afterYears = 0 }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const payment = pmt(rate / 100 / ppy, n, amount);
  // paid with the final repayment of the chosen year (0 = straight away)
  const at = afterYears > 0 ? Math.round(afterYears * ppy) - 1 : 0;
  const base = simulate({ principal: amount, ratePct: rate, ppy, payment });
  const fast = simulate({ principal: amount, ratePct: rate, ppy, payment, lumps: { [at]: lump } });
  return { payment, base, fast, ppy, periodsSaved: base.periods - fast.periods, interestSaved: base.totalInterest - fast.totalInterest };
}

export function offsetSavings({ amount, rate, years, freq = 'monthly', offset, offsetAdd = 0 }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const payment = pmt(rate / 100 / ppy, n, amount);
  const base = simulate({ principal: amount, ratePct: rate, ppy, payment });
  const withOffset = simulate({ principal: amount, ratePct: rate, ppy, payment, offset, offsetAdd });
  return { payment, base, fast: withOffset, ppy, periodsSaved: base.periods - withOffset.periods, interestSaved: base.totalInterest - withOffset.totalInterest };
}

export function splitLoan({ amount, years, splitPct, fixedRate, fixedYears, variableRate, freq = 'monthly' }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const fixedAmt = amount * (splitPct / 100);
  const varAmt = amount - fixedAmt;
  const fixedPay = pmt(fixedRate / 100 / ppy, n, fixedAmt);
  const varPay = pmt(variableRate / 100 / ppy, n, varAmt);
  const fp = Math.round(fixedYears * ppy);
  let revertPay = null;
  const fixedSim = simulate({
    principal: fixedAmt, ppy,
    ratePctFn: (i) => (i < fp ? fixedRate : variableRate),
    paymentFn: (i, bal) => {
      if (i < fp) return fixedPay;
      if (revertPay == null) revertPay = pmt(variableRate / 100 / ppy, n - fp, bal);
      return revertPay;
    },
  });
  const varSim = simulate({ principal: varAmt, ratePct: variableRate, ppy, payment: varPay });
  const allVar = simulate({ principal: amount, ratePct: variableRate, ppy, payment: pmt(variableRate / 100 / ppy, n, amount) });
  const rows = fixedSim.rows.map((r, i) => {
    const v = varSim.rows[i] || { interest: 0, principal: 0, payment: 0, balance: 0 };
    return { i, interest: r.interest + v.interest, principal: r.principal + v.principal, payment: r.payment + v.payment, balance: r.balance + v.balance };
  });
  return {
    ppy, fixedPay, varPay, total: fixedPay + varPay, revertPay: revertPay ?? fixedPay,
    totalInterest: fixedSim.totalInterest + varSim.totalInterest, allVarInterest: allVar.totalInterest, rows, allVarRows: allVar.rows,
  };
}

export function honeymoon({ amount, years, honeyRate, honeyYears, variableRate, freq = 'monthly' }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const hp = Math.round(honeyYears * ppy);
  const honeyPay = pmt(honeyRate / 100 / ppy, n, amount);
  let afterPay = null;
  const sim = simulate({
    principal: amount, ppy,
    ratePctFn: (i) => (i < hp ? honeyRate : variableRate),
    paymentFn: (i, bal) => {
      if (i < hp) return honeyPay;
      if (afterPay == null) afterPay = pmt(variableRate / 100 / ppy, n - hp, bal);
      return afterPay;
    },
  });
  const allVar = simulate({ principal: amount, ratePct: variableRate, ppy, payment: pmt(variableRate / 100 / ppy, n, amount) });
  return { ppy, honeyPay, afterPay: afterPay ?? honeyPay, totalInterest: sim.totalInterest, allVarInterest: allVar.totalInterest, rows: sim.rows, allVarRows: allVar.rows };
}

/** Compare two loans with fees and optional introductory rates. Monthly basis. */
export function compareLoans({ amount, years, loans }) {
  const ppy = 12;
  const n = Math.round(years * ppy);
  const res = loans.map((L) => {
    const hp = L.hasIntro ? Math.round(L.introYears * ppy) : 0;
    const introPay = L.hasIntro ? pmt(L.introRate / 100 / ppy, n, amount) : 0;
    let ongoingPay = L.hasIntro ? null : pmt(L.rate / 100 / ppy, n, amount);
    const sim = simulate({
      principal: amount, ppy,
      ratePctFn: (i) => (i < hp ? L.introRate : L.rate),
      paymentFn: (i, bal) => {
        if (i < hp) return introPay;
        if (ongoingPay == null) ongoingPay = pmt(L.rate / 100 / ppy, n - hp, bal);
        return ongoingPay;
      },
    });
    const feesPerMonth = L.feeFreq === 'annually' ? L.ongoingFee / 12 : L.feeFreq === 'fortnightly' ? (L.ongoingFee * 26) / 12 : L.feeFreq === 'weekly' ? (L.ongoingFee * 52) / 12 : L.ongoingFee;
    const totalFees = L.upfront + feesPerMonth * sim.periods;
    // cumulative cost by year
    const cum = [0];
    let c = L.upfront;
    sim.rows.forEach((r, i) => { c += r.payment + feesPerMonth; if ((i + 1) % 12 === 0 || i === sim.rows.length - 1) cum.push(c); });
    return {
      introRepayment: L.hasIntro ? introPay + feesPerMonth : 0,
      ongoingRepayment: (ongoingPay ?? introPay) + feesPerMonth,
      totalPayable: sim.totalPaid + totalFees, cum,
    };
  });
  return { ppy, res, saving: res[0].totalPayable - res[1].totalPayable };
}

export function balloon({ amount, rate, years, freq = 'monthly', balloonPct, hasBalloon = true }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const r = rate / 100 / ppy;
  const fv = hasBalloon ? amount * (balloonPct / 100) : 0;
  const payment = pmt(r, n, amount, fv);
  const rows = [];
  let bal = amount;
  let ti = 0;
  for (let i = 0; i < n; i++) {
    const interest = bal * r;
    const pr = payment - interest;
    bal -= pr;
    ti += interest;
    rows.push({ i, interest, principal: pr, payment, balance: Math.max(0, bal) });
  }
  return { ppy, payment, balloon: fv, totalInterest: ti, rows };
}

export function creditCard({ balance, rate, minPct, minDollar, repayment }) {
  const r = rate / 100 / 12;
  const run = (payFn) => {
    let b = balance; let ti = 0; let m = 0; const pts = [balance];
    while (b > 0.005 && m < 1200) {
      const int = b * r;
      let p = payFn(b);
      if (p <= int) return { months: Infinity, interest: Infinity, pts };
      if (p > b + int) p = b + int;
      b = b + int - p; ti += int; m++;
      if (m % 12 === 0) pts.push(Math.max(0, b));
    }
    pts.push(0);
    return { months: m, interest: ti, pts };
  };
  const minimum = run((b) => Math.max(b * (minPct / 100), minDollar));
  const higher = run(() => repayment);
  return { minimum, higher };
}

export function savings({ initial, regular, freq = 'monthly', rate, years }) {
  const ppy = PERIODS[freq];
  const n = Math.round(years * ppy);
  const r = rate / 100 / ppy;
  let bal = initial; let invested = initial; const pts = [initial];
  for (let i = 0; i < n; i++) {
    bal = bal * (1 + r) + regular;
    invested += regular;
    if ((i + 1) % ppy === 0) pts.push(bal);
  }
  const effective = Math.floor((Math.pow(1 + r, ppy) - 1) * 10000) / 100;
  return { total: bal, invested, interest: bal - invested, effective, pts };
}

// Australian resident tax thresholds 2026-2027, as published on the live
// site's income tax calculator.
export const TAX_BANDS = [
  { from: 0, to: 18200, rate: 0, base: 0 },
  { from: 18201, to: 45000, rate: 15, base: 0 },
  { from: 45001, to: 135000, rate: 30, base: 4020 },
  { from: 135001, to: 190000, rate: 37, base: 31020 },
  { from: 190001, to: Infinity, rate: 45, base: 51370 },
];

export function incomeTax(income) {
  const i = Math.max(0, income);
  if (i <= 18200) return 0;
  if (i <= 45000) return (i - 18200) * 0.15;
  if (i <= 135000) return 4020 + (i - 45000) * 0.3;
  if (i <= 190000) return 31020 + (i - 135000) * 0.37;
  return 51370 + (i - 190000) * 0.45;
}
export const bandFor = (income) => TAX_BANDS.findIndex((b) => income >= b.from && income <= b.to);

export const annualise = (v, freq) => v * (PERIODS[freq] || 1);

export function borrowingPower(o) {
  // Tax applies once to the combined pre-tax amounts of each person.
  const S = annualise(o.salary, o.salaryFreq);
  const O = annualise(o.other, o.otherFreq);
  const pre = (o.salaryTax === 'pre' ? S : 0) + (o.otherTax === 'pre' ? O : 0);
  const post = (o.salaryTax === 'post' ? S : 0) + (o.otherTax === 'post' ? O : 0);
  const primaryNet = pre - incomeTax(pre) + post;
  const P = o.hasPartner ? annualise(o.partner, o.partnerFreq) : 0;
  const partnerNet = o.hasPartner ? (o.partnerTax === 'pre' ? P - incomeTax(P) : P) : 0;
  const netMonthly = (primaryNet + partnerNet) / 12;
  const expensesMonthly = o.expenses / 12;
  const commitments = annualise(o.carLoan, o.carFreq) / 12 + annualise(o.otherPayments, o.otherPayFreq) / 12 + o.cardLimit * (o.cardPct / 100);
  const surplus = netMonthly - expensesMonthly - commitments;
  const assessRate = o.rate + o.buffer;
  const n = o.years * 12;
  const maxLoan = surplus > 0 ? pv(assessRate / 100 / 12, n, surplus) : 0;
  const repayment = pmt(o.rate / 100 / 12, n, maxLoan);
  const sim = simulate({ principal: maxLoan, ratePct: o.rate, ppy: 12, payment: repayment });
  return { netMonthly, expensesMonthly, commitments, surplus, assessRate, maxLoan, repayment, rows: sim.rows };
}

export function budget(items) {
  const toMonthly = (v, f) => (v * (PERIODS[f] || 12)) / 12;
  const income = items.filter((x) => x.kind === 'income').reduce((s, x) => s + toMonthly(x.value, x.freq), 0);
  const expenses = items.filter((x) => x.kind === 'expense').reduce((s, x) => s + toMonthly(x.value, x.freq), 0);
  const byCat = {};
  items.filter((x) => x.kind === 'expense').forEach((x) => { byCat[x.cat] = (byCat[x.cat] || 0) + toMonthly(x.value, x.freq); });
  return { income, expenses, surplus: income - expenses, byCat };
}

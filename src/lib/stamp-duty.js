// Port of the stamp duty logic used by the live financenest.au calculator
// (GBST standard suite StampDutyManager). Same data, same rules, so the
// redesign returns the same figures as the current site.
import { STAMP_DATA, STAMP_CONFIG } from '../content/stamp-duty.generated.js';

export { STAMP_CONFIG };
const num = (v) => parseFloat(v);

function stateVO(id) { return STAMP_DATA.state.find((s) => s.id === id) || null; }

function thresholdsFor(st, type) {
  for (const sd of st.stamp_duty) {
    if (sd.type.split(', ').includes(type)) return sd.threshold;
  }
  return null;
}

function relevantIndex(value, list) {
  for (let i = 0; i < list.length; i += 1) {
    const lo = num(list[i].lowerBound);
    const hi = num(list[i].upperBound);
    if (value < lo || value > hi) continue;
    return i;
  }
  return undefined;
}

const prevUpper = (i, list) => (i > 0 ? num(list[i - 1].upperBound) : 0);

function thresholdValue(value, prev, th, base) {
  const fee = th.fee ? num(th.fee) : 0;
  const extra = num(th.extra);
  const per = num(th.per);
  const floorToPer = th.partThereOf == 'false'; // eslint-disable-line eqeqeq
  const subtract = th.subtract ? num(th.subtract) : 0;
  const min = th.min ? num(th.min) : 0;
  const max = th.max ? num(th.max) : Number.POSITIVE_INFINITY;
  const applied = th.appliedToTotal == 'true'; // eslint-disable-line eqeqeq
  const constant = th.constant;
  const lower = Number(th.lowerBound);
  let r = base;
  let s = 0;
  if (extra > 0 && per > 0) {
    if (Number.isNaN(Number(r)) || r === undefined) r = value;
    if (!applied) {
      r = value - prev;
      if (floorToPer) r -= r % per;
      else if (constant) r = (value - prev - 1) / (Number(th.upperBound) - prev - 1);
    }
    s = constant ? r * (fee + ((value - lower) / per) * extra) : Math.ceil(r / per) * extra;
  }
  let e = constant ? 0 : fee;
  e += s;
  e -= subtract;
  return Math.max(min, Math.min(max, e));
}

function getThresholdValue(value, list, base) {
  const i = relevantIndex(value, list);
  if (i === undefined) return 0;
  return thresholdValue(value, prevUpper(i, list), list[i], base);
}

const calc = (value, type, st) => {
  const list = thresholdsFor(st, type);
  return list ? getThresholdValue(value, list) : 0;
};

function landTransferFee(value, st) {
  const f = st.land_transfer_fee;
  return f.fee ? num(f.fee) : getThresholdValue(value, f.threshold);
}

const isFH = (t) => t === 'ppr-fh' || t === 'ppr-fh-vl' || t === 'ppr-fh-nh';

function vic(value, type, st) {
  if (!isFH(type)) return calc(value, type, st);
  const general = calc(value, 'ppr', st);
  const list = thresholdsFor(st, type);
  const h = list[relevantIndex(value, list)];
  let n = h.appliedToTotal ? calc(value, type, st) : getThresholdValue(value, list, general);
  if (h.constant) {
    const p = Number(h.fee); const d = Number(h.upperBound); const v = Number(h.lowerBound); const m = Number(h.per); const g = Number(h.extra);
    n = ((value - (v - 1)) / (d - (v - 1))) * (p + ((value - (v - 1)) / m) * g);
  }
  return n;
}

function sa(value, type, st) {
  if (!isFH(type)) return calc(value, type, st);
  const list = thresholdsFor(st, type);
  const l = list[relevantIndex(value, list)];
  if (!l.subtract) return calc(value, type, st);
  const c = Number(l.fee); const h = Number(l.upperBound); const p = Number(l.lowerBound); const d = Number(l.per); const v = Number(l.extra);
  return (c + Math.ceil((value - Math.max(p - 1, 0)) / d) * v) * (1 - (h - value) / (h - (p - 1)));
}

function qld(value, type, st) {
  if (type === 'ppr') {
    const general = calc(value, 'ppr', st);
    return getThresholdValue(value, thresholdsFor(st, type), general);
  }
  if (isFH(type)) {
    const list = thresholdsFor(st, type);
    const p = list[relevantIndex(value, list)];
    let n = Number(p.fee) + Math.ceil((value - Number(p.lowerBound)) / Number(p.per)) * Number(p.extra) - Number(p.subtract);
    n = Math.max(n, 0);
    if (p.partThereOf && p.partThereOf === 'true') n = calc(value, type, st);
    return n;
  }
  return calc(value, type, st);
}

function nsw(value, type, st) {
  if (!isFH(type)) return calc(value, type, st);
  const list = thresholdsFor(st, type);
  const l = list[relevantIndex(value, list)];
  if (!l.subtract) return calc(value, type, st);
  const c = Number(l.fee); const p = Number(l.lowerBound); const d = Number(l.per); const v = Number(l.extra);
  const m = parseInt(l.min, 10);
  const g = l.additional !== undefined ? parseInt(l.additional, 10) : 0;
  const y = l.additional2 !== undefined ? parseInt(l.additional2, 10) : 0;
  const b = l.additional3 !== undefined ? parseInt(l.additional3, 10) : 0;
  const n = c + Math.ceil((value - (p - 1)) / d) * v - ((g - value) / (g - y)) * b;
  return n < m ? m : n;
}

function tas(value, type, st) {
  if (type !== 'ppr-fh') return calc(value, type, st);
  const list = thresholdsFor(st, type);
  const a = list[relevantIndex(value, list)];
  if (!a.subtract) return calc(value, type, st);
  return (Number(a.fee) + Math.ceil((value - Math.max(Number(a.lowerBound) - 1, 0)) / Number(a.per)) * Number(a.extra)) * 0.5;
}

function nt(value, type, st) {
  const list = thresholdsFor(st, type);
  const i = relevantIndex(value, list);
  if (i === undefined) return 0;
  const th = list[i];
  const constant = th.constant ? num(th.constant) : 0;
  const mult = th.multiplier ? num(th.multiplier) : 0;
  const div = th.divisor ? num(th.divisor) : 0;
  if (!Number.isNaN(constant) && !Number.isNaN(mult) && !Number.isNaN(div) && div !== 0) {
    const sub = th.subtract ? num(th.subtract) : 0;
    const min = th.min ? num(th.min) : 0;
    const max = th.max ? num(th.max) : Number.POSITIVE_INFINITY;
    const v = value / div;
    const d = constant * v * v + 15 * v - sub;
    return Math.max(min, Math.min(max, d));
  }
  return thresholdValue(value, prevUpper(i, list), th);
}

/**
 * @param {{state:string, value:number, type:'ppr'|'i', desc:'est'|'nh'|'vl', fhb:boolean}} o
 */
export function stampDuty({ state, value, type = 'ppr', desc = 'est', fhb = false }) {
  const st = stateVO(state);
  if (!st || !(value >= 0)) return { mortgageRegistrationFee: 0, transferFee: 0, stampDuty: 0, total: 0, notes: '' };
  let key = type;
  if (fhb) key += '-fh';
  if (desc && desc !== 'est') key += `-${desc}`;
  let transfer = landTransferFee(value, st);
  const mortgage = num(st.mortgage_registration_fee.fee);
  let duty;
  switch (state) {
    case 'sa': duty = sa(value, key, st); break;
    case 'qld': duty = qld(value, key, st); break;
    case 'nt': duty = nt(value, key, st); break;
    case 'nsw': duty = nsw(value, key, st); break;
    case 'vic': duty = vic(value, key, st); transfer = Math.ceil(transfer); break;
    case 'tas': duty = tas(value, key, st); break;
    default: duty = calc(value, key, st);
  }
  if (!Number.isFinite(duty)) duty = 0;
  return { mortgageRegistrationFee: mortgage, transferFee: transfer, stampDuty: duty, total: transfer + mortgage + duty, notes: st.notes, name: st.name };
}

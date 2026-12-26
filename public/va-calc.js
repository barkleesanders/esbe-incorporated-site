// va-calc.js — VA combined-rating arithmetic (38 CFR 4.25 and 4.26) and the
// monthly-rate lookup. Pure functions, no DOM, no network: the calculator page
// and tests/va-calc.test.mjs import the same code.

export const LIMBS = ['none', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];
export const MAX_ENTRIES = 16;

const byValueDesc = (a, b) => b - a;

// One cell of Table I in § 4.25: the second rating takes its percentage of the
// efficiency left after the first; the cell is a whole number, halves up.
export function combinePair(a, b) {
  return Math.floor((a * 100 + b * (100 - a) + 50) / 100);
}

// Combine in order of severity, keeping the whole-number table value at each
// step (no rounding to tens until the very end).
export function combineAll(values) {
  const sorted = [...values].sort(byValueDesc);
  const steps = [];
  let acc = sorted[0] ?? 0;
  for (const next of sorted.slice(1)) {
    const result = combinePair(acc, next);
    steps.push({ a: acc, b: next, result });
    acc = result;
  }
  return { value: acc, steps };
}

// § 4.25(a): nearest number divisible by 10, final 5 adjusted upward.
export function roundToTen(value) {
  return Math.floor((value + 5) / 10) * 10;
}

const isArm = (e) => e.limb === 'leftArm' || e.limb === 'rightArm';
const isLeg = (e) => e.limb === 'leftLeg' || e.limb === 'rightLeg';

// § 4.26(c): the factor needs a compensable disability on BOTH sides of a pair.
function pairedEntries(entries) {
  const has = (limb) => entries.some((e) => e.limb === limb);
  const arms = has('leftArm') && has('rightArm');
  const legs = has('leftLeg') && has('rightLeg');
  return entries.filter((e) => (arms && isArm(e)) || (legs && isLeg(e)));
}

function evaluate(entries, inFactor) {
  const rest = entries.filter((e) => !inFactor.includes(e)).map((e) => e.rating);
  let bilateral = null;
  if (inFactor.length) {
    const { value: raw, steps } = combineAll(inFactor.map((e) => e.rating));
    // 10 percent of the combined value is ADDED, not combined (§ 4.26).
    const value = Math.min(100, Math.floor((raw * 11 + 5) / 10));
    bilateral = { raw, factor: raw / 10, value, steps, members: inFactor };
    rest.push(value);
  }
  const { value, steps } = combineAll(rest);
  return { combined: roundToTen(value), unrounded: value, steps, bilateral };
}

export function calculateCombined(input) {
  for (const e of input) {
    if (!Number.isInteger(e.rating) || e.rating < 0 || e.rating > 100 || e.rating % 10 !== 0)
      throw new RangeError(`rating must be 0 to 100 in steps of 10, got ${e.rating}`);
    if (!LIMBS.includes(e.limb ?? 'none')) throw new RangeError(`unknown limb ${e.limb}`);
  }
  // 0 percent ratings are not compensable and change nothing.
  const entries = input.filter((e) => e.rating > 0).map((e) => ({ rating: e.rating, limb: e.limb ?? 'none' }));
  if (entries.length > MAX_ENTRIES) throw new RangeError(`at most ${MAX_ENTRIES} ratings`);

  const paired = pairedEntries(entries);
  let best = evaluate(entries, paired);
  let excluded = [];
  // § 4.26(d): leave bilateral disabilities out of the factor when that gives a
  // HIGHER combined evaluation. Ties keep the standard calculation.
  for (let mask = (1 << paired.length) - 2; mask >= 0; mask--) {
    const chosen = paired.filter((_, i) => mask & (1 << i));
    if (chosen.length !== pairedEntries(chosen).length) continue;
    const candidate = evaluate(entries, chosen);
    if (candidate.combined > best.combined) {
      best = candidate;
      excluded = paired.filter((e) => !chosen.includes(e));
    }
  }
  return { ...best, excluded, count: entries.length };
}

// Monthly payment from the published tables. `rates` is VA_DATA.rates.
export function monthlyRate(rates, combined, deps = {}) {
  const level = String(combined);
  if (combined === 0) return { total: 0, parts: [] };
  if (combined < 30) return { total: rates.low[level], parts: [['Basic monthly rate', rates.low[level]]] };
  const spouse = Boolean(deps.spouse);
  const parents = Math.min(2, Math.max(0, Math.trunc(deps.parents || 0)));
  const under18 = Math.max(0, Math.trunc(deps.childrenUnder18 || 0));
  const school = Math.max(0, Math.trunc(deps.childrenSchool || 0));
  const hasChild = under18 + school > 0;
  const status = spouse ? ['spouse', 'spouse1p', 'spouse2p'][parents] : ['alone', 'p1', 'p2'][parents];
  const table = hasChild ? rates.withChild : rates.noChild;
  const parts = [['Basic monthly rate', table[status][level]]];
  // The basic "with child" rate already pays for one child: a child under 18
  // when there is one, otherwise a child in school.
  const extraUnder18 = under18 > 0 ? under18 - 1 : 0;
  const extraSchool = under18 > 0 ? school : Math.max(0, school - 1);
  if (extraUnder18) parts.push([`${extraUnder18} more child(ren) under 18`, extraUnder18 * rates.added.childUnder18[level]]);
  if (extraSchool) parts.push([`${extraSchool} child(ren) 18 or older in school`, extraSchool * rates.added.childSchool[level]]);
  if (spouse && deps.spouseAA) parts.push(['Spouse receives Aid and Attendance', rates.added.spouseAA[level]]);
  const cents = parts.reduce((sum, [, v]) => sum + Math.round(v * 100), 0);
  return { total: cents / 100, parts };
}

export const usd = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

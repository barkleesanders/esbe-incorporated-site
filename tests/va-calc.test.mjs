// Combined-rating arithmetic: 38 CFR 4.25 and 4.26, plus the rate lookup.
// Run: node --test tests/va-calc.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { calculateCombined, combinePair, combineAll, roundToTen, monthlyRate } from "../public/va-calc.js";
import { VA_DATA } from "../va-data.js";

const table = JSON.parse(fs.readFileSync(new URL("./fixtures/cfr-table-1.json", import.meta.url)));
const of = (...ratings) => calculateCombined(ratings.map((r) => (typeof r === "number" ? { rating: r, limb: "none" } : r)));
const limb = (rating, l) => ({ rating, limb: l });

test("combinePair matches every cell of Table I in 38 CFR 4.25", () => {
  assert.equal(table.length, 684);
  const wrong = table.filter(([a, b, v]) => combinePair(a, b) !== v);
  assert.deepEqual(wrong, []);
});

test("the worked examples in 38 CFR 4.25(a)", () => {
  assert.equal(of(50, 30).unrounded, 65);
  assert.equal(of(50, 30).combined, 70);
  assert.equal(of(40, 20).unrounded, 52);
  assert.equal(of(40, 20).combined, 50);
  assert.equal(of(60, 40, 20).unrounded, 81);
  assert.equal(of(60, 40, 20).combined, 80);
});

test("VA.gov examples: 10+10, and a third rating on top of 65", () => {
  assert.equal(of(10, 10).unrounded, 19);
  assert.equal(of(50, 30, 10).unrounded, 69);
  assert.equal(of(10, 50, 30).combined, 70, "entry order does not matter");
});

test("the bilateral example in 38 CFR 4.26", () => {
  const r = of(60, 20, limb(10, "leftLeg"), limb(10, "rightLeg"));
  assert.equal(r.bilateral.raw, 19);
  assert.equal(r.bilateral.value, 21);
  assert.equal(r.unrounded, 74);
  assert.equal(r.combined, 70);
  assert.deepEqual(r.excluded, []);
});

test("4.26(c): one side only gets no factor", () => {
  assert.equal(of(limb(10, "leftLeg"), limb(10, "leftLeg")).bilateral, null);
  assert.equal(of(limb(10, "leftArm"), limb(10, "rightLeg")).bilateral, null);
});

test("4.26(b): four extremities are combined together with one factor", () => {
  const r = of(limb(20, "leftArm"), limb(10, "rightArm"), limb(30, "leftLeg"), limb(10, "rightLeg"));
  assert.equal(r.bilateral.members.length, 4);
  const raw = combineAll([30, 20, 10, 10]).value;
  assert.equal(r.bilateral.raw, raw);
  assert.equal(r.unrounded, Math.floor((raw * 11 + 5) / 10));
});

test("4.26(d): never lower than the calculation without the factor", () => {
  const values = [10, 20, 30, 40, 50, 60, 70, 80, 90];
  let exclusions = 0;
  for (const big of values)
    for (const mid of values)
      for (const l of values)
        for (const r of values) {
          const entries = [{ rating: big, limb: "none" }, { rating: mid, limb: "none" }, limb(l, "leftLeg"), limb(r, "rightLeg")];
          const result = calculateCombined(entries);
          const plain = roundToTen(combineAll([big, mid, l, r]).value);
          assert.ok(result.combined >= plain, JSON.stringify(entries));
          if (result.excluded.length) exclusions++;
        }
  assert.ok(exclusions > 0, "the exception is reachable, so the branch is exercised");
});

test("zero ratings, a single rating, 100 percent and bad input", () => {
  assert.equal(of().combined, 0);
  assert.equal(of(0, 0).combined, 0);
  assert.equal(of(30).combined, 30);
  assert.equal(of(100, 50).combined, 100);
  assert.equal(of(90, 50).combined, 100, "95 rounds up");
  assert.equal(of(limb(0, "leftLeg"), limb(10, "rightLeg")).bilateral, null, "0 percent is not compensable");
  assert.throws(() => of(15), RangeError);
  assert.throws(() => of(limb(10, "tail")), RangeError);
  assert.throws(() => of(...Array(17).fill(10)), RangeError);
});

test("monthly rates: VA.gov worked example (70%, spouse with A&A, 3 children under 18)", () => {
  const pay = monthlyRate(VA_DATA.rates, 70, { spouse: true, spouseAA: true, childrenUnder18: 3 });
  assert.equal(pay.total, 2452.55);
});

test("monthly rates: spot values effective December 1, 2026", () => {
  const { rates } = VA_DATA;
  assert.equal(rates.effective, "2026-12-01");
  assert.equal(monthlyRate(rates, 0).total, 0);
  assert.equal(monthlyRate(rates, 10, { spouse: true }).total, 186.92, "no dependents at 10%");
  assert.equal(monthlyRate(rates, 30, { spouse: true }).total, 640.36);
  assert.equal(monthlyRate(rates, 100).total, 4080.37);
  assert.equal(monthlyRate(rates, 100, { parents: 2 }).total, 4445.53);
  assert.equal(monthlyRate(rates, 40, { childrenSchool: 1 }).total, 884.49);
  assert.equal(monthlyRate(rates, 40, { childrenUnder18: 1, childrenSchool: 1 }).total, 1030.49);
});

test("the calculator sends and stores nothing", () => {
  for (const f of ["va-calc.js", "va-calc-ui.js"]) {
    const src = fs.readFileSync(new URL(`../public/${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /fetch\(|sendBeacon|XMLHttpRequest|gtag\(|traks\(|localStorage|sessionStorage|location\.|history\./);
  }
});

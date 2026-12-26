// va-calc-ui.js — wires the calculator on /va-disability-calculator. Everything
// is computed in the browser: no entry is sent, stored or put in the URL.
import { calculateCombined, monthlyRate, usd, MAX_ENTRIES } from './va-calc.js';

const root = document.getElementById('va-calc');
const rates = JSON.parse(document.getElementById('va-rates').textContent);
const list = root.querySelector('[data-rows]');
const template = root.querySelector('template');
const out = root.querySelector('[data-result]');
const add = root.querySelector('[data-add]');

function addRow() {
  if (list.children.length >= MAX_ENTRIES) return;
  list.appendChild(template.content.cloneNode(true));
  renumber();
}

function renumber() {
  [...list.children].forEach((row, i) => {
    row.querySelector('[data-n]').textContent = String(i + 1);
    row.querySelector('[data-remove]').setAttribute('aria-label', `Remove rating ${i + 1}`);
  });
  add.disabled = list.children.length >= MAX_ENTRIES;
}

const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};

const whole = (name, max) => {
  const n = Math.trunc(Number(root.querySelector(`[name="${name}"]`).value) || 0);
  return Math.min(max, Math.max(0, n));
};

function update() {
  const entries = [...list.children]
    .map((row) => ({ rating: Number(row.querySelector('[name="rating"]').value), limb: row.querySelector('[name="limb"]').value }))
    .filter((e) => e.rating > 0);
  out.replaceChildren();
  if (!entries.length) {
    out.appendChild(el('p', 'Choose at least one rating to see the combined result.'));
    return;
  }
  const r = calculateCombined(entries);
  const pay = monthlyRate(rates, r.combined, {
    spouse: root.querySelector('[name="spouse"]').checked,
    spouseAA: root.querySelector('[name="spouseAA"]').checked,
    parents: whole('parents', 2),
    childrenUnder18: whole('childrenUnder18', 20),
    childrenSchool: whole('childrenSchool', 20),
  });
  out.appendChild(el('p', `Estimated combined rating: ${r.combined}%`, 'calc-total'));
  out.appendChild(el('p', `Estimated monthly payment: ${usd(pay.total)}`, 'calc-pay'));
  const steps = el('ol', undefined, 'calc-steps');
  if (r.bilateral) {
    for (const s of r.bilateral.steps) steps.appendChild(el('li', `Bilateral group: ${s.a} combined with ${s.b} = ${s.result}`));
    steps.appendChild(el('li', `Bilateral factor: ${r.bilateral.raw} + ${r.bilateral.factor} = ${r.bilateral.value} (38 CFR 4.26)`));
  }
  if (r.excluded.length)
    steps.appendChild(el('li', `${r.excluded.length} limb rating(s) left out of the bilateral factor because that gives a higher result (38 CFR 4.26(d))`));
  for (const s of r.steps) steps.appendChild(el('li', `${s.a} combined with ${s.b} = ${s.result}`));
  steps.appendChild(el('li', `${r.unrounded} rounds to ${r.combined}% (nearest 10, fives round up)`));
  out.appendChild(steps);
  if (pay.parts.length > 1)
    out.appendChild(el('p', pay.parts.map(([k, v]) => `${k}: ${usd(v)}`).join(' · '), 'calc-note'));
  if (r.combined < 30) out.appendChild(el('p', 'At 10% and 20% VA pays no extra amount for dependents.', 'calc-note'));
  out.appendChild(el('p', 'This is an estimate, not a VA decision. VA sets your actual rating and payment.', 'calc-note'));
}

add.addEventListener('click', () => { addRow(); list.lastElementChild.querySelector('select').focus(); update(); });
list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  button.closest('li').remove();
  if (!list.children.length) addRow();
  renumber();
  update();
});
root.addEventListener('input', update);
root.addEventListener('change', update);

addRow();
addRow();
root.hidden = false;
update();

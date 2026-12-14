export interface TipResult {
  tip: number;
  total: number;
  tipPerPerson: number;
  totalPerPerson: number;
}

export function calculateTip(bill: number, tipPercent: number, people: number): TipResult {
  const b = Number.isFinite(bill) && bill > 0 ? bill : 0;
  const p = Number.isFinite(tipPercent) && tipPercent > 0 ? tipPercent : 0;
  const n = Number.isFinite(people) && people >= 1 ? Math.floor(people) : 1;
  const tip = (b * p) / 100;
  const total = b + tip;
  return { tip, total, tipPerPerson: tip / n, totalPerPerson: total / n };
}

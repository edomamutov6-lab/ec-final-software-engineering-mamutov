import { BASE_PRICE, discounts, extras } from '../data/admission.js'

// $4 275 — с неразрывным пробелом между тысячами
export const formatUsd = (n) => '$' + Math.round(n).toLocaleString('ru-RU').replace(/\s/g, ' ')

// Считает итог за год по выбранным галочкам (id скидок и опций)
export function calcTotal(selected) {
  // TODO: правило совмещения скидок колледж не подтвердил.
  // Сейчас проценты применяются по очереди (5000 × 0,90 × 0,95 = 4275), затем вычитаются суммы в $.
  let factor = 1
  let usd = 0
  let food = 0
  for (const item of [...discounts, ...extras]) {
    if (!selected.includes(item.id)) continue
    if (item.pct) factor *= 1 - item.pct / 100
    if (item.usd > 0) food += item.usd
    else if (item.usd) usd += item.usd
  }
  const tuition = Math.max(0, BASE_PRICE * factor + usd)
  return { total: tuition + food, saved: BASE_PRICE - tuition }
}

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calcTotal, formatUsd } from '../src/utils/price.js'

test('uses base tuition when no discounts or extras are selected', () => {
  assert.deepEqual(calcTotal([]), { total: 5000, saved: 0 })
})

test('applies percentages in sequence and fixed discounts before adding meals', () => {
  assert.deepEqual(calcTotal(['early', 'year']), { total: 4275, saved: 725 })
  assert.deepEqual(calcTotal(['food', 'year', 'region', 'early']), { total: 4275, saved: 1225 })
})

test('charges meals separately and does not count duplicate or unknown options', () => {
  assert.deepEqual(calcTotal(['food', 'food', 'unknown']), { total: 5500, saved: 0 })
  assert.equal(formatUsd(5500), '$5\u00a0500')
})

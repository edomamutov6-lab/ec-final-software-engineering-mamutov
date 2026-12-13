import { test } from 'node:test'
import assert from 'node:assert/strict'
import { matchesCatalogQuery } from '../src/utils/catalogSearch.js'

test('matches words across fields regardless of case, order or whitespace', () => {
  assert.equal(matchesCatalogQuery('  вёрстк   HTML ', 'HTML', 'Основы верстки'), true)
  assert.equal(matchesCatalogQuery('HTML React', 'HTML', 'Основы верстки'), false)
  assert.equal(matchesCatalogQuery('    ', 'Git'), true)
})

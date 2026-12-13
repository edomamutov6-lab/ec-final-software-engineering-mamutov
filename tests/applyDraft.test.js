import { test } from 'node:test'
import assert from 'node:assert/strict'
import { emptyDraft, readDraft, saveDraft } from '../src/utils/applyDraft.js'

test('restores known draft fields and discards invalid values and previous consent', () => {
  globalThis.localStorage = { getItem: () => '{"name":"Айбек","phone":42,"grade":"9 класс","major":"invalid","agree":true}' }
  assert.deepEqual(readDraft(), { ...emptyDraft, name: 'Айбек', grade: '9 класс' })

  globalThis.localStorage.getItem = () => '{broken'
  assert.deepEqual(readDraft(), emptyDraft)
})

test('a blocked storage does not interrupt reading, saving or resetting an application', () => {
  const blocked = () => { throw new Error('Unavailable') }
  globalThis.localStorage = { getItem: blocked, setItem: blocked, removeItem: blocked }
  assert.deepEqual(readDraft(), emptyDraft)
  assert.doesNotThrow(() => saveDraft({ ...emptyDraft, name: 'Айбек' }))
  assert.doesNotThrow(() => saveDraft(emptyDraft))
})

test('writes a draft without consent and removes it after reset', () => {
  const entries = new Map()
  globalThis.localStorage = {
    getItem: (key) => entries.get(key),
    setItem: (key, value) => entries.set(key, value),
    removeItem: (key) => entries.delete(key),
  }
  saveDraft({ ...emptyDraft, name: 'Айбек', agree: true })
  assert.deepEqual(readDraft(), { ...emptyDraft, name: 'Айбек' })
  assert.equal(JSON.parse(entries.values().next().value).agree, undefined)
  saveDraft(emptyDraft)
  assert.equal(entries.size, 0)
})

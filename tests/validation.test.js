import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatPhone, validateApply, validateQuestion } from '../src/utils/validation.js'

const application = { name: 'Айбек', phone: '+996 700 123 456', agree: true }

test('formats national and international versions of a Kyrgyz phone number', () => {
  for (const input of ['0700123456', '700123456', '996700123456', '+996 (700) 123-456']) {
    assert.equal(formatPhone(input), application.phone)
  }
  assert.equal(formatPhone(''), '')
  assert.equal(formatPhone('996123456'), '+996 996 123 456')
})

test('does not mask foreign numbers or silently truncate extra digits', () => {
  for (const phone of ['+380501234567', '+9967001234567', '7001234567', '+996 700 123 45']) {
    assert.ok(validateApply({ ...application, phone: formatPhone(phone) }).phone)
  }
})

test('requires at least two Unicode letters and explicit consent in an application', () => {
  assert.deepEqual(validateApply(application), {})
  assert.deepEqual(Object.keys(validateApply({ ...application, name: '7!', agree: false })), ['name', 'agree'])
})

test('accepts email or a complete phone number for questions', () => {
  const question = { name: 'Айпери', question: 'Когда начнётся набор?' }
  for (const contact of ['name@example.com', '+996 (700) 123-456']) {
    assert.deepEqual(validateQuestion({ ...question, contact }), {})
  }
  for (const contact of ['name@', '+996 700', '1234567890123456']) {
    assert.ok(validateQuestion({ ...question, contact }).contact)
  }
})

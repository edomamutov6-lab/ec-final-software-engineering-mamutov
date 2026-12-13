// Проверка полей форм. Возвращает объект { поле: 'текст ошибки' }; пустой объект — ошибок нет.

// Маска телефона: +996 XXX XXX XXX
export function formatPhone(value) {
  if (!value.trim()) return ''
  const digits = value.replace(/\D/g, '')
  const explicitCountry = value.trimStart().startsWith('+')
  const hasKyrgyzCode = digits.startsWith('996') && (explicitCountry || digits.length === 12)
  if (explicitCountry && !hasKyrgyzCode && !'996'.startsWith(digits)) return value.trim()

  const local = hasKyrgyzCode ? digits.slice(3) : digits.replace(/^0/, '')
  const rest = explicitCountry && !hasKyrgyzCode ? '' : local
  if (rest.length > 9) return value.trim()
  const groups = [rest.slice(0, 3), rest.slice(3, 6), rest.slice(6, 9)].filter(Boolean)
  return '+996 ' + groups.join(' ')
}

// Форма заявки: имя, телефон +996 и 9 цифр, согласие
export function validateApply(data) {
  const errors = {}
  if (!hasName(data.name)) errors.name = 'Напиши имя — минимум 2 буквы.'
  if (!/^\+996[\d\s()-]+$/.test(data.phone) || data.phone.replace(/\D/g, '').length !== 12) errors.phone = 'Введи номер полностью: +996 и 9 цифр.'
  if (!data.agree) errors.agree = 'Нужно согласие на обработку данных.'
  return errors
}

const hasName = (value) => (value.match(/\p{L}/gu)?.length ?? 0) >= 2
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s()-]{9,18}$/

// Форма вопроса: имя, email или телефон, вопрос
export function validateQuestion({ name, contact, question }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Напиши, как к тебе обращаться.'
  else if (!hasName(name)) errors.name = 'Имя слишком короткое — минимум 2 буквы.'

  const value = contact.trim()
  const isEmail = value.includes('@')
  if (!value) errors.contact = 'Укажи email или телефон, чтобы мы могли ответить.'
  else if (isEmail && !EMAIL_RE.test(value)) errors.contact = 'Проверь email: пример — name@gmail.com.'
  else if (!isEmail && (!PHONE_RE.test(value) || !/^\d{9,15}$/.test(value.replace(/\D/g, ''))))
    errors.contact = 'Проверь телефон: пример — +996 700 123 456.'

  if (!question.trim()) errors.question = 'Напиши свой вопрос.'
  else if (question.trim().length < 10) errors.question = 'Вопрос слишком короткий — хотя бы 10 символов.'
  return errors
}

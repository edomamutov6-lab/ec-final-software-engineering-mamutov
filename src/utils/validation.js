// Проверка полей форм. Возвращает объект { поле: 'текст ошибки' }; пустой объект — ошибок нет.

// Маска телефона: +996 XXX XXX XXX
export function formatPhone(value) {
  let digits = value.replace(/\D/g, '')
  if (digits.startsWith('0')) digits = '996' + digits.slice(1)
  if (!digits.startsWith('996')) digits = '996' + digits
  digits = digits.slice(0, 12)
  const rest = digits.slice(3)
  const groups = [rest.slice(0, 3), rest.slice(3, 6), rest.slice(6, 9)].filter(Boolean)
  return '+996 ' + groups.join(' ')
}

// Форма заявки: имя, телефон +996 и 9 цифр, согласие
export function validateApply(data) {
  const errors = {}
  if (data.name.trim().length < 2) errors.name = 'Напиши имя — минимум 2 буквы.'
  if (data.phone.replace(/\D/g, '').length !== 12) errors.phone = 'Введи номер полностью: +996 и 9 цифр.'
  if (!data.agree) errors.agree = 'Нужно согласие на обработку данных.'
  return errors
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s()-]{9,18}$/

// Форма вопроса: имя, email или телефон, вопрос
export function validateQuestion({ name, contact, question }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Напиши, как к тебе обращаться.'
  else if (name.trim().length < 2) errors.name = 'Имя слишком короткое — минимум 2 буквы.'

  const value = contact.trim()
  const isEmail = value.includes('@')
  if (!value) errors.contact = 'Укажи email или телефон, чтобы мы могли ответить.'
  else if (isEmail && !EMAIL_RE.test(value)) errors.contact = 'Проверь email: пример — name@gmail.com.'
  else if (!isEmail && (!PHONE_RE.test(value) || value.replace(/\D/g, '').length < 9))
    errors.contact = 'Проверь телефон: пример — +996 700 123 456.'

  if (!question.trim()) errors.question = 'Напиши свой вопрос.'
  else if (question.trim().length < 10) errors.question = 'Вопрос слишком короткий — хотя бы 10 символов.'
  return errors
}

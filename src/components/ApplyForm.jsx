import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { college } from '../data/site.js'
import { majors } from '../data/admission.js'
import { formatPhone, validateApply } from '../utils/validation.js'
import { emptyDraft, grades, readDraft, saveDraft } from '../utils/applyDraft.js'

// Форма заявки. Черновик хранится в localStorage, чтобы не потерять введённое.
// После проверки — экран «Спасибо» с кнопками отправки в WhatsApp и на email.
function ApplyForm({ estimate, onRemoveEstimate }) {
  const [data, setData] = useState(readDraft)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const refs = { name: useRef(null), phone: useRef(null), agree: useRef(null) }
  const successRef = useRef(null)
  const restoreFocus = useRef(false)

  // Сохраняем черновик (без галочки согласия)
  useEffect(() => {
    saveDraft(data)
  }, [data])

  useEffect(() => {
    if (sent) successRef.current?.focus()
    else if (restoreFocus.current) {
      restoreFocus.current = false
      document.getElementById('f-name')?.focus()
    }
  }, [sent])

  const update = (field, value) => {
    const next = { ...data, [field]: value }
    setData(next)
    // Если поле уже было с ошибкой — перепроверяем на лету
    if (errors[field]) setErrors(validateApply(next))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validateApply(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      refs[first].current?.focus()
      return
    }
    setSent(true)
  }

  const text = [
    'Заявка с сайта Software Engineering',
    `Имя: ${data.name.trim()}`,
    `Телефон: ${data.phone.trim()}`,
    `Класс: ${data.grade}`,
    `Направление: ${data.major}`,
    estimate,
    data.message.trim() ? `Вопрос: ${data.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const edit = () => {
    restoreFocus.current = true
    setSent(false)
  }

  const again = () => {
    setData(emptyDraft)
    setErrors({})
    edit()
  }

  if (sent) {
    return (
      <div className="success" tabIndex={-1} ref={successRef}>
        <div className="success__icon"><Icon name="check" /></div>
        <h3>Спасибо, заявка готова!</h3>
        <p>Отправь её нам удобным способом — приёмная комиссия ответит в ближайшее время.</p>
        <div className="success__actions">
          <a
            className="btn btn--primary btn--block"
            href={`https://wa.me/${college.whatsapp}?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="chat" /> Отправить в WhatsApp
          </a>
          <a
            className="btn btn--secondary btn--block"
            href={`mailto:${college.email}?subject=${encodeURIComponent('Заявка: ' + data.major)}&body=${encodeURIComponent(text)}`}
          >
            <Icon name="mail" /> Отправить на email
          </a>
        </div>
        <button className="link-btn" type="button" onClick={edit}>
          Редактировать заявку
        </button>
        <button className="link-btn" type="button" onClick={again}>
          Заполнить заново
        </button>
      </div>
    )
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <div className={`field${errors.name ? ' is-invalid' : ''}`}>
        <label htmlFor="f-name">Имя и фамилия</label>
        <input
          ref={refs.name}
          id="f-name"
          type="text"
          autoComplete="name"
          placeholder="Например, Айбек Асанов…"
          value={data.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="e-name"
          onChange={(e) => update('name', e.target.value)}
        />
        <p className="field__err" id="e-name" aria-live="polite">{errors.name}</p>
      </div>

      <div className={`field${errors.phone ? ' is-invalid' : ''}`}>
        <label htmlFor="f-phone">Телефон</label>
        <input
          ref={refs.phone}
          id="f-phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+996 700 123 456"
          value={data.phone}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby="e-phone"
          onFocus={() => !data.phone && update('phone', '+996 ')}
          onBlur={() => data.phone.trim() === '+996' && update('phone', '')}
          onChange={(e) => update('phone', formatPhone(e.target.value))}
        />
        <p className="field__err" id="e-phone" aria-live="polite">{errors.phone}</p>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="f-grade">Класс</label>
          <select id="f-grade" value={data.grade} onChange={(e) => update('grade', e.target.value)}>
            {grades.map((grade) => <option key={grade}>{grade}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-major">Направление</label>
          <select id="f-major" value={data.major} onChange={(e) => update('major', e.target.value)}>
            {majors.map((major) => (
              <option key={major}>{major}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-msg">
          Вопрос <span className="opt">(необязательно)</span>
        </label>
        <textarea
          id="f-msg"
          rows="3"
          placeholder="Например, какие скидки мне подойдут…"
          value={data.message}
          onChange={(e) => update('message', e.target.value)}
        ></textarea>
      </div>

      {estimate && (
        <div className="form-estimate">
          <p>{estimate}</p>
          <button className="link-btn" type="button" onClick={onRemoveEstimate}>Убрать расчёт</button>
        </div>
      )}

      <div className={`field field--check${errors.agree ? ' is-invalid' : ''}`}>
        <label className="check">
          <input
            ref={refs.agree}
            type="checkbox"
            checked={data.agree}
            aria-invalid={Boolean(errors.agree)}
            aria-describedby="e-agree"
            onChange={(e) => update('agree', e.target.checked)}
          />
          <span>Согласен(на) на обработку персональных данных</span>
        </label>
        <p className="field__err" id="e-agree" aria-live="polite">{errors.agree}</p>
      </div>

      <button className="btn btn--primary btn--lg btn--block" type="submit">
        Подготовить заявку <Icon name="arrow" />
      </button>
    </form>
  )
}

export default ApplyForm

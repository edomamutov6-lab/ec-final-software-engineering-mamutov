import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { college } from '../data/site.js'
import { validateQuestion } from '../utils/validation.js'

// Форма вопроса на странице «Контакты». Ответ приходит через письмо, которое открывает пользователь.
function ContactForm() {
  const [values, setValues] = useState({ name: '', contact: '', question: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const successRef = useRef(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    if (done) successRef.current?.focus()
    else if (restoreFocus.current) {
      restoreFocus.current = false
      document.getElementById('q-name')?.focus()
    }
  }, [done])

  const edit = () => {
    restoreFocus.current = true
    setDone(false)
  }

  const change = (field) => (e) => {
    const next = { ...values, [field]: e.target.value }
    setValues(next)
    if (errors[field]) setErrors(validateQuestion(next))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validateQuestion(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`q-${first}`)?.focus()
      return
    }
    setDone(true)
  }

  if (done) {
    const body = `Имя: ${values.name}\nКонтакт: ${values.contact}\n\n${values.question}`
    return (
      <div className="success" ref={successRef} tabIndex={-1}>
        <div className="success__icon"><Icon name="check" /></div>
        <h3>Вопрос готов к отправке</h3>
        <p>Нажми кнопку — откроется почта с уже заполненным письмом.</p>
        <div className="success__actions">
          <a
            className="btn btn--primary btn--block"
            href={`mailto:${college.email}?subject=${encodeURIComponent('Вопрос с сайта')}&body=${encodeURIComponent(body)}`}
          >
            <Icon name="mail" /> Отправить письмо
          </a>
        </div>
        <button className="link-btn" type="button" onClick={edit}>
          Редактировать вопрос
        </button>
        <button
          className="link-btn"
          type="button"
          onClick={() => {
            setValues({ name: '', contact: '', question: '' })
            edit()
          }}
        >
          Задать другой вопрос
        </button>
      </div>
    )
  }

  const field = (id, label, input) => (
    <div className={`field${errors[id] ? ' is-invalid' : ''}`}>
      <label htmlFor={`q-${id}`}>{label}</label>
      {input}
      <p className="field__err" id={`qe-${id}`} aria-live="polite">{errors[id]}</p>
    </div>
  )

  return (
    <form className="form" noValidate onSubmit={submit}>
      {field(
        'name',
        'Имя',
        <input id="q-name" type="text" autoComplete="name" value={values.name} onChange={change('name')}
          aria-invalid={Boolean(errors.name)} aria-describedby="qe-name" placeholder="Например, Айпери" />,
      )}
      {field(
        'contact',
        'Email или телефон',
        <input id="q-contact" type="text" autoComplete="email" value={values.contact} onChange={change('contact')}
          aria-invalid={Boolean(errors.contact)} aria-describedby="qe-contact" placeholder="name@gmail.com или +996…" />,
      )}
      {field(
        'question',
        'Вопрос',
        <textarea id="q-question" rows="4" value={values.question} onChange={change('question')}
          aria-invalid={Boolean(errors.question)} aria-describedby="qe-question" placeholder="Что хочешь узнать?" />,
      )}
      <button className="btn btn--primary btn--block" type="submit">
        Подготовить вопрос <Icon name="arrow" />
      </button>
    </form>
  )
}

export default ContactForm

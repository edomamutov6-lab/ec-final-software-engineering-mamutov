import { useState } from 'react'
import { BASE_PRICE, discounts, extras } from '../data/admission.js'
import { calcTotal, formatUsd } from '../utils/price.js'

// Калькулятор стоимости 1 курса в виде чека. onApply передаёт расчёт в форму заявки.
function PriceCalc({ onApply }) {
  const [selected, setSelected] = useState([])
  const { total, saved } = calcTotal(selected)

  const toggle = (id) =>
    setSelected((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))

  const option = (item) => (
    <label key={item.id} className="receipt__row receipt__opt">
      <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} />
      <span className="receipt__box" aria-hidden="true"></span>
      <span>{item.name}</span>
      <b>{item.label}</b>
    </label>
  )

  const summary = () => {
    const picked = [...discounts, ...extras].filter((item) => selected.includes(item.id))
    const options = picked.map((item) => `${item.name} (${item.usd > 0 ? '' : '−'}${item.label})`)
    const details = options.length ? ` (${options.join(', ')})` : ''
    return `Расчёт на сайте: ≈ ${formatUsd(total)} в год${details}.`
  }

  return (
    <div className="printer">
      <div className="printer__out">
        <form className="receipt" aria-labelledby="rc-title" onSubmit={(e) => e.preventDefault()}>
          <p className="receipt__brand">EC College</p>
          <p className="receipt__sub">Light Academy · Программная инженерия</p>
          <h3 id="rc-title" className="receipt__title">Чек за 1 курс</h3>
          <p className="receipt__row receipt__row--base">
            <span>Обучение, 1 год</span>
            <b>{formatUsd(BASE_PRICE)}</b>
          </p>
          <p className="receipt__note">вкл. ноутбук колледжа · обучение на EN + RU</p>

          <fieldset className="receipt__group receipt__group--disc">
            <legend className="receipt__cap">Скидки — отметь свои</legend>
            <p className="receipt__row receipt__row--muted">
              <span>Грант по результатам тестирования и конкурсов</span>
              <b>до 100%</b>
            </p>
            {discounts.map(option)}
            <p className="receipt__row receipt__row--muted">
              <span>Индивидуальные скидки</span>
              <b>по запросу</b>
            </p>
          </fieldset>

          <fieldset className="receipt__group">
            <legend className="receipt__cap">По желанию</legend>
            {extras.map(option)}
          </fieldset>

          <p className="receipt__total">
            <span>Итого ≈</span>
            <b aria-live="polite">{formatUsd(total)}</b>
          </p>
          {saved > 0 && (
            <p className="receipt__save">
              <s>{formatUsd(BASE_PRICE)}</s> → экономия {formatUsd(saved)}
            </p>
          )}
          <p className="receipt__foot">Ориентировочный расчёт за год. Как совмещаются скидки — подскажет приёмная комиссия.</p>
        </form>
      </div>
      <div className="calc-example">
        <p className="calc-example__cap">Пример</p>
        <p className="calc-example__line">
          $5 000 − 10% ранняя регистрация − 5% оплата за год = <b>$4 275</b> за 1 курс
        </p>
      </div>
      <a
        className="btn btn--primary printer__btn"
        href="#apply"
        onClick={() => onApply?.(summary())}
      >
        Зафиксировать цену
      </a>
    </div>
  )
}

export default PriceCalc

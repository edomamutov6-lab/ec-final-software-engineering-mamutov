import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import SectionHead from '../components/SectionHead.jsx'
import PriceCalc from '../components/PriceCalc.jsx'
import ApplyForm from '../components/ApplyForm.jsx'
import Accordion from '../components/Accordion.jsx'
import Icon from '../components/Icon.jsx'
import { plans, steps } from '../data/admission.js'
import { faq } from '../data/faq.js'

// Поступление: стоимость, калькулятор скидок, 4 шага и форма заявки
function Admission() {
  // Расчёт из калькулятора передаётся в форму через общий state
  const [calcNote, setCalcNote] = useState('')

  return (
    <>
      <PageHeader
        eyebrow="Поступление"
        title="Стоимость и поступление"
        lead="Цена за год без скидок. Её можно снизить — до 100% по результатам тестирования."
      />

      <section className="section section--tight" id="price">
        <div className="container">
          <div className="price">
            <div className="price__plans">
              {plans.map((plan) => (
                <div className="plan" key={plan.id}>
                  <p className="plan__label">{plan.label}</p>
                  <p className="plan__value">
                    {plan.value}
                    <span>/год</span>
                  </p>
                  <ul>
                    {plan.perks.map((perk) => (
                      <li key={perk}>
                        <Icon name="check" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <PriceCalc onApply={setCalcNote} />
          </div>
        </div>
      </section>

      <section className="section section--soft" id="steps">
        <div className="container">
          <SectionHead eyebrow="Как поступить" title="4 шага" />
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.id} className="steps__item">
                <span className="steps__num">0{step.id}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark" id="apply" tabIndex={-1}>
        <div className="container apply">
          <div className="apply__text">
            <p className="eyebrow eyebrow--dark">Заявка</p>
            <h2>Начни путь в IT уже сейчас</h2>
            <p>Оставь контакты — приёмная комиссия свяжется с тобой, расскажет о скидках и пригласит в колледж.</p>
            <ul className="apply__list">
              <li><Icon name="check" />Бесплатная консультация</li>
              <li><Icon name="check" />10% скидка за раннюю регистрацию</li>
              <li><Icon name="check" />Ответим в WhatsApp или по телефону</li>
            </ul>
          </div>
          <div className="form-card">
            <ApplyForm estimate={calcNote} onRemoveEstimate={() => setCalcNote('')} />
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container split">
          <SectionHead eyebrow="FAQ" title="Частые вопросы о поступлении" />
          <Accordion items={faq} />
        </div>
      </section>
    </>
  )
}

export default Admission

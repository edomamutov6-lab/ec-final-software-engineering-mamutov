import { useState } from 'react'
import Icon from './Icon.jsx'

// FAQ-аккордеон: вопрос раскрывается по клику. Открыт только один вопрос за раз.
function Accordion({ items }) {
  const [openId, setOpenId] = useState(null)

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = item.id === openId
        return (
          <div key={item.id} className={`accordion__item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                type="button"
                className="accordion__btn"
                aria-expanded={isOpen}
                aria-controls={`faq-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                {item.q}
                <Icon name="plus" />
              </button>
            </h3>
            <div className="accordion__panel" id={`faq-${item.id}`} hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Accordion

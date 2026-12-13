import { useId, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { roadmap } from '../data/curriculum.js'

// Интерактивная дорожная карта: клик по курсу (1, 2, 3) показывает, что известно про этот год.
function Roadmap() {
  const [selected, setSelected] = useState(0)
  const id = useId()
  const tabs = useRef([])
  const current = roadmap[selected]
  const last = roadmap.length - 1

  function onTabKey(event, index) {
    const destinations = {
      Home: 0,
      End: last,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
    }
    const next = destinations[event.key]
    if (typeof next !== 'number') return

    event.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="roadmap">
      <div className="roadmap__track" role="tablist" aria-label="Курсы">
        {roadmap.map((item, index) => (
          <button
            key={item.year}
            type="button"
            role="tab"
            id={`${id}-tab-${item.year}`}
            ref={(element) => { tabs.current[index] = element }}
            tabIndex={index === selected ? 0 : -1}
            aria-selected={index === selected}
            aria-controls={`${id}-panel`}
            className={`roadmap__step${index === selected ? ' is-active' : ''}${index < selected ? ' is-done' : ''}`}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => onTabKey(event, index)}
          >
            <span className="roadmap__dot">{item.year}</span>
            <span className="roadmap__label">{item.year} курс</span>
          </button>
        ))}
        <span className="roadmap__finish" aria-hidden="true">
          <Icon name="trophy" /> Выпуск
        </span>
      </div>

      <div className="roadmap__panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${current.year}`} tabIndex={0}>
        <h3>{current.title}</h3>
        <p className="roadmap__lead">{current.lead}</p>
        {current.items.length > 0 ? (
          <ul className="roadmap__list">
            {current.items.map((subject) => (
              <li key={subject}>
                <Icon name="check" />
                {subject}
              </li>
            ))}
          </ul>
        ) : (
          <p className="roadmap__note">{current.note} Спроси приёмную комиссию — расскажут подробно.</p>
        )}
      </div>
    </div>
  )
}

export default Roadmap

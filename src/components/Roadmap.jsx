import { useState } from 'react'
import Icon from './Icon.jsx'
import { roadmap } from '../data/curriculum.js'

// Интерактивная дорожная карта: клик по курсу (1, 2, 3) показывает, что известно про этот год.
function Roadmap() {
  const [year, setYear] = useState(1)
  const current = roadmap.find((item) => item.year === year)

  return (
    <div className="roadmap">
      <div className="roadmap__track" role="tablist" aria-label="Курсы">
        {roadmap.map((item) => (
          <button
            key={item.year}
            type="button"
            role="tab"
            id={`tab-${item.year}`}
            aria-selected={item.year === year}
            aria-controls="roadmap-panel"
            className={`roadmap__step${item.year === year ? ' is-active' : ''}${item.year < year ? ' is-done' : ''}`}
            onClick={() => setYear(item.year)}
          >
            <span className="roadmap__dot">{item.year}</span>
            <span className="roadmap__label">{item.year} курс</span>
          </button>
        ))}
        <span className="roadmap__finish" aria-hidden="true">
          <Icon name="trophy" /> Выпуск
        </span>
      </div>

      <div className="roadmap__panel" role="tabpanel" id="roadmap-panel" aria-labelledby={`tab-${year}`}>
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

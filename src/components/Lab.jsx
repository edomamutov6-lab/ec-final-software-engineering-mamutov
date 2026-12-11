import { useEffect, useRef, useState } from 'react'
import SubjectCard from './SubjectCard.jsx'
import SectionHead from './SectionHead.jsx'
import { subjects } from '../data/curriculum.js'

// «Чему ты научишься»: ноутбук в центре, профильные предметы вокруг.
// Предметы НЕ относятся к 1 курсу (там программа 10–11 класса) — см. src/data/curriculum.js.
// Наводишь на предмет — в терминале ноутбука меняется команда (open frontend, open java…).
function Lab({ headingLevel = 'h2' }) {
  const [command, setCommand] = useState('specialization')
  const [currentId, setCurrentId] = useState(null)
  const [opened, setOpened] = useState(false)
  const labRef = useRef(null)

  // Крышка ноутбука открывается, когда блок появляется на экране
  useEffect(() => {
    const el = labRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setOpened(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpened(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const activate = (subject) => {
    setCommand(subject.cmd)
    setCurrentId(subject.id)
  }
  const reset = () => {
    setCommand('specialization')
    setCurrentId(null)
  }

  return (
    <div ref={labRef} className={`lab lab--js${opened ? ' is-open' : ''}`}>
      <div className="lab__head">
        {headingLevel === 'h2' ? (
          <SectionHead
            eyebrow="Профильные предметы"
            title="Чему ты научишься"
            lead="Специальные предметы направления начинаются со 2 курса. Наведи на предмет — ноутбук его откроет."
          />
        ) : null}
      </div>

      <div className="laptop" aria-hidden="true">
        <div className="laptop__body">
          <div className="laptop__base">
            <div className="laptop__keys"></div>
            <div className="laptop__pad"></div>
          </div>
          <div className="laptop__front"></div>
          <div className="laptop__lid">
            <div className="laptop__back">
              <span className="laptop__logo">EC</span>
            </div>
            <div className="laptop__screen">
              <div className="screen__bar">
                <i></i><i></i><i></i><span>student@ec:~</span>
              </div>
              <div className="screen__code">
                <p><b>$</b> cd software-engineering</p>
                <p>
                  <b>$</b> open <span className="screen__cmd">{command}</span>
                  <span className="screen__caret"></span>
                </p>
                <p className="screen__dim">// профильные предметы · со 2 курса</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ol className="lab__subjects">
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            isIn={opened}
            isCurrent={subject.id === currentId}
            onActivate={() => activate(subject)}
            onLeave={reset}
          />
        ))}
      </ol>

      <span className="lab__word" aria-hidden="true">CODE</span>
    </div>
  )
}

export default Lab

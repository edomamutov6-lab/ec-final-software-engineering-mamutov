import { useEffect, useState } from 'react'

// Мини-терминал с анимацией печати кода (бонус из задания).
// Строки печатаются по буквам; useEffect запускает таймер и убирает его при уходе со страницы.
const LINES = [
  { prompt: '$', text: 'cd software-engineering' },
  { prompt: '$', text: 'cat program.txt' },
  { prompt: '', text: '1 курс: основы · 2 курс: профильные предметы · 3 курс: выпуск' },
  { prompt: '$', text: 'node hello.js' },
  { prompt: '', text: 'Привет! Добро пожаловать в EC College' },
]

function Terminal() {
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLine(LINES.length)
      return
    }
    if (line >= LINES.length) {
      // Пауза и всё сначала
      const restart = setTimeout(() => {
        setLine(0)
        setChars(0)
      }, 4000)
      return () => clearTimeout(restart)
    }
    const current = LINES[line]
    const isOutput = !current.prompt
    const timer = setTimeout(
      () => {
        if (isOutput || chars >= current.text.length) {
          setLine(line + 1)
          setChars(0)
        } else {
          setChars(chars + 1)
        }
      },
      isOutput ? 500 : chars >= current.text.length ? 350 : 55,
    )
    return () => clearTimeout(timer)
  }, [line, chars])

  return (
    <div className="term" role="img" aria-label="Терминал: студент открывает программу обучения">
      <div className="term__bar" aria-hidden="true">
        <i></i><i></i><i></i>
        <span>student@ec:~</span>
      </div>
      <div className="term__body" aria-hidden="true">
        {LINES.map((item, i) => {
          if (i > line) return null
          const text = i < line ? item.text : item.prompt ? item.text.slice(0, chars) : ''
          if (i === line && !item.prompt) return null
          return (
            <p key={i} className={item.prompt ? '' : 'term__out'}>
              {item.prompt && <b>{item.prompt} </b>}
              {text}
              {i === line && <span className="screen__caret"></span>}
            </p>
          )
        })}
        {line >= LINES.length && (
          <p>
            <b>$ </b>
            <span className="screen__caret"></span>
          </p>
        )}
      </div>
    </div>
  )
}

export default Terminal

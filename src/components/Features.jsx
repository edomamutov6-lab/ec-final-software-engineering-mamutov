import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'

// «Почему у нас удобно»: 6 карточек с живыми мини-иллюстрациями (тёмная секция).
// Анимации внутри крутятся, только пока секция видна на экране.

const PHRASES = ['Hello, world', 'Привет, мир']

// Печатает «Hello, world» ↔ «Привет, мир» по буквам
function TypingLine({ live }) {
  const [phrase, setPhrase] = useState(0)
  const [length, setLength] = useState(PHRASES[0].length)
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    if (!live || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const text = PHRASES[phrase]
    let wait = erasing ? 45 : 95
    if (!erasing && length >= text.length) wait = 2200
    const timer = setTimeout(() => {
      if (erasing) {
        if (length <= 1) {
          setErasing(false)
          setLength(0)
          setPhrase((p) => (p + 1) % PHRASES.length)
        } else {
          setLength(length - 1)
        }
      } else if (length >= text.length) {
        setErasing(true)
      } else {
        setLength(length + 1)
      }
    }, wait)
    return () => clearTimeout(timer)
  }, [live, phrase, length, erasing])

  return (
    <>
      <div className="mtype">
        <span className="mtype__p">&gt;</span> <span>{PHRASES[phrase].slice(0, length)}</span>
        <i className="mtype__caret"></i>
      </div>
      <div className="mtype__flags">
        <b className={phrase === 0 ? 'is-on' : ''}>EN</b>
        <b className={phrase === 1 ? 'is-on' : ''}>RU</b>
      </div>
    </>
  )
}

function Features() {
  const sectionRef = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!('IntersectionObserver' in window)) {
      setLive(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className={`section section--dark${live ? ' is-live' : ''}`} data-live id="why">
      <div className="container">
        <SectionHead dark eyebrow="Почему EC" title="Учиться здесь — удобно" />
        <div className="features bento">
          <div className={`feature bento__lap${live ? ' is-visible' : ''}`}>
            <div className="feature__art" aria-hidden="true">
              <div className="mlap">
                <div className="mlap__lid">
                  <div className="mlap__screen">
                    <span className="mlap__ln" style={{ '--w': '62%', '--d': '0s' }}></span>
                    <span className="mlap__ln mlap__ln--y" style={{ '--w': '38%', '--d': '.5s' }}></span>
                    <span className="mlap__ln" style={{ '--w': '74%', '--d': '1s' }}></span>
                    <span className="mlap__ln mlap__ln--g" style={{ '--w': '46%', '--d': '1.5s' }}></span>
                    <span className="mlap__ln" style={{ '--w': '55%', '--d': '2s' }}></span>
                  </div>
                </div>
                <div className="mlap__base"></div>
              </div>
            </div>
            <h3>Свой ноутбук</h3>
            <p>Колледж выдаёт ноутбук при поступлении — учишься и кодишь на нём.</p>
          </div>

          <div className="feature bento__door">
            <div className="feature__art" aria-hidden="true">
              <div className="mdoor">
                <div className="mdoor__light"></div>
                <div className="mdoor__panel"><i></i></div>
              </div>
              <code className="mdoor__tag">exams = 0</code>
            </div>
            <h3>Без экзаменов</h3>
            <p>Поступление после 9 или 11 класса без вступительных экзаменов.</p>
          </div>

          <div className="feature bento__lang">
            <div className="feature__art" aria-hidden="true">
              <TypingLine live={live} />
            </div>
            <h3>English + русский</h3>
            <p>Обучение на английском и русском — язык IT-индустрии с первого дня.</p>
          </div>

          <div className="feature bento__year">
            <div className="feature__art" aria-hidden="true">
              <div className="mtrack">
                <div className="mtrack__bar"><i></i></div>
                <ol className="mtrack__nodes">
                  {['1 курс', '2 курс', '3 курс', 'Выпуск'].map((label, n) => (
                    <li key={label} style={{ '--n': n }}>
                      {label}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <h3>3 года</h3>
            <p>Быстрый старт в профессии: три года до выпуска.</p>
          </div>

          <div className="feature bento__cur">
            <div className="feature__art" aria-hidden="true">
              <div className="mchat">
                <span className="mchat__ava"><Icon name="user" /></span>
                <div className="mchat__msgs">
                  <span className="mchat__b mchat__b--l" style={{ '--d': '0s' }}>
                    <i style={{ '--w': '70%' }}></i>
                    <i style={{ '--w': '45%' }}></i>
                  </span>
                  <span className="mchat__b mchat__b--r" style={{ '--d': '1.2s' }}>
                    <i style={{ '--w': '60%' }}></i>
                  </span>
                  <span className="mchat__b mchat__b--l mchat__b--dots" style={{ '--d': '2.4s' }}>
                    <u></u><u></u><u></u>
                  </span>
                </div>
                <span className="mchat__ava mchat__ava--me"><Icon name="user" /></span>
              </div>
            </div>
            <h3>Кураторы</h3>
            <p>Еженедельный Advisory hour и College Counseling — тебе помогают с учёбой и планами.</p>
          </div>

          <div className="feature bento__hack">
            <div className="feature__art" aria-hidden="true">
              <div className="mcup">
                <Icon name="trophy" className="mcup__ic" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                  <i key={a} style={{ '--a': `${a}deg` }}></i>
                ))}
              </div>
              <ul className="mcup__tags">
                <li>конкурсы</li>
                <li>питчинги</li>
                <li>инкубаторы</li>
              </ul>
            </div>
            <h3>Хакатоны и стартапы</h3>
            <p>Студенты участвуют в конкурсах, питчингах и инкубаторах.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features

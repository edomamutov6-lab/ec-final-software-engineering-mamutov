import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { heroFacts } from '../data/site.js'
import { animateStudentWalk } from '../utils/studentWalk.js'
import { INTRO_DONE } from './IntroLoader.jsx'
import campus from '../assets/hero-campus.webp'
import cloud from '../assets/hero-cloud.webp'
import flight from '../assets/hero-flight.webp'
import studentImg from '../assets/hero-student-color.webp'

// Первый экран главной: название направления, кнопки, сцена кампуса со студентом, факты.
function Hero() {
  const sceneRef = useRef(null)

  // Студент «заходит» в кадр при каждом открытии главной; при reduced motion — сразу стоит на месте.
  // При первой загрузке сайта сначала идёт заставка E|C — ждём её окончания (событие INTRO_DONE).
  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('hero-entered', 'hero-settled')
      return
    }
    let stop = () => {}
    const start = () => {
      root.classList.remove('hero-settled')
      root.classList.add('hero-entered')
      stop = animateStudentWalk(sceneRef.current, () => root.classList.add('hero-settled'))
    }
    if (root.classList.contains('intro-pending')) window.addEventListener(INTRO_DONE, start, { once: true })
    else start()

    return () => {
      window.removeEventListener(INTRO_DONE, start)
      stop()
      // Уходим со страницы — студент остаётся видимым, если вернёмся до старта новой анимации
      root.classList.add('hero-settled')
    }
  }, [])

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        {/* Название и кнопки. На телефоне — над сценой, на десктопе — полосой под сценой */}
        <div className="hero__copy">
          <div className="hero__intro">
            <h1 id="hero-title">Программная инженерия</h1>
            <p>EC College · Инженерный колледж Light Academy · Бишкек</p>
          </div>
          <div className="hero__actions">
            <Link className="btn btn--primary hero__apply" to="/admission#apply">
              Поступить <Icon name="arrow" />
            </Link>
            <Link className="btn btn--secondary hero__program" to="/curriculum">
              Смотреть программу <Icon name="arrow" />
            </Link>
          </div>
        </div>
        {/* Сцена во всю ширину экрана (на десктопе), пропорция 16:9 */}
        <div className="hero__frame">
          <div className="hero__scene" ref={sceneRef}>
            <img className="hero__art" src={campus} alt="Студент колледжа на фоне кампуса" fetchPriority="high" />
            <div className="hero__sky" aria-hidden="true">
              <img className="hero__cloud hero__cloud--near" src={cloud} alt="" />
              <img className="hero__cloud hero__cloud--far" src={cloud} alt="" />
              <div className="hero__flight">
                <img className="hero__aircraft" src={flight} alt="" />
                <img className="hero__banner" src={flight} alt="" />
              </div>
            </div>
            <span className="hero__word" aria-hidden="true">
              SOFTWARE
            </span>
            <div className="hero__student" aria-hidden="true">
              <img className="hero__student-body" src={studentImg} alt="" width="661" height="1120" />
              <img className="hero__student-arm" src={studentImg} alt="" width="661" height="1120" />
              <img className="hero__student-leg hero__student-leg--back" src={studentImg} alt="" width="661" height="1120" />
              <img className="hero__student-leg hero__student-leg--front" src={studentImg} alt="" width="661" height="1120" />
            </div>
          </div>
        </div>
        <ul className="hero__facts">
          {heroFacts.map((fact) => (
            <li key={fact.text}>
              <Icon name={fact.icon} />
              {fact.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Hero

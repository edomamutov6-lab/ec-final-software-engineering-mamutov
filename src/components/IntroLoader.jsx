import { useEffect, useRef, useState } from 'react'

// Заставка при открытии сайта (перенесена из старой версии):
// эмблема E|C в круге, название и полоса загрузки → эмблема перелетает в шапку → студент начинает идти.
// Показывается только при первой загрузке главной (класс intro-pending ставит скрипт в index.html).
// Когда заставка уходит, отправляем событие INTRO_DONE — его ждёт Hero, чтобы запустить анимацию студента.

export const INTRO_DONE = 'ec:intro-done'
const MIN_TIME = 900 // столько держится заставка минимум — коротко, чтобы не задерживать пользователя
const MAX_TIME = 2500 // если картинки грузятся долго — всё равно уходим

function flyLogoIntoHeader(source) {
  const root = document.documentElement
  const target = document.querySelector('.header .brand__logo')
  const land = () => {
    root.classList.remove('intro-flying')
    root.classList.add('intro-landed')
    // Класс нужен только на время появления шапки, иначе анимация повторится при открытии меню
    setTimeout(() => root.classList.remove('intro-landed'), 800)
  }
  if (!source || !target || typeof source.animate !== 'function') return land()

  const from = source.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  if (!from.width || !to.width) return land()

  // Копия эмблемы летит по дуге из центра экрана в шапку и уменьшается
  const logo = source.cloneNode()
  logo.className = 'intro-logo-flight'
  Object.assign(logo.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` })
  document.body.append(logo)
  source.style.visibility = 'hidden'
  target.style.visibility = 'hidden'
  root.classList.add('intro-flying')

  const x = to.left - from.left
  const y = to.top - from.top
  const scale = to.width / from.width
  const path = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24
    const p = t * t * (3 - 2 * t) // плавный старт и остановка
    const arc = Math.sin(Math.PI * p)
    return { transform: `translate(${x * p}px, ${y * p - 24 * arc}px) scale(${1 + (scale - 1) * p})` }
  })
  const flight = logo.animate(path, { duration: 1000, fill: 'both' })
  flight.finished.finally(() => {
    target.style.visibility = ''
    logo.remove()
    land()
  })
}

function IntroLoader() {
  const [visible, setVisible] = useState(() => document.documentElement.classList.contains('intro-pending'))
  const [leaving, setLeaving] = useState(false)
  const loaderRef = useRef(null)
  const sealRef = useRef(null)

  useEffect(() => {
    if (!visible) return
    const started = performance.now()
    let ready = false
    let done = false
    let startTimer

    const finish = () => {
      if (done) return
      done = true
      clearTimeout(limitTimer)
      clearTimeout(startTimer)
      flyLogoIntoHeader(sealRef.current)
      window.dispatchEvent(new Event(INTRO_DONE))
      setLeaving(true)
    }
    const skip = () => ready && finish()

    // Ждём, пока раскодируются главные картинки первого экрана, чтобы сцена появилась целиком
    const layers = [...document.querySelectorAll('.hero__art, .hero__student-body, .hero__cloud--near, .hero__aircraft')]
    Promise.allSettled(layers.map((img) => img.decode())).then(() => {
      ready = true
      if (!done) startTimer = setTimeout(finish, Math.max(0, MIN_TIME - (performance.now() - started)))
    })
    const limitTimer = setTimeout(finish, MAX_TIME)
    document.addEventListener('pointerdown', skip, { passive: true })
    document.addEventListener('keydown', skip)

    return () => {
      // Очистка (в т. ч. двойной запуск эффекта в StrictMode): просто снимаем таймеры и слушатели
      done = true
      clearTimeout(limitTimer)
      clearTimeout(startTimer)
      document.removeEventListener('pointerdown', skip)
      document.removeEventListener('keydown', skip)
    }
  }, [visible])

  // Заставка растворилась — убираем её из DOM
  const hide = () => {
    document.documentElement.classList.remove('intro-pending')
    setVisible(false)
  }
  const onAnimationEnd = (event) => {
    if (event.target === loaderRef.current && leaving) hide()
  }

  // Запасной вариант: если animationend не пришёл (например, вкладка в фоне) — убираем через 1,5 с
  useEffect(() => {
    if (!leaving) return
    const fallback = setTimeout(hide, 1500)
    return () => clearTimeout(fallback)
  }, [leaving])

  if (!visible) return null

  return (
    <div ref={loaderRef} className={`intro-loader${leaving ? ' is-leaving' : ''}`} aria-hidden="true" onAnimationEnd={onAnimationEnd}>
      <div className="intro-loader__brand">
        <div className="intro-loader__seal">
          <img ref={sealRef} src="/ec-college-mark.svg" alt="" width="64" height="64" />
        </div>
        <strong>E|C College</strong>
        <span>Engineering · Bishkek</span>
        <div className="intro-loader__line"></div>
      </div>
    </div>
  )
}

export default IntroLoader

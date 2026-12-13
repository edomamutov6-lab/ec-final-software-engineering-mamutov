import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Icon, { IconSprite } from './Icon.jsx'
import IntroLoader from './IntroLoader.jsx'

// Общий каркас всех страниц: шапка, содержимое страницы (Outlet), подвал.
function Layout() {
  const { pathname, hash } = useLocation()

  const mainRef = useRef(null)
  const previousPath = useRef(pathname)
  const defaultTitle = useRef(document.title)

  useEffect(() => {
    const main = mainRef.current
    const changedPage = previousPath.current !== pathname
    previousPath.current = pathname

    const heading = main.querySelector('h1')?.textContent.replaceAll('\u00ad', '').trim()
    document.title = pathname !== '/' && heading ? `${heading} — EC College` : defaultTitle.current

    if (hash) {
      let fragment = hash.slice(1)
      try {
        fragment = decodeURIComponent(fragment)
      } catch {
        // Повреждённый escape может быть частью буквального ID.
      }
      const target = document.getElementById(fragment)
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView()
        return
      }
    }

    if (changedPage) main.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  function skipToContent(event) {
    event.preventDefault()
    mainRef.current.focus()
    mainRef.current.scrollIntoView()
  }

  // На странице поступления форма и так рядом — закреплённая кнопка не нужна
  const showMobileCta = pathname !== '/admission'

  return (
    <>
      <IconSprite />
      <IntroLoader />
      <a className="skip" href="#main" onClick={skipToContent}>
        Перейти к содержимому
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      {showMobileCta && (
        <Link className="btn btn--primary mobile-cta" to="/admission#apply">
          Поступить <Icon name="arrow" />
        </Link>
      )}
    </>
  )
}

export default Layout

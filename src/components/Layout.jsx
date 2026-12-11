import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Icon, { IconSprite } from './Icon.jsx'
import IntroLoader from './IntroLoader.jsx'

// Общий каркас всех страниц: шапка, содержимое страницы (Outlet), подвал.
function Layout() {
  const { pathname, hash } = useLocation()

  // При смене страницы — наверх; если в адресе есть #якорь — к нужному блоку
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  // На странице поступления форма и так рядом — закреплённая кнопка не нужна
  const showMobileCta = pathname !== '/admission'

  return (
    <>
      <IconSprite />
      <IntroLoader />
      <a className="skip" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main id="main">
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

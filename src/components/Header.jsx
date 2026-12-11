import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import { navLinks } from '../data/site.js'

// Шапка: логотип, меню, кнопка «Поступить». Ниже 1280px меню прячется за бургер.
function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // Тень у шапки, когда страница прокручена
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Esc закрывает меню
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <header className={`header${scrolled || menuOpen ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Brand onClick={close} />

        <nav className={`nav${menuOpen ? ' is-open' : ''}`} id="nav" aria-label="Основное меню">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={close}>
              {link.label}
            </NavLink>
          ))}
          <Link className="btn btn--primary nav__cta" to="/admission#apply" onClick={close}>
            Поступить
          </Link>
        </nav>

        <Link className="btn btn--primary header__cta" to="/admission#apply">
          Поступить <Icon name="arrow" />
        </Link>

        <button
          className="burger"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header

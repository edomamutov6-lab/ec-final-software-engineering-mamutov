import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import { navLinks } from '../data/site.js'

// Шапка: логотип, меню, кнопка «Поступить». Ниже 1280px меню прячется за бургер.
function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const burgerRef = useRef(null)
  // Тень у шапки, когда страница прокручена
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (headerRef.current?.contains(document.activeElement)) burgerRef.current?.focus()
      setMenuOpen(false)
    }
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1280px)')
    const onResize = (event) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header ref={headerRef} className={`header${scrolled || menuOpen ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Brand onClick={close} />

        <button
          className="burger"
          ref={burgerRef}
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
      </div>
    </header>
  )
}

export default Header

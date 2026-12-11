import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import { college, navLinks } from '../data/site.js'

const YEAR = new Date().getFullYear()

// Подвал: логотип, меню, контакты, год и авторы сайта
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cols">
          <Brand variant="footer" />
          <nav className="footer__nav" aria-label="Меню в подвале">
            <p className="footer__cap">Меню</p>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="footer__contacts">
            <p className="footer__cap">Контакты</p>
            <a href={college.phoneHref}>{college.phone}</a>
            <a href={`mailto:${college.email}`}>{college.email}</a>
            <a href={college.instagramHref} target="_blank" rel="noopener noreferrer">
              {college.instagram}
            </a>
            <Link to="/quiz">Тест: подходит ли тебе IT?</Link>
          </div>
        </div>
        <div className="footer__bottom">
          <p>
            © {YEAR} {college.name} — {college.caption}. Сайт сделал студент направления Mamutov Eldiyar.
          </p>
          <a href="#top" className="footer__top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }) }}>
            Наверх ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

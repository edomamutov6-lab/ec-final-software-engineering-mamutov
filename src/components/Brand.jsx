import { Link } from 'react-router-dom'
import { college } from '../data/site.js'

// Логотип E|C с подписью. Используется в шапке (ссылка на главную) и в подвале.
function Brand({ variant = 'header', onClick }) {
  const content = (
    <>
      <img className="brand__logo" src="/ec-college-mark.svg" alt="" aria-hidden="true" width="44" height="44" />
      <span className="brand__text">
        <b>{college.name}</b>
        <span>{college.caption}</span>
      </span>
    </>
  )

  if (variant === 'footer') {
    return <div className="brand brand--footer">{content}</div>
  }

  return (
    <Link className="brand" to="/" aria-label="EC College — на главную" onClick={onClick}>
      {content}
    </Link>
  )
}

export default Brand

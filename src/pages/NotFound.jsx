import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

// Страница 404 — если адреса нет или новость не найдена
function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="notfound">
          <p className="notfound__code" aria-hidden="true">404</p>
          <h1>Страница не найдена</h1>
          <p className="section__lead">Возможно, ссылка устарела или в адресе опечатка.</p>
          <div className="notfound__term" aria-hidden="true">
            <b>$</b> cd /страница<br />
            <span>bash: cd: /страница: No such file or directory</span>
          </div>
          <Link className="btn btn--primary" to="/">
            <Icon name="back" /> На главную
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound

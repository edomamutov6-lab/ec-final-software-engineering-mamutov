import { Link, useLocation, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { NewsCard } from '../components/Cards.jsx'
import NotFound from './NotFound.jsx'
import { news } from '../data/news.js'

// Динамическая страница одной новости: /news/:id
function NewsDetail() {
  const { id } = useParams()
  const { state } = useLocation()
  const listSearch = state?.newsListSearch
  const item = news.find((n) => n.id === id)

  if (!item) return <NotFound />

  const otherNews = news.filter((entry) => entry.id !== id)
  const others = [
    ...otherNews.filter((entry) => entry.category === item.category),
    ...otherNews.filter((entry) => entry.category !== item.category),
  ].slice(0, 3)

  return (
    <>
      <article className="section section--tight">
        <div className="container article">
          <Link className="article__back" to={{ pathname: '/news', search: listSearch }}>
            <Icon name="back" /> {listSearch ? 'К списку новостей' : 'Все новости'}
          </Link>
          <p className="ncard__meta">
            <span className="ncard__cat">{item.category}</span>
            <span>{item.tag}</span>
            {item.year && <span>{item.year}</span>}
          </p>
          <h1>{item.title}</h1>
          {item.photo ? (
            <img className="article__img" src={item.photo.src} alt={item.photo.alt} />
          ) : (
            <div className="article__ph" aria-hidden="true">
              <Icon name={item.icon} />
              {item.year && <b>{item.year}</b>}
            </div>
          )}
          <div className="article__body">
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="section section--soft">
        <div className="container">
          <h2 className="others__title">Другие новости</h2>
          <ul className="news-grid">
            {others.map((n) => (
              <NewsCard key={n.id} item={n} listSearch={listSearch} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default NewsDetail

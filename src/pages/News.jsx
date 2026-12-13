import { useLocation } from 'react-router-dom'
import useCategoryFilter from '../hooks/useCategoryFilter.js'
import PageHeader from '../components/PageHeader.jsx'
import FilterBar from '../components/FilterBar.jsx'
import { NewsCard } from '../components/Cards.jsx'
import { news, newsCategories } from '../data/news.js'

function News() {
  const { search } = useLocation()
  const [category, setCategory] = useCategoryFilter(newsCategories)
  const shown = category === newsCategories[0] ? news : news.filter((n) => n.category === category)

  return (
    <>
      <PageHeader
        eyebrow="Новости и события"
        title="Жизнь направления"
        lead="Победы студентов, стартапы и события колледжа."
      />
      <section className="section section--tight">
        <div className="container">
          <FilterBar options={newsCategories} value={category} onChange={setCategory} label="Категория новостей" />
          {shown.length ? (
            <ul className="news-grid">
              {shown.map((item) => (
                <NewsCard key={item.id} item={item} listSearch={search} />
              ))}
            </ul>
          ) : (
            <p className="empty">В этой категории пока нет новостей.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default News

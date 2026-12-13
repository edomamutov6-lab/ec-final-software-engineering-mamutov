import { useState } from 'react'
import useCategoryFilter from '../hooks/useCategoryFilter.js'
import PageHeader from '../components/PageHeader.jsx'
import FilterBar from '../components/FilterBar.jsx'
import CatalogSearch from '../components/CatalogSearch.jsx'
import { matchesCatalogQuery } from '../utils/catalogSearch.js'
import { TechCard } from '../components/Cards.jsx'
import { techCategories, technologies } from '../data/technologies.js'

function Technologies() {
  const [category, setCategory] = useCategoryFilter(techCategories)
  const [query, setQuery] = useState('')
  const matched = technologies.filter((tech) => matchesCatalogQuery(query, tech.name, tech.what, tech.why))
  const shown = category === techCategories[0] ? matched : matched.filter((tech) => tech.category === category)

  return (
    <>
      <PageHeader
        eyebrow="Технологии"
        title="Языки и инструменты"
        lead="Чем пользуются студенты на парах и зачем это нужно разработчику."
      />
      <section className="section section--tight">
        <div className="container">
          <CatalogSearch label="Поиск по технологиям" value={query} onChange={setQuery} count={shown.length} />
          <FilterBar options={techCategories} value={category} onChange={setCategory} label="Тип технологии" />
          {shown.length ? (
            <ul className="tech-grid">
              {shown.map((tech) => (
                <TechCard key={tech.id} tech={tech} />
              ))}
            </ul>
          ) : (
            <p className="empty">По выбранным условиям технологии не найдены.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Technologies

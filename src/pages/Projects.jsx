import { useState } from 'react'
import useCategoryFilter from '../hooks/useCategoryFilter.js'
import PageHeader from '../components/PageHeader.jsx'
import FilterBar from '../components/FilterBar.jsx'
import CatalogSearch from '../components/CatalogSearch.jsx'
import { matchesCatalogQuery } from '../utils/catalogSearch.js'
import { ProjectCard } from '../components/Cards.jsx'
import { projectCategories, projects } from '../data/projects.js'

function Projects() {
  const [category, setCategory] = useCategoryFilter(projectCategories)
  const [query, setQuery] = useState('')
  const matched = projects.filter((project) => matchesCatalogQuery(query, project.title, project.text, project.author))
  const shown = category === projectCategories[0] ? matched : matched.filter((project) => project.category === category)

  // Сколько проектов в каждой категории — показываем на кнопках фильтра
  const counts = Object.fromEntries(
    projectCategories.map((c) => [c, c === projectCategories[0] ? matched.length : matched.filter((p) => p.category === c).length]),
  )

  return (
    <>
      <PageHeader
        eyebrow="Проекты студентов"
        title="Что уже сделали студенты"
        lead="Стартапы, AI-проекты и учебные работы. Выбери категорию, чтобы отфильтровать."
      />
      <section className="section section--tight">
        <div className="container">
          <CatalogSearch label="Поиск по проектам" value={query} onChange={setQuery} count={shown.length} />
          <FilterBar options={projectCategories} value={category} onChange={setCategory} counts={counts} label="Категория проекта" />
          {shown.length ? (
            <ul className="project-grid">
              {shown.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </ul>
          ) : (
            <p className="empty">По выбранным условиям проекты не найдены.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Projects

import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import FilterBar from '../components/FilterBar.jsx'
import { ProjectCard } from '../components/Cards.jsx'
import { projectCategories, projects } from '../data/projects.js'

function Projects() {
  const [category, setCategory] = useState('Все')
  const shown = category === 'Все' ? projects : projects.filter((p) => p.category === category)

  // Сколько проектов в каждой категории — показываем на кнопках фильтра
  const counts = Object.fromEntries(
    projectCategories.map((c) => [c, c === 'Все' ? projects.length : projects.filter((p) => p.category === c).length]),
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
          <FilterBar options={projectCategories} value={category} onChange={setCategory} counts={counts} label="Категория проекта" />
          {shown.length ? (
            <ul className="project-grid">
              {shown.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </ul>
          ) : (
            <p className="empty">В этой категории пока нет проектов.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Projects

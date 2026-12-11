import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import FilterBar from '../components/FilterBar.jsx'
import { TechCard } from '../components/Cards.jsx'
import { techCategories, technologies } from '../data/technologies.js'

function Technologies() {
  const [category, setCategory] = useState('Все')
  const shown = category === 'Все' ? technologies : technologies.filter((t) => t.category === category)

  return (
    <>
      <PageHeader
        eyebrow="Технологии"
        title="Языки и инструменты"
        lead="Чем пользуются студенты на парах и зачем это нужно разработчику."
      />
      <section className="section section--tight">
        <div className="container">
          <FilterBar options={techCategories} value={category} onChange={setCategory} label="Тип технологии" />
          <ul className="tech-grid">
            {shown.map((tech) => (
              <TechCard key={tech.id} tech={tech} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default Technologies

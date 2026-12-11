import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { TeacherCard } from '../components/Cards.jsx'
import { curator, teachers } from '../data/teachers.js'

function Teachers() {
  return (
    <>
      <PageHeader
        eyebrow="Преподаватели"
        title="Кто тебя учит"
        lead="У каждого профильного предмета свой преподаватель-практик, а рядом — куратор, который помогает с учёбой и планами."
      />
      <section className="section section--tight">
        <div className="container">
          <ul className="teacher-grid">
            {teachers.map((teacher) => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))}
          </ul>

          <div className="teacher teacher--curator">
            <span className="team__ic" aria-hidden="true"><Icon name="users" /></span>
            <div>
              <p className="teacher__role">Куратор</p>
              <h3>{curator.title}</h3>
              <p>{curator.text}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Teachers

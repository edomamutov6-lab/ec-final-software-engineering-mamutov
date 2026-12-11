import PageHeader from '../components/PageHeader.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Roadmap from '../components/Roadmap.jsx'
import Lab from '../components/Lab.jsx'

function Curriculum() {
  return (
    <>
      <PageHeader
        eyebrow="Учебный план"
        title="Дорожная карта обучения"
        lead="Нажми на курс — и увидишь, что изучают в этом году."
      />

      <section className="section section--tight">
        <div className="container">
          <Roadmap />
        </div>
      </section>

      <section className="section section--soft program">
        <div className="container">
          <Lab />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Как устроена учёба"
            title="Практика на каждой паре"
            lead="Занятия идут на английском и русском. Каждую неделю — Advisory hour с куратором, а College Counseling помогает с планами на будущее."
          />
        </div>
      </section>
    </>
  )
}

export default Curriculum

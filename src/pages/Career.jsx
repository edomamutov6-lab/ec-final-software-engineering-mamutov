import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Icon from '../components/Icon.jsx'
import { InfoCard } from '../components/Cards.jsx'
import { opportunities, partners, professions } from '../data/career.js'

function Career() {
  return (
    <>
      <PageHeader
        eyebrow="Карьера"
        title="Кем можно стать"
        lead="Профессии, к которым готовят предметы направления, и места, где студенты пробуют себя уже во время учёбы."
      />

      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow="Профессии" title="Куда расти после выпуска" />
          <ul className="info-grid">
            {professions.map((p) => (
              <InfoCard key={p.id} icon={p.icon} title={p.title} text={p.text} />
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow="Стажировки и практика"
            title="Где студенты уже пробуют себя"
            lead="Конкурсы, инкубаторы и хакатоны, в которых участвовали студенты колледжа."
          />
          <ul className="info-grid info-grid--4">
            {opportunities.map((o) => (
              <InfoCard key={o.id} icon="trophy" title={o.title} text={o.text} />
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Партнёры" title="Компании-партнёры" />
          {partners.length > 0 ? (
            <ul className="partners">
              {partners.map((partner) => (
                <li key={partner.id}>
                  <img src={partner.logo} alt={partner.name} loading="lazy" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="note-card">
              <Icon name="users" />
              <p>
                Список компаний-партнёров и стажировок уточняется. Хочешь узнать о практике подробнее —{' '}
                <Link to="/contacts">задай вопрос</Link>.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Career

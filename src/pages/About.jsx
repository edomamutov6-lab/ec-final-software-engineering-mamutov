import PageHeader from '../components/PageHeader.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Lab from '../components/Lab.jsx'
import Accordion from '../components/Accordion.jsx'
import Icon from '../components/Icon.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'
import { skills } from '../data/curriculum.js'
import { faq } from '../data/faq.js'
import { gallery } from '../data/gallery.js'

const facts = [
  { icon: 'clock', value: '3 года', label: 'срок обучения' },
  { icon: 'user', value: '9 или 11', label: 'после какого класса' },
  { icon: 'door', value: '0', label: 'вступительных экзаменов' },
  { icon: 'chat', value: 'EN + RU', label: 'языки обучения' },
]

function About() {
  return (
    <>
      <PageHeader
        eyebrow="О направлении"
        title="Программная инженерия"
        lead="Software Engineering в EC College: учим создавать сайты, приложения и серверные программы. Срок — 3 года, поступление после 9 или 11 класса без экзаменов."
      >
        <ul className="stats">
          {facts.map((fact) => (
            <li key={fact.label}>
              <Icon name={fact.icon} />
              <b>{fact.value}</b>
              <span>{fact.label}</span>
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="section">
        <div className="container">
          <PhotoGallery
            eyebrow="Жизнь в колледже"
            title="Учёба с ноутбуком с первого дня"
            lead="Фото студентов EC College: коридоры, зоны отдыха и работа в командах."
            photos={gallery}
          />
        </div>
      </section>

      <section className="section section--soft program">
        <div className="container">
          <Lab />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <SectionHead
            eyebrow="Навыки"
            title="Что будет уметь выпускник"
            lead="Навыки, которые дают предметы направления. Каждый закрепляется на практике."
          />
          <ul className="checklist">
            {skills.map((skill) => (
              <li key={skill}>
                <Icon name="check" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--soft" id="faq">
        <div className="container split">
          <SectionHead
            eyebrow="FAQ"
            title="Частые вопросы"
            lead="Не нашёл ответ? Напиши нам в WhatsApp или Instagram — ссылки на странице «Контакты»."
          />
          <Accordion items={faq} />
        </div>
      </section>
    </>
  )
}

export default About

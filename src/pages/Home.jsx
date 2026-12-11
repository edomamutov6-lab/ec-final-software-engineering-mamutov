import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Features from '../components/Features.jsx'
import Terminal from '../components/Terminal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Icon from '../components/Icon.jsx'
import { NewsCard } from '../components/Cards.jsx'
import { news } from '../data/news.js'

const quickLinks = [
  { to: '/curriculum', icon: 'calendar', title: 'Учебный план', text: 'Что изучают на 1, 2 и 3 курсе' },
  { to: '/technologies', icon: 'code', title: 'Технологии', text: 'Языки и инструменты разработчика' },
  { to: '/projects', icon: 'rocket', title: 'Проекты', text: 'Что уже сделали студенты' },
  { to: '/career', icon: 'users', title: 'Карьера', text: 'Кем можно работать после учёбы' },
]

function Home() {
  return (
    <>
      <Hero />

      <section className="section section--soft">
        <div className="container intro">
          <div>
            <SectionHead
              eyebrow="О направлении"
              title="Учишься писать код с первого дня"
              lead="Программная инженерия — это 3 года практики: веб, Java, сети, операционные системы и AI-инструменты. Учимся на английском и русском."
            />
            <ul className="quick">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link className="quick__link" to={link.to}>
                    <span className="quick__ic"><Icon name={link.icon} /></span>
                    <span>
                      <b>{link.title}</b>
                      <small>{link.text}</small>
                    </span>
                    <Icon name="arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Terminal />
        </div>
      </section>

      <Features />

      <section className="section">
        <div className="container">
          <div className="row-head">
            <SectionHead eyebrow="Новости" title="Наши студенты уже побеждают" />
            <Link className="btn btn--secondary" to="/news">
              Все новости <Icon name="arrow" />
            </Link>
          </div>
          <ul className="news-grid">
            {news.slice(0, 3).map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-card">
            <div>
              <p className="eyebrow">Не уверен?</p>
              <h2>Пройди тест: подходит ли тебе програм&shy;мирование</h2>
              <p className="section__lead">7 коротких вопросов — и узнаешь результат.</p>
            </div>
            <div className="cta-card__actions">
              <Link className="btn btn--primary" to="/quiz">
                Пройти тест <Icon name="arrow" />
              </Link>
              <Link className="btn btn--secondary" to="/admission#apply">
                Сразу поступить
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

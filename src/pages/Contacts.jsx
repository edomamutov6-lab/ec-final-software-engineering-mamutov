import PageHeader from '../components/PageHeader.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Icon from '../components/Icon.jsx'
import { college } from '../data/site.js'

const contacts = [
  { icon: 'pin', label: 'Адрес', value: college.address, href: college.mapHref, more: 'Открыть на карте', external: true },
  { icon: 'phone', label: 'Телефон', value: college.phone, href: college.phoneHref, more: 'Позвонить' },
  { icon: 'mail', label: 'Email', value: college.email, href: `mailto:${college.email}`, more: 'Написать' },
  { icon: 'insta', label: 'Instagram', value: college.instagram, href: college.instagramHref, more: 'Подписаться', external: true },
]

function Contacts() {
  return (
    <>
      <PageHeader eyebrow="Контакты" title="Приходи знакомиться" lead="Ответим на вопросы по телефону, в WhatsApp, по почте или в Instagram." />

      <section className="section section--tight">
        <div className="container contacts-grid">
          <ul className="contact-list">
            {contacts.map((c) => (
              <li className="contact" key={c.label}>
                <Icon name={c.icon} />
                <span className="contact__label">{c.label}</span>
                <span className="contact__value">{c.value}</span>
                <a
                  className="contact__more"
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {c.more} <Icon name="arrow" />
                </a>
              </li>
            ))}
          </ul>
          <div className="map-card">
            <iframe
              title="EC College на карте: ул. Сухэ-Батора, 23, Бишкек"
              src={college.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <div className="section__head">
            <p className="eyebrow">Вопрос</p>
            <h2>Задай вопрос приёмной комиссии</h2>
            <p className="section__lead">Заполни форму — ответим на email или по телефону.</p>
          </div>
          <div className="form-card form-card--light">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}

export default Contacts

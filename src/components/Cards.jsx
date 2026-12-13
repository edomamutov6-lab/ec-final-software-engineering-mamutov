import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { MiniArt } from './SubjectCard.jsx'

// Переиспользуемые карточки. Каждая получает данные через props.

// Карточка преподавателя: фото, имя, предмет, коротко о себе.
// Пока имени и фото нет — показываем иконку предмета вместо фото.
export function TeacherCard({ teacher }) {
  const hasProfile = Boolean(teacher.name && teacher.photo)
  return (
    <li className="tcard">
      <div className="tcard__photo">
        {hasProfile ? (
          <img src={teacher.photo} alt={teacher.name} loading="lazy" width="640" height="800" />
        ) : (
          <span className="tcard__ph" aria-hidden="true">
            <Icon name={teacher.icon} />
          </span>
        )}
      </div>
      <p className="tcard__subject">{teacher.subject}</p>
      <h3>{hasProfile ? teacher.name : 'Преподаватель-практик'}</h3>
      <p className="tcard__about">{teacher.about}</p>
    </li>
  )
}

// Карточка новости для списка
export function NewsCard({ item, listSearch }) {
  return (
    <li className="ncard">
      {item.photo ? (
        <img className="ncard__img" src={item.photo.src} alt={item.photo.alt} loading="lazy" decoding="async" />
      ) : (
        <div className="ncard__ph" aria-hidden="true">
          <Icon name={item.icon} />
          {item.year && <b>{item.year}</b>}
        </div>
      )}
      <div className="ncard__body">
        <p className="ncard__meta">
          <span className="ncard__cat">{item.category}</span>
          <span>{item.tag}</span>
        </p>
        <h3>
          <Link to={`/news/${item.id}`} state={listSearch ? { newsListSearch: listSearch } : undefined}>
            {item.title}
          </Link>
        </h3>
        <p>{item.short}</p>
        <span className="ncard__more" aria-hidden="true">
          Читать <Icon name="arrow" />
        </span>
      </div>
    </li>
  )
}

// Карточка проекта для галереи
export function ProjectCard({ project }) {
  return (
    <li className="pcard">
      <div className="pcard__shot">
        {project.art === 'rocket' ? (
          <div className="pcard__ph" aria-hidden="true">
            <Icon name="rocket" />
          </div>
        ) : (
          <MiniArt art={project.art} />
        )}
      </div>
      <div className="pcard__body">
        <span className="pcard__cat">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <p className="pcard__author">
          <Icon name="user" />
          {project.author}
        </p>
      </div>
    </li>
  )
}

// Карточка технологии: значок, название, что это и зачем
export function TechCard({ tech }) {
  return (
    <li className="tech">
      <span className="tech__badge" aria-hidden="true">
        {tech.badge}
      </span>
      <div>
        <p className="tech__cat">{tech.category}</p>
        <h3>{tech.name}</h3>
        <p>{tech.what}</p>
        <p className="tech__why">
          <b>Зачем:</b> {tech.why}
        </p>
      </div>
    </li>
  )
}

// Простая карточка с иконкой (профессии, возможности)
export function InfoCard({ icon, title, text }) {
  return (
    <li className="icard">
      {icon && (
        <span className="icard__ic" aria-hidden="true">
          <Icon name={icon} />
        </span>
      )}
      <h3>{title}</h3>
      <p>{text}</p>
    </li>
  )
}

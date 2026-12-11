// Общие данные сайта: контакты и меню. Источник — legacy/docs/SRS.md, раздел 6.

export const college = {
  name: 'EC College',
  caption: 'Инженерный колледж Light Academy · Бишкек',
  address: 'ул. Сухэ-Батора, 23, 6-й мкр, Бишкек',
  phone: '+996 755 990 550',
  phoneHref: 'tel:+996755990550',
  whatsapp: '996755990550',
  email: 'lightacademy.college@gmail.com',
  instagram: '@engineering.college.la',
  instagramHref: 'https://www.instagram.com/engineering.college.la/',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Бишкек, ул. Сухэ-Батора, 23'),
  mapEmbed:
    'https://www.google.com/maps?q=' +
    encodeURIComponent('Бишкек, ул. Сухэ-Батора, 23') +
    '&z=16&output=embed',
}

// Пункты меню в шапке и подвале
export const navLinks = [
  { to: '/about', label: 'О направлении' },
  { to: '/curriculum', label: 'Учебный план' },
  { to: '/technologies', label: 'Технологии' },
  { to: '/teachers', label: 'Преподаватели' },
  { to: '/career', label: 'Карьера' },
  { to: '/projects', label: 'Проекты' },
  { to: '/news', label: 'Новости' },
  { to: '/contacts', label: 'Контакты' },
]

// Ключевые факты для первого экрана
export const heroFacts = [
  { icon: 'clock', text: '3 года обучения' },
  { icon: 'user', text: 'После 9 или 11 класса' },
  { icon: 'door', text: 'Без вступительных экзаменов' },
  { icon: 'laptop', text: 'Ноутбук при поступлении' },
]

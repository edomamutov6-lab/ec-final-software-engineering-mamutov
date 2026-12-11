// Преподаватели направления.
// TODO: заменить на реальные данные — НЕ ПОДТВЕРЖДЕНО: имена, фото, предметы и тексты about.
// Тексты about ниже — общие описания предмета, а не факты о реальных людях.
// Пока у карточки нет имени и фото, на сайте показывается предмет и аккуратная заглушка.
// Когда данные придут: заполните name, photo (файл в public/teachers/) и about.

export const teachers = [
  {
    id: 'frontend',
    name: '',
    photo: '',
    subject: 'Frontend: HTML, CSS, JavaScript',
    about: 'Ведёт веб-программирование: от первой страницы до интерактивных интерфейсов.',
    icon: 'code',
  },
  {
    id: 'java',
    name: '',
    photo: '',
    subject: 'Java и Backend',
    about: 'Учит логике, структурам данных и объектно-ориентированному программированию.',
    icon: 'server',
  },
  {
    id: 'network',
    name: '',
    photo: '',
    subject: 'Компьютерные сети',
    about: 'Объясняет, как устроен интернет: протоколы, адресация, маршрутизация.',
    icon: 'network',
  },
  {
    id: 'os',
    name: '',
    photo: '',
    subject: 'Операционные системы',
    about: 'Процессы, память, файловые системы и работа в командной строке.',
    icon: 'terminal',
  },
  {
    id: 'ai',
    name: '',
    photo: '',
    subject: 'AI Tools',
    about: 'Показывает, как использовать AI-агентов и нейросети в работе разработчика.',
    icon: 'spark',
  },
  {
    id: 'math-english',
    name: '',
    photo: '',
    subject: 'Математика и English for IT',
    about: 'Профессиональная математика и английский язык для IT.',
    icon: 'math',
  },
]

// Куратор — есть в SRS (Advisory hour и College Counseling)
export const curator = {
  title: 'Advisory hour и College Counseling',
  text: 'Еженедельная встреча с куратором: учёба, планы, вопросы — всё можно обсудить.',
}

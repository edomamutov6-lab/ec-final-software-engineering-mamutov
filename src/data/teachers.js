// Преподаватели направления.
// Фото, имена и должности — с официального сайта колледжа
// (репозиторий engineering-college-la/ec_webpage, файл TeachersConveyor.jsx).
// Какие предметы ведут у Software Engineering — со слов студента направления (Mamutov Eldiyar).
// Карточки без name и photo показываются с иконкой предмета.

export const teachers = [
  {
    id: 'web',
    name: 'Эльдар Уланов',
    photo: '/teachers/eldar-ulanov.webp',
    subject: 'Веб-программирование: HTML, CSS, JavaScript',
    about: 'Выпускник факультета компьютерных наук, соучредитель IT-компании APRD. Руководил командами, которые делали платформы для здравоохранения, e-commerce и образования.',
    icon: 'code',
  },
  {
    id: 'java',
    name: 'Нурлан',
    // TODO: заменить на реальные данные — НЕ ПОДТВЕРЖДЕНО: фамилия и должность (по словам студентов — директор колледжа)
    photo: '/teachers/nurlan.webp',
    subject: 'Programming with Java и Backend',
    about: 'Ведёт программирование на Java и серверную разработку.',
    icon: 'server',
  },
  {
    id: 'os-network',
    name: 'Доолос Айбек уулу',
    photo: '/teachers/doolos.webp',
    subject: 'Операционные системы и компьютерные сети',
    about: 'Заведующий учебной частью колледжа. PhD в области электротехники и компьютерной инженерии (KAUST), бакалавр физики (METU). Автор публикаций в IEEE.',
    icon: 'network',
  },
  {
    id: 'english-zumrad',
    name: 'Зумрад Уйсал',
    photo: '/teachers/zumrad-uysal.webp',
    subject: 'Английский язык, IELTS и SAT',
    about: 'Более 25 лет в образовании. Магистр педагогики (AUCA), магистр романо-германской филологии (КГНУ).',
    icon: 'chat',
  },
  {
    id: 'english-jyldyz',
    name: 'Жылдыз Биигелдиева',
    photo: '/teachers/jyldyz-biigeldieva.webp',
    subject: 'Английский язык',
    about: 'Более 10 лет преподавания в Лаосе, Кыргызстане и США. Прошла Cambridge CELTA. Бакалавр Alatoo International University с золотой медалью.',
    icon: 'chat',
  },
  {
    id: 'ai',
    // TODO: заменить на реальные данные — НЕ ПОДТВЕРЖДЕНО: преподаватель предмета
    name: '',
    photo: '',
    subject: 'AI Tools',
    about: 'Показывает, как использовать AI-агентов и нейросети в работе разработчика.',
    icon: 'spark',
  },
]

// Куратор — есть в SRS (Advisory hour и College Counseling)
export const curator = {
  title: 'Advisory hour и College Counseling',
  text: 'Еженедельная встреча с куратором: учёба, планы, вопросы — всё можно обсудить.',
}

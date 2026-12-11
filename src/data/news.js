// Новости и события. Факты — из legacy/docs/SRS.md (достижения студентов).
// Точных дат колледж не дал, поэтому указываем только год.
// Фото (public/news/) и новость ICPC — с официального сайта колледжа
// (репозиторий engineering-college-la/ec_webpage).
// TODO: заменить на реальные данные — добавить точные даты и фото остальных новостей.

export const newsCategories = ['Все', 'Победы', 'Стартапы', 'События']

export const news = [
  {
    id: 'icpc-2026',
    category: 'Победы',
    year: 2026,
    tag: 'ICPC Kyrgyzstan 2026',
    icon: 'trophy',
    photo: {
      src: '/news/icpc-2026.webp',
      alt: 'Команда EC_CompetitivePromptEngineers с дипломами на награждении ICPC Kyrgyzstan 2026',
    },
    title: 'Студенты Software Engineering вышли в финал ICPC NERC',
    short: 'Команда EC_CompetitivePromptEngineers заняла 12 место из 50 на ICPC Kyrgyzstan Regional Contest 2026.',
    body: [
      'ICPC Kyrgyzstan Regional Contest 2026 прошёл 31 октября – 1 ноября 2026 года. Команда колледжа EC_CompetitivePromptEngineers решила 4 задачи и заняла 12 место среди 50 команд.',
      'В команде — студенты направления Software Engineering Айтмырза Дастанбеков, Данияр Абдылдабеков и Артур Камбаров. Участникам 16–18 лет.',
      'Это место даёт право выступить в следующем этапе — финале Северной Евразии (NERC), одна из площадок которого находится в Алматы. Студенты колледжа вышли в следующий этап ICPC впервые.',
    ],
  },
  {
    id: 'kit-forum-2026',
    category: 'Победы',
    year: 2026,
    tag: 'KIT Forum 2026',
    icon: 'trophy',
    title: 'Победа в питчинге и поездка в Кремниевую долину',
    short: 'Студент Кубатов Кайрат с проектом SpeakFlow AI стал победителем питчинг-сессии KIT Forum 2026.',
    body: [
      'Студент колледжа Кубатов Кайрат представил проект SpeakFlow AI на питчинг-сессии KIT Forum 2026 и стал её победителем.',
      'Наградой стала поездка в Кремниевую долину.',
      // TODO: заменить на реальные данные — подробности о проекте и поездке
    ],
  },
  {
    id: 'expo-2026',
    category: 'Стартапы',
    year: 2026,
    tag: 'EXPO 2026',
    icon: 'rocket',
    photo: {
      src: '/news/expo-2026.webp',
      alt: 'Студенты выступают на сцене выставки EXPO 2026 «Жаштар Стартаптары»',
    },
    title: '«Прорыв года» на выставке «Жаштар Стартаптары»',
    short: 'Команда Enactus EC получила награду «Прорыв года» с проектами EcoBrew и EasyGO.',
    body: [
      'Команда Enactus EC представила на выставке EXPO 2026 «Жаштар Стартаптары» проекты EcoBrew и EasyGO.',
      'Команда получила награду «Прорыв года».',
    ],
  },
  {
    id: 'nfactorial',
    category: 'Стартапы',
    year: null,
    tag: 'nFactorial',
    icon: 'laptop',
    title: 'Полный грант в nFactorial Incubator',
    short: 'Дастанбеков Айтмырза прошёл в 8-недельную программу nFactorial Incubator в Алматы.',
    body: [
      'Студент Дастанбеков Айтмырза получил полный грант на участие в nFactorial Incubator.',
      'Это 8-недельная программа в Алматы.',
    ],
  },
  {
    id: 'alatoo-hub-battle-2026',
    category: 'Победы',
    year: 2026,
    tag: 'Alatoo Hub Battle 2026',
    icon: 'users',
    title: 'Финалисты Alatoo Hub Battle 2026',
    short: 'Команда колледжа вышла в финал соревнования.',
    body: ['Команда колледжа вышла в финал соревнования Alatoo Hub Battle 2026.'],
  },
  {
    id: 'dig-dev-kgz-2024',
    category: 'События',
    year: 2024,
    tag: 'DIG DEV KGZ 2024',
    icon: 'code',
    title: 'Колледж принял хакатон DIG DEV KGZ',
    short: 'EC College стал площадкой хакатона University of Central Asia.',
    body: ['В 2024 году колледж стал площадкой хакатона DIG DEV KGZ, который проводил University of Central Asia.'],
  },
]

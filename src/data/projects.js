// Проекты студентов для галереи.
// SpeakFlow AI, EcoBrew и EasyGO — из SRS (достижения). Этот сайт — проект студента направления.
// TODO: заменить на реальные данные — описания стартапов и скриншоты (public/projects/<id>.webp).
// Учебные работы студентов сюда не добавляем, пока нет реальных примеров (выдуманные — нельзя).

export const projectCategories = ['Все', 'AI', 'Стартапы', 'Веб']

export const projects = [
  {
    id: 'speakflow-ai',
    title: 'SpeakFlow AI',
    category: 'AI',
    author: 'Кубатов Кайрат',
    text: 'Проект-победитель питчинга KIT Forum 2026.',
    art: 'chat',
  },
  {
    id: 'ecobrew',
    title: 'EcoBrew',
    category: 'Стартапы',
    author: 'Команда Enactus EC',
    text: 'Социальный стартап. С ним команда получила «Прорыв года» на EXPO 2026.',
    art: 'rocket',
  },
  {
    id: 'easygo',
    title: 'EasyGO',
    category: 'Стартапы',
    author: 'Команда Enactus EC',
    text: 'Второй проект команды Enactus EC на выставке «Жаштар Стартаптары».',
    art: 'rocket',
  },
  {
    id: 'se-site',
    title: 'Сайт направления Software Engineering',
    category: 'Веб',
    author: 'Mamutov Eldiyar',
    text: 'Этот сайт: React, React Router, адаптивная вёрстка, форма с проверкой.',
    art: 'browser',
  },
]

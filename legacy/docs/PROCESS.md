# Как сделан проект

Отчёт о работе: что делали по шагам, какие промпты давали агенту, какие команды запускали, как проверяли. Все шаги подтверждены коммитами, ссылки на них есть в таблице в конце.

**Команда:** Mamutov Eldiyar (SE-1-25)
**AI-агент:** Claude Code (desktop app)
**Подход курса:** сначала собираем «пакет проекта» (требования, дизайн, правила, скиллы), а промпт — последний шаг.

---

## Этап 1. Сбор информации (урок 1)

**Промпт агенту:** приложили презентацию урока 1 и попросили сделать проект по этому подходу, а информацию для сайта спросить у нас.

Что сделали:
1. Агент прочитал презентацию и выделил 5 частей пакета проекта: SRS, BRAND + tokens, AGENTS/CLAUDE.md, PLAN, скиллы.
2. Выбрали тему из списка финальных проектов: **направление колледжа — Software Engineering**.
3. Агент **поискал информацию о колледже в интернете**. Источники:
   - каталог Mektep.pro: стоимость, скидки, направления, поступление без экзаменов, достижения;
   - Facebook-страница колледжа: адрес, телефон, email;
   - University of Central Asia: хакатон DIG DEV KGZ 2024.
4. Чего не было в интернете, мы дали сами как студенты направления:
   - срок обучения — 3 года;
   - расписание SE-1-25: из него взяли только профильные предметы (Web Programming, Java, Networks, OS, AI Tools, Math, English);
   - логотип колледжа из Instagram.
5. Решили **не указывать** то, чего не знаем точно: диплом, имена преподавателей. Эти пункты записаны в SRS в разделе «Запрещено выдумывать».

## Этап 2. Пакет проекта

**Промпт агенту:** сделать дизайн современным и молодёжным, удобным для глаз: какие цвета комфортны для чтения, что оценивают в дизайне сайта, без минусов.

| Файл | Что внутри |
|---|---|
| [docs/SRS.md](SRS.md) | аудитория, 11 разделов, требования к форме, **список проверенных фактов**, критерии готовности |
| [docs/BRAND.md](BRAND.md) | цвета из логотипа (жёлтый, чёрный, белый) с расчётом контраста WCAG, шрифты, сетка, чек-лист «что оценивают в дизайне» |
| [css/tokens.css](../css/tokens.css) | все цвета и размеры в одном месте |
| [CLAUDE.md](../CLAUDE.md) | правила для агента: стек, папки, что нельзя делать |
| [docs/PLAN.md](PLAN.md) | задачи по шагам |

## Этап 3. Сайт по пакету

Агент сделал `index.html`, `css/style.css`, `js/main.js` строго по SRS и BRAND и проверил результат в браузере на ширине 1280px и 375px.

**Ошибки, найденные при проверке и исправленные:**
- после отправки форма не скрывалась: CSS `display: grid` перебивал атрибут `hidden`;
- цена «$3 000–4 000» переносилась на 2 строки;
- агент сам дописал фразу «большинство студентов платят меньше», которой нет в фактах SRS. Фразу удалили.

| Ошибка с формой (до исправления) | Ошибки формы показываются текстом |
|---|---|
| ![баг формы](img/process/bug-form.jpg) | ![ошибки формы](img/process/form-errors.jpg) |

| Телефон 375px | Мобильное меню | Цена после исправления |
|---|---|---|
| ![мобильная версия](img/process/mobile.jpg) | ![меню](img/process/mobile-menu.jpg) | ![цена](img/process/mobile-price.jpg) |

## Этап 4. Домашка 1 — наивная версия

Чтобы сравнение было честным, наивную версию сделал **отдельный агент, который не видел нашего разговора**. Он получил только пустую папку и одну фразу:

> Сделай сайт для направления Software Engineering колледжа Light Academy

Код не исправляли, он лежит в [naive/](../naive/). Агент нашёл 10 проблем, они записаны в [docs/naive.md](naive.md). Главные: выдуманная программа, неправда про ноутбук, нет цены и контактов, эмодзи, чужие цвета.

## Этап 5. Домашка 2 — скиллы (урок 2)

**Команды, которые дала нам презентация:**
```
npx skills add anthropics/skills --skill frontend-design --skill webapp-testing -a codex -a claude-code --copy
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a codex -a claude-code --copy
```

1. **Безопасность.** До установки скачали оба репозитория и прочитали каждый `SKILL.md` и скрипт `webapp-testing/scripts/with_server.py`. Опасного нет: скрипт только запускает сервер для тестов.
2. **Установка** в репозиторий (не глобально): `.claude/skills/` и `.agents/skills/`. Версии зафиксированы в [skills-lock.json](../skills-lock.json).
3. **frontend-design.** Отдельный агент в пустой папке получил тот же промпт, что в наивной версии, и только этот скилл. В его отчёте есть строка о том, что он открыл `.claude/skills/frontend-design/SKILL.md`, то есть скилл сработал. Результат лежит в [naive-skill/](../naive-skill/).
4. **web-design-guidelines** проверил итоговый сайт и нашёл 5 нарушений: 43 иконки без `aria-hidden`, заголовки без `text-wrap: balance`, нет `touch-action`, подсказки без «…», цены без `tabular-nums`. Все исправлены.
5. Описание скиллов и сравнение «до/после» записаны в [docs/skills.md](skills.md).

| До (без скилла) | После (frontend-design) |
|---|---|
| ![до](img/before.jpg) | ![после](img/after.jpg) |

**Вывод:** скилл улучшил дизайн, но контент снова выдуман. Скилл отвечает за то, *как* выглядит сайт, а SRS за то, *что* на нём написано.

## Этап 6. Публикация

- Создали репозиторий на GitHub и отправили коммиты (одна задача — один коммит).
- Включили **GitHub Pages**, чтобы сайт открывался по ссылке.
- Сделали [страницу защиты](https://edomamutov6-lab.github.io/ec-software-engineering/demo/), где собрано всё в одном месте.
- После публикации проверили все ссылки. На странице защиты не грузились 2 скриншота из-за ленивой загрузки, исправили.

---

## История коммитов (доказательство по шагам)

Полная история: https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commits/main

| Коммит | Дата | Что сделано |
|---|---|---|
| [7f59f52](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/7f59f52) | 29.11.2026 | README и .gitignore |
| [4b4c344](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/4b4c344) | 29.11.2026 | SRS — требования и проверенный контент |
| [10224ac](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/10224ac) | 29.11.2026 | Брендбук и design tokens |
| [8cffbd9](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/8cffbd9) | 29.11.2026 | Правила для AI-агента (CLAUDE.md) |
| [7fa6645](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/7fa6645) | 29.11.2026 | План работы |
| [41fcc89](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/41fcc89) | 29.11.2026 | Разметка страницы и логотип |
| [f989d9b](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/f989d9b) | 29.11.2026 | Стили и адаптив по BRAND.md |
| [335ea52](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/335ea52) | 29.11.2026 | Меню, анимации и форма заявки |
| [1766bf3](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/1766bf3) | 29.11.2026 | Наивная версия (одна фраза, без правок) |
| [7571c04](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/7571c04) | 29.11.2026 | Домашка 1 — скриншот и 10 проблем |
| [8e51dfd](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/8e51dfd) | 29.11.2026 | Отметить выполненные шаги в плане |
| [df0938c](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/df0938c) | 29.11.2026 | Установка 3 скиллов |
| [2067fac](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/2067fac) | 29.11.2026 | Правки по web-design-guidelines |
| [b001c91](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/b001c91) | 29.11.2026 | Версия со скиллом frontend-design |
| [56f4cd5](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/56f4cd5) | 29.11.2026 | Домашка 2 — скиллы и скриншоты до/после |
| [a16bd96](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/a16bd96) | 29.11.2026 | Страница защиты (demo/) |
| [affa0df](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/affa0df) | 29.11.2026 | Ссылки на GitHub Pages |
| [6eec7c3](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/6eec7c3) | 29.11.2026 | Исправление загрузки скриншотов |
| [c00c8fa](https://github.com/edomamutov6-lab/ec-final-software-engineering-mamutov/commit/c00c8fa) | 29.11.2026 | Состав команды в README |

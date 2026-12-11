# E|C Software Engineering — сайт направления

Сайт направления «Программная инженерия» Инженерного колледжа Light Academy (Бишкек).
Финальный проект курса Web & Internet Technologies.

**Команда:** Mamutov Eldiyar, Darbanov Bekbo (SE-1-25)

> **Для преподавателя:** всё собрано на одной странице: итоговый сайт, три версии «до/после», пакет проекта, скиллы и как проверить.
> Как делали проект (этапы, промпты, проверки, коммиты): [docs/PROCESS.md](docs/PROCESS.md).
>
> - Страница защиты: https://edomamutov6-lab.github.io/ec-software-engineering/demo/
> - Итоговый сайт: https://edomamutov6-lab.github.io/ec-software-engineering/
> - Наивная версия: https://edomamutov6-lab.github.io/ec-software-engineering/naive/
> - Версия со скиллом: https://edomamutov6-lab.github.io/ec-software-engineering/naive-skill/

## Пакет проекта
- [docs/SRS.md](docs/SRS.md) — требования и разрешённый контент
- [docs/BRAND.md](docs/BRAND.md) + [css/tokens.css](css/tokens.css) — дизайн
- [CLAUDE.md](CLAUDE.md) — правила для AI-агента
- [docs/PLAN.md](docs/PLAN.md) — план работы

## Домашка 1: наивная версия
- [naive/](naive/) — сайт, сделанный одной фразой, без исправлений
- [docs/naive.md](docs/naive.md) — скриншот и 10 проблем

## Домашка 2: скиллы
- [docs/skills.md](docs/skills.md) — 3 скилла (frontend-design, web-design-guidelines, webapp-testing) и сравнение «до/после»
- [naive-skill/](naive-skill/) — тот же промпт, что в наивной версии, но со скиллом frontend-design
- Скиллы лежат в `.claude/skills/` и `.agents/skills/`

## Запуск
```
npx serve .
```
Открыть адрес из консоли (обычно http://localhost:3000).

# Slotboard

Доски со слотами времени для записи. Менеджер создаёт доску и слоты, пользователи
записываются через календарь, администратор управляет пользователями и досками.

## Скриншоты

### Этап 2 — главная страница

![Главная страница Slotboard](assets/screenshots/stage-2-home.png)

## Стек

- **Фронтенд:** Next.js 16 (App Router, RSC), React 19, TypeScript 7, Tailwind 4, Storybook 10
- **Состояние:** Redux Toolkit + RTK Query (только клиентский UI-стейт)
- **Бэкенд:** Node 22 + Fastify 5, Postgres 17, Prisma 7
- **Инструменты:** pnpm 10 + Turborepo, Biome, Vitest, Playwright, zod, Docker

## Структура

```
apps/shell        зона: главная, каталог досок, вход и регистрация
apps/booking      зона: /b/<slug> — публичная доска и календарь
apps/studio       зона: /studio — кабинет менеджера
apps/admin        зона: /admin — панель администратора

services/api      Fastify + Prisma, единственный владелец БД

packages/ui       дизайн-система без бизнес-логики (Storybook)
packages/contracts zod-схемы и типы — общий контракт фронта и бэка
packages/fixtures временные seed-данные этапа 2 (до API)
packages/auth     клиент сессии и guard-хелперы
packages/config   tsconfig-пресеты, PostCSS, Tailwind-вход

docs/adr          журнал архитектурных решений
docker-compose.yml
```

Каждая зона следует FSD: `app → views → widgets → features → entities → shared`.
Маршрутизация Next живёт в `app/`, а слои — в `src/{views,widgets,features,entities,shared}`.
`views` — это FSD-слой `pages`, переименованный потому, что Next резервирует `pages`
под Pages Router. Алиас `@/*` указывает на `src/*`.

## Быстрый старт

Нужны Node 22.13.1, pnpm 10.34.9 и Docker.

```bash
pnpm install
cp .env.example .env          # dev-значения, секретов там нет
docker compose up --build -d  # postgres → migrate → api → shell
```

Открыть:

| Адрес | Что |
|---|---|
| http://localhost:3000 | веб-приложение (shell) |
| http://localhost:3000/boards | каталог досок |
| http://localhost:3001/b/design-consultations | пример публичной доски (booking) |
| http://localhost:4000/health | API + проверка БД |
| http://localhost:4000/health/live | только процесс |
| http://localhost:6006 | Storybook (`pnpm --filter @slotboard/ui storybook`) |

Остановить: `docker compose down` (данные остаются в томе `pgdata`).

## Локальная разработка

```bash
docker compose up -d postgres     # база на localhost:5432
pnpm dev                          # turbo: shell 3000, booking 3001, api 4000
```

`services/api` читает `.env` из своей папки, иначе из корня репозитория.
`SHELL_URL` и `BOOKING_URL` задают публичные адреса зон для `metadataBase`, `robots` и
`sitemap`; по умолчанию `http://localhost:3000` и `http://localhost:3001`.

## Скрипты

| Команда | Что делает |
|---|---|
| `pnpm dev` | dev-серверы всех пакетов через Turborepo |
| `pnpm build` | сборка приложений и Storybook (turbo) |
| `pnpm typecheck` | `tsc` по всем пакетам (Prisma-клиент генерируется сам) |
| `pnpm lint` | Biome: линт + проверка формата по всему проекту |
| `pnpm lint:staged` | Biome только по staged-файлам (pre-commit) |
| `pnpm check` | Biome с автоисправлением и сортировкой импортов |
| `pnpm format` | только форматирование |
| `pnpm test` | unit-тесты (Vitest, появится на этапе 4) |
| `pnpm test:e2e` | Playwright против compose (этап 9) |

Перед коммитом husky проверяет только staged-файлы (`pnpm lint:staged` + `pnpm typecheck`),
перед push — весь проект. Обходить через `--no-verify` не нужно.

Точечно по пакету:

```bash
pnpm --filter @slotboard/shell dev
pnpm --filter @slotboard/booking dev
pnpm --filter @slotboard/api dev
pnpm --filter @slotboard/ui storybook
```

База данных:

```bash
pnpm --filter @slotboard/api db:validate   # проверка схемы
pnpm --filter @slotboard/api db:generate   # клиент в src/generated (не коммитится)
pnpm --filter @slotboard/api db:migrate    # новая миграция (нужна БД)
pnpm --filter @slotboard/api db:deploy     # применить миграции (compose делает сам)
```

## Состояние

Каркас готов: монорепо, конфиги, shell, API с БД, Docker, CI. Этап 2 закрыт:
две зоны на Next.js, RSC/SSR, каталог и публичная доска с календарём. Дальше — API и
сессии. Дорожная карта и статус ведутся локально в `docs/ROADMAP.md` и `docs/STATUS.md`.

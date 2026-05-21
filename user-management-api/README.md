# User Management API – Комплексная практика 19-24

## Выполненные задания

### Практика 19 – PostgreSQL
- Реализованы CRUD операции с таблицей `users_pg`
- Использован `pg` драйвер в Node.js
- Эндпоинты: `/api/pg/users/*`

### Практика 20 – MongoDB
- Реализованы CRUD операции через Mongoose
- Схема пользователя с валидацией
- Эндпоинты: `/api/mongo/users/*`

### Практика 21 – Redis кэширование
- Кэширование GET `/api/users` и `/api/users/:id` (TTL 60 сек)
- Middleware `cacheMiddleware` и функция `saveToCache`
- Автоматическая отдача из кэша с пометкой `source: "cache"`

### Практика 22 – Балансировка нагрузки Nginx
- Настроен upstream с двумя основными и одним резервным сервером
- Алгоритм Round Robin
- Параметры `max_fails=2 fail_timeout=30s`

### Практика 23 – Docker контейнеризация
- Написан Dockerfile для Node.js сервиса
- Docker Compose объединяет: 3 backend, Nginx, PostgreSQL, MongoDB, Redis
- Используются именованные тома для данных БД

### Практика 24 – Контрольная работа
- Все предыдущие работы объединены в один репозиторий
- Проверено API, приложен README

## Запуск

```bash
docker compose up --build
# CodeMetrics

Дашборд для анализа работы команд разработки по данным SferaCode. В одном месте видны репозитории, активность авторов и динамика по периодам.

**Второе место на хакатоне Т1 в Новосибирске, 2025.**

[Открыть стенд](https://codemetrics.prooood.ru/) · [Код версии стенда](https://github.com/laughinme/CodeMetrics-Nest)

Этот репозиторий содержит конкурсную реализацию на Python и FastAPI. На стенде работает более поздняя версия с NestJS и GraphQL.

## Что внутри

- Дашборды по проектам, репозиториям и разработчикам. Можно перейти от сводки к конкретному автору или периоду.
- Импорт из SferaCode. Бэкенд синхронизирует данные репозиториев и сохраняет их в PostgreSQL.
- Агрегация метрик и кеширование ответов в Redis. Интерфейс получает готовые показатели через API.

```mermaid
flowchart LR
    SCM[SferaCode] --> Sync[Синхронизация]
    Sync --> DB[(PostgreSQL)]
    DB --> Agg[Агрегация]
    Agg --> API[FastAPI]
    Cache[(Redis)] <--> API
    API --> UI[React]
```

## Где читать код

| Часть | Файл или каталог |
| --- | --- |
| Синхронизация репозиториев | [sync.py](backend/src/service/api_service/sync.py) |
| Агрегация и кеш | [service.py](backend/src/service/aggregated_metrics/service.py) |
| HTTP API | [backend/src/api/v1](backend/src/api/v1) |
| Интерфейс | [frontend](frontend) |
| Развертывание | [Docker Compose](docker-compose.yml), [конфигурация Nginx](nginx) |

Для локальной установки конкурсной версии начните с [шаблона переменных](backend/.env.example) и [Compose](docker-compose.yml). Понадобятся PostgreSQL, Redis и ключи для подписи JWT. Доступ к SferaCode нужен для загрузки собственных данных.

Проект сделали вдвоем: [Марк Рублевский](https://github.com/laughinme) и [Степан Васильев](https://github.com/luhgeek1).

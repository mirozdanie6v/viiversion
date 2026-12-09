# MAX TOUR / Love Travel: принадлежность D1, 9 декабря 2026

Read-only аудит P-VII-14 / VII-215. Удалений, deploy, migrations, seed, reset,
изменений DNS/bindings или реальных бронирований в этом проходе не выполнялось.

После аудита владелец разрешил вывести две старые demo системы. Их Workers/D1
удалены после проверенного внешнего архива и восстановления; legacy deploy paths
отключены. Orphan `1973...` сохранён. Актуальное evidence:
`LEGACY_TOUR_RETIREMENT_2026-12-09.md`. Матрица ниже фиксирует состояние до удаления.

## Проверенный scope

- `mirozdanie6v/MAX-TOUR`: main `1c517c0dd30ef5b322f7ece326fe5598a9933b9a`,
  Wrangler-конфиги 26 веток, 9 уникальных config blobs, parse errors=0.
- `mirozdanie6v/LoveTravel-`: main `5e3ec79f1f60cf2f80b4fb7f6284dd1021713713`,
  Wrangler-конфиги 116 веток, 9 уникальных config blobs, parse errors=0.
- Shared deploy repository `mirozdanie6v/rusinfocenter`, main
  `5660348e4fb3d102bdd08578a075bd5040d163fd`: проверен 41 связанный workflow.
- Текущие Workers bindings, custom domains, zone routes, workers.dev flags и cron;
  GET `/` и `/api/health` пяти Workers. Все 10 GET ответили HTTP 200.
- Прежняя полная сверка bindings 37 рабочих Workers не обнаружила привязки к
  `max-tour-demo-v28-db`; targeted API check этого прохода подтверждает остальные связи.

## Три рассматриваемые базы

| База / UUID | Принадлежность | Вывод |
| --- | --- | --- |
| `max-tour-demo` / `b399588a-25de-415e-957e-bdb8dbdb07c9` | Корневая React/TypeScript версия MAX TOUR, worker `max-tour-demo`, AUTH_MODE=demo | Доступное старое демо, не свободная база |
| `love-travel-demo` / `082e0c3d-056c-445a-b09d-d91dc05d2b98` | Worker `love-travel-demo`, AUTH_MODE=demo; старый shared deploy | Доступное старое демо и сохранённая deployment dependency |
| `max-tour-demo-v28-db` / `1973c03a-e2e9-4cbd-8458-5e39cafd74e9` | Нет текущего Worker binding; в проверенных Wrangler-конфигах и 41 shared workflow этот UUID не найден | Кандидат архивирования; это не текущая база публичного MAX TOUR v28 demo |

Старые демо доступны по [max-tour-demo.workers.dev](https://max-tour-demo.viiversion.workers.dev/)
и [love-travel-demo.workers.dev](https://love-travel-demo.viiversion.workers.dev/).
У обоих нет custom domains/zone routes и cron, но workers.dev и previews включены.
Health обоих подтверждает `ok=true`, `database=D1` и соответствующее имя service.

## Текущие публичные системы используют другие базы

| Публичная система | Worker | D1 / UUID |
| --- | --- | --- |
| `max-tour.viiversion.com` | `max-tour-v28-production` | `max-tour-standalone-v28-production-db` / `a2c2ce6d-a7f7-495e-a599-686fa71ab310` |
| `max-tour-demo.viiversion.com` и `max-tour-demo-admin.viiversion.com` | `max-tour-demo-v28` | `max-tour-standalone-v28-db` / `689914a8-afb6-4f7e-9a4d-8b35579adf5a` |
| `lovetravel.viiversion.com` | `love-travel-v28` | `love-travel-v28-db` / `db0ac2cd-d809-4221-a333-fc2b1a09406e` |

Эти три базы остаются KEEP. Текущий Love Travel сохраняет CLIENT_BOOKING_ENABLED=false
и hourly cron; проверка принадлежности не меняет действующие ограничения бронирования.

## Почему root main недостаточно

MAX TOUR README явно отделяет root React от standalone v28 в
`production/max-tour-multilingual/standalone-v28`. Поэтому прежнее наблюдение о
различии root `wrangler.jsonc` и живого v28 нужно уточнить: это разные варианты
системы, а не доказательство ошибочной привязки production.

Root конфиг всех 26 веток указывает `max-tour-demo` (`b399...`) и содержит route
`max-tour.viiversion.com`. Standalone конфиг содержит
`database_id=REPLACED_BY_SHARED_DEPLOY`. Его нельзя интерпретировать как конечный
binding: shared runner выбирает настоящую базу по имени и подставляет ID.

- [MAX root config](https://github.com/mirozdanie6v/MAX-TOUR/blob/1c517c0dd30ef5b322f7ece326fe5598a9933b9a/wrangler.jsonc).
- [MAX source variant description](https://github.com/mirozdanie6v/MAX-TOUR/blob/1c517c0dd30ef5b322f7ece326fe5598a9933b9a/README.md).
- [MAX production runner](https://github.com/mirozdanie6v/rusinfocenter/blob/5660348e4fb3d102bdd08578a075bd5040d163fd/.github/workflows/deploy-max-tour-v28-production.yml)
  выбирает `max-tour-standalone-v28-production-db`, worker `max-tour-v28-production`.
- [MAX demo runner](https://github.com/mirozdanie6v/rusinfocenter/blob/5660348e4fb3d102bdd08578a075bd5040d163fd/.github/workflows/deploy-max-tour-v28-shared.yml)
  использует `demo/max-tour-demo/standalone-v28` и `max-tour-standalone-v28-db`.
- [Love Travel current config](https://github.com/mirozdanie6v/LoveTravel-/blob/5e3ec79f1f60cf2f80b4fb7f6284dd1021713713/wrangler.jsonc)
  совпадает с живым `love-travel-v28` / `db0...`; все 116 проверенных веток используют
  эту базу в своих D1-конфигах.

## Сохранившиеся legacy deployment paths

Обновление после этого аудита: владелец разрешил архивировать и удалить две старые
пары Worker/D1. Все четыре legacy deployment paths отключены (`disabled_manually`),
четыре актуальных v28 runner остаются active. Обе пары удалены после проверенной
внешней копии и восстановления; orphan `1973...` сохраняется. Подробности и актуальный
gate — `LEGACY_TOUR_RETIREMENT_2026-12-09.md`. Далее описан исходный статус аудита.

[Старый deploy-lovetravel.yml](https://github.com/mirozdanie6v/rusinfocenter/blob/5660348e4fb3d102bdd08578a075bd5040d163fd/.github/workflows/deploy-lovetravel.yml)
предусматривает проверку UUID `082e...`, migrations/seed и прикрепление
`lovetravel.viiversion.com` к `love-travel-demo`. GitHub workflow state=active.
Он запускается вручную или изменением marker `.deploy-lovetravel`; в этом аудите
не запускался. Текущий домен обслуживает другой worker, `love-travel-v28`.
При нынешнем main старый workflow должен остановиться раньше: в актуальном
package.json нет вызываемого им `typecheck`, а D1 guard ожидает старую базу вместо
текущей `db0...`. Это сохранённая legacy-зависимость, не доказательство успешного
современного deploy или уже выполненной перепривязки домена.

Старые MAX root runners `deploy-max-tour.yml` и `deploy-max-tour-shared.yml`
также active и берут root main. До вывода legacy D1 из эксплуатации нужно
защитить/вывести эти deployment paths, чтобы следующий старый deploy не вернул
домен на прежний вариант и не потребовал удалённую базу. В этом проходе runners
не отключались и source конфигурации не переписывались.

## Наблюдаемый трафик и границы вывода

GraphQL: 25 ноября — 7 декабря UTC, 13 завершённых календарных дней.
В выборке Worker invocation rows есть для MAX production (4 703 requests),
MAX v28 demo (4 131), Love v28 (5 864). Для двух старых Workers строк нет.
Adaptive analytics и отсутствие строк не доказывают отсутствие внешних клиентов.

У трёх рассматриваемых D1 в этом окне операций записи не наблюдалось; read queries:
max-tour-demo=21, max-tour-demo-v28-db=21, love-travel-demo=53. В период входят
наши backup/audit queries, поэтому чтения нельзя приписывать клиентскому трафику.
Старые демо при этом сейчас доступны, что независимо подтверждено GET health.

Техническая принадлежность определена автоматически. Непустая база в demo-mode
может содержать реальные контакты, введённые при демонстрации: source/режим не
доказывают, что каждую запись можно потерять. Вопрос владельцу A3 теперь только
о необходимости старых демоссылок и бизнес-ценности сохранённых данных.

Никакая из трёх баз этим аудитом не разрешена к удалению. Для `1973...` дальнейший
путь — проверка внешних direct API consumers, свежая копия и отдельное согласование.

# Две старые демосистемы — архивирование и вывод

Владелец 9 декабря 2026 подтвердил ненужность доступа и данных, разрешил
архивировать и удалить ровно следующие пары:

| Worker | D1 UUID |
| --- | --- |
| `max-tour-demo` | `b399588a-25de-415e-957e-bdb8dbdb07c9` |
| `love-travel-demo` | `082e0c3d-056c-445a-b09d-d91dc05d2b98` |

**Выполнено:** после проверенного offsite восстановления удалены обе пары,
9 декабря 2026, 09:56:38–09:56:43 UTC. D1 13 → 11, Workers 37 → 35.
Тариф не менялся. Orphan `max-tour-demo-v28-db` / `1973c03a-e2e9-4cbd-8458-5e39cafd74e9`
в это разрешение не входит и сохраняется. При 11 D1 Free лимит 10 ещё не достигнут.

## Выполненные изменения

Свежая проверка bindings всех 37 Workers: чужих ссылок на эти два сервиса/UUID нет.
У них нет custom domains, zone routes, cron или собственных DO namespaces.
Текущие v28 domains и три рабочих D1 из `TOUR_D1_OWNERSHIP_2026-12-09.md` сохраняются.
Read-only public smoke до работ: 22/22 PASS; внешние отправки не тестировались.

Через официальный GitHub REST API с существующей Git-авторизацией отключены
четыре legacy workflow (connector операции disable не предоставляет):

| Репозиторий | Workflow | Состояние |
| --- | --- | --- |
| rusinfocenter | deploy-max-tour-shared.yml / 353525596 | disabled_manually |
| rusinfocenter | deploy-max-tour.yml / 353525061 | disabled_manually |
| rusinfocenter | deploy-lovetravel.yml / 366916088 | disabled_manually |
| MAX-TOUR | deploy.yml / 353569959 | disabled_manually |

Актуальные `deploy-max-tour-v28-production.yml`, `deploy-max-tour-v28-shared.yml`,
`deploy-love-travel-shared.yml`, `deploy-lovetravel-client-release.yml` остаются
active. Workflow source files и Git-ветки сохранены. Развёртывание не запускалось.

Перед удалением старые workers.dev/previews были закрыты. Для экспорта секретов
старый MaxTour временно заменялся модулем шифрования, затем его URL снова закрыт.
**Исходные** код/settings/assets сохранены до замены; temporary module их не
подменяет в архиве. После offsite gate удалены оба Worker без force и обе D1
по точным UUID; все четыре Cloudflare deletion response success=true.

## Проверенный локальный архив

Файл `viiversion-legacy-tour-retirement-20261209.zip`, 4 951 023 байта, SHA-256:
`c71a1ce63ce3b22f0905e450db37014afbba89ffd08002dbd1067fb247298193`.

- 13 зашифрованных компонентов: ZIP CRC, AES-GCM authentication и SHA-256 PASS.
- Свежие SQL обеих D1: SQLite integrity/reopen PASS; паритет с Cloudflare по числу
  строк во всех 62 таблицах PASS. Обе FK-safe v2 версии для импорта:
  schemaMatch/dataMatch/foreignKeysEnabled/statementCommitParity PASS.
- Дополнительное восстановление в локальном workerd: **исходный** module каждого
  старого Worker запущен с восстановленной D1 и архивным ASSETS binding.
  `/api/health`, `/api/tours`, `/api/destinations`, `/` — 8/8 HTTP 200,
  семантика health и JSON MIME проверены, root HTML byte hash совпал.
  Все 10 asset payload hashes PASS. Реальные секреты в тестовый runtime не
  передавались; outbound заблокирован, попыток внешних запросов 0. Scratch удалён.
- Исходные Worker modules, settings, deployments, subdomain, schedules, secret
  names; по пять публичных asset paths (HTML/JS/CSS/catalog, один SPA fallback alias)
  с MIME/размером/SHA-256.
- Оба Telegram-секрета legacy MaxTour зашифрованы внутри его runtime;
  расшифрование и наличие значений проверены локально. Значения не логировались.
- MAX main `1c517c0dd30ef5b322f7ece326fe5598a9933b9a`, Love main
  `5e3ec79f1f60cf2f80b4fb7f6284dd1021713713` и указатели remote branches сохранены.
  Точный исторический Git SHA legacy deployment не утверждается; его фактический
  compiled Worker module сохранён отдельно.
- Зашифрованный private recovery key, public recipient, tooling и инструкция
  восстановления включены. Пароль, DPAPI, token и signed URLs в ZIP не включены.

В GitHub находится только отчёт. Payloads и все чувствительные данные вне Git.
Внешние media URLs не считаются полным зеркалом провайдеров; общие R2 сохраняются
и уже входят в прежний DR archive set.

## Внешняя копия и проверка после удаления

[Архив в закрытой Drive-папке](https://drive.google.com/file/d/1s6TApN58dPALqKX67DKQh-ytdAKz_2W-/view).
После отдельного согласия владельца на этот конкретный ZIP загрузка выполнена.
Папка и файл: shared=false, единственное разрешение owner; пароль не загружался.
Размер и SHA-256 обратного скачивания совпали с указанными выше. ZIP CRC,
13 ciphertext hashes, расшифрование всех компонентов и SQLite integrity PASS.
Повторное восстановление из **скачанной** копии: исходные два Worker/D1,
8/8 API/HTML checks PASS, внешних запросов 0; scratch удалён. Архивный recovery key
открыт локальным TXT-паролем, оба зашифрованных secret values восстановлены.
Сопоставление 62 таблиц со snapshot Cloudflare PASS. Только после этого выполнено
удаление. Исходный auto-review blocker устранён явным согласием; обхода не было.

После удаления подтверждены:

- 11 D1 / 35 Workers: ровно прежние UUID/name за вычетом двух согласованных пар;
- все 9 DO namespace IDs, 3 R2 buckets и 52 объекта / 66 381 233 байта сохранены;
  key/size/ETag всех объектов совпадают со снимком до удаления;
- четыре действующих domain mappings и три D1 bindings текущих v28 сохранены,
  Love Travel CLIENT_BOOKING_ENABLED=false;
- четыре legacy workflow disabled, pending/running jobs=0; четыре текущих runner active;
- 22/22 read-only public checks PASS после удаления; тариф не менялся.

Фактические receipts и offsite/deletion/runtime/public evidence сохранены локально
в `private-backups/retirement-2026-12-09` вне Git. Прогресс записан в VII-215.
Переход основного аккаунта на Free остаётся NO-GO: 11 D1 и остальные gates проекта.

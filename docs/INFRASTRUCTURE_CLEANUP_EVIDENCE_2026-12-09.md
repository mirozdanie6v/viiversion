# A2: выполненная временная очистка, 9 декабря 2026

Проект P-VII-14 / VII-215. Часовой пояс владельца Asia/Bangkok.
Операции выполнены 8 декабря около 19:02–19:04 UTC (9 декабря в Bangkok).
Аккаунт: `f4935962036fd500d34335e0b174b227`.

Владелец явно подтвердил: «А2 — разрешаю удалить перечисленные 7 временных ресурсов».
Это согласование распространялось только на таблицу ниже.

| Тип / имя | Точный ID | Результат |
| --- | --- | --- |
| D1 `vii213-restore-viiversion-brain-v2-1130` | `4af1fc4a-ed89-432a-8587-e2e53a87a214` | Deleted |
| D1 `vii213-restore-viiversion-analytics-v2-1130` | `3677ebed-ca29-485c-a99d-27cadec4e957` | Deleted |
| D1 `vii213-restore-uniq-smart-rent-demo-db-v2-1130` | `6970bf78-eada-4ae2-a82d-862f54d45234` | Deleted |
| D1 `vii213-restore-uniq-smart-rent-db-v2-1130` | `801f7491-f7d7-466f-8b80-bd6abd62f41e` | Deleted |
| D1 `vii213-restore-uniq-smart-rent-db` | `01923771-d156-4cb0-9215-4eeaa1ffb8ca` | Deleted |
| Worker `viiversion-dr-transfer-20261129` | Точное имя | Deleted, `force=false` |
| R2 `viiversion-dr-transfer-20261129` | Точное имя | 100 объектов удалены, bucket подтверждён пустым и удалён |

## Проверки перед удалением

- Все 9 ранее скачанных внешних ZIP повторно сверены по размеру и SHA-256.
- Все 100 объектов transport bucket сопоставлены с verified manifest и offsite
  payloads; missing=0. Перед удалением точный набор key/size/ETag совпал с preflight.
- Повторно проверены settings/bindings всех 38 Workers: ссылок на тестовые D1 нет;
  единственный consumer временного bucket — наш транспортный Worker.
- У transport Worker нет custom domain, zone routes или собственных DO namespaces;
  срок доступа истёк. Исходный media bucket не входил в scope удаления.
- Каждый D1 проверен через GET: точное совпадение UUID/name до DELETE.
- 22/22 публичных read-only проверки PASS до первого DELETE.

## Проверки после удаления

| Проверка | Результат |
| --- | --- |
| D1 | 18 → 13, исходные 13 UUID/name точно сохранены |
| Workers | 38 → 37, все исходные имена сохранены |
| DO namespaces | 9 → 9, все namespace IDs сохранены |
| Рабочие R2 buckets | Все 3 исходных сохранены |
| MAX TOUR media | 52 объекта / 66 381 233 bytes, listing полный |
| Публичные адреса/health | 22/22 PASS, тот же набор до/после |
| Внешние архивы | Сохранены |
| DNS/routes/production bindings | Изменений не выполнялось |
| Переключение тарифа | Не выполнялось |

Сохранились `love-travel-v28-media`, `max-tour-demo-v28-media` и
`viiversion-demo-studio-artifacts`. Три ранее отключённых preview Worker не удалены.

Read-only public suite: `node scripts/infra/public-readiness.mjs report.json`.
Чувствительные индивидуальные execution/preflight/HTTP receipts сохранены вне Git.
В этот документ не включены клиентские данные, SQL, токены или recovery password.

## Открытые ограничения

Free cutover остаётся **NO-GO**: исходных D1 ещё 13 при лимите 10; A3 требует
классификации legacy data, затем отдельного плана/согласования. CPU, R2 media
adaptation, Containers/Browser и коммерческие acceptance gates также не закрыты.
Локальный TXT recovery password создан по запросу владельца, но независимое
хранение вне компьютера ещё не подтверждено; VII-213 не закрыта этим действием.

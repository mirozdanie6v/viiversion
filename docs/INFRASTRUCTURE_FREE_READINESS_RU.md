# Cloudflare Free: готовность и единый список владельца

Состояние: 9 декабря 2026, Asia/Bangkok. Проект P-VII-14, плановый срок 8 декабря.
**NO-GO для переключения основного аккаунта.** A2 выполнен после явного разрешения
владельца: удалены только пять тестовых D1 и временные Worker/R2. Тариф не менялся.
Evidence: `INFRASTRUCTURE_CLEANUP_EVIDENCE_2026-12-09.md`.

Две старые демосистемы `max-tour-demo` / `love-travel-demo` архивированы и удалены
по разрешению владельца. Новый зашифрованный ZIP сохранён в закрытом Drive;
обратное скачивание и восстановление двух приложений проверены до удаления.
Четыре legacy deploy workflow отключены. Теперь 11 D1 / 35 Workers.
Evidence: `LEGACY_TOUR_RETIREMENT_2026-12-09.md`.

## Автоматически проверено

- Резервирование: 13 D1, 52 R2, 6 780 DO; все 9 внешних архивов проверены
  обратным скачиванием, 184 ciphertext payloads без пропусков. Полное evidence —
  `INFRASTRUCTURE_DR_EVIDENCE_2026-11-30.md`.
- 22 read-only HTTP проверки PASS: основные сайты, RU/Yandex, health API,
  закрытый lead admin API, AWG/alias, Love Travel, UNIQ, MAX TOUR и прототипы.
  Это проверка доступности/типов/health semantics, не полная бизнес-приёмка.
- MX направлены в Cloudflare; SPF/DMARC опубликованы. RU CNAME направлен в
  Yandex API Gateway; RU health API отвечает. Это не доказательство независимого
  origin: отказ Cloudflare origin через Yandex ещё нужно эмулировать в staging.
- Все 9 основных DO namespaces SQLite-backed; старого KV backend не обнаружено.
- D1 сейчас 11: пять временных restore copies удалены по A2, затем две старые
  demo D1 удалены вместе с Workers после проверенного offsite backup и явного
  согласия владельца. Остальные UUID/name сохранены; Free лимит 10 ещё превышен.
- A2: Workers 38 → 37, R2 buckets 4 → 3, все 9 DO namespaces сохранены.
  Исходные 52 изображения / 66 381 233 bytes на месте. До и после очистки —
  22/22 read-only public checks PASS. Внешние архивы и локальные recovery files сохранены.
- A3 legacy retirement: D1 13 → 11, Workers 37 → 35; 9 DO, 3 R2 и 52 объекта
  key/size/ETag неизменны. Внешний recovery drill: 62 таблицы и 8/8 API/HTML checks
  двух восстановленных приложений PASS. После удаления 22/22 public checks PASS.
- Наблюдаемое GraphQL окно 24–30 ноября UTC; 30 ноября неполный день, до ~17:33 UTC.
  Source D1 peak: 138 631 reads/day и 2 585 writes/day. С restore copies account
  peak: 179 914 reads и 57 064 writes. Free: 5 млн reads / 100 тыс. writes в день.
- DO peak: 769 requests/day, 16.97 GB-s/day, 3 822 rows read/day и 1 046 written/day;
  exceededCpuErrors=0. Free: 100 тыс. requests / 13 тыс. GB-s / 5 млн reads /
  100 тыс. writes в день. Всякий дневной пик — наблюдение, не гарантия будущего.
- Browser observed peak: 151 121 ms/day (~2.52 мин), ниже 10 мин/day Free.
  Длительные сохранённые сессии, concurrency и исчерпание квоты ещё нужно проверить.
- 208 DO errors в том же окне относятся к Demo Studio `clientDisconnected`;
  у landing, IntegrationStore и BookingSession в этой выборке ошибок нет.
  Причина отключений Demo Studio ещё расследуется; не считать это CPU failure.
- TRUE SURF: отдельный static export, CI и local workerd/Chromium PASS,
  [PR #3](https://github.com/mirozdanie6v/true-surf/pull/3). Production не переключён.
- PET NIKA: отдельный assets-only build, root/index HTML byte parity,
  `/miniapp`, языки/роли/localStorage и 404 PASS на двух ширинах;
  [PR #5](https://github.com/mirozdanie6v/pet-nika/pull/5). Production не переключён.
- Lead recovery tests: запись до почты, ack/receipt, outbox/retry и отказ storage;
  QA не отправляет email/webhook. Исправление webhook для QA пока в PR #45.
  Повторная отправка пользовательской формы с новым ID отдельно не проверена;
  проверка alarm replay не доказывает end-to-end submission idempotency.
- Demo Studio local fallback на commit `802dad6a4c12e8dc3e0091a163b1973f7f88c16a`:
  настоящий `runScenario`/Playwright прошёл goto → click → assert на синтетической
  localhost-странице. Записан WebM 27 004 bytes, декодирование Chromium 640×480
  PASS, requests=1/writes=0; Containers и платные API не использовались.
  TypeScript PASS. Это подтверждает capture по требованию на существующем Windows
  компьютере, не полную замену server job queue, final renderer, TTS или Showreel.

## Что ещё делаю автоматически

1. Проверка CI и безопасная интеграция веток; реальный Free staging для static
   и динамических маршрутов, включая CPU ceiling и 50 D1 queries/invocation.
2. Анализ зависимостей, traffic и source кандидатов D1; подготовка точного плана
   сокращения 13 исходных баз до 8–10 без утраты записей. Свежий backup перед изменениями.
3. Раздача 52 публичных изображений через Assets с сохранением URL/MIME/checksums.
   Клиентские media не помещать в GitHub; источник остаётся для rollback.
4. Проверка Browser lifecycle/429, quotas AI/Workflow и graceful degradation.
5. Проверка существующего local/Docker runner для Demo Studio/Showreel,
   server job queue, final renderer/TTS, сохранение artifacts/state и диагностика
   `clientDisconnected`. Базовый локальный capture уже подтверждён выше.
6. Автоматические browser/API сценарии с synthetic data и stub integrations:
   booking, роли, валидация, повторные запросы, отказ провайдера и восстановление.
   Новых платных подписок или распределения одного workload ради обхода квот нет.

Read-only HTTP suite: `node scripts/infra/public-readiness.mjs report.json`.
Изолированные тесты заявок/HTTP runner: `node --test scripts/infra/*.test.mjs`.
Ручной запуск CI `Infrastructure public readiness` делает только GET; расписание
не создавалось. Содержимое страниц, клиентские записи и токены в отчёт не входят.

## Все действия и ручные тесты владельца — единый блок

Ответы можно дать одним сообщением по A1–A6. Никаких секретных значений в чат.
Не нужно повторять HTTP/SQL/backup/CI проверки выше. Приёмка A5 нужна после
готовности соответствующего staging; сейчас рабочие приложения не переключаются.

**A1 — независимое хранение recovery password.**

9 декабря по прямому запросу владельца пароль уже сохранён в локальный TXT
`private-backups/recovery-password.txt`, доступ ограничен Windows owner.
Открытие зашифрованного recovery key этим файлом проверено. Повторно запускать
clipboard-команду не требуется; она сохранена ниже как дополнительный способ.
Независимая копия вне этого компьютера по-прежнему не подтверждена.

Если вместо TXT нужна копия в clipboard, из каталога проекта вручную:

```powershell
powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -File viiversion/scripts/dr/copy-recovery-password.ps1 -BackupRoot private-backups -CopyToClipboard
```

Сохранить из clipboard в свой независимый менеджер паролей, затем очистить
clipboard. Команда не выводит пароль и не пишет plaintext-файл; policy действует
только на процесс. Ответ: «A1 — сохранён отдельно». Пока пароль только под DPAPI,
потеря Windows-профиля остаётся риском, VII-213 In Progress.

**A2 — согласование только временной очистки.** В аккаунте
`f4935962036fd500d34335e0b174b227` перечислены изолированные тесты и транспорт.
**Выполнено 9 декабря.** Владелец явно разрешил удалить перечисленные семь ресурсов.
Все внешние архивы проверены; 100 транспортных объектов сопоставлены с offsite
payloads. Все строки таблицы ниже удалены. Рабочие исходные ресурсы сохранены.

| № | Тип / имя | ID / назначение |
| --- | --- | --- |
| 1 | D1 `vii213-restore-viiversion-brain-v2-1130` | `4af1fc4a-ed89-432a-8587-e2e53a87a214` |
| 2 | D1 `vii213-restore-viiversion-analytics-v2-1130` | `3677ebed-ca29-485c-a99d-27cadec4e957` |
| 3 | D1 `vii213-restore-uniq-smart-rent-demo-db-v2-1130` | `6970bf78-eada-4ae2-a82d-862f54d45234` |
| 4 | D1 `vii213-restore-uniq-smart-rent-db-v2-1130` | `801f7491-f7d7-466f-8b80-bd6abd62f41e` |
| 5 | D1 `vii213-restore-uniq-smart-rent-db` | `01923771-d156-4cb0-9215-4eeaa1ffb8ca` |
| 6 | Worker `viiversion-dr-transfer-20261129` | Истёкший read-only транспорт |
| 7 | R2 bucket `viiversion-dr-transfer-20261129` | Зашифрованные транспортные копии |

**A3 — старые демосистемы и orphan D1.** Владелец подтвердил ненужность доступа и
данных `max-tour-demo` и `love-travel-demo`, разрешил архивирование и удаление этих
двух пар Worker/D1. **Выполнено:** отдельное разрешение на загрузку точного ZIP
получено, файл сохранён в закрытом Drive, обратное скачивание и восстановление
прошли, затем две пары удалены. Повторных действий владельца по ним не требуется.
Имя/размер/hash и доказательства — в retirement evidence.
`max-tour-demo-v28-db` (10 orders) в это разрешение не входит: требуется определить
необходимость данных и внешних direct API consumers. Неизвестные записи считаются
нужными. Три ранее отключённых preview Worker также сохраняются.

Уточнение 9 декабря: техническая принадлежность уже проверена автоматически
по конфигам 26 веток MAX TOUR, 116 веток Love Travel, shared runners и live bindings.
Две старые demo системы после этого аудита выведены из эксплуатации и сохранены
в архиве; их legacy deploy paths отключены. `max-tour-demo-v28-db` не является базой
текущего публичного v28 demo и не имеет live Worker binding. Для него остаётся
владельческое решение о ценности данных/внешних consumers и отдельное согласование
удаления после свежего проверенного backup. Удалять по слову demo нельзя.
Подробная матрица: `TOUR_D1_OWNERSHIP_2026-12-09.md`.

**A4 — независимые копии существующих интеграционных секретов.** Указать только
защищённый путь/название хранилища, если оно доступно агенту, или подтвердить
владельческое хранение. В первую очередь `SESSION_VAULT_KEY` Personal Web и
`DATA_ENCRYPTION_KEY` integration, затем действующие Bókun/Telegram keys/tokens,
webhook/admin tokens. Cloudflare API выдаёт имена, исходные значения не извлекает.
В доступных checkout найдены только `.env.example`; независимая копия не подтверждена.
Не менять encryption keys, namespace IDs и существующие логины ради теста.

**A5 — один согласованный пакет живой приёмки.** Разрешить только явно помеченные
DR-QA заявки/уведомления, без платежей, реальных заказов и рассылки клиентам.
Технические отправки, проверку сохранения/повторов и логи выполняет агент;
от владельца требуется подтверждение конечного результата, где нет доступа к inbox
или требуется реальный Telegram/телефон/2FA. Без разрешения внешних отправок нет.

| Сервис | Что подтверждает владелец | Ограничение |
| --- | --- | --- |
| viiversion.com + RU | По одной маркированной заявке с каждого домена дошли на info@viiversion.com; поля читаются, нет дублей | Сохранить ID, без реальных клиентских данных |
| AutoWorld / Telegram | Одна тестовая заявка/уведомление дошла в нужный рабочий чат; ссылка открывает нужный контекст | Согласованный тестовый получатель |
| Love Travel / Bókun | Итог sandbox-сценария соответствует наличию/статусу у провайдера | Нужен разрешённый sandbox; не включать отключённый CLIENT_BOOKING_ENABLED, не оплачивать/бронировать реальный тур |
| UNIQ | Сценарий пользователя и сотрудника, тестовая заявка/статус и Telegram результат корректны | Изолированные тестовые данные/получатель |
| Telegram Mini Apps (TRUE SURF, PET NIKA и используемые прототипы) | На реальном телефоне открываются из Telegram, работает возврат/кнопки/viewport; язык и demo state сохраняются | Local Chromium уже проверен; это проверка native bridge, не повтор HTTP smoke |
| Personal Web | При необходимости вход/2FA одного выбранного сервиса; после тестового восстановления доступ сохраняется | Сессии не сбрасывать, токены/пароли не экспортировать открыто |

**A6 — доступность существующего host для тяжёлых задач.** Если есть VPS/Yandex/
другая постоянно включённая машина, указать название и защищённый способ доступа
(не пароль). Если её нет — выбрать запуск по требованию на существующем компьютере
или временную паузу тяжёлой генерации Demo Studio/Showreel с сохранением разработок.
Новые платные машины не создавать. Базовый локальный capture проверен агентом;
круглосуточную доступность владельческой машины нельзя вывести из source/API.

## Источники ограничений

- [D1 limits](https://developers.cloudflare.com/d1/platform/limits/),
  [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/).
- [DO pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/).
- [Browser Run limits](https://developers.cloudflare.com/browser-run/limits/).
- [Containers pricing](https://developers.cloudflare.com/containers/platform/pricing/): Free N/A.
- [Workers limits](https://developers.cloudflare.com/workers/platform/limits/).

Блок A не заменяет технические GO gates VII-214–VII-220. До их прохождения
основной аккаунт на Free не переключать. Перед финальным cutover — свежая копия
и доказательство непрерывности новых записей.

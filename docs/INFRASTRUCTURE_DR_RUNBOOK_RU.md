# VIIVERSION: резервирование и восстановление

Проект [P-VII-14](https://linear.app/viiversion/project/viiversion-infrastructure-disaster-recovery-and-free-tier-db013ad16f2a), задача [VII-213](https://linear.app/viiversion/issue/VII-213).

## Границы и хранение

В Git находятся только программы, тесты и инструкции. SQL, SQLite, WAL, медиа,
конфигурации со значениями переменных, приватные ключи и подписанные URL хранятся
в отдельном защищённом каталоге вне репозитория. Права Windows ограничены
владельцем и системными учётными записями; этот каталог нельзя добавлять в Git.

Внешняя копия: [закрытая папка Google Drive](https://drive.google.com/drive/folders/1oBrFVdRWhxl6ebmTDJ2aQFdOAGkJoA7T).
Перед загрузкой проверить `shared=false` и отсутствие посторонних permissions.
Никакие платные подписки для резервирования не требуются.

Каждый файл шифруется отдельным случайным AES-256-GCM ключом. Имя, длина и
SHA-256 входят в аутентифицированные метаданные. AES-ключ оборачивается RSA-OAEP
SHA-256; recipient текущего запуска — RSA 3072. PKCS#8 private key дополнительно
зашифрован случайным паролем. Пароль защищён Windows DPAPI владельца и **не входит
в архив Google Drive**. В архив входит только зашифрованный private key.

Для восстановления на другом компьютере необходимо отдельно передать пароль
в независимый менеджер секретов. Один DPAPI-файл без доступного профиля Windows
не является переносимым средством восстановления. Значения секретов нельзя
помещать в issue, PR, вывод команды, аргументы процесса или сообщения чата.

## Состав исходного снимка 29 ноября

- 13 D1; 287 пользовательских таблиц.
- 52 R2 объекта, 66 381 233 bytes; дополнительно сохраняются HTTP/custom metadata.
- 9 SQLite DO namespaces: 6 809 записей в inventory, 6 780 с `hasStoredData=true`.
  Основной объём — 6 723 BookingSession; объекты без данных учитываются в inventory.
- Код и settings/bindings/deployments/schedules/subdomain/имена секретов 37 Workers.
- DNS в JSON и BIND, Workers routes/domains, email routing, Pages, Workflow,
  Containers и связанные конфигурации.

Снимок фиксирует состояние каждого ресурса на момент его экспорта. Это не
глобальная транзакция между D1, DO и внешними провайдерами. Перед окончательным
cutover необходим свежий снимок и проверка непрерывности новых записей.

## Сбор

`collect-cloudflare.mjs` и `sealWeb` исполняются в авторизованном Cloudflare MCP.
Сначала требуется сверить endpoints с OpenAPI. Продолжать экспорт D1 по bookmark
до `complete`; signed URL действует ограниченное время и сам по себе копией
не считается. Экспорт временно может блокировать запросы D1, поэтому выполнять
его по одной базе и непрерывно опрашивать.

DO экспортируются через read-only `/durable_objects/namespaces/{id}/export`.
Сохранить ZIP целиком вместе с WAL; `INCOMPLETE.txt` означает неполную копию.
Пакеты шифруются до выхода из API runtime. Временный R2 transport хранит только
зашифрованные архивы. Его Worker разрешает чтение по случайному токену, проверяет
expiry и не включает cache/logs/previews. Он не имеет bindings к D1 или DO.

Не превышать общий API rate limit: ограничивать темп, сохранять прогресс по
пакетам, повторять только неуспешные пакеты. При 429 снизить темп и выдержать
backoff. Контрольные API-запросы также входят в общий бюджет.

`download.mjs` читает защищённый `pending-downloads.json`, сверяет размеры и
MD5/ETag R2, шифрует файлы до записи и ведёт `download-receipts.json`.
Токен отправляется только на точный hostname временного transport Worker.

## Проверка копии

Из каталога, содержащего checkout `viiversion` и защищённый `private-backups`:

```powershell
node viiversion/scripts/dr/verify-run.mjs private-backups
python viiversion/scripts/dr/pack_archives.py private-backups
```

Проверка расшифровывает каждый файл, сверяет SHA-256 и GCM authentication tag.
D1 SQL исполняется в изолированном SQLite; сравниваются schema/counts/data hashes
после повторного восстановления, выполняется `integrity_check`. ATTACH/DETACH
запрещены. Вывод не содержит значений строк. Дополнительно сравнить схемы и
количества строк с `d1-source-checks`; изменения в live-базе после снимка должны
быть отдельно объяснены, а не скрыты допуском в проверке.

DO ZIP распаковывается только в проверенный временный каталог; неизвестные
файлы, неполный экспорт и повреждения отклоняются. SQLite открывается вместе с
WAL, затем проверяется повторное восстановление и содержимое всех таблиц,
включая `_cf_KV` и `_cf_METADATA`. Временный plaintext удаляется после проверки.

Проверку чтения через локальный workerd выполняет `probe-do-runtime.mjs`:
путь к установленному Miniflare передаётся третьим аргументом. Используется
отдельный Probe без production-кода, внешних integrations и рабочих alarms.
Это проверка переносимости physical storage; она не запускает коммерческие
сценарии и не разрешает прямую замену live SQLite без отдельного плана cutover.

Для облачной проверки создавать только отдельные `vii213-restore-*` D1, без
bindings. `upload-restore.mjs` проверяет имя тестовой базы и MD5 источника,
передаёт расшифрованные данные только по presigned import URL Cloudflare.
После `complete` сравнить schema/counts и сохранить evidence. Удалять только
проверенную временную базу с точным совпадением UUID и имени.

Экспорт UNIQ Smart Rent выявил порядок `CREATE child → INSERT child → CREATE
branches`, который D1 отвергает с `no such table: main.branches`, даже при
`defer_foreign_keys`. Для восстановления использовать подготовленный вариант:

```powershell
node viiversion/scripts/dr/prepare-imports.mjs private-backups
```

Программа создаёт отдельные зашифрованные `d1-import/*` копии: сначала создаются
все таблицы, затем восстанавливаются строки, индексы, views и triggers. Она
разбирает законченные SQL statements, включая строковые литералы и trigger
bodies, и проверяет точное совпадение схемы и хешей данных при включённых FK.
Исходные экспорты не перезаписываются. Отключать внешние ключи в D1 не требуется.

`pack_archives.py` включает только проверенный ciphertext и манифест. Части
ограничены 70 MiB до сжатия, поскольку connected upload имеет лимит 100 MiB.
Не включать transport-token, DPAPI password, pending task files или raw data.
После загрузки скачать каждую часть обратно через Google Drive, сохранить
подписанную ссылку только в защищённый файл и выполнить:

```powershell
node viiversion/scripts/dr/verify-drive.mjs private-backups
```

SHA-256 и размер должны совпасть с `archive-catalog.json`. Восстановить D1/DO
из скачанной внешней копии; локальный `verify-run.mjs` принимает отдельный
каталог recovery key третьим аргументом.

## Восстановление приложения

1. Сначала подготовить изолированное окружение и восстановить D1/DO/media.
2. Восстановить код и bindings по сохранённой версии; вернуть секреты из
   независимого хранилища владельца. Cloudflare secrets API выдаёт имена,
   а не исходные значения.
3. Для Personal Web необходимо сохранить исходный `SESSION_VAULT_KEY`:
   новый ключ не расшифрует существующие сессии. Не сбрасывать vault/OAuth/DO
   и не менять их namespace/class identity в рабочем окружении.
4. Не включать alarms, webhooks, cron, отправку email/Telegram или бронирование
   до проверки idempotency и внешних подтверждений. Восстановление старой
   очереди не должно повторно отправить заявку или создать заказ у провайдера.
5. Проверить публичные маршруты, формы и интеграции; затем переключать трафик
   с готовым rollback. Rollback Worker-кода не откатывает D1/DO данные.

## Критерий удаления и Free cutover

Удаление source resources разрешается только после полной внешней копии,
проверки восстановления и доказанной ненужности по bindings/routes/domains,
исходникам, traffic и внешним потребителям. Отключённые audit Workers не считать
удалёнными: `maxtourvietnam-assets-preview2`, `maxtourvietnam-images-preview`,
`love-travel-i18n-preview`; их обратимое отключение сохраняется.

Закрытие VII-213 само по себе не разрешает Free cutover: отдельно требуются
лимит D1 <=10, CPU acceptance, независимость публичных media от R2, альтернативы
Containers/Browser и коммерческие E2E из VII-214–VII-220. Тариф не менять до GO.

После подтверждения внешних копий удалить только собственные временные
transport объекты/bucket/Worker и истёкшие signed URL task files. Не удалять
исходные R2/D1/DO в рамках cleanup транспортного канала. Итоговый inventory
должен исключать оставшиеся `vii213-restore-*` базы и transport Worker.

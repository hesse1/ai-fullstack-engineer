# Telegram-бот

- `/start` — приветствие и примеры команд.
- `/weather Минск` — текущая погода в городе.
- `/time Токио` — местное время в городе.
- `/convert 100 USD EUR` — конвертация между указанными валютами с курсом и датой.

## Локальный запуск

1. Выполните `pnpm install --frozen-lockfile` в `week2/`. Для запуска нужны Node.js 22.9+ и pnpm, для вебхука — cloudflared.
2. Скопируйте `.env.example` в `.env` и заполните `API_TELEGRAM_TOKEN`, `WEBHOOK_SECRET` и `WEATHER_API_KEY`. Значения для своей машины можно переопределить в `.env.local`. Переменные окружения процесса имеют приоритет над обоими файлами.
3. Выполните `pnpm tunnel` и задайте `PUBLIC_URL` в `.env.local` равным HTTPS-адресу туннеля. Для локальной разработки используйте отдельный Telegram-бот, поскольку запуск меняет зарегистрированный вебхук.
4. Выполните `pnpm start` и проверьте `curl -i http://localhost:3002/health`. Ожидаемый ответ — `200` и `{"status":"ok"}`.

## Render

Создайте Blueprint для ветки `week2` с путём `week2/render.yaml`. Задайте `API_TELEGRAM_TOKEN`, `WEBHOOK_SECRET` и `WEATHER_API_KEY` в настройках сервиса. Бот использует `RENDER_EXTERNAL_URL` как публичный адрес и `PORT` как порт сервера. Для проверки откройте `https://<ваш-сервис>/health`.

Автодеплой запускается при изменениях исходников, файлов зависимостей или Blueprint. Изменения только в документации его не запускают.

## Диаграммы C4

- [Контекст](docs/c4/context.puml) и [контейнеры](docs/c4/container.puml)
- Компоненты сценариев [/start](docs/c4/component-start-message.puml), [/weather](docs/c4/component-weather.puml), [/time](docs/c4/component-time.puml), [/convert](docs/c4/component-convert-currency.puml) и [обработки неизвестной команды или сообщения без текста](docs/c4/component-unknown-command.puml)
- Развёртывание [локально](docs/c4/deployment-local.puml) и [на Render](docs/c4/deployment-production.puml)

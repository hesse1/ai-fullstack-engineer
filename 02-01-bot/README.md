# Telegram-бот

- `/start` — приветствие и примеры команд.
- `/convert 100 USD EUR` — конвертация по курсу Frankfurter.
- `/weather Минск` — текущая погода от WeatherAPI.com.

## Локальный запуск

1. Установи Node.js 22+, pnpm и cloudflared. В каталоге `02-01-bot` выполни `pnpm install`.
2. Скопируй [.env.example](.env.example) в `.env` в каталоге `02-01-bot`. Заполни токен бота, секрет вебхука и ключ WeatherAPI. Для разработки используй отдельного Telegram-бота, чтобы локальный запуск не заменил production-вебхук.
3. Запусти `pnpm tunnel` из каталога `02-01-bot`. Скопируй HTTPS-адрес, который напечатает cloudflared.
4. Укажи адрес туннеля в `PUBLIC_URL` в `.env` без пути `/telegram/webhook`. Бот добавит этот путь при запуске.
5. В другом терминале из каталога `02-01-bot` запусти `pnpm start`.

## Production на Render

1. Подключи репозиторий в Render и укажи `02-01-bot/render.yaml` в поле **Blueprint Path**.
2. Задай `API_TELEGRAM_TOKEN`, `WEBHOOK_SECRET` и `WEATHER_API_KEY` для сервиса `oraculum-bot`.
3. Укажи в `PUBLIC_URL` публичный HTTPS-адрес сервиса без пути `/telegram/webhook`. Если адрес стал известен после создания сервиса, добавь переменную в настройках Render и запусти деплой снова.

## Диаграммы C4

- [Контекст системы](docs/c4/01-context.puml)
- [Контейнеры в production](docs/c4/02-container.puml)
- [Обзор компонентов](docs/c4/03-component.puml)
- Deployment для [локальной разработки](docs/c4/04-deployment.puml) и [production](docs/c4/04-deployment-production.puml)

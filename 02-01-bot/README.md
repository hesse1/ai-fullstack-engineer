# Telegram-бот

- `/start` — приветствие и примеры команд.
- `/convert 100 USD EUR` — конвертация по курсу Frankfurter.
- `/weather Минск` — текущая погода от WeatherAPI.com.

## Локальный запуск

1. Установи Node.js 22+, pnpm и cloudflared. В каталоге `02-01-bot` выполни `pnpm install`.
2. Если в корне репозитория ещё нет `token.mjs`, скопируй туда [шаблон секретов](../token.example.mjs) под этим именем. Заполни токен бота, секрет вебхука и ключ WeatherAPI.
3. Запусти `pnpm tunnel` из каталога `02-01-bot`. Скопируй HTTPS-адрес, который напечатает cloudflared.
4. Подставь адрес туннеля в `webhookUrl` в [index.mjs](index.mjs), сохранив путь `/telegram/webhook`.
5. В другом терминале из каталога `02-01-bot` запусти `node index.mjs`.

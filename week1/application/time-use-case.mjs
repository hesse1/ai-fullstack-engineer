import { geocodingApiClient } from '../adapters/geocoding-api-client.mjs';
import { telegramApiClient } from '../adapters/telegram-bot-client.mjs';

export const timeUseCase = {
  async execute(chatId, city) {
    if (!city) {
      await telegramApiClient.sendMessage(chatId, 'Укажите город: /time Токио');
      return;
    }

    let text;
    try {
      const location = await geocodingApiClient.findCity(city);

      if (!location) {
        text = 'Город не найден. Проверьте название и попробуйте ещё раз.';
      } else {
        if (!location.timezone) {
          throw new Error('City timezone is missing');
        }

        const time = new Intl.DateTimeFormat('ru-RU', {
          timeZone: location.timezone,
          dateStyle: 'long',
          timeStyle: 'short',
        }).format(new Date());
        const place = [location.name, location.admin1, location.country]
          .filter(Boolean)
          .join(', ');
        text = `Местное время — ${place}: ${time} (${location.timezone}).`;
      }
    } catch {
      text = 'Не удалось получить время. Попробуйте ещё раз позже.';
    }

    await telegramApiClient.sendMessage(chatId, text);
  },
};

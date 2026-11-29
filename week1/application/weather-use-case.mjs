import { telegramApiClient } from '../adapters/telegram-bot-client.mjs';
import { weatherApiClient } from '../adapters/weather-api-client.mjs';

export const weatherUseCase = {
  async execute(chatId, city) {
    if (!city) {
      await telegramApiClient.sendMessage(
        chatId,
        'Укажите город: /weather Минск',
      );
      return;
    }

    try {
      const weather = await weatherApiClient.getCurrentWeather(city);
      const { location, current } = weather;

      await telegramApiClient.sendMessage(
        chatId,
        `Погода в ${location.name} сейчас: ${current.temp_c}°C, ${current.condition.text}.`,
      );
    } catch {
      await telegramApiClient.sendMessage(
        chatId,
        'Не удалось получить погоду. Проверьте название города и попробуйте ещё раз.',
      );
    }
  },
};

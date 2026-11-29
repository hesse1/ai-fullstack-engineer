import { telegramApiClient } from '../adapters/telegram-bot-client.mjs';

export const startMessageUseCase = {
  async execute(chatId) {
    await telegramApiClient.sendMessage(
      chatId,
      'Привет! Я умею показывать погоду и время в городе и переводить валюту в доллары.\n\n' +
        'Команды:\n' +
        '/weather <город> — текущая погода\n' +
        '/time <город> — местное время\n' +
        '/convert <сумма> <валюта> — перевести в USD\n\n' +
        'Например: /weather Минск, /time Токио или /convert 100 EUR',
    );
  },
};

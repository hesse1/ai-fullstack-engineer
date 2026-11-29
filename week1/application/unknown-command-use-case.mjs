import { telegramApiClient } from '../adapters/telegram-bot-client.mjs';

export const unknownCommandUseCase = {
  async execute(chatId) {
    await telegramApiClient.sendMessage(
      chatId,
      'Не понимаю эту команду. Напишите /start, чтобы увидеть доступные команды.',
    );
  },
};

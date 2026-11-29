import { telegramApiClient } from '../adapters/telegram-bot-client.mjs';

export const echoMessageUseCase = {
  async execute(chatId, text) {
    await telegramApiClient.sendMessage(
      chatId,
      `Ха-ха я за тобой повторяю: ${text}`,
    );
  },
};

import { telegramApiClient } from '../adapters/telegram-bot-client.mjs';
import { echoMessageUseCase } from '../application/echo-message-use-case.mjs';

const toIncomingMessage = (update) => {
  const message = update.message;

  if (!message?.text) {
    return null;
  }

  return { chatId: message.chat.id, text: message.text };
};

export const telegramPollingServer = {
  offset: 0,
  intervalMs: 5_000,

  start() {
    return setInterval(() => this.poll(), this.intervalMs);
  },

  async poll() {
    const updates = await telegramApiClient.getUpdates(this.offset);

    for (const update of updates) {
      console.log(JSON.stringify(update, null, 2));

      const incomingMessage = toIncomingMessage(update);

      if (incomingMessage) {
        await echoMessageUseCase.execute(
          incomingMessage.chatId,
          incomingMessage.text,
        );
      }

      this.offset = update.update_id + 1;
    }
  },
};


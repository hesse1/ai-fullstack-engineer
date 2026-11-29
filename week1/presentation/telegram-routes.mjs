import { Hono } from 'hono';
import { WEBHOOK_SECRET } from '../../token.mjs';
import { convertCurrencyUseCase } from '../application/convert-currency-use-case.mjs';
import { startMessageUseCase } from '../application/start-message-use-case.mjs';
import { timeUseCase } from '../application/time-use-case.mjs';
import { unknownCommandUseCase } from '../application/unknown-command-use-case.mjs';
import { weatherUseCase } from '../application/weather-use-case.mjs';

export const telegramRoutes = new Hono();

telegramRoutes.post('/webhook', async (context) => {
  if (
    context.req.header('X-Telegram-Bot-Api-Secret-Token') !== WEBHOOK_SECRET
  ) {
    return context.json({ message: 'Unauthorized' }, 401);
  }

  const update = await context.req.json();
  const message = update.message;

  if (!message?.text) {
    return context.json({ ok: true });
  }

  const incomingMessage = {
    chatId: message.chat.id,
    text: message.text.trim(),
  };
  const [command, ...argumentsList] = incomingMessage.text.split(/\s+/);

  switch (command) {
    case '/start':
      await startMessageUseCase.execute(incomingMessage.chatId);
      break;
    case '/weather':
      await weatherUseCase.execute(
        incomingMessage.chatId,
        argumentsList.join(' '),
      );
      break;
    case '/time':
      await timeUseCase.execute(incomingMessage.chatId, argumentsList.join(' '));
      break;
    case '/convert':
      await convertCurrencyUseCase.execute(
        incomingMessage.chatId,
        argumentsList[0],
        argumentsList[1],
      );
      break;
    default:
      await unknownCommandUseCase.execute(incomingMessage.chatId);
  }

  return context.json({ ok: true });
});

import { Hono } from 'hono';
import { WEBHOOK_SECRET } from '../../../../token.mjs';
import { echoMessageUseCase } from '../application/echo-message-use-case.mjs';

export const telegramRoutes = new Hono();

const toIncomingMessage = (update) => {
  const message = update.message;

  if (!message?.text) {
    return null;
  }

  return { chatId: message.chat.id, text: message.text };
};

telegramRoutes.post('/webhook', async (context) => {
  if (
    context.req.header('X-Telegram-Bot-Api-Secret-Token') !== WEBHOOK_SECRET
  ) {
    return context.json({ message: 'Unauthorized' }, 401);
  }

  console.log('webhook');
  const update = await context.req.json();
  console.log('webhook', JSON.stringify(update, null, 2));

  const incomingMessage = toIncomingMessage(update);

  if (incomingMessage) {
    await echoMessageUseCase.execute(
      incomingMessage.chatId,
      incomingMessage.text,
    );
  }

  return context.json({ ok: true });
});

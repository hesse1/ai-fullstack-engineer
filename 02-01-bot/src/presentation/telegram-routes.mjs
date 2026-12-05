import { Hono } from 'hono';
import { WEBHOOK_SECRET } from '../../../token.mjs';
import { convertCurrencyUseCase } from '../application/convert-currency-use-case.mjs';
import { getWeatherUseCase } from '../application/get-weather-use-case.mjs';
import { startGreetingUseCase } from '../application/start-greeting-use-case.mjs';
import { unrecognizedMessageUseCase } from '../application/unrecognized-message-use-case.mjs';

export const telegramRoutes = new Hono();

telegramRoutes.post('/webhook', async (context) => {
  if (
    !WEBHOOK_SECRET ||
    context.req.header('X-Telegram-Bot-Api-Secret-Token') !== WEBHOOK_SECRET
  ) {
    return context.json({ message: 'Unauthorized' }, 401);
  }

  const update = await context.req.json().catch(() => null);
  const message = update?.message;
  const chatId = message?.chat?.id;
  if (!Number.isSafeInteger(chatId)) {
    return context.json({ ok: true });
  }

  const text = typeof message.text === 'string' ? message.text.trim() : '';
  const [firstWord, ...args] = text.split(/\s+/);
  const commandWord = firstWord.toLowerCase();
  const addressedCommand = /^(\/[a-z0-9_]+)@([a-z0-9_]+)$/.exec(commandWord);
  if (addressedCommand && addressedCommand[2] !== context.get('botUsername')) {
    return context.json({ ok: true });
  }
  const command = addressedCommand?.[1] ?? commandWord;

  try {
    switch (command) {
      case '/start':
        await startGreetingUseCase.execute({
          chatId,
          firstName: message.from?.first_name,
        });
        break;
      case '/convert':
        await convertCurrencyUseCase.execute({
          chatId,
          ...parseConvertArgs(args),
        });
        break;
      case '/weather':
        await getWeatherUseCase.execute({ chatId, city: args.join(' ') });
        break;
      default:
        await unrecognizedMessageUseCase.execute({ chatId });
    }
  } catch {
    console.error('Failed to process Telegram message');
  }

  return context.json({ ok: true });
});

function parseConvertArgs(args) {
  if (args.length !== 3) {
    return {};
  }

  const [amountText, from, to] = args;
  const currencyCode = /^[a-z]{3}$/i;
  const input = {};
  if (/^\d+([.,]\d+)?$/.test(amountText)) {
    input.amount = Number(amountText.replace(',', '.'));
  }
  if (currencyCode.test(from)) {
    input.from = from;
  }
  if (currencyCode.test(to)) {
    input.to = to;
  }
  return input;
}

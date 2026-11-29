import { currencyApiClient } from '../adapters/currency-api-client.mjs';
import { telegramApiClient } from '../adapters/telegram-bot-client.mjs';

export const convertCurrencyUseCase = {
  async execute(chatId, amountText, currencyText) {
    const amount = Number(amountText);
    const currency = currencyText?.toUpperCase();

    if (!Number.isFinite(amount) || amount <= 0 || !/^[A-Z]{3}$/.test(currency)) {
      await telegramApiClient.sendMessage(
        chatId,
        'Используйте формат: /convert <сумма> <валюта>. Например: /convert 100 EUR',
      );
      return;
    }

    try {
      const exchange = await currencyApiClient.getUsdRate(currency);
      const rate = exchange.rate;

      if (!rate) {
        throw new Error('USD rate is missing');
      }

      const convertedAmount = (amount * rate).toFixed(2);
      await telegramApiClient.sendMessage(
        chatId,
        `${amount} ${currency} = ${convertedAmount} USD`,
      );
    } catch {
      await telegramApiClient.sendMessage(
        chatId,
        'Не удалось перевести валюту. Проверьте код валюты и попробуйте ещё раз.',
      );
    }
  },
};

import { API_TELEGRAM_TOKEN, WEBHOOK_SECRET } from '../../../../token.mjs';

export const telegramApiClient = {
  baseUrl: `https://api.telegram.org/bot${API_TELEGRAM_TOKEN}`,

  async getUpdates(offset) {
    const url = new URL(`${this.baseUrl}/getUpdates`);
    url.searchParams.set('offset', offset);

    const response = await fetch(url);
    const data = await response.json();

    return data.result;
  },

  async sendMessage(chatId, text) {
    const response = await fetch(`${this.baseUrl}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });

    const data = await response.json();

    return data.result;
  },

  async setWebhook(webhookUrl) {
    const response = await fetch(`${this.baseUrl}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: webhookUrl,
        secret_token: WEBHOOK_SECRET,
      }),
    });
    return response.json();
  },
};

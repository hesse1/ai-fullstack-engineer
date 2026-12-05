import { API_TELEGRAM_TOKEN, WEBHOOK_SECRET } from '../../../token.mjs';

export const telegramApiClient = {
  baseUrl: `https://api.telegram.org/bot${API_TELEGRAM_TOKEN}`,

  async getUsername() {
    const response = await fetch(`${this.baseUrl}/getMe`);
    const data = await response.json();
    const username = data?.result?.username;

    if (!response.ok || data?.ok !== true || typeof username !== 'string' || !username) {
      throw new Error('Telegram getMe failed');
    }

    return username;
  },

  async sendMessage(chatId, text) {
    const response = await fetch(`${this.baseUrl}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    const data = await response.json();

    if (!response.ok || data?.ok !== true) {
      throw new Error('Telegram sendMessage failed');
    }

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
    const data = await response.json();

    if (!response.ok || data?.ok !== true) {
      throw new Error('Telegram setWebhook failed');
    }

    return data.result;
  },
};

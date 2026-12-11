import { config } from '../config.mjs';

const baseUrl = `https://api.telegram.org/bot${config.telegramToken}`;

async function request(method, body, signal) {
  const response = await fetch(`${baseUrl}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  const data = await response.json();

  if (!response.ok || data?.ok !== true) {
    throw new Error(`Telegram ${method} failed`);
  }
  return data.result;
}

export const telegramApiClient = {
  async getUsername() {
    const bot = await request('getMe', {});
    const username = bot?.username;
    if (typeof username !== 'string' || !username) {
      throw new Error('Telegram getMe failed');
    }
    return username;
  },

  sendMessage(chatId, text) {
    return request('sendMessage', { chat_id: chatId, text });
  },

  sendPhoto(chatId, photoUrl) {
    return request('sendPhoto', { chat_id: chatId, photo: photoUrl }, AbortSignal.timeout(5000));
  },

  setWebhook(webhookUrl) {
    return request('setWebhook', {
      url: webhookUrl,
      secret_token: config.webhookSecret,
    });
  },
};

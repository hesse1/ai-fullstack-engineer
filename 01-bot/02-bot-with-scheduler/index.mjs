import { API_TELEGRAM_TOKEN } from '../../token.mjs';

let offset = 0;

const sendMessage = async (chatId, text) => {
  await fetch(`https://api.telegram.org/bot${API_TELEGRAM_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
};

const getUpdates = async () => {
  const response = await fetch(
    `https://api.telegram.org/bot${API_TELEGRAM_TOKEN}/getUpdates?offset=${offset}`,
  );

  const result = await response.json();

  for (const update of result.result) {
    console.log(JSON.stringify(update, null, 2));

    const message = update.message;

    if (message?.text) {
      await sendMessage(
        message.chat.id,
        `Ха-ха я за тобой повторяю: ${message.text}`,
      );
    }

    offset = update.update_id + 1;
  }
};

setInterval(getUpdates, 5_000);

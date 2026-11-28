import { API_TELEGRAM_TOKEN } from '../../token.mjs';

const response = await fetch(
  `https://api.telegram.org/bot${API_TELEGRAM_TOKEN}/getUpdates`,
);

const result = await response.json();

for (const update of result.result) {
  console.log(JSON.stringify(update, null, 2));
}

import { serve } from '@hono/node-server';
import { Hono } from 'hono';

import { telegramApiClient } from './adapters/telegram-bot-client.mjs';
import { telegramRoutes } from './presentation/telegram-routes.mjs';

const app = new Hono();

app.route('/telegram', telegramRoutes);
app.notFound((context) => context.json({ message: 'Not found' }, 404));

serve({ fetch: app.fetch, port: 3002 }, (info) => {
  const webhookUrl =
    'https://know-invision-spyware-printer.trycloudflare.com';

  if (webhookUrl) {
    telegramApiClient.setWebhook(`${webhookUrl}/telegram/webhook`);
  }

  console.log(`Server is running on http://localhost:${info.port}`);
});

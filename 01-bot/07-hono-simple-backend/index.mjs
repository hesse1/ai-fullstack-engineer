import { serve } from '@hono/node-server';
import { Hono } from 'hono';

import { telegramRoutes } from './src/representation/telegram-routes.mjs';
import { telegramApiClient } from './src/adapters/telegram-bot-client.mjs';

const app = new Hono();

app.route('/telegram', telegramRoutes);

app.notFound((context) => context.json({ message: 'Not found' }, 404));

serve({ fetch: app.fetch, port: 3002 }, async (info) => {
  const webhookUrl =
    'https://perfectly-attached-controllers-tool.trycloudflare.com/' +
    'telegram/webhook';
  telegramApiClient.setWebhook(webhookUrl);
  console.log('Server is running on http://localhost:' + info.port);
});

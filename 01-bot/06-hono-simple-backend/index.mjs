import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { API_TELEGRAM_TOKEN, WEBHOOK_SECRET } from '../../token.mjs';

const app = new Hono();

app.get('/echo', (context) => {
  return context.json({ query: context.req.query() });
});

app.get('/technologies', (context) => {
  return context.json({ technologies: ['Node.js', 'JavaScript', 'HTTP'] });
});

app.post('/telegram/webhook', async (context) => {
  if (context.req.header('X-Telegram-Bot-Api-Secret-Token') !== webhookSecret) {
    return context.json({ message: 'Unauthorized' }, 401);
  }

  console.log('webhook');
  const update = await context.req.json();
  console.log('webhook', JSON.stringify(update, null, 2));

  return context.json({ ok: true });
});

app.notFound((context) => context.json({ message: 'Not found' }, 404));

serve({ fetch: app.fetch, port: 3002 }, async (info) => {
  const url =
    `https://outlets-leeds-layout-gather.trycloudflare.com/` +
    'telegram/webhook';

  const response = await fetch(
    `https://api.telegram.org/bot${API_TELEGRAM_TOKEN}/setWebhook`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url,
        secret_token: WEBHOOK_SECRET,
      }),
    },
  );
  console.log(await response.json());
  console.log('Server is running on http://localhost:' + info.port);
});

import { serve } from '@hono/node-server';
import { Hono } from 'hono';

const app = new Hono();

app.get('/echo', (context) => {
  return context.json({ query: context.req.query() });
});

app.get('/technologies', (context) => {
  return context.json({ technologies: ['Node.js', 'JavaScript', 'HTTP'] });
});

serve({ fetch: app.fetch, port: 3002 });

console.log('Server is running on http://localhost:3002');

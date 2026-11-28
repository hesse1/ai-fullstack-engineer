import { createServer } from 'node:http';

const port = 3002;

const server = createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname === '/echo') {
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(
      JSON.stringify({
        query: Object.fromEntries(url.searchParams),
      }),
    );
    return;
  }

  if (url.pathname === '/technologies') {
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(
      JSON.stringify({ technologies: ['Node.js', 'JavaScript', 'HTTP'] }),
    );
    return;
  }

  response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify({ error: 'Endpoint not found' }));
});

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

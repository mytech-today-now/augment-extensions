'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = Number(process.env.PLAYWRIGHT_EXAMPLE_PORT || 4179);
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error('PLAYWRIGHT_EXAMPLE_PORT must be an integer from 1024 to 65535');
}
const html = fs.readFileSync(path.join(__dirname, 'catalog.html'));
const server = http.createServer((request, response) => {
  response.setHeader('Cache-Control', 'no-store');
  if (request.method === 'GET' && request.url === '/') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(html);
    return;
  }
  response.setHeader('Content-Type', 'application/json');
  if (request.method === 'GET' && request.url === '/health') {
    response.end(JSON.stringify({ ready: true }));
  } else if (request.method === 'GET' && request.url === '/api/items') {
    response.end(JSON.stringify([{ id: 'notebook', name: 'Notebook' }]));
  } else {
    response.writeHead(404);
    response.end(JSON.stringify({ error: 'Not found' }));
  }
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log(`Local example listening on port ${port}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());

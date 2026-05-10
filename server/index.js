import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const port = process.env.PORT || 4000;

async function readMockData() {
  const dataPath = join(__dirname, '..', 'src', 'data', 'mockDraftData.js');
  const source = await readFile(dataPath, 'utf8');
  return {
    message: 'Fantasy Football WarRoom API placeholder',
    source: 'src/data/mockDraftData.js',
    exports: [...source.matchAll(/export const (\w+)/g)].map((match) => match[1]),
  };
}

const server = http.createServer(async (request, response) => {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (request.url === '/health') {
    response.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (request.url === '/api/draft') {
    const payload = await readMockData();
    response.end(JSON.stringify(payload, null, 2));
    return;
  }

  response.statusCode = 404;
  response.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`Fantasy Football WarRoom API placeholder running on http://127.0.0.1:${port}`);
});

import { createServer } from 'node:http';
import felix from './felix.mjs';

const host = '127.0.0.1';
const port = 3080;
createServer(async (request, response) => {
  const result = await felix.fetch(new Request(new URL(request.url, `http://${host}:${port}`), {
    method: request.method === 'HEAD' ? 'HEAD' : 'GET',
  }));
  response.writeHead(result.status, Object.fromEntries(result.headers));
  response.end(Buffer.from(await result.arrayBuffer()));
}).listen(port, host, () => console.log(`Felix demo: http://${host}:${port}`));

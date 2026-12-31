// Podgląd strony tylko na tym komputerze: node narzedzia/serwer.mjs, potem http://localhost:4173
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT } from './przepisy.mjs';
const site = path.join(ROOT, 'strona'), port = 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
createServer(async (q, a) => {
  const p = path.join(site, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  try {
    if (!p.startsWith(site + path.sep)) throw Error();
    const body = await readFile(p);
    a.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  } catch { a.writeHead(404).end('Nie ma'); }
}).listen(port, '127.0.0.1', () => console.log('http://localhost:' + port));

// Tiny static server for local play-testing: node serve.ts -> :8080
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'game');
const types: Record<string, string> = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
};
createServer((req, res) => {
  const urlPath = (req.url ?? '/').split('?')[0];
  const path = normalize(join(root, urlPath === '/' ? 'index.html' : urlPath));
  if (!path.startsWith(root)) { res.writeHead(403).end(); return; }
  try {
    if (!statSync(path).isFile()) throw new Error('not a file');
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
    createReadStream(path).pipe(res);
  } catch { res.writeHead(404).end('not found'); }
}).listen(8080, () => console.log('RENDANG RUN at http://localhost:8080'));

// Production server for Railway (or any Node host): serves dist/ behind HTTP Basic Auth.
// Fails closed: without SITE_PASSWORD set, every request gets 503 and nothing is served.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const PORT = Number(process.env.PORT) || 8080;
const USER = process.env.SITE_USER || 'rescoop';
const PASS = process.env.SITE_PASSWORD || '';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.ico': 'image/x-icon',
};
const BASE_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000',
};

function same(a, b) {
  const x = crypto.createHash('sha256').update(a).digest();
  const y = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(x, y);
}

function authorised(req) {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ')) return false;
  const raw = Buffer.from(h.slice(6), 'base64').toString();
  const i = raw.indexOf(':');
  if (i < 0) return false;
  return same(raw.slice(0, i), USER) & same(raw.slice(i + 1), PASS) ? true : false;
}

http.createServer((req, res) => {
  if (req.url === '/healthz') { res.writeHead(200, BASE_HEADERS); return res.end('ok'); }
  if (!PASS) { res.writeHead(503, { ...BASE_HEADERS, 'Content-Type': 'text/plain' }); return res.end('Not configured: set SITE_PASSWORD.'); }
  if (!authorised(req)) {
    res.writeHead(401, { ...BASE_HEADERS, 'WWW-Authenticate': 'Basic realm="Proposal", charset="UTF-8"', 'Content-Type': 'text/plain' });
    return res.end('Authentication required.');
  }
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400, BASE_HEADERS); return res.end(); }
  let file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403, BASE_HEADERS); return res.end(); }
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html'); } catch {}
  if (!fs.existsSync(file)) {
    const nf = path.join(ROOT, '404.html');
    res.writeHead(404, { ...BASE_HEADERS, 'Content-Type': 'text/html; charset=utf-8' });
    return fs.existsSync(nf) ? fs.createReadStream(nf).pipe(res) : res.end('Not found');
  }
  const ext = path.extname(file);
  res.writeHead(200, {
    ...BASE_HEADERS,
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'private, max-age=3600',
  });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}).listen(PORT, '0.0.0.0', () => console.log(`Serving ${ROOT} on :${PORT}${PASS ? '' : ' (no SITE_PASSWORD: returning 503)'}`));

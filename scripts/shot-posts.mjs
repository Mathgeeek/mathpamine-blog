// 글을 휴대폰 너비로 찍어 눈으로 확인할 때 쓴다: node scripts/shot-posts.mjs <저장폴더> <slug...>  (먼저 npm run build)
import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const [out, ...slugs] = process.argv.slice(2);
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png' };
const s = http.createServer((q, r) => {
  let p = path.join('dist', decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(r);
}).listen(0);
const u = 'http://localhost:' + s.address().port;
let b;
for (const channel of ['chrome', 'msedge']) try { b = await chromium.launch({ channel }); break; } catch {}
const H = process.env.BODY ? 7000 : 2300;
for (const g of slugs) {
  const p = await b.newPage({ viewport: { width: 412, height: 900 }, deviceScaleFactor: Number(process.env.SCALE || 1) });
  await p.route('**/*', (r) => (r.request().url().startsWith(u) ? r.continue() : r.abort()));
  await p.goto(`${u}/${g}/`);
  await p.evaluate(async () => {
    document.querySelectorAll('details').forEach((d) => (d.open = true));
    document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  // BODY=1이면 본문(마지막 정답 상자)까지만 한 장으로 찍는다. SCALE=2면 선명하게.
  const h = await p.evaluate((body) => {
    const d = [...document.querySelectorAll('details.answer')].pop();
    return body && d ? Math.ceil(d.getBoundingClientRect().bottom + scrollY + 24) : document.documentElement.scrollHeight;
  }, !!process.env.BODY);
  for (let i = 0; i * H < h; i++) await p.screenshot({ path: `${out}/${g}_${i}.png`, fullPage: true, clip: { x: 0, y: i * H, width: 412, height: Math.min(H, h - i * H) } });
  console.log(g, h);
  await p.close();
}
await b.close();
s.close();

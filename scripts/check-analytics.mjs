// GA4 맞춤 이벤트 점검: 빌드된 dist를 실제 주소(mathpamine.com)인 것처럼 띄워서
// read_complete / internal_link_click / sidebar_click / page_not_found / ?me=1 제외가
// 의도대로 한 번씩만 나가는지 확인한다. 구글로는 아무것도 보내지 않는다(요청 차단).
// 사용: npm run build 후 node scripts/check-analytics.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium } from 'playwright-core';

const DIST = 'dist';
const browserPath = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
function fileFor(pathname) {
  const p = decodeURIComponent(pathname);
  for (const c of [join(DIST, p), join(DIST, p, 'index.html'), join(DIST, p + '.html')]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  return null;
}

// 글 길이: 가장 짧은 글, 가장 긴 글
const posts = readdirSync('src/content/posts').map((s) => ({ s, n: readFileSync(join('src/content/posts', s, 'index.md'), 'utf8').length })).sort((a, b) => a.n - b.n);
const shortest = posts[0].s, longest = posts.at(-1).s;

const browser = await chromium.launch({ executablePath: browserPath, headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
let events = [];
let gaRequests = 0;
await ctx.exposeBinding('__ev', (_src, name, params) => events.push({ name, ...params }));
await ctx.addInitScript(() => {
  const dl = []; const push = dl.push.bind(dl);
  dl.push = function (args) { if (args && args[0] === 'event') window.__ev(args[1], args[2] || {}); return push(args); };
  window.dataLayer = dl;
});
await ctx.route('**/*', (route) => {
  const u = new URL(route.request().url());
  if (u.hostname.endsWith('googletagmanager.com') || u.hostname.endsWith('google-analytics.com')) { gaRequests++; return route.abort(); }
  if (u.hostname !== 'mathpamine.com') return route.abort();
  const f = fileFor(u.pathname);
  if (!f) return route.fulfill({ status: 404, contentType: 'text/html', body: readFileSync(join(DIST, '404.html')) });
  return route.fulfill({ status: 200, contentType: types[extname(f)] ?? 'application/octet-stream', body: readFileSync(f) });
});

const page = await ctx.newPage();
const fails = [];
const check = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) fails.push(msg); };
const count = (name) => events.filter((e) => e.name === name).length;
async function scrollThrough() {
  for (let pass = 0; pass < 2; pass++) {
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= h; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(40); }
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100);
  }
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(200);
}

for (const [label, slug] of [['긴 글', longest], ['짧은 글', shortest]]) {
  console.log(`${label}: /${slug}/`);
  events = [];
  await page.goto(`https://mathpamine.com/${slug}/`, { waitUntil: 'load' });
  await page.waitForTimeout(300);
  check(count('read_complete') === 0, '처음 열었을 때는 read_complete 없음');
  // 본문 끝 직전까지만 내려가면 아직 기록하지 않음
  await page.evaluate(() => { const e = document.getElementById('read-end'); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight - 300); });
  await page.waitForTimeout(200);
  check(count('read_complete') === 0, '본문 끝 직전에서는 read_complete 없음');
  await scrollThrough();
  check(count('read_complete') === 1, `끝까지 두 번 왕복해도 read_complete 1번 (실제 ${count('read_complete')}번)`);
}

// 본문 속 링크, 같이 보면 좋은 글, 목차 클릭
console.log('링크 클릭');
for (const [sel, area, ev] of [['.prose a[href^="/"]', 'body', 'internal_link_click'], ['.links-box:not(.prereq) a', 'related', 'internal_link_click'], ['.sidebar a[href^="/"][href$="/"]:not([href="/curriculum/"]):not([href="/posts/"])', 'sidebar', 'sidebar_click']]) {
  const slug = posts.find((p) => readFileSync(join('src/content/posts', p.s, 'index.md'), 'utf8').includes('](/'))?.s ?? longest;
  events = [];
  await page.goto(`https://mathpamine.com/${slug}/`, { waitUntil: 'load' });
  const href = await page.$eval(sel, (a) => { a.closest('details')?.setAttribute('open', ''); return a.getAttribute('href'); }).catch(() => null);
  if (!href) { check(false, `${area}: 누를 링크를 찾지 못함 (/${slug}/)`); continue; }
  await page.evaluate((sel) => { const a = document.querySelector(sel); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); }, sel);
  const hit = events.filter((e) => e.name === ev);
  check(hit.length === 1 && hit[0].link_path === new URL(href, 'https://mathpamine.com').pathname && hit[0].link_area === area, `${area}: ${ev} 1번, link_path=${hit[0]?.link_path}`);
}
// 머리말 메뉴·같은 글 목차(#)는 기록하지 않음
events = [];
await page.goto(`https://mathpamine.com/${longest}/`, { waitUntil: 'load' });
await page.evaluate(() => { for (const a of [document.querySelector('.nav a'), document.querySelector('.toc a')].filter(Boolean)) { a.addEventListener('click', (e) => e.preventDefault(), { once: true }); a.click(); } });
check(count('internal_link_click') + count('sidebar_click') === 0, '머리말 메뉴·글 안 목차(#) 클릭은 기록 안 함');

// 404
console.log('없는 주소');
events = [];
await page.goto('https://mathpamine.com/no-such-post/', { waitUntil: 'load' });
const nf = events.filter((e) => e.name === 'page_not_found');
check(nf.length === 1 && nf[0].page_path === '/no-such-post/', `page_not_found 1번, page_path=${nf[0]?.page_path}`);

// 내 방문 제외
console.log('내 방문 제외 (?me=1 / ?me=0)');
gaRequests = 0; events = [];
await page.goto(`https://mathpamine.com/${longest}/?me=1`, { waitUntil: 'load' });
await page.goto(`https://mathpamine.com/${shortest}/`, { waitUntil: 'load' });
await scrollThrough();
check(gaRequests === 0 && events.length === 0, `?me=1 뒤에는 GA4를 불러오지 않음 (요청 ${gaRequests}, 이벤트 ${events.length})`);
await page.goto(`https://mathpamine.com/${shortest}/?me=0`, { waitUntil: 'load' });
await page.goto(`https://mathpamine.com/${shortest}/`, { waitUntil: 'load' });
check(gaRequests > 0, '?me=0 뒤에는 다시 GA4를 불러옴');

await browser.close();
if (fails.length) { console.error(`\n[실패] ${fails.length}개`); process.exit(1); }
console.log('\n[점검 통과] GA4 이벤트가 의도대로 동작');

// 15편 감사 묶음: 최근 15편(첫 발행 순서)을 웹 제미나이에 첨부할 파일로 만든다. AI 호출 없음.
//   1) 글모음.md  번호·제목·주소·본문(수식은 LaTeX, 표 유지, 그림은 [그림: 설명])
//   2) 화면_N-M.pdf  휴대폰 폭(390px) 실제 화면을 잘라 붙인 PDF (그림·수식 모양 확인용, 5편씩)
// 실행(05_블로그사이트에서, 먼저 npm run build): node scripts/audit-bundle.mjs [끝번호] [편수=15]
//   끝번호를 안 주면 지금까지 발행한 글 수(편수의 배수가 아니면 그 아래 배수)까지.
//   2026-12-19부터 151번 이후는 25편 묶음(151-175, 176-200, …): node scripts/audit-bundle.mjs 175 25
// 순서: 04_발행과분석/발행대장.md의 행 순서 = 첫 발행 순서(같은 날 글끼리도 구분됨)
// 결과: ../90_운영자료/품질감사/묶음_<시작>-<끝>/
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync, rmSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium } from 'playwright-core';

const SITE = 'https://mathpamine.com';
const POSTS = 'src/content/posts';
const DIST = 'dist';

// 발행 순서
const ledger = readFileSync('../04_발행과분석/발행대장.md', 'utf8');
const order = [];
for (const m of ledger.matchAll(/mathpamine\.com\/([a-z0-9-]+)\//g)) {
  if (!order.includes(m[1]) && existsSync(join(POSTS, m[1], 'index.md'))) order.push(m[1]);
}
const argEnd = Number(process.argv[2]);
const size = Number(process.argv[3]) || 15;
const end = argEnd || Math.floor(order.length / size) * size;
if (end < size || end > order.length) { console.error(`끝번호 ${end} 불가 (발행 ${order.length}편)`); process.exit(1); }
const start = end - size + 1;
const slugs = order.slice(start - 1, end);
const OUT = join('../90_운영자료/품질감사', `묶음_${start}-${end}`);
mkdirSync(OUT, { recursive: true });

// 머리말 읽기(이 사이트 형식에 맞춘 간단 파서)
const parse = (slug) => {
  const src = readFileSync(join(POSTS, slug, 'index.md'), 'utf8').replace(/\r\n/g, '\n');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = m[1], body = m[2];
  const field = (k) => (fm.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm')) ?? [])[1] ?? '';
  const list = (k) => {
    const blk = (fm.match(new RegExp(`^${k}:\\n((?:[ -].*\\n?)*)`, 'm')) ?? [])[1] ?? '';
    return [...blk.matchAll(/slug:\s*"?([\w-]+)"?\s*\n\s*why:\s*"?(.*?)"?\s*$/gm)].map((x) => ({ slug: x[1], why: x[2] }));
  };
  return { title: field('title'), description: field('description'), pubDate: field('pubDate'), category: field('category'),
    heroAlt: field('heroAlt'), prerequisites: list('prerequisites'), related: list('related'), body };
};
const titleOf = (slug) => existsSync(join(POSTS, slug, 'index.md')) ? parse(slug).title : null;

// 본문 → 읽는 사람이 보는 글에 가깝게
const readable = (body) => body
  .replace(/<details[^>]*>\s*<summary>(.*?)<\/summary>/g, '[접힌 칸: "$1" 버튼을 누르면 아래 내용이 펼쳐짐]')
  .replace(/<\/details>/g, '[접힌 칸 끝]')
  .replace(/!\[([^\]]*)\]\([^)]*\)/g, '[그림: $1]')
  .replace(/\]\(\/([a-z0-9-]+)\/?(#[^)]*)?\)/g, (_, s, h) => `](${SITE}/${s}/${h ?? ''})`)
  .replace(/<br\s*\/?>/g, '\n')
  .replace(/\n{3,}/g, '\n\n')
  .trim();

const linkList = (items) => items.map((x) => {
  const t = titleOf(x.slug);
  return t ? `- ${t} (${SITE}/${x.slug}/): ${x.why}` : `- (아직 안 쓴 글: ${x.slug}): ${x.why}`;
}).join('\n');

let md = `# Mathpamine 블로그 글 ${start}~${end}번 (첫 발행 순서)\n\n`
  + `- 만든 날: ${new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10)}\n`
  + `- 본문은 사이트에 보이는 글 그대로입니다. 수식은 $...$(문장 속), $$...$$(따로 줄)로 적힌 LaTeX이고 사이트에서는 수식 모양으로 보입니다.\n`
  + `- [그림: ...]은 그 자리에 있는 그림의 설명(대체 텍스트)입니다. 실제 그림과 화면 모양은 함께 첨부한 PDF(휴대폰 화면)에서 볼 수 있습니다.\n`
  + `- 각 글 끝의 '먼저 읽으면 좋은 글'과 '함께 읽으면 좋은 글'은 사이트 글 아래에 상자로 보이는 내부 링크입니다.\n\n`
  + `## 목록\n\n` + slugs.map((s, i) => `${start + i}. ${titleOf(s)} — ${SITE}/${s}/`).join('\n') + '\n';
slugs.forEach((s, i) => {
  const p = parse(s);
  md += `\n\n${'='.repeat(60)}\n\n## ${start + i}. ${p.title}\n\n`
    + `- 주소: ${SITE}/${s}/\n- 첫 발행일: ${p.pubDate}\n- 분야: ${p.category}\n- 요약(검색 설명): ${p.description}\n`
    + (p.heroAlt ? `- [대표 그림: ${p.heroAlt}]\n` : '')
    + `\n${readable(p.body)}\n`
    + (p.prerequisites.length ? `\n### (글 아래 상자) 먼저 읽으면 좋은 글\n${linkList(p.prerequisites)}\n` : '')
    + (p.related.length ? `\n### (글 아래 상자) 함께 읽으면 좋은 글\n${linkList(p.related)}\n` : '');
});
const mdName = `글모음_${start}-${end}.md`;
writeFileSync(join(OUT, mdName), md);
console.log(`✓ ${mdName} (${(md.length / 1000).toFixed(0)}천 자)`);

// ---- 휴대폰 화면 PDF ----
const browserPath = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
if (!browserPath || !existsSync(DIST)) { console.error('크롬 또는 dist가 없어 PDF는 건너뜀'); process.exit(0); }
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  let p = join(DIST, decodeURIComponent(req.url.split('?')[0].split('#')[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p) || !statSync(p).isFile()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;
const browser = await chromium.launch({ executablePath: browserPath, headless: true });
const W = 390, H = 780, OVERLAP = 40; // 한 장 = 휴대폰 화면 한 장 정도, 잘린 줄이 없도록 조금 겹침

const shots = []; // {n, title, imgs:[base64]}
for (const [i, s] of slugs.entries()) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await page.goto(`${base}/${s}/`, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => 0); // 바깥 통신이 늦어도 멈추지 않게(2026-12-23). 글꼴·그림은 아래에서 따로 기다림
  const box = await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((im) => { im.loading = 'eager'; });
    document.querySelectorAll('details').forEach((d) => { d.open = true; }); // 정답 칸도 펼쳐서 보이기
    await document.fonts.ready;
    await Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; })));
    await Promise.all([...document.images].map((im) => im.decode().catch(() => 0))); // 디코딩 전에 찍혀 빈 상자로 나오던 문제(2026-12-19)
    const a = document.querySelector('article.post') ?? document.querySelector('main');
    const r = a.getBoundingClientRect();
    return { y: r.top + scrollY, h: r.height };
  });
  const imgs = [];
  for (let y = box.y; y < box.y + box.h; y += H - OVERLAP) {
    const h = Math.min(H, box.y + box.h - y);
    const buf = await page.screenshot({ clip: { x: 0, y, width: W, height: h }, fullPage: true, type: 'jpeg', quality: 55 });
    imgs.push({ b64: buf.toString('base64'), h });
  }
  shots.push({ n: start + i, title: titleOf(s), url: `${SITE}/${s}/`, imgs });
  await page.close();
  console.log(`  화면 ${start + i}. ${s} (${imgs.length}장)`);
}

// 5편씩 PDF 하나
const pdfs = [];
for (let k = 0; k < shots.length; k += 5) {
  const part = shots.slice(k, k + 5);
  const html = `<!doctype html><meta charset="utf-8"><style>
    @page { size: ${W + 20}px ${H + 60}px; margin: 0 }
    body { margin: 0; font-family: sans-serif }
    .pg { width: ${W + 20}px; height: ${H + 60}px; box-sizing: border-box; padding: 6px 10px 0; page-break-after: always; overflow: hidden }
    .cap { font-size: 11px; color: #555; height: 34px; line-height: 1.3; overflow: hidden }
    img { width: ${W}px; display: block; border: 1px solid #ddd }
  </style>` + part.map((p) => p.imgs.map((im, j) =>
    `<div class="pg"><div class="cap">${p.n}. ${p.title} (${j + 1}/${p.imgs.length})<br>${p.url}</div><img src="data:image/jpeg;base64,${im.b64}" style="height:${im.h}px"></div>`).join('')).join('');
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  const name = `화면_${part[0].n}-${part.at(-1).n}.pdf`;
  await page.pdf({ path: join(OUT, name), width: `${W + 20}px`, height: `${H + 60}px`, printBackground: true });
  await page.close();
  pdfs.push(name);
  console.log(`✓ ${name} (${(statSync(join(OUT, name)).size / 1e6).toFixed(1)}MB)`);
}
await browser.close();
server.close();
console.log(`완료: ${OUT}`);

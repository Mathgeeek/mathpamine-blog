// 화면 검사: 빌드된 dist를 실제 브라우저(크롬/엣지)로 휴대폰·PC 폭에서 열어 본다.
// 실행: npm run check:render  (먼저 npm run build)   특정 글만: npm run check:render -- <slug> [<slug> ...]
// 찾는 것(오류 → 종료 코드 1):
//   - 문장 속 수식이 윗줄·아랫줄 글자나 다른 수식과 겹침, 글 폭 밖으로 넘침
//   - 페이지 전체가 가로로 넘침(휴대폰에서 옆으로 밀림)
//   - 표·블록 수식이 화면 폭보다 넓어 일부가 잘려 보임(옆으로 밀어야 보임)
//   - 그림이 안 뜸, 사이트 안 링크가 없는 페이지를 가리킴
// 문제가 있으면 render-check/ 폴더에 해당 문단 화면을 저장한다(저장소에는 안 올라감).
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync, mkdirSync, rmSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium } from 'playwright-core';

const DIST = 'dist';
const OUT = process.env.RENDER_OUT || 'render-check'; // 동시에 두 번 돌릴 때는 RENDER_OUT으로 폴더를 나눈다
const VIEWS = [{ name: '휴대폰', w: 390, h: 844 }, { name: 'PC', w: 1280, h: 900 }];
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));

const browserPath = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
if (!browserPath) { console.error('크롬/엣지를 찾지 못했습니다. CHROME_PATH 환경변수로 경로를 알려 주세요.'); process.exit(1); }
if (!existsSync(DIST)) { console.error('dist가 없습니다. 먼저 npm run build'); process.exit(1); }

// dist를 내보내는 작은 서버
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.xml': 'application/xml' };
const fileFor = (url) => {
  let p = join(DIST, decodeURIComponent(url.split('?')[0].split('#')[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  return existsSync(p) && statSync(p).isFile() ? p : null;
};
const server = createServer((req, res) => {
  const p = fileFor(req.url);
  if (!p) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

// 글 페이지 = dist/<slug>/index.html 중 본문(.prose)이 있는 것
const slugs = readdirSync(DIST).filter((d) => existsSync(join(DIST, d, 'index.html'))
  && readFileSync(join(DIST, d, 'index.html'), 'utf8').includes('class="prose')
  && (!only.length || only.includes(d)));

rmSync(OUT, { recursive: true, force: true });
const browser = await chromium.launch({ executablePath: browserPath, headless: true });
const errors = [], warnings = [];
const links = new Map(); // href -> 처음 나온 글

// 글을 4개씩 동시에 연다(2026-12-24). 검사 항목은 한 편씩 볼 때와 같다
const queue = [...slugs];
const checkOne = async (slug) => {
  for (const v of VIEWS) {
    const page = await browser.newPage({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: 2 });
    // 광고(애드센스) 등 외부 요청은 막는다: 계속 통신해서 networkidle이 오지 않음(2026-12-17)
    await page.route((u) => !u.href.startsWith(base), (r) => r.abort());
    await page.goto(`${base}/${slug}/`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
      document.querySelectorAll('details').forEach((d) => { d.open = true; }); // 정답 칸도 검사
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
    });
    const r = await page.evaluate(() => {
      const prose = document.querySelector('.prose');
      const found = [];
      let flag = 0;
      const mark = (el, kind, msg, text) => {
        const blk = el.closest('.katex-display') || el.closest('p,li,td,th,h2,h3,blockquote') || el;
        if (!blk.dataset.rc) blk.dataset.rc = String(flag++);
        found.push({ kind, msg, text: (text ?? blk.textContent).replace(/\s+/g, ' ').trim().slice(0, 60), shot: blk.dataset.rc });
      };
      const noText = (s) => !s.replace(/[\s\u200b]/g, '');
      // 본문 글자(수식 밖) 위치
      const textRects = [];
      const tw = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) {
        if (noText(n.textContent) || n.parentElement.closest('.katex')) continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const c of rg.getClientRects()) textRects.push(c);
      }
      // 문장 속 수식: 실제 글자·분수선이 그려진 범위
      const units = [];
      prose.querySelectorAll('.katex').forEach((k, ki) => {
        if (k.closest('.katex-display')) return;
        k.querySelectorAll('.katex-html > .base').forEach((b) => {
          const line = b.getBoundingClientRect();
          let t = 1e9, bt = -1e9, l = 1e9, rt = -1e9;
          b.querySelectorAll('span').forEach((s) => {
            const leaf = !s.children.length || s.classList.contains('frac-line');
            if (!leaf || (noText(s.textContent) && !s.classList.contains('frac-line'))) return;
            for (const c of s.getClientRects()) {
              if (!c.width || !c.height) continue;
              t = Math.min(t, c.top); bt = Math.max(bt, c.bottom); l = Math.min(l, c.left); rt = Math.max(rt, c.right);
            }
          });
          if (t < 1e9) units.push({ ki, k, line, g: { l, r: rt, t, b: bt } });
        });
      });
      const hit = (a, b) => Math.min(a.r, b.right ?? b.r) - Math.max(a.l, b.left ?? b.l) > 0.5
        && Math.min(a.b, b.bottom ?? b.b) - Math.max(a.t, b.top ?? b.t) > 2;
      const reported = new Set();
      for (const u of units) {
        const other = (c) => { const cy = ((c.top ?? c.t) + (c.bottom ?? c.b)) / 2; return cy < u.line.top || cy > u.line.bottom; };
        const report = (msg) => { if (!reported.has(u.ki)) { reported.add(u.ki); mark(u.k, 'error', msg, u.k.textContent); } };
        if (textRects.some((c) => other(c) && hit(u.g, c))) report('수식이 윗줄/아랫줄 글자와 겹침');
        if (units.some((w) => w.ki !== u.ki && other(w.line) && hit(u.g, w.g))) report('수식이 다른 줄 수식과 겹침');
        const box = (u.k.closest('p,li,td,th,blockquote,h2,h3') || prose).getBoundingClientRect();
        if (u.g.r > box.right + 2 && !u.k.closest('.table-wrap')) report('수식이 글 폭 밖으로 넘침');
      }
      // 가로 넘침: 표·블록 수식이 화면 폭보다 넓으면 휴대폰에서 일부가 잘려 보임(옆으로 밀어야 보임) → 실패
      prose.querySelectorAll('.table-wrap').forEach((d) => {
        if (d.scrollWidth > d.clientWidth + 1) mark(d.querySelector('th,td') || d, 'error', `표가 화면 폭보다 넓어 잘림(${d.scrollWidth}px > ${d.clientWidth}px)`, (d.querySelector('tr')?.textContent));
      });
      prose.querySelectorAll('.katex-display').forEach((d) => {
        if (d.scrollWidth > d.clientWidth + 1) mark(d, 'error', `블록 수식이 화면 폭보다 넓어 잘림(${d.scrollWidth}px > ${d.clientWidth}px)`);
      });
      document.querySelectorAll('img').forEach((i) => { if (!i.naturalWidth) mark(i, 'error', `그림이 안 뜸: ${i.getAttribute('src')}`, i.alt); });
      if (document.documentElement.scrollWidth > window.innerWidth + 1) found.push({ kind: 'error', msg: `페이지가 가로로 넘침(${document.documentElement.scrollWidth}px)`, text: '' });
      const hrefs = [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href'));
      return { found, hrefs };
    });
    for (const h of r.hrefs) if (!links.has(h)) links.set(h, slug);
    for (const f of r.found) {
      const line = `${slug} [${v.name}] ${f.msg}${f.text ? ` — "${f.text}"` : ''}`;
      (f.kind === 'error' ? errors : warnings).push(line);
      if (f.shot !== undefined && f.kind === 'error') {
        mkdirSync(OUT, { recursive: true });
        await page.locator(`[data-rc="${f.shot}"]`).first()
          .screenshot({ path: join(OUT, `${slug}_${v.w}_${f.shot}.png`), timeout: 5000 }).catch(() => {});
      }
    }
    await page.close();
  }
};
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await checkOne(queue.shift()); }));
await browser.close();
server.close();

for (const [h, from] of links) if (!fileFor(h)) errors.push(`${from} 깨진 링크: ${h}`);

if (warnings.length) { console.log(`\n[화면 검사 경고 ${warnings.length}건]`); warnings.forEach((w) => console.log('  - ' + w)); }
if (errors.length) {
  console.error(`\n[화면 검사 실패] ${errors.length}건 (화면: ${OUT}/)`);
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log(`\n[화면 검사 통과] 글 ${slugs.length}편 × 휴대폰·PC: 수식 겹침·넘침, 그림, 사이트 안 링크 이상 없음`);

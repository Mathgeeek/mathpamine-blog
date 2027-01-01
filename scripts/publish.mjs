// 원샷 발행: 03_콘텐츠작업의 완성 글을 사이트로 복사 → 빌드·점검 → 화면 검사 → 글 연결 보고서 → 발행본·발행대장 기록 → (옵션) 커밋·푸시
// 실행(05_블로그사이트에서): node scripts/publish.mjs <작업폴더이름> [<작업폴더이름> ...] [--push]
// 각 작업폴더에 필요한 것:
//   발행.json  {"slug":"monty-hall-problem","contentId":"MP-0002-B1","topicId":"MP-0002","version":"블로그 초안 v2 (GPT 검증 반영)","file":"블로그/초안_v2.md"}
//   file로 지정한 글(머리말 포함, 사이트 index.md 형식), 글이 ./파일명 으로 부르는 그림은 자료/이미지/ 안에
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import { syncRemote, lastWebEdit } from './web-edit-lib.mjs';

const args = process.argv.slice(2);
const push = args.includes('--push');
const folders = args.filter((a) => !a.startsWith('--'));
if (!folders.length) {
  console.error('사용법: node scripts/publish.mjs <작업폴더> [...] [--push]');
  process.exit(1);
}
const ROOT = '..';
const WORK = join(ROOT, '03_콘텐츠작업');
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // KST
const run = (cmd) => execSync(cmd, { stdio: 'inherit', shell: true });

// 사이트에서 직접 고친 내용(/edit/)을 옛 원고로 덮어쓰지 않게: 올리기 전에 원격을 먼저 받고, 겹치면 멈춘다(2027-01-01)
syncRemote();
const clash = folders.filter((f) => {
  const meta = JSON.parse(readFileSync(join(WORK, f, '발행.json'), 'utf8'));
  const web = lastWebEdit(meta.slug);
  return web && meta.webSynced !== web;
});
if (clash.length) {
  console.error(`멈춤: 사이트에서 직접 고친 글이 있어요: ${clash.join(', ')}\n먼저 node scripts/web-edits.mjs ${clash.join(' ')} 로 고친 내용을 원고에 가져오세요.`);
  process.exit(1);
}

const planned = JSON.parse(readFileSync('src/data/planned-posts.json', 'utf8'));
const done = [];
for (const f of folders) {
  const dir = join(WORK, f);
  const meta = JSON.parse(readFileSync(join(dir, '발행.json'), 'utf8'));
  const src = readFileSync(join(dir, meta.file), 'utf8');
  const title = (src.match(/^title:\s*"(.*)"\s*$/m) ?? [])[1] ?? meta.slug;
  const out = join('src/content/posts', meta.slug);
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'index.md'), src);
  const imgs = [...new Set([...src.matchAll(/\.\/([\w.-]+\.(?:jpg|jpeg|png|webp))/gi)].map((m) => m[1]))];
  for (const img of imgs) {
    const p = join(dir, '자료/이미지', img);
    if (!existsSync(p)) throw new Error(`${f}: 그림 없음 ${p}`);
    copyFileSync(p, join(out, img));
  }
  delete planned[meta.slug];
  done.push({ ...meta, folder: f, title, imgs, src });
  console.log(`✓ ${meta.slug}: 글 + 그림 ${imgs.length}장 복사`);
}
writeFileSync('src/data/planned-posts.json', JSON.stringify(planned, null, 2) + '\n');

run('npm run build'); // 실패하면 여기서 멈춤(기호 노출 점검 포함)
run('npm run check:render'); // 휴대폰·PC 화면 검사(수식 겹침·넘침, 그림, 링크). 실패하면 여기서 멈춤
run('npm run links');

// 발행본 보존 + 발행대장
const ledgerPath = join(ROOT, '04_발행과분석/발행대장.md');
let ledger = readFileSync(ledgerPath, 'utf8');
for (const d of done) {
  const name = `${d.folder}_${today}.md`;
  writeFileSync(join(ROOT, '04_발행과분석/발행본', name), d.src);
  if (ledger.includes(`/${d.slug}/`)) continue;
  const row = `| ${d.contentId} | ${d.topicId} | ${d.version} | ${d.title} | Mathpamine 블로그 | ${today} | https://mathpamine.com/${d.slug}/ | [발행본](발행본/${name}) |`;
  const lines = ledger.split('\n');
  let last = -1;
  lines.forEach((l, i) => { if (l.startsWith('| ')) last = i; });
  lines.splice(last + 1, 0, row);
  ledger = lines.join('\n');
}
writeFileSync(ledgerPath, ledger);
console.log('✓ 발행본·발행대장 기록');

// 감사 묶음(글모음 md + 휴대폰 화면 PDF)을 90_운영자료/품질감사/묶음_N-M/에 자동 생성
// 150편까지는 15편 단위, 151번부터는 제작 묶음과 같은 25편 단위(2026-12-19 사용자 결정: 웹 제미나이 감사를 25편마다)
const total = new Set([...ledger.matchAll(/mathpamine\.com\/([a-z0-9-]+)\//g)].map((m) => m[1])
  .filter((s) => existsSync(join('src/content/posts', s, 'index.md')))).size;
// 한 번에 여러 단위를 넘을 때가 있어, 빠진 묶음을 모두 만든다(2026-12-19: 91-105, 121-135 누락 사고)
const units = [];
for (let m = 15; m <= Math.min(150, total); m += 15) units.push([m - 14, m]);
for (let m = 175; m <= total; m += 25) units.push([m - 24, m]);
for (const [s0, m] of units) {
  if (existsSync(join(ROOT, '90_운영자료/품질감사', `묶음_${s0}-${m}`))) continue;
  run(`node scripts/audit-bundle.mjs ${m} ${m - s0 + 1}`);
  console.log(`★ 감사 묶음 ${s0}-${m} 생성 → 글모음 md와 화면 PDF를 드라이브 요청 폴더에 올릴 것`);
}

if (push) {
  // 사이트 파일만 올린다: 새 글 폴더 + 이 스크립트가 고친 파일. git add -A 는 다른 작업의 메모·그림까지 공개 저장소에 올려서 쓰지 않는다(2026-12-16).
  const paths = [...done.map((d) => `src/content/posts/${d.slug}`), 'src/data/planned-posts.json', '글연결_현황.md']
    .filter((p) => existsSync(p));
  run(`git add -- ${paths.map((p) => `"${p}"`).join(' ')}`);
  const stray = execSync('git status --porcelain --untracked-files=all', { encoding: 'utf8' })
    .split('\n').filter((l) => l && !/^[MADR] /.test(l));
  if (stray.length) console.log(`(올리지 않은 파일 ${stray.length}개:)\n${stray.join('\n')}`);
  run(`git commit -q -m "새 글 ${done.length}편: ${done.map((d) => d.slug).join(', ')}" -m "Co-Authored-By: Claude Code <noreply@anthropic.com>"`);
  run('git push -q');
  console.log('✓ 푸시 완료. 1~3분 뒤 https://mathpamine.com 에 반영');
  // 반영되면 네이버·Bing에 새 글 주소를 바로 알린다(IndexNow). 실패해도 발행에는 영향 없음
  try { run(`node scripts/indexnow.mjs ${done.map((d) => d.slug).join(' ')} --wait`); } catch { console.log('IndexNow 알림 실패(발행은 완료)'); }
} else console.log('(--push 없이 실행: 커밋·푸시는 하지 않음)');

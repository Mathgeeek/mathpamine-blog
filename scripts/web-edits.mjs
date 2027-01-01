// 사이트에서 직접 고친 글을 노트북 원고로 가져온다.
//   node scripts/web-edits.mjs                 → 고친 글 목록
//   node scripts/web-edits.mjs <작업폴더> ...   → 사이트의 지금 글을 원고에 덮어쓰고(원고는 .bak으로 남김) 발행.json에 표시
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { syncRemote, lastWebEdit } from './web-edit-lib.mjs';

syncRemote();
const folders = process.argv.slice(2);
if (!folders.length) {
  const log = execFileSync('git', ['-c', 'core.quotepath=false', 'log', '--fixed-strings', '--grep=[웹수정]', '--format=%ad %s', '--date=short'], { encoding: 'utf8' });
  console.log(log.trim() || '사이트에서 직접 고친 글이 없어요.');
}
for (const f of folders) {
  const dir = join('..', '03_콘텐츠작업', f);
  const meta = JSON.parse(readFileSync(join(dir, '발행.json'), 'utf8'));
  const web = lastWebEdit(meta.slug);
  if (!web) { console.log(`${f}: 사이트에서 고친 적 없음`); continue; }
  if (meta.webSynced === web) { console.log(`${f}: 이미 가져옴`); continue; }
  const manuscript = join(dir, meta.file);
  if (existsSync(manuscript)) copyFileSync(manuscript, `${manuscript}.bak`);
  writeFileSync(manuscript, readFileSync(join('src/content/posts', meta.slug, 'index.md')));
  writeFileSync(join(dir, '발행.json'), JSON.stringify({ ...meta, webSynced: web }, null, 2) + '\n');
  console.log(`✓ ${f}: 사이트의 글을 원고로 가져옴 (이전 원고는 .bak)`);
}

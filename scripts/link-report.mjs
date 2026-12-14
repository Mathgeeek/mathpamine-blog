// 글 연결 현황 보고서: 어떤 글이 어떤 글로 연결되는지, 아직 안 쓴 글 중 무엇이 가장 많이 필요한지 정리한다.
// 실행: npm run links  →  글연결_현황.md 생성
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = 'src/content/posts';
const planned = JSON.parse(readFileSync('src/data/planned-posts.json', 'utf8'));
const posts = {};
for (const slug of readdirSync(base)) {
  const f = join(base, slug, 'index.md');
  if (!existsSync(f)) continue;
  const fm = readFileSync(f, 'utf8').split(/^---$/m)[1] ?? '';
  const title = (fm.match(/^title:\s*"?(.*?)"?\s*$/m) ?? [])[1] ?? slug;
  const draft = /^draft:\s*true/m.test(fm);
  const block = (key) => {
    const m = fm.match(new RegExp(`^${key}:\\s*\\n((?:\\s+-.*\\n?|\\s{4,}.*\\n?)*)`, 'm'));
    return m ? [...m[1].matchAll(/slug:\s*"?([\w-]+)"?/g)].map((x) => x[1]) : [];
  };
  posts[slug] = { title, draft, prerequisites: block('prerequisites'), related: block('related') };
}
const inbound = {};
for (const [slug, p] of Object.entries(posts))
  for (const kind of ['prerequisites', 'related'])
    for (const t of p[kind]) (inbound[t] ??= []).push({ from: slug, kind });

const missing = Object.keys(inbound).filter((s) => !posts[s]).sort((a, b) => inbound[b].length - inbound[a].length);
const kindName = { prerequisites: '기초', related: '같이 보기' };
let out = `# 글 연결 현황\n\n자동 생성 파일입니다(npm run links). 직접 고치지 마세요.\n\n`;
out += `## 써야 할 글 (다른 글이 연결해 두었지만 아직 없는 글)\n\n`;
out += missing.length ? `| 주소(slug) | 예정 제목 | 종류 | 연결해 둔 글 수 | 어디서 |\n|---|---|---|---|---|\n` : '없음\n';
for (const s of missing) {
  const pl = planned[s];
  out += `| ${s} | ${pl?.title ?? '(제목 미정: planned-posts.json에 추가 필요)'} | ${pl?.type ?? '-'}${pl?.mpId ? ' ' + pl.mpId : ''} | ${inbound[s].length} | ${inbound[s].map((x) => `${x.from}(${kindName[x.kind]})`).join(', ')} |\n`;
}
out += `\n## 발행된 글\n\n| 글 | 먼저 읽을 글 | 같이 볼 글 | 이 글로 들어오는 연결 |\n|---|---|---|---|\n`;
for (const [s, p] of Object.entries(posts)) {
  const fmt = (l) => l.map((x) => (posts[x] ? x : `${x}(미작성)`)).join(', ') || '-';
  out += `| ${p.title}${p.draft ? ' (초안)' : ''} | ${fmt(p.prerequisites)} | ${fmt(p.related)} | ${(inbound[s] ?? []).length} |\n`;
}
const orphans = Object.keys(posts).filter((s) => !(inbound[s] ?? []).length);
out += `\n## 아무 글도 연결하지 않은 글 (다른 글에서 연결해 주면 좋음)\n\n${orphans.map((s) => `- ${posts[s].title}`).join('\n') || '없음'}\n`;
writeFileSync('글연결_현황.md', out);
console.log(`글연결_현황.md 생성: 발행 ${Object.keys(posts).length}편, 써야 할 글 ${missing.length}편`);

// 빌드 결과 점검: 본문에 마크다운 기호(**, __, $, ```)나 수식 오류가 그대로 보이면 빌드를 실패시킨다.
// 이 점검을 통과하지 못하면 사이트에 올라가지 않는다.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) files.push(p);
  }
})('dist');

const problems = [];
for (const f of files) {
  let html = readFileSync(f, 'utf8');
  const main = html.split('<main')[1]?.split('</main>')[0] ?? '';
  // 취소선은 글에서 쓰지 않는다. 생기면 대개 '100~200' 같은 범위 표기가 잘못 바뀐 것
  const del = main.match(/<(del|s|strike)[\s>][\s\S]*?<\/\1>/);
  if (del) problems.push(`${f}: 취소선(<${del[1]}>) → "${del[0].replace(/<[^>]+>/g, '').slice(0, 40)}" (물결 ~ 범위 표기가 취소선으로 바뀌었는지 확인)`);
  if (main.includes('katex-error')) problems.push(`${f}: 수식 오류(katex-error)`);
  // 수식(katex)·스크립트 제거 후 눈에 보이는 글자만 검사
  const text = main
    .replace(/<span class="katex">[\s\S]*?<\/annotation>/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<[^>]+>/g, ' ');
  for (const [re, name] of [[/\*\*/, '굵게 표시 실패(**)'], [/(^|\s)__\S/, '밑줄 기호(__)'], [/\$/, '수식 기호($)'], [/```/, '코드 기호(```)'], [/\\(frac|times|left|right|cdots)/, 'LaTeX 명령어 노출']]) {
    const m = text.match(re);
    if (m) problems.push(`${f}: ${name} → "…${text.slice(Math.max(0, m.index - 20), m.index + 20).replace(/\s+/g, ' ')}…"`);
  }
}
// 수식 속 줄바꿈이 글자 \n으로 남은 것(2026-12-25: 화면에 n이 찍히고 줄이 안 나뉜 글 2편). 수식 오류로 잡히지 않아 원고에서 찾는다
const N_CMD = /^(eq|e|ot|otin|abla|u|i|mid|geq|leq|eg|exists|parallel|cong|sim|less|gtr|earrow|warrow|atural|subseteq|supseteq|olimits|onumber)$/;
for (const d of readdirSync('src/content/posts')) {
  let md; try { md = readFileSync(join('src/content/posts', d, 'index.md'), 'utf8'); } catch { continue; }
  for (const m of md.matchAll(/(\\+)n([a-zA-Z]*)/g)) {
    if (m[1].length % 2 === 0 || !N_CMD.test(m[2])) problems.push(`${d}: 줄바꿈이 글자 \\n으로 남음 → "${md.slice(Math.max(0, m.index - 20), m.index + 20).replace(/\s+/g, ' ')}"`);
  }
}
if (problems.length) {
  console.error('\n[점검 실패] 화면에 그대로 보이는 기호가 있습니다:\n' + problems.join('\n'));
  process.exit(1);
}
console.log(`[점검 통과] HTML ${files.length}개에서 노출된 마크다운 기호 없음`);

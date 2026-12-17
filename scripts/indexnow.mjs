// IndexNow: 새 글·고친 글 주소를 네이버와 Bing(+Yandex 등 참여 검색엔진)에 바로 알린다. 구글은 참여하지 않는다.
// 사용: node scripts/indexnow.mjs <slug 또는 전체 주소> [...] [--wait]
//   --wait  주소가 실제 사이트에서 열릴 때까지(배포 반영) 최대 6분 기다린 뒤 보낸다. publish.mjs가 푸시 뒤에 쓴다.
import { SITE_URL, INDEXNOW_KEY } from '../src/site.config.mjs';

const args = process.argv.slice(2);
const wait = args.includes('--wait');
const urls = args.filter((a) => !a.startsWith('--')).map((a) => (a.startsWith('http') ? a : new URL(`/${a.replace(/^\/|\/$/g, '')}/`, SITE_URL).href));
if (!INDEXNOW_KEY || urls.length === 0) {
  console.log('IndexNow: 보낼 주소나 키가 없어 건너뜀');
  process.exit(0);
}
const host = new URL(SITE_URL).hostname;
const keyLocation = new URL(`/${INDEXNOW_KEY}.txt`, SITE_URL).href;

if (wait) {
  const deadline = Date.now() + 6 * 60e3;
  const check = [keyLocation, ...urls];
  let pending = check;
  while (pending.length && Date.now() < deadline) {
    const res = await Promise.all(pending.map((u) => fetch(u, { method: 'HEAD', cache: 'no-store' }).then((r) => r.ok).catch(() => false)));
    pending = pending.filter((_, i) => !res[i]);
    if (pending.length) await new Promise((r) => setTimeout(r, 20e3));
  }
  if (pending.length) {
    console.log(`IndexNow: 6분 안에 사이트에 반영되지 않아 건너뜀. 나중에 직접 실행: node scripts/indexnow.mjs ${args.filter((a) => a !== '--wait').join(' ')}`);
    process.exit(0);
  }
}

const body = JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation, urlList: urls });
for (const endpoint of ['https://api.indexnow.org/indexnow', 'https://searchadvisor.naver.com/indexnow']) {
  try {
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body });
    // 200/202 = 받음. 실패해도 발행 자체에는 영향 없음
    console.log(`IndexNow ${new URL(endpoint).hostname}: ${r.status}${r.ok ? ' (접수됨)' : ` ${(await r.text()).slice(0, 120)}`}`);
  } catch (e) {
    console.log(`IndexNow ${new URL(endpoint).hostname}: 보내기 실패 (${e.message})`);
  }
}
console.log(`IndexNow: ${urls.length}개 주소 알림`);

// /api/view 와 /edit/ 만 이 코드가 처리하고, 나머지 주소는 빌드된 정적 파일이 그대로 나간다.
// 날짜(한국 시간)와 조회수만 저장한다. IP 같은 방문자 정보는 남기지 않는다.
import { DurableObject } from 'cloudflare:workers';
import { VIEWS_SHOW, VIEWS_MIN } from '../src/site.config.mjs';
import { handleEdit } from './editor.js';
import editorPage from './editor.html';

const BOT = /bot|crawl|spider|slurp|yeti|daum|headless|lighthouse|preview|facebookexternalhit|curl|wget|python/i;

export class ViewCounter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS views (day TEXT PRIMARY KEY, n INTEGER NOT NULL)');
  }

  today(add) {
    const day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 한국 시간 자정 기준
    const sql = this.ctx.storage.sql;
    if (add) sql.exec('INSERT INTO views (day, n) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET n = n + 1', day);
    return sql.exec('SELECT n FROM views WHERE day = ?', day).toArray()[0]?.n ?? 0;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // 글 고치기(주인만). 권한 검사는 editor.js
    if (url.pathname === '/edit' || url.pathname.startsWith('/edit/')) return handleEdit(request, env, editorPage);
    if (url.pathname !== '/api/view') return env.ASSETS.fetch(request);
    if (request.method !== 'GET' && request.method !== 'POST') return new Response(null, { status: 405 });

    // POST는 조회 1회를 더하고, GET은 읽기만 한다. 다른 사이트에서 보낸 요청과 봇은 더하지 않는다.
    const add = request.method === 'POST'
      && request.headers.get('origin') === url.origin
      && !BOT.test(request.headers.get('user-agent') ?? 'bot');
    const n = await env.VIEWS.get(env.VIEWS.idFromName('site')).today(add);
    // 화면에 보이지 않을 때는 숫자를 내보내지 않는다.
    const count = VIEWS_SHOW && n >= VIEWS_MIN ? n : null;
    return Response.json({ count }, { headers: { 'cache-control': 'no-store' } });
  },
};

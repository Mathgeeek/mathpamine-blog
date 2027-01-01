// 글 고치기 화면(/edit/)과 저장 API(/edit/api/*).
// Cloudflare Access가 앞에서 막지만, 여기서도 로그인 증명(JWT)을 다시 검증한다. 설정이 하나라도 없으면 모두 거절한다.
// 비밀 값(저장소에 넣지 않는다): TEAM_DOMAIN, ACCESS_AUD, OWNER_EMAIL, GITHUB_TOKEN

const REPO = 'Mathgeeek/mathpamine-blog';
const BRANCH = 'main';
const WHO = { name: 'Mathgeeek', email: '210505035+Mathgeeek@users.noreply.github.com' };
export const MARK = '[웹수정]';

const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const jsonPart = (s) => JSON.parse(new TextDecoder().decode(b64url(s)));

let certCache = { domain: '', at: 0, keys: [] };
async function certs(domain, fresh) {
  if (!fresh && certCache.domain === domain && Date.now() - certCache.at < 3600e3) return certCache.keys;
  const r = await fetch(`${domain}/cdn-cgi/access/certs`);
  if (!r.ok) throw new Error('certs');
  certCache = { domain, at: Date.now(), keys: (await r.json()).keys };
  return certCache.keys;
}

export async function verify(request, env) {
  const domain = (env.TEAM_DOMAIN ?? '').replace(/\/+$/, '');
  if (!domain || !env.ACCESS_AUD || !env.OWNER_EMAIL) return false;
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!token) return false;
  try {
    const [h, p, sig, extra] = token.split('.');
    if (!sig || extra !== undefined) return false;
    const head = jsonPart(h);
    if (head.alg !== 'RS256') return false;
    const jwk = (await certs(domain)).find((k) => k.kid === head.kid)
      ?? (await certs(domain, true)).find((k) => k.kid === head.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    if (!(await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(sig), new TextEncoder().encode(`${h}.${p}`)))) return false;
    const c = jsonPart(p);
    const now = Date.now() / 1000;
    return c.iss === domain
      && [c.aud].flat().includes(env.ACCESS_AUD)
      && typeof c.exp === 'number' && c.exp > now
      && (c.nbf === undefined || c.nbf <= now + 60)
      && typeof c.email === 'string' && c.email.toLowerCase() === env.OWNER_EMAIL.trim().toLowerCase();
  } catch {
    return false;
  }
}

class Fail extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const path = (slug) => `src/content/posts/${slug}/index.md`;

async function gh(env, url, init = {}) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/${url}`, {
    ...init,
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
      'user-agent': 'mathpamine-editor',
    },
  });
  if (r.status === 404) throw new Fail(404, '찾을 수 없는 글이에요.');
  if (r.status === 409 || r.status === 422) throw new Fail(409, '그사이 글이 바뀌었어요. 새로 불러온 뒤 다시 고쳐 주세요.');
  if (r.status === 401 || r.status === 403) throw new Fail(502, 'GitHub 열쇠가 만료됐거나 권한이 없어요.');
  if (!r.ok) throw new Fail(502, `GitHub 오류(${r.status})`);
  return r.json();
}

const decode = (b64) => new TextDecoder('utf-8', { ignoreBOM: true }).decode(Uint8Array.from(atob(b64.replace(/\n/g, '')), (c) => c.charCodeAt(0)));
const encode = (text) => {
  let s = '';
  for (const b of new TextEncoder().encode(text)) s += String.fromCharCode(b);
  return btoa(s);
};

async function getFile(env, slug, ref = BRANCH) {
  const f = await gh(env, `contents/${path(slug)}?ref=${encodeURIComponent(ref)}`);
  return { text: decode(f.content), sha: f.sha };
}

// 머리말(--- 사이)과 본문 나누기
export function split(text) {
  const m = text.replace(/\r\n/g, '\n').match(/^(---\n[\s\S]*?\n---\n)([\s\S]*)$/);
  if (!m) throw new Fail(500, '글 머리말을 읽지 못했어요.');
  return { head: m[1], body: m[2] };
}

export function field(head, name) {
  const v = head.match(new RegExp(`^${name}:[ \\t]*(.*)$`, 'm'))?.[1]?.trim() ?? '';
  if (v.startsWith('"')) { try { return JSON.parse(v); } catch { return v.replace(/^"|"$/g, ''); } }
  return v.replace(/^'|'$/g, '');
}

const setField = (head, name, value) => head.replace(new RegExp(`^${name}:.*$`, 'm'), () => `${name}: ${value}`);

const images = (text) => new Set([...text.matchAll(/\.\/[^\s)"']+\.(?:jpe?g|png|webp|gif|svg)/gi)].map((m) => m[0]));

// 고친 값으로 새 파일 내용을 만든다. 바꾸지 않은 머리말 줄은 그대로 둔다.
export function compose(old, { title, description, body, markUpdated }, today) {
  let { head } = split(old);
  for (const [name, value] of [['title', title], ['description', description]]) {
    if (typeof value !== 'string' || !value.trim() || /[\r\n]/.test(value)) throw new Fail(400, '제목과 설명은 한 줄로 적어 주세요.');
    if (value !== field(head, name)) head = setField(head, name, JSON.stringify(value));
  }
  if (typeof body !== 'string' || !body.trim()) throw new Fail(400, '본문이 비어 있어요.');
  if (markUpdated) {
    head = /^updatedDate:/m.test(head)
      ? setField(head, 'updatedDate', today)
      : head.replace(/^pubDate:.*$/m, (line) => `${line}\nupdatedDate: ${today}`);
  }
  const text = head + body.replace(/\r\n/g, '\n').replace(/\n*$/, '\n');
  const had = images(old);
  const added = [...images(text)].filter((i) => !had.has(i));
  if (added.length) throw new Fail(400, `없는 그림을 부르고 있어요: ${added.join(', ')} (그림 바꾸기는 아직 안 돼요)`);
  return old.includes('\r\n') ? text.replace(/\n/g, '\r\n') : text;
}

async function save(env, slug, text, sha, message) {
  const r = await gh(env, `contents/${path(slug)}`, {
    method: 'PUT',
    body: JSON.stringify({ message, content: encode(text), sha, branch: BRANCH, author: WHO, committer: WHO }),
  });
  return { commit: r.commit.sha, sha: r.content.sha };
}

const present = (slug, f) => {
  const { head, body } = split(f.text);
  return { slug, sha: f.sha, title: field(head, 'title'), description: field(head, 'description'), body };
};

const json = (data, status = 200) =>
  Response.json(data, { status, headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' } });

async function api(request, env, url) {
  const route = url.pathname.slice('/edit/api/'.length);
  const q = url.searchParams;
  const input = request.method === 'POST' ? await request.json() : null;
  const slug = input?.slug ?? q.get('slug');
  if (!SLUG.test(slug ?? '')) throw new Fail(400, '글 주소가 올바르지 않아요.');

  if (request.method === 'GET' && route === 'post') return json(present(slug, await getFile(env, slug)));

  if (request.method === 'GET' && route === 'history') {
    const list = await gh(env, `commits?sha=${BRANCH}&path=${encodeURIComponent(path(slug))}&per_page=15`);
    return json(list.map((c) => ({ id: c.sha, date: c.commit.committer.date, message: c.commit.message.split('\n')[0] })));
  }

  // 저장한 내용이 실제 사이트에 반영됐는지: 지금 배포된 커밋이 저장한 커밋과 같거나 뒤인지 본다.
  if (request.method === 'GET' && route === 'live') {
    const commit = q.get('commit') ?? '';
    if (!/^[0-9a-f]{40}$/.test(commit)) throw new Fail(400, '잘못된 요청');
    const r = await env.ASSETS.fetch(new URL('/build.txt', url));
    const built = r.ok ? (await r.text()).trim() : '';
    if (!/^[0-9a-f]{40}$/.test(built)) return json({ live: null });
    if (built === commit) return json({ live: true });
    const cmp = await gh(env, `compare/${commit}...${built}?per_page=1`);
    return json({ live: cmp.status === 'ahead' || cmp.status === 'identical' });
  }

  if (request.method === 'POST' && (route === 'save' || route === 'restore')) {
    const now = await getFile(env, slug);
    if (input.sha !== now.sha) throw new Fail(409, '그사이 글이 바뀌었어요. 새로 불러온 뒤 다시 고쳐 주세요.');
    let text;
    let message = `${MARK} ${slug}`;
    if (route === 'save') {
      const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 한국 시간
      text = compose(now.text, input, today);
    } else {
      if (!/^[0-9a-f]{40}$/.test(input.ref ?? '')) throw new Fail(400, '잘못된 요청');
      text = (await getFile(env, slug, input.ref)).text;
      message += ` (${input.ref.slice(0, 7)} 시점으로 되돌리기)`;
    }
    if (text === now.text) throw new Fail(400, '바뀐 내용이 없어요.');
    return json(await save(env, slug, text, now.sha, message));
  }

  throw new Fail(404, '없는 주소');
}

export async function handleEdit(request, env, page) {
  const url = new URL(request.url);
  if (!(await verify(request, env))) {
    return new Response('권한이 없습니다.', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' } });
  }
  if (url.pathname.startsWith('/edit/api/')) {
    try {
      if (request.method !== 'GET' && request.method !== 'POST') throw new Fail(405, '안 되는 요청');
      // 다른 사이트에서 로그인 상태를 빌려 저장하지 못하게 한다
      if (request.method === 'POST' && (request.headers.get('origin') !== url.origin || !request.headers.get('content-type')?.startsWith('application/json'))) {
        throw new Fail(403, '다른 곳에서 온 요청');
      }
      if (!env.GITHUB_TOKEN) throw new Fail(500, 'GitHub 열쇠가 아직 없어요.');
      return await api(request, env, url);
    } catch (e) {
      return json({ error: e instanceof Fail ? e.message : '저장 중 문제가 생겼어요.' }, e.status ?? 500);
    }
  }
  if (url.pathname !== '/edit' && url.pathname !== '/edit/') return new Response('Not found', { status: 404 });
  const nonce = crypto.randomUUID().replace(/-/g, '');
  return new Response(page.replaceAll('__NONCE__', nonce), {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
      'referrer-policy': 'same-origin',
      'content-security-policy': [
        "default-src 'none'",
        `script-src 'nonce-${nonce}'`,
        "style-src 'unsafe-inline' https://cdn.jsdelivr.net",
        'font-src https://cdn.jsdelivr.net',
        "img-src 'self' https://raw.githubusercontent.com data:",
        "connect-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
        "frame-ancestors 'none'",
      ].join('; '),
    },
  });
}

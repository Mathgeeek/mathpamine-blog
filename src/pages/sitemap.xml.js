// /sitemap.xml: 글 목록을 한 파일로(새 글 찾기용, 날짜 포함). 검색엔진 제출용 정식 사이트맵은 /sitemap-index.xml
import { getPosts } from '../lib/posts';
export async function GET({ site }) {
  const posts = await getPosts();
  const day = (d) => d.toISOString().slice(0, 10);
  const urls = [
    { loc: new URL('/', site).href, lastmod: posts[0] ? day(posts[0].data.pubDate) : undefined },
    { loc: new URL('/posts/', site).href },
    { loc: new URL('/tools/', site).href },
    { loc: new URL('/about/', site).href },
    ...posts.map((p) => ({ loc: new URL(`/${p.id}/`, site).href, lastmod: day(p.data.updatedDate ?? p.data.pubDate) })),
  ];
  const body = urls.map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}

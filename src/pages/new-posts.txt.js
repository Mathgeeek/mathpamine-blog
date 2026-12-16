// /new-posts.txt: 글을 처음 발행한 날짜(pubDate) 순서 목록. 제미나이 아침 점검이 '새 글'과 '고친 글'을 구분하는 데 쓴다.
// sitemap.xml의 lastmod는 고친 날짜로 바뀌므로 새 글 판단에 쓰지 않는다.
import { getPosts } from '../lib/posts';
export async function GET({ site }) {
  const posts = await getPosts(); // pubDate 최신순
  const day = (d) => d.toISOString().slice(0, 10);
  const lines = posts.map((p) => {
    const edited = p.data.updatedDate ? day(p.data.updatedDate) : '-';
    return `${day(p.data.pubDate)} | ${edited} | ${p.data.title} | ${new URL(`/${p.id}/`, site).href}`;
  });
  const head = [
    '# Mathpamine 글 목록 (첫 발행일 최신순)',
    '# 형식: 첫 발행일 | 마지막 수정일(없으면 -) | 제목 | 주소',
    '# 새 글 = 첫 발행일이 기준 날짜 이후인 글. 마지막 수정일만 최근인 글은 고친 글이다.',
    `# 전체 ${posts.length}편`,
    '',
  ];
  // 맨 앞 BOM: 정적 호스팅이 charset 없이 text/plain으로 보내도 브라우저·AI가 UTF-8로 읽게 한다
  return new Response('\uFEFF' + head.concat(lines).join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

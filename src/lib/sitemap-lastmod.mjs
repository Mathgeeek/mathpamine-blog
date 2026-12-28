// 사이트맵에 글마다 실제 날짜를 넣는다. 고친 날(updatedDate), 없으면 올린 날(pubDate).
// 글이 아닌 페이지는 날짜를 넣지 않는다(빌드한 날을 넣으면 구글이 lastmod를 믿지 않게 된다)
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('src/content/posts');

export function sitemapLastmod(item) {
  const slug = new URL(item.url).pathname.replaceAll('/', '');
  const file = path.join(DIR, slug, 'index.md');
  if (!slug || !fs.existsSync(file)) return item;
  const head = fs.readFileSync(file, 'utf8').split(/^---\s*$/m)[1] ?? '';
  const get = (k) => head.match(new RegExp(`^${k}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
  const date = get('updatedDate') ?? get('pubDate');
  return date ? { ...item, lastmod: date } : item;
}

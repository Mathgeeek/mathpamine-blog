// 네이버 안내에 따라 최신 50편만, description에 글 본문 전체를 넣는다(2026-12-28).
import rss from '@astrojs/rss';
import { getImage } from 'astro:assets';
import { getPosts } from '../lib/posts';
import { feedHtml } from '../lib/rss-content.mjs';
import { SITE_NAME, SITE_DESCRIPTION } from '../site.config.mjs';

const FEED_SIZE = 50;
const images = import.meta.glob('../content/posts/*/*.{jpg,jpeg,png,webp,gif,svg}', { import: 'default' });

export async function GET(context) {
  const posts = (await getPosts()).slice(0, FEED_SIZE);
  const absolute = (src) => new URL(src, context.site).href;
  const items = [];
  for (const p of posts) {
    const link = `/${p.id}/`;
    const url = absolute(link);
    const imageUrl = async (src) => {
      if (/^(https?:)?\/\//.test(src) || src.startsWith('/')) return absolute(src);
      const load = images[`../content/posts/${p.id}/${decodeURI(src).replace(/^\.\//, '')}`];
      if (!load) throw new Error(`RSS: 그림을 찾지 못함 ${p.id}/${src}`);
      const meta = await load();
      return absolute((await getImage({ src: meta, width: meta.width, format: 'webp' })).src);
    };
    const body = await feedHtml(p.body ?? '', url, imageUrl);
    items.push({
      title: p.data.title,
      description: `${body}\n<p>원문: <a href="${url}">${url}</a></p>`,
      pubDate: p.data.pubDate,
      link,
    });
  }
  return rss({ title: SITE_NAME, description: SITE_DESCRIPTION, site: context.site, items, customData: '<language>ko</language>' });
}

import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { SITE_NAME, SITE_DESCRIPTION } from '../site.config.mjs';
export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.pubDate, link: `/${p.id}/` })),
    customData: '<language>ko</language>',
  });
}

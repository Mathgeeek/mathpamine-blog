// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkCjkFriendly from 'remark-cjk-friendly';
import rehypeKatex from 'rehype-katex';
import { rehypeTools } from './src/lib/rehype-tools.mjs';
import { rehypeAdSlots } from './src/lib/rehype-ad-slots.mjs';
import { rehypeTables } from './src/lib/rehype-tables.mjs';
import { rehypeExampleBadge } from './src/lib/rehype-example-badge.mjs';
import { rehypeExternalLinks } from './src/lib/rehype-external-links.mjs';
import { rehypeRadicals } from './src/lib/radical.mjs';
import { remarkInlineDisplay } from './src/lib/remark-inline-display.mjs';
import { remarkMathRowGap } from './src/lib/remark-math-rowgap.mjs';
import { sitemapLastmod } from './src/lib/sitemap-lastmod.mjs';
import { SITE_URL } from './src/site.config.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap({ serialize: sitemapLastmod })],
  markdown: {
    // 수식($...$)은 KaTeX로 미리 그려서 넣는다(방문자 브라우저에서 계산 안 함 → 빠름)
    processor: unified({
      // GFM(표·각주 등)은 직접 켠다. singleTilde: false → '100~200'처럼 물결 하나는 취소선이 아니라 그냥 물결로 보인다.
      // (취소선이 필요하면 ~~두 개~~로 쓴다. 기본 설정은 물결 하나 짝도 취소선으로 바꿔서 범위 표기가 깨졌다)
      gfm: false,
      // remarkCjkFriendly: '**약 5.9%**로'처럼 굵은 글씨 바로 뒤에 한글이 붙어도 굵게 처리
      remarkPlugins: [[remarkGfm, { singleTilde: false }], remarkCjkFriendly, remarkMath, remarkMathRowGap, remarkInlineDisplay],
      rehypePlugins: [[rehypeKatex, { output: 'htmlAndMathml', strict: false }], rehypeRadicals, rehypeTables, rehypeExampleBadge, rehypeExternalLinks, rehypeTools, rehypeAdSlots],
    }),
  },
  image: {
    layout: 'constrained',
  },
});

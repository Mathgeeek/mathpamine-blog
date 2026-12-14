// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkCjkFriendly from 'remark-cjk-friendly';
import rehypeKatex from 'rehype-katex';
import { rehypeAdSlots } from './src/lib/rehype-ad-slots.mjs';
import { rehypeTables } from './src/lib/rehype-tables.mjs';
import { remarkInlineDisplay } from './src/lib/remark-inline-display.mjs';
import { SITE_URL } from './src/site.config.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    // 수식($...$)은 KaTeX로 미리 그려서 넣는다(방문자 브라우저에서 계산 안 함 → 빠름)
    processor: unified({
      // remarkCjkFriendly: '**약 5.9%**로'처럼 굵은 글씨 바로 뒤에 한글이 붙어도 굵게 처리
      remarkPlugins: [remarkCjkFriendly, remarkMath, remarkInlineDisplay],
      rehypePlugins: [[rehypeKatex, { output: 'html', strict: false }], rehypeTables, rehypeAdSlots],
    }),
  },
  image: {
    layout: 'constrained',
  },
});

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/posts', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // 검색 결과에 보이는 제목(60자 이내). 없으면 title 사용
      seoTitle: z.string().optional(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.string(),
      tags: z.array(z.string()).default([]),
      heroImage: image(),
      heroAlt: z.string(),
      mpId: z.string().optional(),
      // 교과 개념 글(12묶음부터, 초등·선택 과목 포함): 과정 id(src/data/curriculum.json), 대단원 이름, 과정 안 순서
      course: z.string().optional(),
      unit: z.string().optional(),
      order: z.number().optional(),
      // 글 연결(문어발 구조). slug = 연결할 글의 폴더 이름. 아직 없는 글이면 화면에는 안 나오고 '글연결_현황.md'의 '써야 할 글'에 올라간다.
      // prerequisites: 이 글이 어렵다면 먼저 읽을 기초 개념 글 / related: 같이 보면 좋은 글
      prerequisites: z.array(z.object({ slug: z.string(), why: z.string().optional() })).default([]),
      related: z.array(z.object({ slug: z.string(), why: z.string().optional() })).default([]),
      // 본문 첫 소제목 앞에 넣을 체험 도구 이름(src/lib/rehype-tools.mjs)
      tool: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };

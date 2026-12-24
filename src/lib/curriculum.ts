import data from '../data/curriculum.json';
import type { CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'posts'>;
export const CURRICULUM_CATEGORY = '교과 개념';
export const levels = data.levels as { name: string; courses: string[] }[];
export const courses = data.courses as Record<string, { name: string; fullName: string; subject?: string; old?: string; units: string[] }>;

export const isCurriculum = (p: Post) => !!p.data.course;

/** 화면 제목에 쓰는 과목 이름. '경제 수학 수학'처럼 겹치지 않게 subject가 있으면 그대로 쓴다 */
export const subjectName = (course: string) => courses[course].subject ?? `${courses[course].fullName} 수학`;

/** 과정 하나의 글을 order 순으로 */
export function coursePosts(all: Post[], course: string) {
  return all.filter((p) => p.data.course === course).sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}

/** 과정 → 대단원 → 글 (대단원 순서는 curriculum.json, 목록에 없는 대단원은 뒤에) */
export function courseTree(all: Post[], course: string) {
  const list = coursePosts(all, course);
  const units = [...(courses[course]?.units ?? [])];
  for (const p of list) if (p.data.unit && !units.includes(p.data.unit)) units.push(p.data.unit);
  return units.map((u) => ({ unit: u, posts: list.filter((p) => p.data.unit === u) }));
}

/** 수학 이야기(교과 개념이 아닌 글) 주제별 묶음. 글 수가 많은 주제부터 */
export function storyTopics(all: Post[]) {
  const groups = new Map<string, Post[]>();
  for (const p of all) {
    if (isCurriculum(p) || p.data.category === CURRICULUM_CATEGORY) continue;
    groups.set(p.data.category, [...(groups.get(p.data.category) ?? []), p]);
  }
  return [...groups].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'ko'));
}

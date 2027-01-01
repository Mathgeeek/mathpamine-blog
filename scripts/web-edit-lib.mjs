// 사이트에서 직접 고친 글(/edit/ → 커밋 제목 [웹수정])을 알아내는 공통 함수
import { execFileSync } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

// 원격의 수정분을 먼저 받는다. 받을 수 없으면(겹침·갈라짐) 멈춘다.
export function syncRemote() {
  git('fetch', '-q', 'origin', 'main');
  if (git('rev-list', '--count', 'HEAD..origin/main') === '0') return;
  try {
    git('merge', '--ff-only', '-q', 'origin/main');
  } catch {
    console.error('멈춤: 원격(GitHub)에 새 수정이 있는데 이 폴더에 바로 받을 수 없어요. 겹치는 파일을 확인한 뒤 git pull --rebase --autostash 하세요.');
    process.exit(1);
  }
}

export const lastWebEdit = (slug) =>
  git('log', '-1', '--format=%H', '--fixed-strings', '--grep=[웹수정]', 'HEAD', '--', `src/content/posts/${slug}/index.md`) || null;

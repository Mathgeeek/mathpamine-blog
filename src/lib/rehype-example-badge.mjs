// 본문에서 '예시 A'만 적힌 한 줄 문단을 수채화 느낌의 동그란 배지로 보여 준다(2026-12-22 사용자 요청).
// 쓰는 법: 한 줄에 '예시 A'만 쓰고, 빈 줄 다음부터 예시 내용을 쓴다. '- 예시 A: …'처럼 쓴 옛 글은 바뀌지 않는다.
import { visit } from 'unist-util-visit';
export function rehypeExampleBadge() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'p' || node.children.length !== 1) return;
      const t = node.children[0];
      if (t.type !== 'text' || !/^예시 [A-Z]$/.test(t.value.trim())) return;
      node.properties = { ...node.properties, className: ['example-badge'] };
    });
  };
}

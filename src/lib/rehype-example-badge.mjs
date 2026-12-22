// 본문에서 '예시 A'만 적힌 한 줄 문단을 수채화 느낌의 동그란 배지로 보여 준다(2026-12-22 사용자 요청).
// 쓰는 법: 한 줄에 '예시 A' 또는 '예시 A(짧은 이름)'만 쓰고, 빈 줄 다음부터 예시 내용을 쓴다. 괄호 속 이름은 배지 오른쪽에 나온다.
import { visit } from 'unist-util-visit';
export function rehypeExampleBadge() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'p' || !node.children.length) return;
      const first = node.children[0];
      const last = node.children[node.children.length - 1];
      if (first.type !== 'text' || last.type !== 'text') return;
      const m = first.value.match(/^\s*(예시 [A-Z])(\(|\s*$)/);
      if (!m) return;
      const span = (cls, children) => ({ type: 'element', tagName: 'span', properties: { className: [cls] }, children });
      const out = [span('example-mark', [{ type: 'text', value: m[1] }])];
      if (m[2] === '(') {
        if (!/\)\s*$/.test(last.value)) return;
        first.value = first.value.slice(m[0].length);
        last.value = last.value.replace(/\)\s*$/, '');
        out.push({ type: 'text', value: ' ' }, span('example-label', [...node.children]));
      } else if (node.children.length !== 1) return;
      node.properties = { ...node.properties, className: ['example-badge'] };
      node.children = out;
    });
  };
}

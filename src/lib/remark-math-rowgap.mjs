// 블록 수식 aligned 안에서 '서로 다른 예시' 줄 사이에 간격을 둔다(2026-12-18 사용자 요청).
// 다음 줄이 '&'로 시작하면(= 앞줄 식의 이어짐) 붙여 두고, 새 식으로 시작하면 \\[0.7em]으로 띄운다.
import { visit } from 'unist-util-visit';
const GAP = '\\\\[0.7em]';
export function remarkMathRowGap() {
  return (tree) => {
    visit(tree, 'math', (node) => {
      if (!/\\begin\{(aligned|gathered|array)\}/.test(node.value)) return;
      node.value = node.value.replace(/\\\\(?!\[)(\s*\n\s*)(?=[^&\s\\])/g, (m, ws) => GAP + ws);
      const t = node.data?.hChildren?.[0]?.children?.[0] ?? node.data?.hChildren?.[0];
      if (t && t.type === 'text') t.value = node.value;
    });
  };
}

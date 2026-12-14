// 문장 속 수식($...$)에 분수가 있으면 '한 줄 수식'과 같은 크기(displaystyle)로 그린다.
// 작은 분수는 숫자와 가로선이 붙어 보여 읽기 어렵기 때문.
import { visit } from 'unist-util-visit';
export function remarkInlineDisplay() {
  return (tree) => {
    visit(tree, 'inlineMath', (node) => {
      if (/\\frac|\\dfrac/.test(node.value) && !node.value.includes('\\displaystyle')) {
        node.value = '\\displaystyle ' + node.value;
        const t = node.data?.hChildren?.[0];
        if (t && t.type === 'text') t.value = node.value;
      }
    });
  };
}

// 표를 가로 스크롤 상자로 감싸 휴대폰에서 화면이 깨지지 않게 한다.
import { visit, SKIP } from 'unist-util-visit';
export function rehypeTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent || index == null) return;
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'] },
        children: [node],
      };
      return SKIP;
    });
  };
}

// 다른 사이트로 가는 링크(출처·논문 등)는 새 탭에서 열고, 우리 사이트 안 링크는 같은 창에서 연다.
import { visit } from 'unist-util-visit';
export function rehypeExternalLinks() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      const href = node.tagName === 'a' && node.properties?.href;
      if (typeof href !== 'string' || !/^https?:\/\//.test(href) || /^https?:\/\/(www\.)?mathpamine\./.test(href)) return;
      node.properties.target = '_blank';
      node.properties.rel = ['noopener'];
    });
  };
}

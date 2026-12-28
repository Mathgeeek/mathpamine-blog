// RSS 본문: 원고(마크다운)를 화면용 장식(KaTeX·class·style·광고 자리·체험 도구) 없는 가벼운 HTML로 바꾼다.
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkCjkFriendly from 'remark-cjk-friendly';
import { visit, SKIP } from 'unist-util-visit';
import { texToText } from './tex-to-text.mjs';

// 글 속 그림을 사이트에 만들어진 절대 주소로 바꾼다
function remarkAbsoluteImages() {
  return async (tree, file) => {
    const { imageUrl } = file.data.astro.frontmatter;
    const images = [];
    visit(tree, 'image', (node) => { images.push(node); });
    for (const node of images) node.url = await imageUrl(node.url);
  };
}

function rehypeFeed() {
  return (tree, file) => {
    const { pageUrl } = file.data.astro.frontmatter;
    visit(tree, 'element', (node, index, parent) => {
      const classes = node.properties?.className ?? [];
      const math = node.tagName === 'pre' ? node.children[0] : node;
      const mathClasses = math?.properties?.className ?? [];
      if (mathClasses.includes('language-math') || classes.includes('math-inline') || classes.includes('math-display')) {
        const lines = texToText(toText(math)).split('\n');
        const children = lines.flatMap((value, k) => [...(k ? [{ type: 'element', tagName: 'br', properties: {}, children: [] }] : []), { type: 'text', value }]);
        const display = node.tagName === 'pre' || mathClasses.includes('math-display');
        parent.children.splice(index, 1, ...(display ? [{ type: 'element', tagName: 'p', properties: {}, children }] : children));
        return [SKIP, index];
      }
      for (const key of ['className', 'style', 'id', 'target', 'rel']) delete node.properties[key];
      if (node.tagName === 'a' && typeof node.properties.href === 'string') node.properties.href = new URL(node.properties.href, pageUrl).href;
    });
  };
}
const toText = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(toText).join(''));

let processor;
/** @param {string} markdown 원고 본문 @param {string} pageUrl 글 주소 @param {(src: string) => Promise<string>} imageUrl */
export async function feedHtml(markdown, pageUrl, imageUrl) {
  processor ??= createMarkdownProcessor({
    syntaxHighlight: false,
    gfm: false,
    smartypants: false,
    remarkPlugins: [[remarkGfm, { singleTilde: false }], remarkCjkFriendly, remarkMath, remarkAbsoluteImages],
    rehypePlugins: [rehypeFeed],
  });
  const { code } = await (await processor).render(markdown, { frontmatter: { pageUrl, imageUrl } });
  // 원고에 직접 쓴 <details class="answer">의 class와, XML에 넣을 수 없는 제어 문자는 뺀다
  return code.replace(/(<(?:details|summary|div|span|p)) class="[^"]*"/g, '$1').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
}

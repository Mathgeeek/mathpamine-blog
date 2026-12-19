// 글자 루트(√2, √N, √(a+b))를 막대 있는 근호로 보이게 한다(2026-12-18 사용자 요청).
// 제목·링크 설명·목차처럼 수식(KaTeX)을 쓸 수 없는 곳은 rad()로, 본문 글자는 rehypeRadicals로 처리한다.
// <title>·meta 설명은 검색용이라 그대로 둔다.
export const RAD = /√(\d+(?:\.\d+)?|[A-Za-z][₀-₉]*|\([^()]+\))/g;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const body = (m) => (m.startsWith('(') && m.endsWith(')') ? m.slice(1, -1) : m);

/** 글자 → HTML 문자열(이스케이프 포함). set:html 로 넣는다. */
export function rad(text) {
  if (!text) return '';
  let out = '', i = 0;
  for (const m of String(text).matchAll(RAD)) {
    out += esc(text.slice(i, m.index));
    out += `<span class="rad"><span class="sr-only">√</span><svg class="rad-sign" viewBox="0 0 12 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.6 11.6 L3 10.2 L6.4 19.2 L11.6 0.5 L12 0.5"/></svg><span class="rad-body">${esc(body(m[1]))}</span></span>`;
    i = m.index + m[0].length;
  }
  return out + esc(String(text).slice(i));
}

function split(value) {
  const parts = [];
  let i = 0;
  for (const m of value.matchAll(RAD)) {
    if (m.index > i) parts.push({ type: 'text', value: value.slice(i, m.index) });
    parts.push({
      type: 'element', tagName: 'span', properties: { className: ['rad'] }, children: [
        { type: 'element', tagName: 'span', properties: { className: ['sr-only'] }, children: [{ type: 'text', value: '√' }] },
        { type: 'element', tagName: 'svg', properties: { className: ['rad-sign'], viewBox: '0 0 12 20', preserveAspectRatio: 'none', ariaHidden: 'true' }, children: [
          { type: 'element', tagName: 'path', properties: { d: 'M0.6 11.6 L3 10.2 L6.4 19.2 L11.6 0.5 L12 0.5' }, children: [] },
        ] },
        { type: 'element', tagName: 'span', properties: { className: ['rad-body'] }, children: [{ type: 'text', value: body(m[1]) }] },
      ],
    });
    i = m.index + m[0].length;
  }
  if (i < value.length) parts.push({ type: 'text', value: value.slice(i) });
  return parts;
}

/** 본문 글자 속 √ (KaTeX·코드·그림 설명 밖)를 근호로. */
export function rehypeRadicals() {
  const skip = (n) => n.tagName === 'code' || n.tagName === 'pre' || n.tagName === 'script' || n.tagName === 'style' ||
    (n.properties?.className || []).some((c) => String(c).startsWith('katex'));
  const walk = (node) => {
    if (!node.children) return;
    for (let k = 0; k < node.children.length; k++) {
      const c = node.children[k];
      if (c.type === 'element') { if (!skip(c)) walk(c); continue; }
      if (c.type === 'text' && c.value.includes('√') && RAD.test(c.value)) {
        RAD.lastIndex = 0;
        const parts = split(c.value);
        node.children.splice(k, 1, ...parts);
        k += parts.length - 1;
      }
      RAD.lastIndex = 0;
    }
  };
  return (tree) => walk(tree);
}

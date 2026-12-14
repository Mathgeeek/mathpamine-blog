// 본문 중간 광고 자리: 2번째, 4번째, 6번째 큰 소제목(h2) 바로 앞에 빈 자리를 넣는다.
// 첫 화면 위쪽은 비워 두는 것이 애드센스 권장 배치라서 첫 h2 앞에는 넣지 않는다.
export function rehypeAdSlots() {
  return (tree) => {
    const children = tree.children;
    let h2Count = 0;
    for (let i = 0; i < children.length; i++) {
      const node = children[i];
      if (node.type === 'element' && node.tagName === 'h2') {
        h2Count++;
        if (h2Count >= 2 && h2Count % 2 === 0) {
          children.splice(i, 0, {
            type: 'element',
            tagName: 'div',
            properties: { className: ['ad-slot'], dataAdSlot: 'in-article' },
            children: [],
          });
          i++;
        }
      }
    }
  };
}

// 글 머리말에 tool: 이름 이 있으면 첫 h2 앞에 체험 도구를 넣는다.
// 본문 파일이 아니라 머리말로 지정하므로, 글을 고쳐 써도 도구가 사라지지 않는다.
// 움직이는 부분은 public/tools/<이름>.js
const TOOLS = {
  'monty-hall': `<section class="mp-tool" id="tool-monty-hall" aria-label="몬티 홀 직접 해 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">문을 하나 골라 보세요. 차는 한 곳에만 있어요.</p>
<div class="tool-doors">
<button type="button" data-door="0"><b>A</b><span></span></button>
<button type="button" data-door="1"><b>B</b><span></span></button>
<button type="button" data-door="2"><b>C</b><span></span></button>
</div>
<div class="tool-row" data-choice>
<button type="button" data-act="switch" disabled>바꾼다</button>
<button type="button" data-act="stay" disabled>그대로 둔다</button>
<button type="button" data-act="next" disabled>다음 판</button>
</div>
<table class="tool-score">
<thead><tr><th scope="col">선택</th><th scope="col">이긴 판</th><th scope="col">이긴 비율</th></tr></thead>
<tbody>
<tr><th scope="row">바꾼다</th><td data-n="switch">0 / 0</td><td data-r="switch">-</td></tr>
<tr><th scope="row">그대로 둔다</th><td data-n="stay">0 / 0</td><td data-r="stay">-</td></tr>
</tbody>
</table>
<div class="tool-row">
<button type="button" data-act="auto">100판씩 한꺼번에 해 보기</button>
<button type="button" data-act="reset">기록 지우기</button>
</div>
<label class="tool-check"><input type="checkbox" data-blind> 사회자도 차가 어디 있는지 모른다</label>
<p class="tool-help">몇 판만 하면 비율이 들쭉날쭉해요. 수백 판이 쌓이면 바꾸는 쪽은 3분의 2(약 67%), 그대로 두는 쪽은 3분의 1(약 33%) 근처로 모입니다. 아래 칸을 켜면 사회자가 아무 문이나 열고, 차가 나온 판은 세지 않아요. 그때는 두 쪽이 모두 절반 근처가 됩니다.</p>
</section>`,
};

export function rehypeTools() {
  return (tree, file) => {
    const name = file.data.astro?.frontmatter?.tool;
    if (!name) return;
    if (!TOOLS[name]) throw new Error(`알 수 없는 체험 도구: ${name}`);
    const i = tree.children.findIndex((n) => n.type === 'element' && n.tagName === 'h2');
    tree.children.splice(i < 0 ? tree.children.length : i, 0, { type: 'raw', value: TOOLS[name] });
  };
}

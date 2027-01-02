// 글 머리말에 tool: 이름 이 있으면 h2 앞에 체험 도구를 넣는다(위치는 아래 BEFORE).
// 본문 파일이 아니라 머리말로 지정하므로, 글을 고쳐 써도 도구가 사라지지 않는다.
// 움직이는 부분은 public/tools/<이름>.js
export const TOOLS = {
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
  'prisoners-loop': `<section class="mp-tool" id="tool-prisoners-loop" aria-label="죄수 100명 직접 해 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">쪽지를 섞으면 가장 긴 고리가 색으로 나타나요.</p>
<div class="tool-boxes" data-boxes aria-hidden="true"></div>
<div class="tool-row">
<button type="button" data-act="one">쪽지 다시 섞기</button>
<button type="button" data-act="many">1,000판 한꺼번에 해 보기</button>
<button type="button" data-act="reset">기록 지우기</button>
</div>
<table class="tool-score">
<thead><tr><th scope="col">작전</th><th scope="col">모두 성공한 판</th><th scope="col">비율</th></tr></thead>
<tbody>
<tr><th scope="row">쪽지를 따라간다</th><td data-n="loop">0 / 0</td><td data-r="loop">-</td></tr>
<tr><th scope="row">아무거나 50개 연다</th><td data-n="free">0 / 0</td><td data-r="free">-</td></tr>
</tbody>
</table>
<p class="tool-help">칸의 숫자는 상자 번호예요. 색칠한 상자들이 한 고리이고, 색칠한 칸이 50개를 넘으면 실패합니다. 판이 쌓일수록 따라가는 쪽은 31% 근처로 모이고, 아무거나 여는 쪽은 몇 번을 눌러도 0에서 움직이지 않을 거예요.</p>
</section>`,
  'sector-double': `<section class="mp-tool" id="tool-sector-double" aria-label="중심각을 2배로 늘려 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">중심각을 바꿔 가며, 각이 2배가 될 때 함께 2배가 되지 않는 것을 찾아보세요.</p>
<div class="tool-sectors" data-pic></div>
<label class="tool-range">중심각 <b data-deg>60°</b><input type="range" min="10" max="150" step="10" value="60" data-angle></label>
<table class="tool-score">
<thead><tr><th scope="col">반지름 6 cm</th><th scope="col" data-h="1">60°</th><th scope="col" data-h="2">120°</th><th scope="col">몇 배</th></tr></thead>
<tbody>
<tr><th scope="row">호의 길이</th><td data-v="arc1"></td><td data-v="arc2"></td><td data-v="arcr"></td></tr>
<tr><th scope="row">넓이</th><td data-v="area1"></td><td data-v="area2"></td><td data-v="arear"></td></tr>
<tr><th scope="row">현의 길이</th><td data-v="ch1"></td><td data-v="ch2"></td><td data-v="chr"></td></tr>
</tbody>
</table>
<p class="tool-help">길이의 단위는 cm, 넓이의 단위는 cm²이고 소수 둘째 자리까지 나타낸 값이에요. 중심각을 100°보다 크게 하면 현은 어떻게 될까요? 그림에서 주황색이 호, 초록색이 현이에요.</p>
</section>`,
  'birthday-room': `<section class="mp-tool" id="tool-birthday-room" aria-label="생일이 겹치는지 직접 해 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">사람들이 방에 들어왔어요. 같은 생일이 있으면 색이 칠해져요.</p>
<label class="tool-range">모인 사람 <b data-count>23명</b><input type="range" min="2" max="60" step="1" value="23" data-size></label>
<div class="tool-people" data-people></div>
<div class="tool-row">
<button type="button" data-act="one">새 방 만들기</button>
<button type="button" data-act="many">1,000번 한꺼번에 해 보기</button>
<button type="button" data-act="reset">기록 지우기</button>
</div>
<table class="tool-score">
<thead><tr><th scope="col">찾는 것</th><th scope="col">있었던 방</th><th scope="col">비율</th><th scope="col">계산한 값</th></tr></thead>
<tbody>
<tr><th scope="row">누구든 두 사람</th><td data-n="any">0 / 0</td><td data-r="any">-</td><td data-t="any">50.7%</td></tr>
<tr><th scope="row">첫 사람(나)과 같은 사람</th><td data-n="me">0 / 0</td><td data-r="me">-</td><td data-t="me">5.9%</td></tr>
</tbody>
</table>
<p class="tool-help">첫 번째 칸이 '나'예요. 생일은 2월 29일을 뺀 365일 가운데 아무 날이나 같은 확률로 뽑아요. 사람 수를 바꾸면 기록은 새로 시작합니다.</p>
</section>`,
  'benford-count': `<section class="mp-tool" id="tool-benford-count" aria-label="맨 앞자리 직접 세어 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">수를 만드는 방법을 고르고, 맨 앞자리를 세어 보세요.</p>
<div class="tool-row" data-modes>
<button type="button" data-mode="2" aria-pressed="true">2씩 곱하기</button>
<button type="button" data-mode="3" aria-pressed="false">3씩 곱하기</button>
<button type="button" data-mode="1.1" aria-pressed="false">10%씩 늘리기</button>
<button type="button" data-mode="flat" aria-pressed="false">1~999에서 아무거나</button>
</div>
<div class="tool-row">
<button type="button" data-add="10">10개 더</button>
<button type="button" data-add="100">100개 더</button>
<button type="button" data-add="1000">1,000개 더</button>
<button type="button" data-act="reset">지우기</button>
</div>
<table class="tool-score tool-digits">
<thead><tr><th scope="col">맨 앞</th><th scope="col">센 비율</th><th scope="col"></th><th scope="col">벤포드</th></tr></thead>
<tbody data-rows></tbody>
</table>
<p class="tool-help">주황 막대가 지금 센 비율이고, 검은 눈금이 벤포드 법칙의 값이에요. 곱해서 만든 수는 눈금 가까이 가지만, 1~999에서 아무거나 뽑으면 아홉 숫자가 모두 11% 근처에 머뭅니다.</p>
</section>`,
  'block-pi': `<section class="mp-tool" id="tool-block-pi" aria-label="블록 충돌 횟수 직접 세어 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">작은 블록은 1kg이에요. 큰 블록의 무게를 고르고, 정말 그만큼 부딪히는지 세어 보세요.</p>
<div class="tool-row" data-mass></div>
<p class="tool-big"><span data-count>0</span>번</p>
<div class="tool-pair"><canvas data-track width="600" height="300" role="img" aria-label="벽과 두 블록"></canvas><canvas data-circle width="400" height="300" role="img" aria-label="두 블록의 속도를 나타낸 점이 원 위를 옮겨 다니는 그림"></canvas></div>
<div class="tool-row"><button type="button" class="tool-go" data-act="run">밀어 보기</button></div>
<table class="tool-score"><thead><tr><th scope="col">큰 블록</th><th scope="col">충돌 횟수</th></tr></thead><tbody data-score></tbody></table>
<p class="tool-help">원 그림의 점은 두 블록의 속도예요. 부딪힐 때마다 원 위의 다른 곳으로 옮겨 가요. 100배씩 무겁게 하면 횟수의 자릿수가 하나씩 늘어나는데, 10kg은 어떨까요?</p>
</section>`,
  'circle-cut': `<section class="mp-tool" id="tool-circle-cut" aria-label="원 위의 점을 이어 조각 세어 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">원 위에 점을 찍고 모두 이으면 원이 몇 조각으로 나뉠까요? 점을 하나씩 늘려 보세요.</p>
<canvas class="tool-square" data-cv width="600" height="600" role="img" aria-label="원 위의 점을 모두 이어 나눈 조각"></canvas>
<p class="tool-big"><span data-count>1</span>조각</p>
<table class="tool-score"><thead><tr><th scope="col">점</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th></tr></thead><tbody><tr><th scope="row">조각</th><td data-t="1"></td><td data-t="2"></td><td data-t="3"></td><td data-t="4"></td><td data-t="5"></td><td data-t="6"></td></tr></tbody></table>
<div data-guess hidden><p>점 6개면 몇 조각일까요? 먼저 골라 보세요.</p><div class="tool-row" data-opts></div></div>
<div class="tool-row"><button type="button" class="tool-go" data-act="next">점 하나 더 찍기</button><button type="button" data-act="reset">처음부터</button></div>
<p class="tool-verdict" data-verdict></p>
</section>`,
  'paper-fold': `<section class="mp-tool" id="tool-paper-fold" aria-label="종이를 계속 접어 보기">
<p class="tool-title">직접 해 보기</p>
<p class="tool-msg" data-msg aria-live="polite">두께 0.1mm 종이를 계속 접을 수 있다고 해 볼게요. 에베레스트산보다 높아지는 건 몇 번째일까요?</p>
<div class="tool-row" data-opts></div>
<p class="tool-big"><span data-n>0</span>번 접으면 <span data-h>0.1mm</span></p>
<p class="tool-mark" data-mark></p>
<div class="tool-row"><button type="button" data-act="one">한 번 접기</button><button type="button" class="tool-go" data-act="all">달까지 접기</button><button type="button" data-act="reset">처음부터</button></div>
<p class="tool-verdict" data-verdict></p>
<p class="tool-help">계산으로만 해 보는 거예요. 진짜 종이는 몇 번만 접어도 더 접히지 않아요.</p>
</section>`,
};
// 도구를 몇 번째 h2 앞에 넣을지(0부터). 적지 않으면 첫 h2 앞
const BEFORE = { 'prisoners-loop': 1, 'sector-double': 2 };

export function rehypeTools() {
  return (tree, file) => {
    const name = file.data.astro?.frontmatter?.tool;
    if (!name) return;
    if (!TOOLS[name]) throw new Error(`알 수 없는 체험 도구: ${name}`);
    const h2 = tree.children.flatMap((n, k) => (n.type === 'element' && n.tagName === 'h2' ? [k] : []));
    const i = h2[BEFORE[name] ?? 0] ?? -1;
    tree.children.splice(i < 0 ? tree.children.length : i, 0, { type: 'raw', value: TOOLS[name] });
  };
}

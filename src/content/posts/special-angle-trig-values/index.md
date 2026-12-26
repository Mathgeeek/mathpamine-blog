---
course: middle-3
unit: "도형과 측정"
order: 14
title: "30°, 45°, 60° 삼각비 값: 외우지 말고 삼각형 두 개로"
seoTitle: "특수각 삼각비 값 30° 45° 60° 유도 (중3 수학)"
description: "30°, 45°, 60°의 삼각비는 정사각형 반쪽과 정삼각형 반쪽에 모두 들어 있어요. 표를 외우는 대신 그려서 꺼내고, tan 90°가 없는 이유도 알아봅니다."
pubDate: 2026-12-23
updatedDate: 2026-12-26
category: "교과 개념"
tags: ["중3 수학", "특수각 삼각비", "삼각비의 값", "sin cos tan", "사분원", "직각삼각형"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중3 수학 도형과 측정 단원의 글 표지. 제목 '특수각의 삼각비', 부제 '30도, 45도, 60도'"
prerequisites:
  - slug: trigonometric-ratios
    why: "예각의 sin, cos, tan 정의를 알아야 특수각 값을 구해요."
  - slug: pythagorean-theorem-basics
    why: "정사각형과 정삼각형을 반으로 잘랐을 때 나머지 변을 구할 때 써요."
  - slug: calculating-with-radicals
    why: "√2, √3이 들어간 분수의 분모를 유리화하고 계산할 때 필요해요."
related:
  - slug: trigonometric-functions
    why: "고등 수학에서는 이 특수각 값을 90° 너머의 일반각으로 넓혀요."
---

삼각자 세트에는 늘 두 종류가 들어 있어요.\
하나는 $45^\circ$짜리, 하나는 $30^\circ$와 $60^\circ$짜리.

왜 하필 이 두 개일까요?

하나는 정사각형을 반으로 자른 것이고, 하나는 정삼각형을 반으로 자른 거예요.\
가장 반듯한 도형 둘의 반쪽이니 변의 길이도 깔끔합니다.

![왼쪽에 한 변이 1인 정사각형을 대각선으로 반 자른 45°-45°-90° 직각삼각형(변 1, 1, √2)과 오른쪽에 한 변이 2인 정삼각형을 반 자른 30°-60°-90° 직각삼각형(변 1, √3, 2)을 나란히 그린 도식](./02-special-triangles.jpg)

한 변이 1인 정사각형을 대각선으로 자르면 세 변은 1, 1, $\sqrt2$.\
한 변이 2인 정삼각형을 반으로 자르면 세 변은 1, $\sqrt3$, 2예요. 둘 다 [피타고라스 정리](/pythagorean-theorem-basics/)로 나옵니다.

이 두 삼각형에서 [삼각비](/trigonometric-ratios/)를 읽으면 돼요.\
$45^\circ$의 $\sin$은 $\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$, $\tan$은 1.\
$30^\circ$의 $\sin$은 $\frac12$, $60^\circ$의 $\sin$은 $\frac{\sqrt3}{2}$.

두 번째 삼각형에서 어느 변이 1이고 어느 변이 $\sqrt3$인지 헷갈리면, 작은 각이 짧은 변을 바라본다는 것만 떠올리세요. $30^\circ$가 1을 봅니다.

| | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\sin$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ |
| $\cos$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ |
| $\tan$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ |

$\sin$의 분자를 $\sqrt1$, $\sqrt2$, $\sqrt3$으로 보면 규칙이 있고, $\cos$은 그걸 거꾸로 읽은 거예요.\
자주 쓰는 값이라 결국 외우게 되지만, 잊어버렸을 때 다시 그릴 수 있으면 마음이 편합니다.

그런데 $60^\circ$가 $30^\circ$의 두 배라고 $\sin$도 두 배가 되지는 않네요. $\frac12$의 두 배면 1인데 $\frac{\sqrt3}{2}$은 약 0.87이에요.

## 0°와 90°는 어떻게 할까

각이 $0^\circ$나 $90^\circ$면 직각삼각형을 그릴 수가 없어요. 납작해지거나 서 버리니까요.\
그래서 반지름이 1인 원의 4분의 1을 빌려 옵니다.

![중심이 O이고 반지름이 1인 사분원 위에 30°와 60°의 반직선을 긋고, 수선 AB(sin), 밑변 OB(cos), 접선 CD(tan)의 길이를 표시한 도식. 90°에서 반직선이 접선 x=1과 평행해 만나지 않음을 표시](./03-quarter-circle.jpg)

빗변이 반지름, 즉 1이에요. 1로 나누는 건 안 나누는 것과 같으니 $\sin$은 높이 $\overline{AB}$, $\cos$은 가로 $\overline{OB}$ 그 자체입니다.\
$\tan$은 이웃변이 1이 되도록 오른쪽에 세운 선분 $\overline{CD}$의 길이고요.

이제 각을 줄여 볼까요. $0^\circ$에 가까워지면 높이는 0으로, 가로는 1로 갑니다.

$$
\sin0^\circ=0,\quad \cos0^\circ=1,\quad \tan0^\circ=0
$$

각을 $90^\circ$로 키우면 높이가 1, 가로가 0이 되어 $\sin90^\circ=1$, $\cos90^\circ=0$이에요.

$\tan$은 어떻게 될까요?\
$\overline{CD}$가 점점 길어지다가, $90^\circ$가 되면 반지름을 늘인 선이 세로선과 나란해져서 영영 만나지 않습니다. 만나는 점이 없으니 길이도 없죠.\
$\tan90^\circ$의 값은 **정할 수 없어요**. 0도 아니고, 아주 큰 어떤 수도 아닙니다.

## 섞여 있어도 두 삼각형

$\angle B=45^\circ$, $\angle C=60^\circ$, $\overline{AC}=8$ cm인 삼각형에서 $\overline{BC}$를 구해 볼게요.

![삼각형 ABC에서 꼭짓점 A에서 밑변 BC에 수선의 발 H를 내린 도형. 각 B는 45°, 각 C는 60°, AC는 8 cm, AH는 4√3 cm, BH는 4√3 cm, CH는 4 cm로 표기됨](./04-example-triangle.jpg)

직각이 없지만, $A$에서 수선을 내리면 삼각자 두 개가 나란히 놓여요.

오른쪽은 빗변이 8인 $30^\circ$, $60^\circ$짜리니까 밑변은 반인 4, 높이는 $4\sqrt3$.\
왼쪽은 $45^\circ$짜리니까 밑변이 높이와 같은 $4\sqrt3$.\
$\overline{BC}=4+4\sqrt3$ cm예요.

각이 $30^\circ$, $45^\circ$, $60^\circ$인데 직각이 안 보이면 수선부터 내려 보세요.

$\sin50^\circ$, $\cos50^\circ$, $\tan50^\circ$를 작은 것부터 차례로 늘어놓을 수 있을까요?\
값을 몰라도 됩니다.

<details class="answer">
<summary>정답 보기</summary>

$\cos50^\circ<\sin50^\circ<\tan50^\circ$예요.

$45^\circ$에서는 $\sin$과 $\cos$이 $\frac{\sqrt2}{2}$로 같고 $\tan$은 1이죠.\
각이 커지면 $\cos$은 작아지고 $\sin$과 $\tan$은 커져요. 그러니 $\cos$은 $\frac{\sqrt2}{2}$보다 작고, $\sin$은 $\frac{\sqrt2}{2}$와 1 사이, $\tan$은 1보다 큽니다.

</details>

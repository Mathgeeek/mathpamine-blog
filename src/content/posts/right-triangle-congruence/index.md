---
course: middle-2
unit: "도형과 측정"
order: 18
title: "직각삼각형의 합동 조건 RHA와 RHS, 각의 이등분선"
seoTitle: "직각삼각형 합동 조건 RHA·RHS 증명과 각의 이등분선 (중2 수학)"
description: "두 변과 끼인각이 아닌 각으로는 합동이 안 되는데 직각이면 왜 될까요? RHS와 RHA 합동을 설명하고, 각의 이등분선의 성질까지 찾아봅니다."
pubDate: 2026-12-23
updatedDate: 2026-12-27
category: "교과 개념"
tags: ["중2 수학", "직각삼각형 합동", "RHA 합동", "RHS 합동", "각의 이등분선", "빗변"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중2 수학 도형과 측정 단원의 글 표지. 제목 '직각삼각형의 합동', 부제 'RHA, RHS와 각의 이등분선'"
prerequisites:
  - slug: triangle-congruence
    why: "RHA 합동을 중1 때 배운 ASA 합동으로 연결해 증명해요."
  - slug: isosceles-triangle-properties
    why: "RHS 합동을 두 직각삼각형을 붙여 만든 이등변삼각형으로 증명해요."
related:
  - slug: pythagorean-theorem-basics
    why: "피타고라스 정리는 중2 뒤 단원에서 배우므로 RHS 증명에는 쓰지 않아요."
---

길이가 같은 사다리 두 개를 벽에 기대 놓았어요.\
둘 다 벽의 같은 높이에 닿아 있습니다. 그럼 바닥에서 벽까지의 거리도 같을까요?

같을 것 같죠. 실제로도 같아요.

그런데 [삼각형의 합동 조건](/triangle-congruence/)으로 설명하려고 하면 조금 이상합니다.\
아는 것은 사다리의 길이, 닿은 높이, 그리고 벽과 바닥이 이루는 직각이에요. 두 변과 한 각인데, 직각은 두 변 **사이**에 있지 않아요.\
이건 안 된다고 했던 SSA잖아요.

직각일 때는 왜 괜찮을까요?

## 등을 맞대 보면

사다리와 벽과 바닥이 만드는 직각삼각형 두 개를 가져와서, 길이가 같은 벽 쪽 변끼리 맞대어 붙여 볼게요. 하나는 뒤집어서요.

![두 직각삼각형을 길이 4인 변 AC에 맞대어 붙인 이등변삼각형 ABE. 꼭짓점 A, B, C(F), E가 있고 빗변 AB = 5, AE = 5이며 점 C(F)의 양쪽 직각과 두 밑각 ∠B, ∠E의 같은 각 표시가 있음](./02-rhs-proof.jpg)

직각과 직각이 만나서 $180^\circ$가 되니 아래쪽이 꺾이지 않고 한 직선이 돼요.\
그래서 두 삼각형을 합친 모양이 커다란 삼각형 $ABE$가 됩니다.

사다리의 길이가 같았으니 $\overline{AB}=\overline{AE}$. [이등변삼각형](/isosceles-triangle-properties/)이네요.\
그럼 두 밑각 $\angle B$와 $\angle E$가 같아요.

이제 각이 하나 더 생겼습니다.\
직각이 같고 $\angle B=\angle E$이니 남은 한 각도 같고, 사다리와 그 양 끝 각이 같아서 합동이에요.

직각이 아니었다면 맞붙였을 때 아래쪽이 꺾여서 삼각형이 되지 않았을 거예요. 직각만의 특별한 점이 바로 여기 있었던 겁니다.

([피타고라스 정리](/pythagorean-theorem-basics/)를 알면 남은 한 변의 길이를 계산해서 보일 수도 있어요. 그건 조금 뒤에 배웁니다.)

## RHS와 RHA

직각삼각형에서 직각과 마주 보는 가장 긴 변을 **빗변**이라고 해요. 사다리가 빗변이었죠.

방금 한 것처럼 빗변과 다른 한 변이 같은 두 직각삼각형은 합동이고, 이것을 **RHS 합동**이라고 부릅니다.\
R은 직각(right angle), H는 빗변(hypotenuse), S는 변(side)이에요.

빗변과 한 예각이 같을 때도 합동이에요. **RHA 합동**이라고 합니다.\
이건 더 간단해요. 직각이 같고 한 예각이 같으면 남은 예각도 같으니, 빗변의 양 끝 각이 모두 같아져서 ASA 합동이 되거든요.

둘 다 H가 들어 있어요. **빗변이 같다는 걸 꼭 확인해야 합니다.**\
직각을 낀 두 변이 같다면 합동이긴 하지만 그건 RHS가 아니라 SAS예요.

## 각의 이등분선

각을 반으로 나누는 선 위에 점 $P$를 하나 잡아요.\
$P$에서 두 변까지의 거리는 어떨까요?

![∠XOY의 이등분선 OP 위의 점 P에서 두 변 OX, OY에 내린 수선의 발 A, B를 나타낸 도형. ∠AOP와 ∠BOP에 같은 각 표시, ∠OAP와 ∠OBP에 직각 표시, 두 수선 PA와 PB에 같은 길이 표시가 있음](./03-angle-bisector.jpg)

거리는 수직으로 재야 하니 수선을 내리면 직각삼각형이 두 개 생겨요.\
$\overline{OP}$는 같이 쓰는 빗변이고, 반으로 나눈 각이 같으니 RHA 합동입니다.

그래서 $\overline{PA}=\overline{PB}$. **각의 이등분선 위의 점은 두 변에서 같은 거리에 있어요.**

거꾸로도 돼요. 두 변에서 같은 거리에 있는 점이라면 $\overline{PA}=\overline{PB}$이고 빗변을 같이 쓰니 RHS 합동, 그래서 두 각이 같습니다.\
이 점은 각의 이등분선 위에 있어야 하는 거죠.

RHA와 RHS가 한 번씩 사이좋게 쓰였네요.

## 숨어 있는 합동 찾기

이번 그림은 시험에 자주 나오는 모양이에요.

![직선 l 위의 점 C를 꼭짓점으로 하는 직각이등변삼각형 ABC에서 A, B로부터 직선 l에 수선을 내려 발 D, E를 잡은 도형. AD = 3, DC = 5, CE = 3, BE = 5이고 ∠ACB, ∠ADC, ∠CEB에 직각 표시, ∠CAD와 ∠BCE, ∠ACD와 ∠CBE에 같은 각 표시가 있음](./04-rha-line-problem.jpg)

삼각형 $ABC$는 $\angle C=90^\circ$이고 $\overline{CA}=\overline{CB}$예요.\
$C$를 지나는 직선에 $A$와 $B$에서 수선을 내렸더니 $\overline{AD}=3$, $\overline{BE}=5$입니다. $\overline{DE}$는 얼마일까요?

직각삼각형 $ADC$와 $CEB$를 보세요.\
빗변은 같아요. $\overline{AC}=\overline{CB}$니까요.

예각은 어떨까요?\
$C$에서 직선 위의 세 각을 더하면 $180^\circ$인데 가운데가 $90^\circ$이니, 양옆의 $\angle ACD$와 $\angle BCE$를 더하면 $90^\circ$예요.\
삼각형 $ADC$ 안에서도 $\angle ACD$와 $\angle CAD$를 더하면 $90^\circ$고요.\
같은 $\angle ACD$에 더해서 똑같이 $90^\circ$가 됐으니 $\angle CAD=\angle BCE$입니다.

RHA 합동이네요. 그러면 $\overline{DC}=\overline{BE}=5$, $\overline{CE}=\overline{AD}=3$이라서 $\overline{DE}=8$이에요.

짝을 맞출 때 조심하세요. 3 옆에 3이 붙는 게 아니라 서로 엇갈려 있습니다.

$\angle C=90^\circ$인 직각삼각형 $ABC$에서 $\angle A$의 이등분선이 $\overline{BC}$와 $D$에서 만나요.\
$\overline{AB}=10$ cm, $\overline{CD}=3$ cm일 때 삼각형 $ABD$의 넓이는 얼마일까요?

<details class="answer">
<summary>정답 보기</summary>

$15\text{ cm}^2$예요.

$\overline{AB}$를 밑변으로 보면 높이는 $D$에서 $\overline{AB}$까지의 거리예요.\
$D$는 각의 이등분선 위에 있으니 두 변까지의 거리가 같고, $\overline{AC}$까지의 거리가 3 cm이니 높이도 3 cm입니다.

$\frac12\times10\times3=15$예요.

</details>

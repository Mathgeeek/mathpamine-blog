---
course: middle-2
unit: "도형과 측정"
order: 18
title: "직각삼각형의 합동 조건 RHA와 RHS, 각의 이등분선"
seoTitle: "직각삼각형 합동 조건 RHA·RHS 증명과 각의 이등분선 (중2 수학)"
description: "두 직각삼각형은 빗변과 한 예각이 같거나(RHA) 빗변과 다른 한 변이 같으면(RHS) 합동이에요. 중1 ASA 합동과 이등변삼각형 성질을 이용한 증명, 각의 이등분선 성질, 그리고 빗변이 빠졌을 때 자주 틀리는 함정까지 정리해요."
pubDate: 2026-12-23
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

두 직각삼각형은 빗변과 한 예각이 같거나(**RHA 합동**), 빗변과 다른 한 변이 같으면(**RHS 합동**) 합동이에요. 직각삼각형에서 직각과 마주 보는 가장 긴 변을 빗변이라고 불러요. 길이가 같은 사다리 두 개를 수직 벽에 같은 높이로 기대면 바닥 거리와 기울기까지 똑같아져요.

중1 때 배운 [삼각형의 합동 조건](/triangle-congruence/)과 바로 앞의 [이등변삼각형의 성질](/isosceles-triangle-properties/)을 합치면 그 이유가 바로 보여요.

## RHA와 RHS 이름 뜻부터 풀기

영문자 네 개는 모두 영어 첫 글자에서 따왔어요.

- R: 직각 (Right angle)
- H: 빗변 (Hypotenuse)
- A: 한 예각 (Angle)
- S: 다른 한 변 (Side)

즉 RHA는 직각·빗변·예각, RHS는 직각·빗변·다른 한 변이 각각 같다는 뜻이에요. 두 조건 모두 H가 들어가므로 반드시 **빗변**의 길이가 같아야 쓸 수 있어요.

## RHA는 ASA, RHS는 이등변삼각형으로 증명해요

먼저 RHA 합동이 성립하는 이유를 볼게요. 직각삼각형에서 두 예각의 합은 늘 $90^\circ$예요. 한 예각이 같으면 남은 예각도 $90^\circ$에서 뺀 값으로 저절로 같아요. 결국 빗변과 그 양 끝 각이 모두 같아지니 중1 때 배운 ASA 합동이 그대로 작동해요.

이제 RHS 합동을 살펴봐요. 일반 삼각형에서는 두 변과 끼인각이 아닌 각(SSA)이 같아도 합동이 되지 않아요. 그런데 그 각이 $90^\circ$일 때는 왜 합동이 될까요?

$\angle\text{C} = \angle\text{F} = 90^\circ$이고 $\overline{\text{AB}} = \overline{\text{DE}}$, $\overline{\text{AC}} = \overline{\text{DF}}$인 두 직각삼각형을 생각해 봐요. $\triangle\text{DEF}$를 뒤집어 길이가 같은 변 $\text{DF}$를 변 $\text{AC}$에 딱 맞대어 붙여요. 그러면 두 직각의 합이 평각이 되므로 세 점 $\text{B, C(F), E}$가 한 직선 위에 놓여요.

$$
\begin{aligned}
&\angle\text{ACB} + \angle\text{AFE} \\
&= 90^\circ + 90^\circ = 180^\circ
\end{aligned}
$$

큰 삼각형 $\text{ABE}$는 $\overline{\text{AB}} = \overline{\text{AE}}$인 이등변삼각형이 돼요. 이등변삼각형의 두 밑각이 같으므로 $\angle\text{B} = \angle\text{E}$가 성립해요. 이제 두 직각삼각형은 빗변과 한 예각이 같으니 RHA 합동이에요.

참고로 [피타고라스 정리](/pythagorean-theorem-basics/)는 중2 뒤 단원에서 배워요. 그래서 여기서는 피타고라스 정리가 아니라 이등변삼각형 성질로 RHS 합동을 증명해요.

![두 직각삼각형을 길이 4인 변 AC에 맞대어 붙인 이등변삼각형 ABE. 꼭짓점 A, B, C(F), E가 있고 빗변 AB = 5, AE = 5이며 점 C(F)의 양쪽 직각과 두 밑각 ∠B, ∠E의 같은 각 표시가 있음](./02-rhs-proof.jpg)

## 각의 이등분선이 만드는 두 직각삼각형

두 도로가 만나는 삼거리 모퉁이를 떠올려 보세요. 양쪽 도로까지 수직 거리가 같은 지점을 모아 놓으면 정확히 각의 이등분선이 돼요.

각 $\angle\text{XOY}$의 이등분선 위의 점 $\text{P}$에서 두 변에 수선의 발 $\text{A, B}$를 내려 봐요. $\triangle\text{OAP}$와 $\triangle\text{OBP}$는 직각(R), 빗변 $\overline{\text{OP}}$ 공통(H), 나뉜 각 $\angle\text{AOP} = \angle\text{BOP}$(A)로 RHA 합동이에요. 따라서 두 변까지의 거리 $\overline{\text{PA}} = \overline{\text{PB}}$가 같아요.

거꾸로 각의 내부에서 두 변까지의 거리가 같은 점 $\text{P}$를 잡아 봐요. $\triangle\text{OAP}$와 $\triangle\text{OBP}$는 직각(R), 빗변 $\overline{\text{OP}}$ 공통(H), $\overline{\text{PA}} = \overline{\text{PB}}$(S)로 RHS 합동이에요. 대응각 $\angle\text{AOP} = \angle\text{BOP}$가 같아지므로 점 $\text{P}$는 각의 이등분선 위에 놓여요.

![∠XOY의 이등분선 OP 위의 점 P에서 두 변 OX, OY에 내린 수선의 발 A, B를 나타낸 도형. ∠AOP와 ∠BOP에 같은 각 표시, ∠OAP와 ∠OBP에 직각 표시, 두 수선 PA와 PB에 같은 길이 표시가 있음](./03-angle-bisector.jpg)

## 예시로 합동 찾고 길이 구하기

세 가지 예시로 합동 조건을 써 볼게요.

예시 A(RHA 합동으로 변과 각 구하기)

$\angle\text{C} = \angle\text{F} = 90^\circ$인 두 직각삼각형 $\text{ABC, DEF}$가 있어요. 빗변 $\overline{\text{AB}}$와 $\overline{\text{DE}}$의 길이가 모두 $10\text{ cm}$이고, $\angle\text{A} = \angle\text{D} = 30^\circ$, $\overline{\text{BC}} = 5\text{ cm}$일 때 $\overline{\text{EF}}$와 $\angle\text{E}$를 구해 봐요.

직각(R), 빗변(H), 한 예각(A)이 같으므로 $\triangle\text{ABC} \equiv \triangle\text{DEF}$(RHA 합동)예요. 대응변 $\overline{\text{EF}} = \overline{\text{BC}} = 5\text{ cm}$이고, 남은 예각은 다음과 같이 구해요.

$$
\begin{aligned}
\angle\text{E} &= \angle\text{B} \\
&= 90^\circ - 30^\circ = 60^\circ
\end{aligned}
$$

예시 B(각의 이등분선 성질 활용)

$\angle\text{XOY}$의 이등분선 위의 점 $\text{P}$에서 두 변 $\text{OX, OY}$에 내린 수선의 발을 $\text{A, B}$라 해요. $\overline{\text{PA}} = 4\text{ cm}$, $\overline{\text{OA}} = 7\text{ cm}$일 때 $\overline{\text{PB}}$와 $\overline{\text{OB}}$의 길이를 구해 봐요.

$\triangle\text{OAP} \equiv \triangle\text{OBP}$(RHA 합동)이므로 대응변 길이가 모두 같아요. 따라서 $\overline{\text{PB}} = 4\text{ cm}$, $\overline{\text{OB}} = 7\text{ cm}$예요.

예시 C(직선 위의 두 직각삼각형)

$\angle\text{C} = 90^\circ$, $\overline{\text{CA}} = \overline{\text{CB}}$인 직각이등변삼각형 $\text{ABC}$의 꼭짓점 $\text{C}$를 지나고 변 $\text{AB}$와 만나지 않는 직선 $l$이 있어요. 두 꼭짓점 $\text{A, B}$에서 직선 $l$에 내린 수선의 발을 $\text{D, E}$라 할 때, $\overline{\text{AD}} = 3\text{ cm}$, $\overline{\text{BE}} = 5\text{ cm}$이면 $\overline{\text{DE}}$의 길이는 얼마일까요?

$\triangle\text{ADC}$와 $\triangle\text{CEB}$에서 $\angle\text{ADC} = \angle\text{CEB} = 90^\circ$(R), 빗변 $\overline{\text{AC}} = \overline{\text{CB}}$(H)예요. 또한 $\angle\text{ACD} + \angle\text{BCE} = 90^\circ$이고 $\angle\text{ACD} + \angle\text{CAD} = 90^\circ$이므로 $\angle\text{CAD} = \angle\text{BCE}$(A)예요.

두 삼각형은 RHA 합동이므로 $\overline{\text{DC}} = \overline{\text{BE}} = 5\text{ cm}$, $\overline{\text{CE}} = \overline{\text{AD}} = 3\text{ cm}$예요.

$$
\begin{aligned}
\overline{\text{DE}}
&= \overline{\text{DC}} + \overline{\text{CE}} \\
&= 5 + 3 = 8\text{ cm}
\end{aligned}
$$

![직선 l 위의 점 C를 꼭짓점으로 하는 직각이등변삼각형 ABC에서 A, B로부터 직선 l에 수선을 내려 발 D, E를 잡은 도형. AD = 3, DC = 5, CE = 3, BE = 5이고 ∠ACB, ∠ADC, ∠CEB에 직각 표시, ∠CAD와 ∠BCE, ∠ACD와 ∠CBE에 같은 각 표시가 있음](./04-rha-line-problem.jpg)

## 여기서 주의할 점

직각삼각형 문제에서 자주 틀리는 네 가지를 짚고 갈게요.

첫째, 빗변이 아닌 변이 같을 때 RHA나 RHS라고 쓰면 안 돼요. 직각을 낀 두 변이 같으면 SAS 합동이고, 빗변이 아닌 한 변과 그 양 끝 각이 같으면 ASA 합동이에요.

둘째, 두 직각삼각형의 세 각만 같다고 합동(RAA)이 되지는 않아요. 변의 길이 조건이 없으면 크기만 다른 도형이 얼마든지 나와요.

셋째, 직각이 빠진 SSA 조건은 합동을 보장하지 않아요. 예를 들어 $\overline{\text{AB}} = 5\text{ cm}$, $\overline{\text{BC}} = 4\text{ cm}$, $\angle\text{A} = 30^\circ$인 경우를 봐요. 점 $\text{B}$에서 밑변 연장선까지의 수직 거리는 정삼각형을 반으로 자른 직각삼각형의 성질에 따라 빗변의 절반인 $5 \times \frac{1}{2} = 2.5\text{ cm}$예요. 길이가 $4\text{ cm}$인 변 $\text{BC}$는 양쪽 두 군데에 닿아 삼각형이 두 개 생겨요.

넷째, 각의 이등분선 성질에서 거리는 반드시 수선을 내린 수직 거리여야 해요. 비스듬히 그은 선분은 길이가 같아도 합동이 깨질 수 있어요.

## 정리: 빗변과 직각이 만드는 두 합동

직각삼각형은 빗변(H)을 기준으로 한 예각(RHA)이나 다른 한 변(RHS)만 더 같아도 합동이에요. 이 두 조건은 각의 이등분선 성질로 이어지고, 곧 배울 삼각형의 외심과 내심을 증명하는 핵심 도구가 돼요.

### 직접 해 보기

$\angle\text{C} = 90^\circ$인 직각삼각형 $\text{ABC}$에서 $\angle\text{A}$의 이등분선이 변 $\text{BC}$와 만나는 점을 $\text{D}$라 해요. $\overline{\text{AB}} = 10\text{ cm}$, $\overline{\text{CD}} = 3\text{ cm}$일 때 $\triangle\text{ABD}$의 넓이를 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

정답은 $15\text{ cm}^2$예요.

점 $\text{D}$에서 빗변 $\text{AB}$에 내린 수선의 발을 $\text{E}$라 해요. 그러면 $\triangle\text{ACD}$와 $\triangle\text{AED}$는 직각(R), 빗변 $\overline{\text{AD}}$ 공통(H), $\angle\text{CAD} = \angle\text{EAD}$(A)로 RHA 합동이에요. 따라서 높이 $\overline{\text{DE}} = \overline{\text{CD}} = 3\text{ cm}$이고, $\triangle\text{ABD}$의 넓이는 $\frac{1}{2} \times 10 \times 3 = 15\text{ cm}^2$예요.

</details>

## 10초 확인 문제

$\angle\text{C} = \angle\text{F} = 90^\circ$인 두 직각삼각형 $\text{ABC}$와 $\text{DEF}$에서 다음 조건 중 RHS 합동에 해당하는 것은?

- A. $\overline{\text{AC}} = \overline{\text{DF}}$, $\overline{\text{BC}} = \overline{\text{EF}}$
- B. $\overline{\text{AB}} = \overline{\text{DE}}$, $\angle\text{A} = \angle\text{D}$
- C. $\overline{\text{AB}} = \overline{\text{DE}}$, $\overline{\text{AC}} = \overline{\text{DF}}$
- D. $\angle\text{A} = \angle\text{D}$, $\angle\text{B} = \angle\text{E}$

<details class="answer">
<summary>정답 보기</summary>

정답은 **C**예요. 직각의 대변인 빗변 $\overline{\text{AB}} = \overline{\text{DE}}$(H)와 다른 한 변 $\overline{\text{AC}} = \overline{\text{DF}}$(S)가 같으므로 RHS 합동이에요.

- A를 고르기 쉬운 이유: 직각을 낀 두 변이 같으므로 빗변(H)이 빠져 있어요. 이것은 SAS 합동이에요.
- B를 고르기 쉬운 이유: 빗변과 한 예각이 같으므로 RHS가 아니라 RHA 합동이에요.
- D를 고르기 쉬운 이유: 세 각만 같고 변의 길이 조건이 없으므로 합동이 보장되지 않아요.

</details>

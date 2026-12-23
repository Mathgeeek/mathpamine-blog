---
course: middle-2
unit: "도형과 측정"
order: 20
title: "평행사변형의 성질과 평행사변형이 되는 조건 5가지"
seoTitle: "평행사변형 성질과 평행사변형 조건 5가지 정리 (중2 수학)"
description: "평행사변형은 두 쌍의 대변이 각각 평행한 사각형이에요. 대변 길이, 대각 크기, 대각선 이등분이라는 세 가지 성질과 평행사변형이 되는 다섯 가지 조건을 삼각형 합동으로 이해하고, 시험에 자주 나오는 등변사다리꼴 반례까지 정리했어요."
pubDate: 2026-12-23
category: "교과 개념"
tags: ["중2 수학", "평행사변형", "평행사변형 성질", "평행사변형 조건", "도형과 측정"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중2 수학 도형과 측정 단원의 글 표지. 제목 '평행사변형', 부제 '성질과 조건 5가지'"
prerequisites:
  - slug: triangle-congruence
    why: "평행사변형을 대각선으로 나눈 두 삼각형의 합동을 확인하는 데 필요해요."
  - slug: parallel-lines-angles
    why: "평행선에서 엇각이 같다는 성질로 변과 각의 관계를 이끌어 내요."
related:
  - slug: polygon-angles
    why: "사각형의 내각의 합이 360°라는 성질을 각 계산에 함께 써요."
  - slug: special-quadrilaterals-and-parallel-area
    why: "평행사변형에 조건을 더해 직사각형, 마름모, 정사각형으로 넓혀 가요."
---

평행사변형은 두 쌍의 마주 보는 변이 각각 평행한 사각형이에요. 두 쌍의 대변 길이가 같고, 두 쌍의 대각 크기가 같으며, 두 대각선이 서로를 이등분하는 성질을 가져요. 휴게소의 비스듬한 주차 칸이나 벽에 붙은 접이식 거울이 모두 이 도형을 활용해요.

## 대변과 대각, 그리고 평행사변형의 뜻

중1에서 배운 평행선의 엇각과 삼각형의 합동이 여기서 그대로 쓰여요. 먼저 볼록사각형 $ABCD$에서 쓰이는 이름부터 확인해요.

서로 마주 보는 변을 대변, 서로 마주 보는 각을 대각이라 불러요. 사각형 $ABCD$는 꼭짓점을 테두리 따라 차례로 읽은 이름이에요.

평행사변형은 두 쌍의 대변이 각각 평행한 사각형이에요. 기호로 쓰면 $\overline{AB} \parallel \overline{DC}$이고 $\overline{AD} \parallel \overline{BC}$인 상태예요.

평행사변형은 다음 세 가지 성질을 항상 가져요.

1. 두 쌍의 대변의 길이가 각각 같아요 ($\overline{AB} = \overline{DC}$, $\overline{AD} = \overline{BC}$).
2. 두 쌍의 대각의 크기가 각각 같아요 ($\angle A = \angle C$, $\angle B = \angle D$).
3. 두 대각선은 서로 다른 것을 이등분해요 ($\overline{OA} = \overline{OC}$, $\overline{OB} = \overline{OD}$).

![평행사변형 ABCD의 세 가지 성질을 나타낸 도형으로 대변 AD와 BC, AB와 DC가 각각 평행하고 길이가 같으며 대각선 AC와 BD의 교점 O에서 OA와 OC, OB와 OD가 각각 같고 마주 보는 각 A와 C, B와 D의 크기가 같은 그림](./02-parallelogram-properties.jpg)

## 대각선 하나로 성질이 보이는 이유

세 가지 성질을 무조건 외울 필요는 없어요. 대각선을 그어 보면 삼각형 합동으로 바로 드러나요.

평행사변형 $ABCD$에서 대각선 $AC$를 그으면 $\triangle ABC$와 $\triangle CDA$가 생겨요. $\overline{AB} \parallel \overline{DC}$이므로 엇각 $\angle BAC = \angle DCA$가 같아요.

마찬가지로 $\overline{AD} \parallel \overline{BC}$이므로 엇각 $\angle BCA = \angle DAC$도 같아요. 변 $AC$는 두 삼각형이 함께 쓰므로 ASA 합동이 성립해요.

$$
\triangle ABC \equiv \triangle CDA
$$

합동인 두 삼각형을 겹쳐 보면 대응변과 대응각이 딱 맞아떨어져요. 그래서 $\overline{AB} = \overline{DC}$, $\overline{AD} = \overline{BC}$이고 $\angle B = \angle D$가 되며, 두 쌍의 엇각을 더하면 $\angle A = \angle C$도 같아요.

대각선 $BD$까지 긋고 교점을 $O$라 해 봐요. $\triangle OAD$와 $\triangle OCB$에서도 $\overline{AD} = \overline{BC}$이고 양 끝의 엇각이 각각 같아 ASA 합동이에요. 따라서 $\overline{OA} = \overline{OC}$, $\overline{OB} = \overline{OD}$가 성립해요.

덧붙여 두 쌍의 대변이 각각 평행하므로 이웃하는 두 내각의 합은 항상 $180^\circ$예요.

## 평행사변형이 되는 조건 5가지

거꾸로 어떤 사각형이 평행사변형인지 판별하려면 어떻게 할까요? 아래 다섯 가지 조건 중 **하나만** 만족해도 평행사변형이 돼요.

1. 두 쌍의 대변이 각각 평행해요 (정의).
2. 두 쌍의 대변의 길이가 각각 같아요.
3. 두 쌍의 대각의 크기가 각각 같아요.
4. 두 대각선이 서로 다른 것을 이등분해요.
5. 한 쌍의 대변이 평행하고, 그 길이가 같아요.

1~4번은 뜻과 세 가지 성질을 그대로 거꾸로 뒤집은 모양이에요. 5번 조건이 왜 통하는지도 대각선 하나로 확인해 볼게요.

길이가 같은 막대 두 개($\overline{AD}$, $\overline{BC}$)를 평행하게 놓고 끝을 이어 봐요. 대각선 $AC$를 그으면 $\overline{AD} = \overline{BC}$, 엇각 $\angle DAC = \angle BCA$, 공통변 $AC$가 모여요.

따라서 SAS 합동이 성립해요.

$$
\triangle ADC \equiv \triangle CBA
$$

그러면 나머지 엇각 $\angle DCA = \angle BAC$도 같아져 $\overline{AB} \parallel \overline{DC}$까지 따라와요.

## 예시로 익히는 성질과 조건

실제 문제에서 성질과 조건을 어떻게 쓰는지 세 가지 예시로 살펴봐요.

예시 A(변의 길이와 각의 크기)

평행사변형 $ABCD$에서 $\overline{AB} = 7\text{ cm}$, $\overline{BC} = 11\text{ cm}$, $\angle A = 65^\circ$예요. $\overline{CD}$, $\overline{AD}$의 길이와 $\angle B$, $\angle C$의 크기를 구해 봐요.

두 쌍의 대변 길이가 같으므로 $\overline{CD} = 7\text{ cm}$, $\overline{AD} = 11\text{ cm}$예요. 대각의 크기가 같으므로 $\angle C = \angle A = 65^\circ$예요.

이웃하는 두 내각의 합이 $180^\circ$이므로 $\angle B$는 다음과 같이 구해요.

$$
\begin{aligned}
\angle B &= 180^\circ - 65^\circ \\
&= 115^\circ
\end{aligned}
$$

예시 B(대각선 이등분)

평행사변형 $ABCD$의 두 대각선 교점이 $O$예요. $\overline{OA} = (2x + 1)\text{ cm}$, $\overline{OC} = (x + 6)\text{ cm}$, $\overline{OB} = (3y - 2)\text{ cm}$, $\overline{OD} = (y + 8)\text{ cm}$일 때 $\overline{AC}$와 $\overline{BD}$의 길이를 구해 봐요.

두 대각선이 서로 이등분하므로 $\overline{OA} = \overline{OC}$와 $\overline{OB} = \overline{OD}$를 세워요.

$$
\begin{aligned}
2x + 1 &= x + 6 \quad \Rightarrow \quad x = 5 \\
3y - 2 &= y + 8 \quad \Rightarrow \quad y = 5
\end{aligned}
$$

따라서 $\overline{OA} = 2 \times 5 + 1 = 11\text{ cm}$이고 $\overline{AC} = 2 \times 11 = 22\text{ cm}$예요. 또 $\overline{OB} = 3 \times 5 - 2 = 13\text{ cm}$이므로 $\overline{BD} = 2 \times 13 = 26\text{ cm}$예요.

예시 C(평행사변형 판별)

볼록사각형 $ABCD$에서 항상 평행사변형이 되는 조건을 골라 봐요.

- A: $\overline{AD} \parallel \overline{BC}$, $\overline{AB} = \overline{DC} = 5\text{ cm}$
- B: $\overline{AD} \parallel \overline{BC}$, $\overline{AD} = \overline{BC} = 8\text{ cm}$
- C: $\angle A = 70^\circ$, $\angle B = 110^\circ$, $\angle C = 70^\circ$, $\angle D = 110^\circ$

A는 평행한 쌍과 길이가 같은 쌍이 서로 달라 평행사변형이 아닐 수 있어요. B는 같은 한 쌍이 평행하고 길이도 같아 조건 5를 만족해요.

C는 $\angle A = \angle C = 70^\circ$, $\angle B = \angle D = 110^\circ$이고 네 각의 합이 $360^\circ$예요. 두 쌍의 대각이 각각 같으므로 조건 3으로 평행사변형이에요. 답은 B와 C예요.

## 자주 틀리는 조건과 주의할 점

여기서 주의할 점은 5번 조건의 '그 길이'라는 말이에요. 평행한 변과 길이가 같은 변은 **반드시 같은 쌍**이어야 해요.

$\overline{AD} \parallel \overline{BC}$이면서 다른 쌍인 $\overline{AB} = \overline{DC}$만 같으면 어떨까요? 아래 그림처럼 윗변이 $4$, 아랫변이 $6$인 등변사다리꼴이 반례가 돼요.

![조건 5의 반례인 등변사다리꼴 ABCD로 윗변 AD의 길이가 4이고 아랫변 BC의 길이가 6이며 AD와 BC가 평행하지만 길이가 같은 변은 왼쪽 AB와 오른쪽 DC라서 평행사변형이 되지 않는 그림](./03-counterexample-trapezoid.jpg)

두 번째로 평행사변형의 두 대각선 길이가 항상 같다고 착각하기 쉬워요. 직사각형을 옆으로 기울이면 한 대각선은 길어지고 다른 쪽은 짧아져요. $\overline{OA} = \overline{OC}$일 뿐, $\overline{OA}$와 $\overline{OB}$는 일반적으로 달라요.

마지막으로 이웃한 두 각의 합이 $180^\circ$라는 조건도 조심해야 해요. $\angle A + \angle B = 180^\circ$ 한 쌍만 성립하면 일반 사다리꼴일 뿐이에요. $\angle B + \angle C = 180^\circ$까지 두 방향이 모두 맞아야 평행사변형이에요.

## 핵심 정리와 직접 해 보기

평행사변형은 대각선으로 합동인 삼각형을 만들면 세 가지 성질이 모두 이어져요. 판별할 때는 다섯 가지 조건을 정확히 확인하되, 5번 조건에서 쌍이 엇갈리지 않게 조심해요.

### 직접 해 보기

평행사변형 $ABCD$에서 $\angle A : \angle B = 4 : 5$이고 둘레가 $46\text{ cm}$예요. 변 $AB$의 길이가 변 $BC$의 길이보다 $3\text{ cm}$ 길 때, $\angle C$의 크기와 변 $CD$의 길이를 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

$\angle C = 80^\circ$, $\overline{CD} = 13\text{ cm}$예요.

$\angle A + \angle B = 180^\circ$이므로 $\angle A$는 다음과 같아요.

$$
\begin{aligned}
\angle A &= 180^\circ \times \frac{4}{9} \\
&= 80^\circ
\end{aligned}
$$

대각이 같으므로 $\angle C = \angle A = 80^\circ$예요.

둘레가 $46\text{ cm}$이므로 이웃한 두 변의 합은 절반이에요.

$$
\begin{aligned}
&\overline{AB} + \overline{BC} \\
&= 46 \div 2 = 23\text{ cm}
\end{aligned}
$$

$\overline{BC} = x\text{ cm}$라 하면 $(x + 3) + x = 23$에서 $x = 10$이에요. 따라서 $\overline{CD}$의 길이는 $\overline{AB}$와 같은 $13\text{ cm}$예요.

</details>

## 10초 확인 문제

꼭짓점이 $A, B, C, D$ 순서인 볼록사각형 $ABCD$에서 두 대각선의 교점을 $O$라 해요. 다음 중 항상 평행사변형이 되는 조건은 어느 것일까요?

- A. $\overline{AD} \parallel \overline{BC}$이고 $\overline{AB} = \overline{DC}$
- B. $\overline{AB} = \overline{BC}$이고 $\overline{CD} = \overline{DA}$
- C. $\overline{OA} = \overline{OC}$이고 $\overline{OB} = \overline{OD}$
- D. $\overline{AC} = \overline{BD}$이고 $\angle A + \angle B = 180^\circ$

<details class="answer">
<summary>정답 보기</summary>

정답은 **C**예요. 두 대각선이 서로 다른 것을 이등분하므로 조건 4에 따라 항상 평행사변형이에요.

- A를 고르기 쉬운 이유: 평행한 쌍($\overline{AD}, \overline{BC}$)과 길이가 같은 쌍($\overline{AB}, \overline{DC}$)이 서로 달라 등변사다리꼴이 반례가 돼요.
- B를 고르기 쉬운 이유: 마주 보는 대변이 아니라 이웃한 두 변씩 같아서 연꼴 모양 사각형이 반례가 돼요.
- D를 고르기 쉬운 이유: 한 쌍만 평행하고 두 대각선 길이가 같은 등변사다리꼴도 이 조건을 만족해요.

</details>

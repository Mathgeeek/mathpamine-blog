---
course: middle-3
unit: "도형과 측정"
order: 16
title: "원과 현의 성질, 원의 접선: 중심에서 내린 수선"
seoTitle: "원의 현의 성질 원의 접선의 길이 증명 (중3 수학)"
description: "원의 중심에서 현에 내린 수선이 현을 이등분하는 이유와 원 밖 한 점에서 그은 두 접선의 길이가 같은 이유를 직각삼각형 RHS 합동으로 설명해요. 피타고라스 정리로 길이를 구하는 예시와 흔한 실수도 정리해요."
pubDate: 2026-12-23
category: "교과 개념"
tags: ["중3 수학", "원의 현", "원의 접선", "접선의 길이", "수직이등분선", "RHS 합동"]
heroImage: ./01-thumbnail.jpg
heroAlt: "원의 현과 접선의 성질 요약 카드. 중심에서 현에 내린 수선은 이등분, 원 밖 한 점에서 두 접선의 길이 PA = PB가 적혀 있음"
prerequisites:
  - slug: circles-and-sectors
    why: "원의 중심, 반지름, 현, 접선의 뜻을 알아야 성질을 이해해요."
  - slug: right-triangle-congruence
    why: "두 직각삼각형의 RHS 합동으로 현과 접선의 성질을 증명해요."
  - slug: pythagorean-theorem-basics
    why: "반지름과 중심 거리로 현이나 접선의 길이를 구할 때 써요."
related:
  - slug: inscribed-angle
    why: "원의 현과 접선을 익힌 뒤에는 원주각의 성질로 이어져요."
---

원의 중심에서 현에 내린 수선은 그 현을 이등분하고, 원 밖의 한 점에서 원에 그은 두 접선의 길이는 같아요. 두 성질 모두 반지름과 수선이 만드는 두 직각삼각형이 RHS 합동이라는 사실에서 바로 나와요.

2022 개정 교육과정에서는 이 성질을 외우는 데서 그치지 않고 직접 정당화하는 과정이 강화됐어요. 깨진 원형 접시 조각 하나로 원래 중심을 찾거나, 자전거 체인이 바퀴에 스치는 모양을 볼 때도 이 원리가 숨어 있어요.

## 원의 현은 중심에서 내린 수선이 반으로 나눠요

원의 중심 $O$에서 현 $AB$의 양 끝 $A$, $B$를 이으면 $\overline{OA} = \overline{OB}$인 이등변삼각형이 돼요. 중심 $O$에서 현 $AB$에 수선의 발 $M$을 내리면 두 직각삼각형 $OMA$와 $OMB$가 생겨요.

두 삼각형은 $\angle OMA$와 $\angle OMB$가 모두 $90^\circ$이고, 빗변 $\overline{OA} = \overline{OB}$가 같으며, 변 $OM$을 함께 써요. 따라서 두 직각삼각형은 **RHS 합동**이므로 $\overline{AM} = \overline{BM}$이 돼요.

거꾸로 현의 수직이등분선은 반드시 그 원의 중심을 지나요. 깨진 도자기 조각의 테두리에 평행하지 않은 현 두 개를 긋고 수직이등분선이 만나는 점을 찾으면 원래 접시의 중심이 나와요.

또 한 원에서 중심으로부터 같은 거리에 있는 두 현의 길이는 같고, 길이가 같은 두 현은 중심으로부터 같은 거리에 있어요. 반지름을 $r$이라 하면 직각삼각형 $OMA$에서 피타고라스 정리가 성립해요.

$$
\begin{aligned}
r^2 &= \overline{OM}^2 \\
    &\quad + \left(\frac{\overline{AB}}{2}\right)^2
\end{aligned}
$$

![반지름이 10인 원 O에서 현 AB의 중점 M까지 거리 OM이 6, 현의 절반 AM과 BM이 각각 8, 호 위 점 C까지 거리 CM이 4이고 점 M에 직각이 표시된 도식](./02-chord-bisector.jpg)

## 원 밖 한 점에서 그은 두 접선의 길이는 같아요

먼저 용어 뜻부터 짚어 볼게요. 기하에서 접선 자체는 끝없이 뻗는 직선이에요. 반면 **접선의 길이**는 원 밖의 한 점 $P$에서 접점 $A$까지의 선분 $PA$의 길이를 뜻해요.

원의 접선은 접점을 지나는 반지름에 수직이므로 $\overline{OA} \perp \overline{PA}$, $\overline{OB} \perp \overline{PB}$예요. 중심 $O$와 점 $P$를 이으면 두 직각삼각형 $OAP$와 $OBP$가 만들어져요.

두 삼각형은 $\angle OAP$와 $\angle OBP$가 모두 $90^\circ$이고, 빗변 $\overline{OP}$가 공통이며, 반지름 $\overline{OA} = \overline{OB}$예요. 역시 RHS 합동이므로 원 밖의 한 점에서 그은 두 접선의 길이는 같아요.

$$
\begin{aligned}
\overline{PA} &= \overline{PB} \\
              &= \sqrt{\overline{OP}^2 - r^2}
\end{aligned}
$$

![반지름이 5인 원 O 밖의 점 P까지 거리 OP가 13이고, 점 P에서 그은 두 접선의 접점 A와 B에 직각이 표시되어 있으며 접선의 길이 PA와 PB가 각각 12인 도식](./03-tangent-lines.jpg)

이 성질을 사각형에 적용하면 깔끔한 결과가 나와요. 네 변이 모두 원에 접하는 사각형 $ABCD$를 원에 외접하는 사각형이라고 해요. 네 꼭짓점에서 그은 접선의 길이가 쌍으로 같으므로, 마주 보는 두 변의 합이 서로 같아요.

$$
\begin{aligned}
\overline{AB} + \overline{CD}
&= \overline{AD} + \overline{BC}
\end{aligned}
$$

## 예시로 현과 접선의 길이 구하기

직각삼각형과 합동 성질로 세 문제를 풀어 볼게요.

예시 A(현의 길이 구하기)

반지름이 $10\text{ cm}$인 원 $O$에서 중심 $O$부터 현 $AB$까지의 거리가 $6\text{ cm}$예요. 수선의 발을 $M$이라 하면 직각삼각형 $OMA$에서 $\overline{AM}$을 바로 구할 수 있어요.

$$
\begin{aligned}
\overline{AM} &= \sqrt{10^2 - 6^2} \\
              &= \sqrt{64} = 8\text{ cm}
\end{aligned}
$$

수선이 현을 이등분하므로 현의 전체 길이는 $\overline{AB} = 2 \times 8 = 16\text{ cm}$예요.

예시 B(원 밖 한 점에서 접선의 길이)

반지름이 $5\text{ cm}$인 원 $O$ 밖의 점 $P$에 대해 $\overline{OP} = 13\text{ cm}$예요. $\angle OAP = 90^\circ$이므로 빗변이 $\overline{OP}$인 직각삼각형 $OAP$에서 계산해요.

$$
\begin{aligned}
\overline{PA} &= \sqrt{13^2 - 5^2} \\
              &= \sqrt{144} = 12\text{ cm}
\end{aligned}
$$

두 접선의 길이는 같으므로 $\overline{PB} = 12\text{ cm}$예요.

예시 C(삼각형의 내접원과 접선의 길이)

$\overline{AB} = 9\text{ cm}$, $\overline{BC} = 11\text{ cm}$, $\overline{CA} = 8\text{ cm}$인 $\triangle ABC$의 내접원이 세 변 $AB$, $BC$, $CA$와 만나는 접점을 각각 $D$, $E$, $F$라 해요. $\overline{AD} = \overline{AF} = x$라 두면 $\overline{BD}$와 $\overline{BE}$는 모두 $9 - x$, $\overline{CF}$와 $\overline{CE}$는 모두 $8 - x$예요.

변 $BC$의 길이가 $11\text{ cm}$이므로 $(9 - x) + (8 - x) = 11$에서 $17 - 2x = 11$, 즉 $x = 3\text{ cm}$가 돼요.

## 여기서 주의할 점은 세 가지예요

원과 직선 단원에서 자주 틀리는 세 가지를 확인해요.

첫째, 현의 절반만 구해 놓고 답으로 적기 쉬워요. 예시 A에서 $\overline{AM} = 8\text{ cm}$를 구한 뒤 $2$배를 잊어 $8\text{ cm}$로 쓰는 실수가 많아요.

둘째, 접선 문제에서 직각 위치를 헷갈려 빗변을 잘못 잡아요. 직각은 반드시 접점 $A$에 있으므로 빗변은 $\overline{OP}$예요. $\overline{PA} = \sqrt{13^2 + 5^2}$처럼 더하면 안 돼요.

셋째, 중심 거리가 절반이면 현의 길이가 $2$배가 된다고 생각하기 쉬워요. 반지름 $10\text{ cm}$ 원에서 거리가 $6\text{ cm}$일 때 현은 $16\text{ cm}$이지만, 거리가 $3\text{ cm}$여도 지름 $20\text{ cm}$를 넘을 수 없어 실제 현 길이는 $2\sqrt{91} \approx 19.08\text{ cm}$예요. 또 현에 수직인 직선이 아니라 **수직이등분선**이어야 원의 중심을 지나요.

## 정리: 원 문제의 첫걸음은 중심에서 수선 내리기

현에는 중심에서 수선을 내리고, 접선에는 중심과 접점을 이어 직각을 표시해요. 그러면 두 성질 모두 직각삼각형의 RHS 합동과 피타고라스 정리로 한 번에 풀려요.

### 직접 해 보기

원 $O$에 길이가 $16\text{ cm}$인 현 $AB$가 있어요. 현 $AB$의 중점 $M$을 지나 현에 수직인 직선이 원과 만나는 점 중 $M$에 가까운 점을 $C$라 해요. $\overline{CM} = 4\text{ cm}$일 때 원 $O$의 반지름 길이를 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

$10\text{ cm}$예요.

현 $AB$의 수직이등분선은 원의 중심 $O$를 지나므로 세 점 $O$, $M$, $C$는 한 직선 위에 있어요. 반지름을 $r$이라 하면 $\overline{OA} = \overline{OC} = r$, $\overline{OM} = r - 4$, $\overline{AM} = 8\text{ cm}$예요.

직각삼각형 $OMA$에 피타고라스 정리를 적용하면 다음과 같아요.

$$
\begin{aligned}
r^2 &= (r - 4)^2 + 8^2 \\
    &= r^2 - 8r + 80
\end{aligned}
$$

따라서 $8r = 80$, 즉 $r = 10\text{ cm}$예요.

</details>

## 10초 확인 문제

반지름이 $5\text{ cm}$인 원 $O$ 밖의 점 $P$에서 접선을 그어 접점을 $A$라 하고, $\overline{OP} = 13\text{ cm}$예요. 이때 $\triangle OAP$의 빗변과 $\overline{PA}$를 구하는 식으로 옳은 것은 어느 것일까요?

- A. 빗변은 $\overline{PA}$, 식은 $\sqrt{13^2 + 5^2}$
- B. 빗변은 $\overline{OP}$, 식은 $\sqrt{13^2 - 5^2}$
- C. 빗변은 $\overline{OP}$, 식은 $\sqrt{13^2 + 5^2}$
- D. 빗변은 $\overline{OA}$, 식은 $\sqrt{13 - 5}$

<details class="answer">
<summary>정답 보기</summary>

정답은 **B**예요. 접선과 반지름은 접점 $A$에서 수직이므로 $\angle OAP = 90^\circ$이고, 빗변은 $\overline{OP}$예요. 따라서 $\overline{PA} = \sqrt{13^2 - 5^2}$이에요.

- A를 고르기 쉬운 이유: 직각 위치를 접점 $A$가 아니라 중심 $O$($\angle AOP$)로 착각해 $\overline{PA}$를 빗변으로 보기 쉬워요.
- C를 고르기 쉬운 이유: 빗변이 $\overline{OP}$인 것은 알면서도 습관적으로 두 수를 제곱해 더해 버리기 쉬워요.
- D를 고르기 쉬운 이유: 피타고라스 정리에서 제곱을 빠뜨리고 반지름을 빗변과 혼동하기 쉬워요.

</details>

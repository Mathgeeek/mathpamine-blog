---
course: middle-2
unit: "도형과 측정"
order: 21
title: "여러 가지 사각형의 관계와 평행선 사이의 넓이"
seoTitle: "여러 가지 사각형 관계와 평행선 사이의 넓이 (중2 수학)"
description: "사다리꼴에서 평행사변형, 직사각형, 마름모, 정사각형으로 이어지는 사각형의 포함 관계와 대각선 성질을 정리했어요. 평행선 위에서 꼭짓점을 옮겨도 삼각형 넓이가 같은 등적변형 원리와 사다리꼴 넓이 풀이까지 익혀 봐요."
pubDate: 2026-12-23
category: "교과 개념"
tags: ["중2 수학", "여러 가지 사각형", "사각형의 포함 관계", "평행선과 넓이", "등적변형"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중2 수학 도형과 측정 단원의 글 표지. 제목 '여러 가지 사각형', 부제 '평행선 사이의 넓이까지'"
prerequisites:
  - slug: parallelogram-properties-and-conditions
    why: "직사각형, 마름모, 정사각형은 모두 평행사변형에 조건을 더해 만들어요."
related:
  - slug: isosceles-triangle-properties
    why: "직사각형과 마름모의 대각선이 만드는 이등변삼각형의 각을 구할 때 써요."
---

직사각형, 마름모, 정사각형은 모두 평행사변형에 특별한 조건을 덧붙여 만든 사각형이에요. 또 평행한 두 직선 중 한 직선 위에 밑변을 고정하고 나머지 꼭짓점을 다른 직선 위에서 옮기면 삼각형의 넓이는 항상 같아요. 꺾인 땅의 경계선을 넓이 손해 없이 반듯한 직선으로 바꿀 때도 바로 이 성질을 써요.

## 직사각형, 마름모, 정사각형의 뜻과 대각선

앞에서 배운 평행사변형은 두 대각선이 서로 이등분해요. 여기에 각이나 변의 조건을 보태면 여러 가지 사각형이 나와요.

먼저 한 쌍의 대변이 평행한 사각형을 사다리꼴이라 해요. 사다리꼴 중 아랫변의 양 끝각 크기가 같은 도형이 등변사다리꼴이에요. 등변사다리꼴은 평행하지 않은 한 쌍의 대변 길이와 두 대각선 길이가 각각 같아요.

평행사변형 안에서는 대각선 성질로 세 도형을 뚜렷하게 구분할 수 있어요.

- 직사각형: 네 내각이 모두 $90^\circ$예요. 두 대각선의 길이가 같고 서로 이등분해요.
- 마름모: 네 변의 길이가 모두 같아요. 두 대각선이 서로 수직이등분해요.
- 정사각형: 네 변과 네 내각이 모두 같아요. 두 대각선 길이가 같고 서로 수직이등분해요.

![마름모 ABCD와 직사각형 EFGH의 대각선 성질을 나란히 비교한 그림으로 마름모는 네 변의 길이가 5이고 두 대각선 AC와 BD가 교점 O에서 수직으로 만나며 직사각형은 가로 6, 세로 4이고 두 대각선 EG와 FH의 길이가 같고 교점 O에서 서로 이등분하는 그림](./02-diagonal-comparison.jpg)

## 사각형 사이의 포함 관계

사각형들의 관계는 자격증을 하나씩 따는 과정으로 보면 쉽게 잡혀요. 사다리꼴은 '한 쌍 평행' 자격증만 딴 상태예요.

여기에 '다른 한 쌍도 평행' 조건을 더하면 평행사변형이 돼요. 평행사변형 $ABCD$에서 한 내각이 $90^\circ$이거나 두 대각선의 길이가 같으면($\overline{AC} = \overline{BD}$) 직사각형이에요.

대신 이웃한 두 변이 같거나($\overline{AB} = \overline{BC}$) 두 대각선이 직교하면($\overline{AC} \perp \overline{BD}$) 마름모가 돼요. 직사각형 조건과 마름모 조건을 **모두** 갖추면 정사각형이에요.

![사다리꼴에서 평행사변형, 직사각형과 마름모, 정사각형으로 이어지는 사각형 포함 관계 흐름도로 각 화살표에 다른 한 쌍도 평행, 한 각 90° 또는 AC = BD, AB = BC 또는 AC ⊥ BD 조건이 적힌 그림](./03-quadrilateral-tree.jpg)

따라서 정사각형은 마름모이면서 직사각형이고, 평행사변형이자 사다리꼴이기도 해요. 등변사다리꼴은 평행한 변이 한 쌍뿐인 경우가 있어 평행사변형 바깥의 사다리꼴 영역에 걸쳐요.

## 평행선 사이의 넓이와 등적변형

삼각형의 넓이는 오직 밑변의 길이와 높이로만 정해져요. 두 직선 $l$, $m$이 평행하면 [평행선의 성질](/parallel-lines-angles/)에 따라 두 직선 사이의 거리는 어디서나 같아요.

직선 $m$ 위에 밑변 $\overline{BC}$를 고정해 봐요. 직선 $l$이라는 레일 위에서 꼭짓점 $A$를 $D$로 미끄러뜨려도 높이는 변하지 않아요.

$$\triangle ABC = \triangle DBC$$

높이가 같은 두 삼각형의 넓이의 비는 밑변의 길이의 비와 같아요. 꼭짓점 $A$를 공유하고 밑변 $\overline{BD}$, $\overline{DC}$가 한 직선 위에 있으면 다음 비가 성립해요.

$$
\begin{aligned}
&\triangle ABD : \triangle ACD \\
&= \overline{BD} : \overline{DC}
\end{aligned}
$$

이 원리를 쓰면 사각형을 넓이가 같은 삼각형 하나로 바꿀 수 있어요. 이를 등적변형이라 불러요.

사각형 $ABCD$에서 대각선 $AC$에 평행하고 $D$를 지나는 직선을 그어요. 이 직선이 변 $BC$의 연장선과 만나는 점을 $E$라 하면 $\triangle ACD = \triangle ACE$예요.

$$
\begin{aligned}
\square ABCD
&= \triangle ABC + \triangle ACD \\
&= \triangle ABC + \triangle ACE \\
&= \triangle ABE
\end{aligned}
$$

![평행선으로 사각형 ABCD를 넓이가 같은 삼각형 ABE로 바꾸는 그림으로 대각선 AC와 점선 DE가 평행하고 밑변 AC를 공유하는 두 삼각형 ACD와 ACE의 넓이가 같음을 색으로 표시한 그림](./04-equal-area-transform.jpg)

## 예시로 푸는 대각선과 넓이

대각선 성질과 평행선 넓이 원리를 세 가지 예시로 연습해 봐요.

예시 A(직사각형의 대각선과 각)

직사각형 $ABCD$의 두 대각선 교점이 $O$예요. $\overline{AC} = 14\text{ cm}$이고 $\angle OBC = 32^\circ$일 때, $\overline{OD}$의 길이와 $\angle DOC$의 크기를 구해 봐요.

직사각형은 두 대각선 길이가 같고 서로 이등분해요.

$$
\begin{aligned}
\overline{OB} &= \overline{OC} = \overline{OD} \\
&= 14 \div 2 = 7\text{ cm}
\end{aligned}
$$

$\triangle OBC$는 $\overline{OB} = \overline{OC}$인 이등변삼각형이므로 $\angle OCB = 32^\circ$예요.

$\angle DOC$는 $\triangle OBC$의 외각이므로 다음과 같이 구해요.

$$
\begin{aligned}
\angle DOC &= 32^\circ + 32^\circ \\
&= 64^\circ
\end{aligned}
$$

예시 B(사각형을 삼각형으로 바꾸기)

사각형 $ABCD$에서 $\overline{AC} \parallel \overline{DE}$이고 점 $E$는 $\overline{BC}$의 연장선 위에 있어요. $\triangle ABC = 18\text{ cm}^2$, $\triangle ACD = 12\text{ cm}^2$일 때 $\triangle ABE$의 넓이를 구해 봐요.

$\overline{AC} \parallel \overline{DE}$이므로 $\triangle ACE$의 넓이는 $\triangle ACD$와 같은 $12\text{ cm}^2$예요. 따라서 $\triangle ABE$의 넓이는 다음과 같아요.

$$
\begin{aligned}
\triangle ABE &= 18 + 12 \\
&= 30\text{ cm}^2
\end{aligned}
$$

예시 C(사다리꼴 대각선과 넓이의 비)

$\overline{AD} \parallel \overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선의 교점이 $O$예요. $\triangle ABO = 15\text{ cm}^2$, $\triangle BCO = 25\text{ cm}^2$일 때 $\triangle CDO$와 $\triangle ADO$의 넓이를 구해 봐요.

$\overline{AD} \parallel \overline{BC}$이므로 $\triangle ABC = \triangle DBC$예요. 양쪽에서 공통부분 $\triangle OBC$를 빼면 $\triangle CDO$의 넓이는 $\triangle ABO$와 같은 $15\text{ cm}^2$예요.

$\triangle ABO$와 $\triangle BCO$는 꼭짓점 $B$를 공유해 높이가 같아요. 그래서 밑변의 비는 넓이의 비와 같아요.

$$
\begin{aligned}
&\overline{AO} : \overline{OC} \\
&= 15 : 25 = 3 : 5
\end{aligned}
$$

$\triangle ADO$와 $\triangle CDO$도 높이가 같으므로 $\triangle ADO : 15 = 3 : 5$예요. 따라서 $\triangle ADO$는 다음과 같이 구해요.

$$\triangle ADO = 15 \times \frac{3}{5} = 9\text{ (cm}^2\text{)}$$

## 헷갈리기 쉬운 포함 관계와 넓이

여기서 주의할 점은 포함 방향을 거꾸로 말하지 않는 거예요. "직사각형은 정사각형이다"는 거짓이에요. 가로 $6\text{ cm}$, 세로 $4\text{ cm}$인 직사각형은 정사각형이 아니니까요.

반대로 "정사각형은 직사각형이다"가 참이에요. 또한 한국 교과서에서 사다리꼴은 '적어도 한 쌍이 평행'한 도형이므로 평행사변형도 사다리꼴에 들어가요.

두 번째로 마름모와 직사각형의 대각선 성질을 섞는 실수가 잦아요. 마름모는 두 대각선이 서로 수직이등분할 뿐, 길이가 같을 필요는 없어요.

세 번째로 사다리꼴에서 대각선으로 나뉜 네 삼각형 중 위아래($\triangle ADO$, $\triangle BCO$)가 같다고 착각하기 쉬워요. 넓이가 항상 같은 쪽은 양옆의 날개 삼각형인 $\triangle ABO$와 $\triangle CDO$예요.

## 핵심 정리와 직접 해 보기

사각형은 조건이 하나씩 늘어날수록 더 좁은 도형으로 포함돼요. 평행선 사이의 삼각형은 밑변이 같으면 넓이가 같고, 높이가 같으면 넓이의 비가 밑변의 비와 같아요.

### 직접 해 보기

$\overline{AD} \parallel \overline{BC}$인 사다리꼴 $ABCD$에서 변 $BC$ 위의 점 $E$가 $\overline{BE}$와 $\overline{EC}$의 길이 비 $2 : 3$을 만족해요. $\triangle ABE = 14\text{ cm}^2$, $\triangle ACD = 15\text{ cm}^2$일 때 사다리꼴 $ABCD$의 전체 넓이를 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

$50\text{ cm}^2$예요.

$\triangle ABE$와 $\triangle AEC$는 꼭짓점 $A$를 공유해 높이가 같으므로 넓이의 비도 $2 : 3$이에요. $14 : \triangle AEC = 2 : 3$에서 $\triangle AEC$를 구해요.

$$
\begin{aligned}
\triangle AEC &= 14 \times \frac{3}{2} \\
&= 21\text{ cm}^2
\end{aligned}
$$

따라서 $\triangle ABC$의 넓이는 $14 + 21 = 35\text{ cm}^2$이고, 사다리꼴 전체 넓이는 $35 + 15 = 50\text{ cm}^2$예요.

</details>

## 10초 확인 문제

평행사변형 $ABCD$에 다음 조건을 덧붙였을 때, **항상** 정사각형이 되지는 않는 것은 어느 것일까요?

- A. $\overline{AC} = \overline{BD}$이고 $\overline{AC} \perp \overline{BD}$
- B. $\overline{AC} = \overline{BD}$이고 $\overline{AB} = \overline{BC}$
- C. $\angle A = \angle B$이고 $\overline{AC} \perp \overline{BD}$
- D. $\angle A = \angle B$이고 $\overline{AC} = \overline{BD}$

<details class="answer">
<summary>정답 보기</summary>

정답은 **D**예요. 평행사변형에서 $\angle A = \angle B$이면 둘 다 $90^\circ$가 되어 직사각형 조건이고, $\overline{AC} = \overline{BD}$도 직사각형 조건이라 마름모 조건이 빠져요.

- A를 고르기 쉬운 이유: 대각선 길이가 같으면 직사각형, 직교하면 마름모이므로 두 조건이 만나 정사각형이 돼요.
- B를 고르기 쉬운 이유: 대각선 길이가 같고 이웃한 두 변도 같아 직사각형과 마름모 조건을 모두 갖춰요.
- C를 고르기 쉬운 이유: $\angle A = \angle B$가 직사각형 조건, $\overline{AC} \perp \overline{BD}$가 마름모 조건이라 합치면 정사각형이 돼요.

</details>

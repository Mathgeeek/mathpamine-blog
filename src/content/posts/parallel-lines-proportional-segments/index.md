---
course: middle-2
unit: "도형과 측정"
order: 24
title: "평행선 사이의 선분의 길이의 비와 삼각형의 무게중심"
seoTitle: "평행선 선분의 길이의 비와 삼각형의 무게중심 (중2 수학)"
description: "삼각형에서 평행선이 만드는 선분의 길이의 비와 세 평행선의 비례 성질, 중점연결정리, 삼각형의 무게중심이 중선을 2:1로 나누는 이유를 그림과 예시로 쉽게 정리해요. 비례식을 세울 때 자주 틀리는 실수와 넓이 6등분 성질까지 확인해 봐요."
pubDate: 2026-12-24
category: "교과 개념"
tags: ["중2 수학", "평행선과 선분의 길이의 비", "삼각형의 무게중심", "중점연결정리", "도형의 닮음"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중2 수학 도형과 측정 단원의 글 표지. 제목 '평행선과 무게중심', 부제 '선분의 길이의 비 읽기'"
prerequisites:
  - slug: similar-figures-and-ratios
    why: "평행선이 만드는 작은 삼각형과 큰 삼각형의 닮음비로 선분의 비례식을 이끌어 내요."
  - slug: parallel-lines-angles
    why: "평행선에서 동위각과 엇각이 같다는 성질이 두 삼각형의 AA 닮음을 보여 주는 근거가 돼요."
related:
  - slug: parallelogram-properties-and-conditions
    why: "사각형의 네 변의 중점을 연결하면 평행사변형이 되는 이유를 중점연결정리로 설명할 수 있어요."
  - slug: special-quadrilaterals-and-parallel-area
    why: "평행선 사이의 넓이 성질과 무게중심의 넓이 6등분 성질을 함께 쓰면 도형 넓이 문제가 쉬워져요."
---

삼각형에서 한 변에 평행한 선을 그으면 대응변의 비 $AD : AB = DE : BC$가 성립해요. 세 중선이 만나는 **무게중심**은 각 중선을 꼭짓점 쪽에서 $2 : 1$로 나눠요.

앞에서 배운 [도형의 닮음](/similar-figures-and-ratios/)과 [평행선의 성질](/parallel-lines-angles/)을 합치면 두 성질이 하나로 이어져요. 줄노트의 같은 간격 세 칸에 종이띠의 양 끝을 맞춰 비스듬히 놓으면 자 없이도 정확히 3등분할 수 있어요. 삼각형 도화지를 연필 끝으로 균형 잡는 점도 바로 이 원리로 찾아요.

## 삼각형의 평행선과 세 평행선의 비례

$\triangle ABC$에서 변 $AB$ 위의 점 $D$, 변 $AC$ 위의 점 $E$를 이은 선분이 $DE \parallel BC$라고 해 봐요. 평행선에서는 동위각의 크기가 같으므로 $\angle ADE = \angle B$이고 $\angle AED = \angle C$예요. 두 쌍의 각이 같아 $\triangle ADE \sim \triangle ABC$ (AA 닮음)가 돼요.

닮은 도형은 대응변의 길이의 비가 일정하므로 다음 식이 성립해요.

$$
\begin{gathered}
AD : AB = AE : AC = DE : BC \\
AD : DB = AE : EC
\end{gathered}
$$

거꾸로 $AD : AB = AE : AC$이거나 $AD : DB = AE : EC$이면 두 선분은 평행해요($DE \parallel BC$). 두 쌍의 대응변의 길이의 비가 같고 그 끼인각 $\angle A$가 공통이라 SAS 닮음이에요. 그러면 동위각의 크기가 같아져요.

![삼각형 ABC에서 밑변 BC에 평행한 선분 DE가 그려진 도형. 꼭짓점 A, B, C와 변 위의 점 D, E가 표시되어 있고, AD와 DB의 비가 2 대 1, DE = 8, BC = 12로 표기됨. 아래에 AD : DB = 2 : 1이어도 DE : BC = 8 : 12 = 2 : 3이에요 문구가 적혀 있음](./02-triangle-parallel-ratio.jpg)

이번에는 삼각형이 없이 세 평행선 $l \parallel m \parallel n$이 두 직선과 만나는 경우를 생각해 봐요. 두 직선이 서로 다른 각도로 기울어져 있어도 잘린 선분의 길이의 비는 똑같이 유지돼요. 왜 그럴까요?

아래 그림처럼 오른쪽 직선을 기울기 그대로 옆으로 밀어 왼쪽 직선의 맨 위 점 $A$에 붙여 보세요. 평행이동이라 선분의 길이는 변하지 않고, 두 직선 사이에 삼각형 $\triangle ACQ$가 생겨요. 삼각형의 평행선 성질을 적용하면 $a : b = a' : b'$가 자연스럽게 나와요.

![세 평행선 l, m, n이 두 직선과 만나 교점 A, B, C와 D, E, F를 이루고, 오른쪽 직선을 점 A로 평행이동한 점선 AP, PQ가 삼각형 ACQ를 만드는 도형. 왼쪽 선분에 a와 b, 오른쪽 선분에 a'와 b'가 표시되어 있고 아래에 a : b = a' : b'이 성립한다는 설명이 적혀 있음](./03-three-parallel-lines.jpg)

## 중점연결정리와 삼각형의 무게중심

삼각형의 평행선 성질에서 닮음비가 딱 $1 : 2$인 특별한 경우가 있어요. $\triangle ABC$에서 변 $AB$의 중점 $F$와 변 $AC$의 중점 $E$를 이어 보세요. $AF : AB = AE : AC = 1 : 2$이고 $\angle A$가 공통이므로 $\triangle AFE \sim \triangle ABC$ (SAS 닮음)예요.

따라서 $FE \parallel BC$이고 길이는 밑변의 정확히 절반인 $FE = \frac{1}{2}BC$가 돼요. 이 성질을 중점연결정리라고 불러요. 두 변의 중점만 이으면 평행과 절반 길이 두 가지를 한 번에 얻을 수 있어요.

이제 무게중심으로 넘어가 볼게요. 삼각형의 한 꼭짓점(맞춤법은 '꼭지점'이 아니라 '꼭짓점'이에요)과 그 대변의 중점을 이은 선분을 중선이라고 해요. 삼각형의 세 중선은 항상 한 점에서 만나는데, 이 점이 무게중심 $G$예요.

무게중심 $G$가 각 중선을 꼭짓점 쪽에서 $2 : 1$로 나누는 이유는 그림으로 보면 금방 이해돼요. 두 중선 $BE$와 $CF$의 교점을 $G$라 하고, 중점 $F$와 $E$를 이어 보세요. 중점연결정리 때문에 $FE \parallel BC$이고 $FE : BC = 1 : 2$예요.

![삼각형 ABC에서 각 변의 중점 D, E, F와 세 중선의 교점인 무게중심 G가 표시된 도형. 모래시계 모양의 두 삼각형 GFE와 GBC가 서로 다른 색으로 칠해져 있고, EF = 6, BC = 12, AG = 4, GD = 2가 표기됨. 아래에 EF : BC = 1 : 2로 BG : GE = 2 : 1, 같은 방법으로 AG : GD = 4 : 2 = 2 : 1이에요 문구가 적혀 있음](./04-centroid-ratio.jpg)

그러면 모래시계 모양의 두 삼각형 $\triangle GFE$와 $\triangle GBC$가 엇각으로 AA 닮음이 돼요. 닮음비가 $FE : BC = 1 : 2$이므로 대응변의 비도 $GE : GB = GF : GC = 1 : 2$예요.

중선 $AD$와 $BE$의 교점을 $H$라 해 볼게요. 중점연결정리로 $DE \parallel AB$이고 $DE : AB = 1 : 2$이므로, 닮은 두 삼각형 $\triangle HDE$와 $\triangle HAB$에서 $AH : HD = BH : HE = 2 : 1$이에요. 앞에서 $BG : GE = 2 : 1$이었으니 $BE$ 위의 $H$와 $G$는 같은 점이에요.

따라서 세 중선이 한 점에서 만나고 $AG : GD = 2 : 1$이에요.

$$
AG : GD = BG : GE = CG : GF = 2 : 1
$$

넓이에도 깔끔한 성질이 숨어 있어요. $G$에서 변 $BC$까지의 높이는 $A$에서 $BC$까지의 높이의 $\frac{1}{3}$이므로 $\triangle GBC$의 넓이는 전체의 $\frac{1}{3}$이에요. 중점 $D$가 이를 다시 같은 넓이 둘로 나눠요.

다른 두 변에서도 같아서 세 중선이 만든 $6$개의 작은 삼각형은 넓이가 모두 같아요. 그래서 각 작은 삼각형의 넓이는 $\triangle ABC$ 넓이의 $\frac{1}{6}$이에요. 두 개씩 합치면 세 큰 삼각형의 넓이도 모두 같아요.

$$
\begin{aligned}
\triangle GAB &= \triangle GBC \\
&= \triangle GCA \\
&= \frac{1}{3}\triangle ABC
\end{aligned}
$$

## 예시로 길이와 넓이 구하기

배운 성질을 실제 문제에 써 볼게요.

예시 A(삼각형과 평행선)

$\triangle ABC$에서 $DE \parallel BC$예요. $AD = 6\text{ cm}$, $DB = 4\text{ cm}$, $AE = 9\text{ cm}$, $BC = 15\text{ cm}$일 때 $EC$와 $DE$를 구해 봐요.

먼저 $AD : DB = AE : EC$에 넣으면 $6 : 4 = 9 : EC$이므로 $EC = 6\text{ cm}$예요. $DE$를 구할 때는 전체 변 $AB = 6 + 4 = 10\text{ cm}$를 써야 해요. $AD : AB = DE : BC$에서 $6 : 10 = DE : 15$이므로 $DE = 9\text{ cm}$가 돼요.

예시 B(사다리꼴과 평행선)

사다리꼴 $ABCD$에서 $AD = 6\text{ cm}$, $BC = 14\text{ cm}$이고, 변 $AB$ 위의 점 $E$와 변 $CD$ 위의 점 $F$에 대해 $AD \parallel EF \parallel BC$예요. $AE : EB = 1 : 3$일 때 $EF$의 길이를 구해 봐요. 대각선 $AC$를 그어 $EF$와 만나는 점을 $P$라 하면 삼각형 두 개로 나뉘어요.

$\triangle ABC$에서 $AE : AB = 1 : 4$이므로 $EP = 14 \times \frac{1}{4} = 3.5\text{ cm}$예요. $\triangle CDA$에서는 $CF : CD = EB : AB = 3 : 4$이므로 $PF = 6 \times \frac{3}{4} = 4.5\text{ cm}$예요. 둘을 더하면 $EF = 3.5 + 4.5 = 8\text{ cm}$가 나와요.

예시 C(무게중심과 넓이)

넓이가 $48\text{ cm}^2$인 $\triangle ABC$의 무게중심을 $G$라 해요. 변 $BC$와 $AC$의 중점이 각각 $D$, $E$일 때 $\triangle GDE$의 넓이를 구해 봐요.

세 중선은 넓이를 $6$등분하므로 $\triangle GBD$의 넓이는 $48 \div 6 = 8\text{ cm}^2$예요. 중선 $BE$ 위에서 $BG : GE = 2 : 1$이에요. $\triangle GBD$와 $\triangle GDE$는 밑변 $GD$를 공유하고, 꼭짓점 $B$, $G$, $E$가 한 직선 위에 있으므로 높이의 비가 $BG : GE = 2 : 1$이에요. 따라서 $\triangle GDE$의 넓이는 $8 \div 2 = 4\text{ cm}^2$예요.

## 여기서 주의할 점은 세 가지예요

이 단원에서 자주 틀리는 세 가지를 짚고 갈게요.

첫째, 평행한 밑변의 비 $DE : BC$를 구할 때 $AD : DB$를 쓰면 안 돼요. 예시 A에서 $6 : 4 = DE : 15$로 식을 세우면 $DE = 22.5\text{ cm}$가 나와 밑변 $15\text{ cm}$보다 커져 버려요. $DE$와 $BC$는 작은 삼각형과 큰 삼각형의 대응변이므로 반드시 $AD : AB$를 써야 해요.

둘째, 무게중심의 $2 : 1$ 방향을 거꾸로 적는 실수가 많아요. 중선 $AD = 12\text{ cm}$일 때 $AG = 4\text{ cm}$라고 쓰기 쉬워요. 꼭짓점 쪽이 더 긴 $2$, 대변의 중점 쪽이 $1$이므로 $AG = 12 \times \frac{2}{3} = 8\text{ cm}$이고 $GD = 4\text{ cm}$예요.

셋째, 무게중심을 외심과 헷갈려 $GA = GB = GC$라고 생각하기 쉬워요. 세 꼭짓점까지 거리가 같은 것은 외심이고, 무게중심은 각 중선을 $2 : 1$로 나눌 뿐이에요. 또 무게중심 $G$를 지나고 밑변에 평행한 직선은 넓이를 반으로 나누지 않아요. 위쪽 작은 삼각형과 전체의 닮음비가 $2 : 3$이라 넓이 비는 $4 : 9$예요. 그래서 위쪽은 $\frac{4}{9}$, 아래쪽은 $\frac{5}{9}$로 나뉘어요.

## 정리: 닮음 하나로 두 성질이 풀려요

삼각형의 평행선 비례, 세 평행선, 중점연결정리, 무게중심의 $2 : 1$ 성질은 모두 닮음에서 나와요. 밑변을 비교할 때는 전체 변의 비를 쓰고, 무게중심은 꼭짓점 쪽이 $2$라는 점만 꼭 기억해 두세요.

### 직접 해 보기

사각형 $ABCD$의 네 변 $AB$, $BC$, $CD$, $DA$의 중점을 각각 $P$, $Q$, $R$, $S$라 해요. 두 대각선의 길이가 $AC = 14\text{ cm}$, $BD = 18\text{ cm}$일 때 사각형 $PQRS$의 둘레의 길이를 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

사각형 $PQRS$의 둘레의 길이는 $32\text{ cm}$예요.

$\triangle ABC$에서 $P$, $Q$가 두 변의 중점이므로 중점연결정리에 따라 $PQ = \frac{1}{2}AC = 7\text{ cm}$예요. 같은 방법으로 $\triangle ADC$에서 $SR = \frac{1}{2}AC = 7\text{ cm}$예요. $\triangle ABD$와 $\triangle CBD$에서는 $PS = QR = \frac{1}{2}BD = 9\text{ cm}$가 돼요. 참고로 두 쌍의 대변이 평행하고 길이가 같아 사각형 $PQRS$는 항상 [평행사변형](/parallelogram-properties-and-conditions/)이 돼요.

따라서 둘레의 길이는 $7 + 9 + 7 + 9 = 32\text{ cm}$예요.

</details>

## 10초 확인 문제

$\triangle ABC$의 무게중심이 $G$이고, 꼭짓점 $A$에서 변 $BC$의 중점 $D$까지 그은 중선 $AD$의 길이가 $12\text{ cm}$예요. 다음 중 옳은 것은 무엇일까요?

- A. $AG = 4\text{ cm}$예요.
- B. $AG = 8\text{ cm}$예요.
- C. 무게중심이므로 언제나 $GA = GB = GC = 8\text{ cm}$예요.
- D. $G$를 지나고 $BC$에 평행한 직선은 $\triangle ABC$의 넓이를 반으로 나눠요.

<details class="answer">
<summary>정답 보기</summary>

정답은 **B**예요.

- A를 고르기 쉬운 이유: 무게중심의 $2 : 1$ 비를 거꾸로 적용해 꼭짓점 쪽을 $\frac{1}{3}$로 계산한 경우예요. 꼭짓점 쪽이 $2$이므로 $AG = 12 \times \frac{2}{3} = 8\text{ cm}$예요.
- C를 고르기 쉬운 이유: 세 꼭짓점까지의 거리가 같은 외심의 성질과 무게중심을 혼동한 경우예요. 세 중선의 길이가 다르면 $GA$, $GB$, $GC$도 서로 달라요.
- D를 고르기 쉬운 이유: 무게중심을 지나는 직선은 모두 넓이를 이등분한다고 오해한 경우예요. 밑변에 평행하게 지나면 닮음비가 $2 : 3$이라 넓이가 $\frac{4}{9}$와 $\frac{5}{9}$로 나뉘어요.

</details>

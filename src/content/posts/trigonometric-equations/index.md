---
course: algebra
unit: "삼각함수"
order: 11
title: "삼각함수가 든 방정식과 부등식: 단위원으로 푸는 법"
seoTitle: "삼각방정식과 삼각부등식 푸는 법, 단위원 풀이 (대수)"
description: "cos x = −1/2이 되는 x는 몇 개일까요? 계산기는 하나만 알려 주지만 답은 더 있습니다. 원과 그래프를 그려서 방정식과 부등식의 해를 빠짐없이 찾는 법을 알아봅니다."
pubDate: 2026-12-24
updatedDate: 2026-12-30
category: "교과 개념"
tags: ["고2", "대수", "삼각방정식", "삼각부등식", "단위원", "삼각함수 그래프"]
heroImage: ./01-thumbnail.jpg
heroAlt: "0 ≤ x ≤ 2π에서 y = cos x 그래프와 가로선 y = −1/2의 교점으로 부등식 cos x ≤ −1/2의 해를 구하는 그림"
prerequisites:
  - slug: trigonometric-functions-properties
    why: "삼각함수의 부호와 sin²x + cos²x = 1 관계로 식을 한 종류로 바꿔요."
  - slug: quadratic-equations-factoring
    why: "치환한 뒤 나오는 이차방정식을 인수분해로 풀어야 해요."
related:
  - slug: general-angle-and-radian
    why: "해의 범위를 호도법으로 읽고 끝점 포함 여부를 따져요."
  - slug: trigonometric-functions
    why: "사인·코사인·탄젠트 그래프의 대칭성과 점근선을 그대로 써요."
---

$\cos x=-\frac12$이 되는 $x$를 찾아볼까요?

계산기에 $\cos^{-1}(-0.5)$를 넣으면 $120^\circ$라고 나와요. 맞는 답입니다. 그런데 $240^\circ$를 넣어도 $-\frac12$이 나와요. $480^\circ$도 되고요.

삼각함수는 같은 값을 끝없이 되풀이해서 해도 끝없이 많습니다. 그래서 문제에는 보통 $0\le x<2\pi$처럼 한 바퀴만 보라는 조건이 붙어요. 그 안에서 빠짐없이 찾는 게 우리가 할 일이에요.

## 원에서 찾기

$\cos x$는 반지름이 1인 원에서 가로 위치였죠. $\cos x=-\frac12$이라면 세로선을 $-\frac12$에 긋고 원과 만나는 곳을 보면 됩니다.

![단위원과 세로 점선 x = −1/2이 만나는 두 점에 각 2π/3와 4π/3이 표시되고, 세로선 왼쪽 호 2π/3 ≤ θ ≤ 4π/3이 강조된 그림. 아래에 'cos θ ≤ −1/2은 세로선 x = −1/2의 왼쪽 호예요' 문구 표기](./02-cos-unit-circle.jpg)

두 군데네요. $\frac{2\pi}3$와 $\frac{4\pi}3$입니다.

부등식도 같은 그림에서 읽어요. $\cos x\le-\frac12$은 세로선의 **왼쪽**에 있는 부분이니 $\frac{2\pi}3\le x\le\frac{4\pi}3$입니다.

$\sin x$라면 높이니까 가로선을 긋고 위쪽인지 아래쪽인지 보면 되겠죠.\
값이 1보다 크거나 $-1$보다 작으면 선이 원을 비켜 가서 해가 없어요.

## 그래프에서 찾기

원을 한 바퀴 돌며 가로 위치를 죽 펼쳐 놓은 것이 $y=\cos x$의 그래프예요. 같은 문제를 여기서 풀면 가로선 $y=-\frac12$과 만나는 곳입니다.

![0 ≤ x ≤ 2π에서 y = cos x 곡선과 가로 점선 y = −1/2이 x = 2π/3, x = 4π/3에서 만나고, 곡선이 아래에 놓이는 구간 2π/3 ≤ x ≤ 4π/3이 강조된 그래프. 아래에 'y = cos x는 x = π에 대칭이라 두 해의 합이 2π예요' 문구 표기](./03-cos-graph.jpg)

그래프는 대칭이 잘 보여요. $y=\cos x$는 $x=\pi$를 기준으로 좌우가 같으니 두 해의 한가운데가 $\pi$이고, 합은 늘 $2\pi$입니다.\
$\cos x=-0.3$처럼 각을 정확히 모르는 때도 두 해의 합은 $2\pi$라고 말할 수 있어요.

어느 쪽으로 풀지는 편한 대로 고르면 됩니다. 값을 찾을 때는 원이, 해의 합이나 개수를 물을 때는 그래프가 편해요.

## 괄호 안에 식이 있다면

$\sin\left(x-\frac\pi6\right)\ge\frac12$ ($0\le x<2\pi$)를 풀어 봅시다.

$x-\frac\pi6=t$로 놓으면 $\sin t\ge\frac12$이에요. 이때 $t$의 범위도 함께 바뀝니다. [일차부등식](/solving-linear-inequalities/)처럼 양쪽 끝에서 똑같이 $\frac\pi6$을 빼면 돼요. $x$가 0부터 $2\pi$까지였으니 $t$는 $-\frac\pi6$부터 $\frac{11\pi}6$까지예요.

$$
-\frac\pi6\le t<\frac{11\pi}6
$$

원에서 높이가 $\frac12$ 이상인 곳은 $\frac\pi6\le t\le\frac{5\pi}6$. 다시 $\frac\pi6$을 더하면 $\frac\pi3\le x\le\pi$입니다.

![y=sin(x−π/6)의 그래프에서 높이가 1/2 이상인 부분을 칠한 그림. π/3부터 π까지이다](./31-shifted-sine.jpg)

범위를 바꾸지 않으면 어떻게 될까요? $\sin\left(x-\frac\pi6\right)=-\frac12$에서 $t=\frac{11\pi}6$을 고르면 $x=2\pi$가 나와요. 조건 밖입니다. 대신 $t=-\frac\pi6$이 맞고, 그때 $x=0$이에요. 하나는 잘못 들어오고 하나는 빠지는 거죠.

## 탄젠트는 끊어진다

$\tan x<\sqrt3$은 그래프가 낫습니다. $\frac\pi2$와 $\frac{3\pi}2$에서 끊어지는 걸 봐야 하거든요.

![0 ≤ x < 2π에서 y = tan x의 세 갈래 곡선과 수직 점근선 x = π/2, x = 3π/2, 가로 점선 y = √3이 그려진 그래프. 교점 (π/3, √3)과 (4π/3, √3)이 표시되고, 해 구간 0 ≤ x < π/3, π/2 < x < 4π/3, 3π/2 < x < 2π가 강조됨. 하단에 '탄젠트 부등식은 점근선에서 구간을 꼭 끊어요' 문구 표기](./04-tan-inequality.jpg)

$\tan x=\sqrt3$이 되는 곳은 $\frac\pi3$과 $\frac{4\pi}3$이에요. 그래프가 $\sqrt3$보다 낮은 곳은

$$
\begin{gathered}
0\le x<\frac\pi3\\
\frac\pi2<x<\frac{4\pi}3\\
\frac{3\pi}2<x<2\pi
\end{gathered}
$$

끊어진 곳을 지나면 아주 낮은 곳에서 다시 올라오기 때문에 구간이 셋으로 나뉘어요.

## sin과 cos이 섞여 있다면

$2\sin^2x+\cos x-1=0$은 두 종류가 섞여 있어서 원을 그려도 바로 보이지 않아요. [$\sin^2x+\cos^2x=1$](/trigonometric-functions-properties/)로 한 종류만 남기면 됩니다.

$$
\begin{aligned}
2(1-\cos^2x)+\cos x-1&=0\\
2\cos^2x-\cos x-1&=0
\end{aligned}
$$

$\cos x$를 한 덩어리로 보면 이차방정식이에요. 여기서부터 $0\le x<2\pi$에서 모든 해를 구해 보세요. 해가 몇 개일지도 짐작해 보고요.

<details class="answer">
<summary>정답 보기</summary>

$0$, $\frac{2\pi}3$, $\frac{4\pi}3$, 셋이에요.

$(2\cos x+1)(\cos x-1)=0$이니 $\cos x=-\frac12$ 또는 $\cos x=1$입니다.\
$\cos x=-\frac12$은 앞에서 찾은 두 개, $\cos x=1$은 원의 오른쪽 끝 하나예요. $2\pi$도 같은 자리지만 $x<2\pi$라서 넣지 않습니다.

</details>

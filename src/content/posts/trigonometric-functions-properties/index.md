---
course: algebra
unit: "삼각함수"
order: 10
title: "삼각함수의 성질: 외우지 않고 단위원에서 읽기"
seoTitle: "삼각함수의 성질, 각 변환 공식과 단위원 풀이 (대수)"
description: "sin 210°는 왜 음수일까요? 올·싸·탄·코를 외우지 않고 원 위의 점 하나로 부호를 읽고, sin과 cos이 서로 바뀌는 공식까지 그림에서 꺼내 봅니다."
pubDate: 2026-12-24
updatedDate: 2026-12-30
category: "교과 개념"
tags: ["고2", "대수", "삼각함수의 성질", "각 변환", "단위원", "삼각함수 부호"]
heroImage: ./01-thumbnail.jpg
heroAlt: "sin²θ + cos²θ = 1과 cos(π/2 + θ) = −sin θ 공식 요약 카드"
prerequisites:
  - slug: trigonometric-functions
    why: "단위원 위의 좌표 (cos θ, sin θ)로 삼각함수를 정의한 내용을 바로 써요."
  - slug: general-angle-and-radian
    why: "일반각과 호도법 표현을 알아야 주기성과 각 변환을 다룰 수 있어요."
related:
  - slug: special-angle-trig-values
    why: "특수각 값을 알면 각 변환 뒤에 실제 숫자로 바로 바꿀 수 있어요."
  - slug: trigonometric-equations
    why: "단위원에서 읽은 부호와 관계로 방정식과 부등식을 풀어요."
---

$\sin210^\circ$는 얼마일까요?

직각삼각형에는 $210^\circ$가 없으니 중학교에서 배운 방법으로는 답할 수 없어요. 그런데 대관람차를 생각하면 어렵지 않습니다. 중심의 오른쪽 끝에서 출발해 $210^\circ$를 돌면 왼쪽 아래에 있겠죠. 중심보다 낮은 곳이에요.

[삼각함수](/trigonometric-functions/)는 이 위치를 말해 주는 함수입니다. 반지름이 1인 원을 $\theta$만큼 돌았을 때

$$
(\cos\theta,\ \sin\theta)
$$

에 있어요. $\cos$이 가로, $\sin$이 세로. $\tan\theta=\frac{\sin\theta}{\cos\theta}$는 원점에서 그 점까지 그은 직선의 기울기고요.

이 글에 나오는 공식은 전부 이 한 줄에서 나옵니다.

## 부호

$\sin$은 높이니까 위쪽에 있으면 양수, 아래쪽이면 음수예요. $\cos$은 오른쪽이면 양수, 왼쪽이면 음수.\
$\tan$은 기울기라서 오른쪽 위와 왼쪽 아래에서 양수입니다. 둘을 이으면 오르막이니까요.

![왼쪽에 단위원 위 30° 점 P₁과 대칭점 P₂, P₃, P₄가 있고, 오른쪽 표에 좌표 P₁(√3/2, 1/2), P₂(−√3/2, 1/2), P₃(−√3/2, −1/2), P₄(√3/2, −1/2)와 sin, cos, tan의 부호가 적힌 그림. 아래에 '좌표 부호만 읽으면 사분면 부호가 바로 나와요' 문구 표기](./02-quadrant-signs.jpg)

'올·싸·탄·코'라고 외우기도 하는데, 점을 찍어 보면 외울 게 없어요.\
$210^\circ$는 왼쪽 아래, $30^\circ$를 반대편으로 보낸 자리입니다. 그러니 $\sin210^\circ=-\frac12$, $\cos210^\circ=-\frac{\sqrt3}2$이에요.

## 하나를 알면 나머지도

원 위의 점은 중심에서 거리가 1이에요. 피타고라스 정리를 쓰면

$$
\sin^2\theta+\cos^2\theta=1
$$

($\sin^2\theta$는 $(\sin\theta)^2$을 짧게 쓴 거예요.)

$\theta$가 제2사분면의 각이고 $\sin\theta=\frac5{13}$이라면

$$
\cos^2\theta=1-\frac{25}{169}=\frac{144}{169}
$$

$\cos\theta$는 $\frac{12}{13}$일까요, $-\frac{12}{13}$일까요? 식은 둘 다 된다고 하지만, 제2사분면은 왼쪽이니 $-\frac{12}{13}$입니다. $\tan\theta=-\frac5{12}$이고요.\
제곱근이 나오면 점이 어디 있는지 다시 봐야 해요.

![반지름이 1인 원의 제2사분면에 점 (−12/13, 5/13)이 있고, 중심과 이어 만든 직각삼각형의 가로는 12/13, 높이는 5/13이다](./31-triangle.jpg)

## 각을 바꾸면 점이 어디로 갈까

책에는 $\sin(\pi-\theta)$, $\cos(\pi+\theta)$, $\sin\left(\frac\pi2+\theta\right)$ 같은 공식이 한 페이지 가득 나와요. 하나씩 외우는 대신 점을 움직여 봅시다.

점 $(x,y)$가 각 $\theta$의 자리예요.

**$-\theta$**는 반대로 돌았으니 위아래가 뒤집힙니다. $(x,-y)$. $\cos$은 그대로고 $\sin$만 부호가 바뀌어요.

**$\pi-\theta$**는 좌우가 뒤집혀요. $(-x,y)$. $\sin(\pi-\theta)=\sin\theta$, $\cos(\pi-\theta)=-\cos\theta$입니다.

**$\pi+\theta$**는 반 바퀴 더 갔으니 정반대편이에요. $(-x,-y)$. 둘 다 부호가 바뀌고, 기울기는 같으니 $\tan$은 그대로예요. $\tan$의 주기가 $\pi$인 이유입니다.

그럼 **$\frac\pi2+\theta$**는요? $90^\circ$ 더 돌려 보면 가로 길이였던 것이 세로로 서고, 세로였던 것은 왼쪽으로 눕습니다.

![점 P(√3/2, 1/2)를 반시계 방향으로 90° 돌려 점 R(−1/2, √3/2)가 되는 그림. 두 직각삼각형의 가로와 세로 길이가 맞바뀌어 cos(π/2 + θ) = −sin θ, sin(π/2 + θ) = cos θ임을 보여 줌. 아래에 '90° 돌리면 가로와 세로 길이가 맞바뀌어요' 문구 표기](./03-rotation-90deg.jpg)

$(x,y)$가 $(-y,x)$로 갔어요. 가로 자리에 $-\sin\theta$가, 세로 자리에 $\cos\theta$가 있습니다.

$$
\begin{aligned}
\cos\left(\frac\pi2+\theta\right)&=-\sin\theta\\
\sin\left(\frac\pi2+\theta\right)&=\cos\theta
\end{aligned}
$$

$90^\circ$를 돌리면 가로와 세로가 바뀌니 $\sin$과 $\cos$도 바뀌는 거예요. $180^\circ$를 돌리면 가로는 가로, 세로는 세로로 남으니 이름이 바뀌지 않고요.

한꺼번에 적어 두면 이렇습니다. 외우는 표가 아니라 맞았는지 확인하는 표로 쓰세요.

| 각 | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| $-\theta$ | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |
| $\pi-\theta$ | $\sin\theta$ | $-\cos\theta$ | $-\tan\theta$ |
| $\pi+\theta$ | $-\sin\theta$ | $-\cos\theta$ | $\tan\theta$ |
| $\frac{\pi}{2}-\theta$ | $\cos\theta$ | $\sin\theta$ | $\frac{1}{\tan\theta}$ |
| $\frac{\pi}{2}+\theta$ | $\cos\theta$ | $-\sin\theta$ | $-\frac{1}{\tan\theta}$ |

공식을 빨리 떠올릴 때는 $\theta$를 작은 예각이라고 생각하고 점을 찍으면 편해요. 그렇게 얻은 식은 $\theta$가 예각이 아니어도 맞습니다. 점을 돌리고 뒤집는 일은 처음 자리가 어디든 똑같으니까요.

## 더한 값만 알 때

$\sin\theta+\cos\theta=\frac12$이라고 합시다. 각각은 몰라도 곱은 알 수 있어요. 제곱하면 되거든요.

$$
\begin{aligned}
(\sin\theta+\cos\theta)^2&=\frac14\\
1+2\sin\theta\cos\theta&=\frac14
\end{aligned}
$$

$\sin\theta\cos\theta=-\frac38$이에요. 가운데서 $\sin^2\theta+\cos^2\theta$가 1로 바뀐 게 핵심입니다.

그럼 $\sin^3\theta+\cos^3\theta$는 얼마일까요? 합과 곱을 아니까 [곱셈 공식](/polynomial-addition-multiplication/)이면 충분해요.

<details class="answer">
<summary>정답 보기</summary>

$\frac{11}{16}$이에요.

$a^3+b^3=(a+b)(a^2-ab+b^2)$에 $a=\sin\theta$, $b=\cos\theta$를 넣으면 $a^2+b^2=1$이라 금방 끝납니다.

$$
\frac12\left(1+\frac38\right)=\frac{11}{16}
$$

</details>

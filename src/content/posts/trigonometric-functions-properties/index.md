---
course: algebra
unit: "삼각함수"
order: 10
title: "삼각함수의 성질: 외우지 않고 단위원에서 읽기"
seoTitle: "삼각함수의 성질, 각 변환 공식과 단위원 풀이 (대수)"
description: "고2 대수(구 수학Ⅰ) 삼각함수의 성질을 정리했어요. 단위원 좌표로 사분면 부호를 읽는 법, sin²θ + cos²θ = 1과 tan θ = sin θ / cos θ 관계, 90° 회전으로 이해하는 각 변환 공식까지 예시로 익혀요."
pubDate: 2026-12-24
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

삼각함수의 성질은 **단위원 좌표** $(\cos\theta, \sin\theta)$에서 바로 나오는 사분면 부호, 기본 관계, 각 변환 규칙을 묶어 부르는 말이에요. 모든 각 $\theta$에서 $\sin^2\theta + \cos^2\theta = 1$이 성립하고, $\cos\theta \neq 0$일 때 $\tan\theta = \frac{\sin\theta}{\cos\theta}$예요.

중3 삼각비에서는 직각삼각형의 예각을 중심으로 다뤄 음수 값이 나오지 않았어요. 그런데 대관람차 탑승 칸이 꼭대기를 지나 아래로 내려가면 $210^\circ$처럼 둔각을 넘는 각이 나오고, 중심보다 아래라는 음수 높이도 필요해요. 2022 개정 교육과정의 대수 과목에서는 단위원 위 점의 좌표로 이 성질을 한 번에 정리해요.

## 사분면 부호와 기본 관계는 좌표에서 나와요

원점이 중심이고 반지름이 $r$($r > 0$)인 원과 각 $\theta$의 동경 $OP$가 만나는 점을 $P(x, y)$라 해요. 그러면 세 삼각함수는 $\sin\theta = \frac{y}{r}$, $\cos\theta = \frac{x}{r}$, $\tan\theta = \frac{y}{x}$($x \neq 0$)로 정해져요.

반지름 $r = 1$인 단위원을 쓰면 점의 좌표가 곧 $P(\cos\theta, \sin\theta)$가 돼요. 사분면 부호를 억지로 외울 필요가 없어요. $\cos\theta$는 가로 좌표($x$)이니 $y$축 오른쪽(제1, 4사분면)에서 양수예요. $\sin\theta$는 세로 좌표($y$)이니 $x$축 위쪽(제1, 2사분면)에서 양수예요. $\tan\theta = \frac{y}{x}$는 직선 $OP$의 기울기이므로 오른쪽 위로 향하는 제1, 3사분면에서 양수예요.

![왼쪽에 단위원 위 30° 점 P₁과 대칭점 P₂, P₃, P₄가 있고, 오른쪽 표에 좌표 P₁(√3/2, 1/2), P₂(−√3/2, 1/2), P₃(−√3/2, −1/2), P₄(√3/2, −1/2)와 sin, cos, tan의 부호가 적힌 그림. 아래에 '좌표 부호만 읽으면 사분면 부호가 바로 나와요' 문구 표기](./02-quadrant-signs.jpg)

원 위의 점 $P(x, y)$는 언제나 $x^2 + y^2 = r^2$을 만족해요. 양변을 $r^2$으로 나누면 $\left(\frac{y}{r}\right)^2 + \left(\frac{x}{r}\right)^2 = 1$, 곧 다음 두 기본 관계가 얻어져요.

$$
\begin{gathered}
\sin^2\theta + \cos^2\theta = 1 \\
\tan\theta = \frac{\sin\theta}{\cos\theta} \quad (\cos\theta \neq 0)
\end{gathered}
$$

여기서 $(\sin\theta \pm \cos\theta)^2 = 1 \pm 2\sin\theta\cos\theta$ 변형도 문제에서 자주 쓰여요. 합이나 차를 알 때 곱 $\sin\theta\cos\theta$를 바로 구할 수 있거든요.

## 각 변환 공식은 90도 회전으로 읽어요

각을 한 바퀴($2\pi$)씩 더하거나 빼도 동경이 같으므로 $\sin(2n\pi + \theta) = \sin\theta$, $\cos(2n\pi + \theta) = \cos\theta$예요. 탄젠트는 직선의 기울기여서 반 바퀴($\pi$)마다 반복되므로 $\tan(n\pi + \theta) = \tan\theta$($n$은 정수)예요.

음각 $-\theta$는 $x$축 대칭이므로 $x$좌표는 그대로고 $y$좌표만 부호가 바뀌어요. 그래서 $\cos(-\theta) = \cos\theta$이고, $\sin(-\theta) = -\sin\theta$, $\tan(-\theta) = -\tan\theta$가 돼요. $\pi \pm \theta$처럼 $180^\circ$ 회전이나 $y$축 대칭도 가로축과 세로축이 뒤바뀌지 않으니 함수 이름은 그대로 두고 사분면에 맞게 부호만 정하면 돼요.

그렇다면 $\frac{\pi}{2} \pm \theta$에서는 왜 $\sin$과 $\cos$이 서로 바뀔까요? 단위원 위의 점 $P(x, y)$를 원점 중심으로 반시계 $90^\circ$($\frac{\pi}{2}$) 돌리면 가로였던 길이가 세로로 서고, 세로였던 길이가 왼쪽 가로로 누워요. 좌표 $(x, y)$가 $(-y, x)$로 옮겨가므로 $\cos\left(\frac{\pi}{2} + \theta\right) = -\sin\theta$, $\sin\left(\frac{\pi}{2} + \theta\right) = \cos\theta$가 돼요.

![점 P(√3/2, 1/2)를 반시계 방향으로 90° 돌려 점 R(−1/2, √3/2)가 되는 그림. 두 직각삼각형의 가로와 세로 길이가 맞바뀌어 cos(π/2 + θ) = −sin θ, sin(π/2 + θ) = cos θ임을 보여 줌. 아래에 '90° 돌리면 가로와 세로 길이가 맞바뀌어요' 문구 표기](./03-rotation-90deg.jpg)

이 원리를 $\frac{\pi}{2} \times n \pm \theta$($n$은 정수) 꼴로 묶으면 두 단계로 정리돼요. 먼저 $n$이 짝수면 함수 이름을 그대로 두고, $n$이 홀수면 $\sin \leftrightarrow \cos$, $\tan \leftrightarrow \frac{1}{\tan}$으로 바꿔요. 다음으로 $\theta$를 예각으로 가정했을 때 원래 각이 놓이는 사분면에서 **원래 함수**의 부호를 붙이면 돼요.

| 각의 꼴 | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| $-\theta$ | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |
| $\pi - \theta$ | $\sin\theta$ | $-\cos\theta$ | $-\tan\theta$ |
| $\pi + \theta$ | $-\sin\theta$ | $-\cos\theta$ | $\tan\theta$ |
| $\frac{\pi}{2} - \theta$ | $\cos\theta$ | $\sin\theta$ | $\frac{1}{\tan\theta}$ |
| $\frac{\pi}{2} + \theta$ | $\cos\theta$ | $-\sin\theta$ | $-\frac{1}{\tan\theta}$ |

## 예시로 익히는 삼각함수의 성질

세 가지 예시로 좌표, 부호, 각 변환을 차례로 연습해 볼게요.

예시 A(좌표에서 값 구하기)

원점 $O$와 점 $P(-3, -4)$를 지나는 동경 $OP$가 나타내는 각을 $\theta$라 해요. 반지름은 $r = \sqrt{(-3)^2 + (-4)^2} = \sqrt{25} = 5$예요. 정의에 따라 $\sin\theta = -\frac{4}{5}$, $\cos\theta = -\frac{3}{5}$, $\tan\theta = \frac{-4}{-3} = \frac{4}{3}$이에요. 제3사분면이므로 $\tan\theta$만 양수이고, $\frac{16}{25} + \frac{9}{25} = 1$도 맞아요.

예시 B(사분면 부호와 기본 관계)

$\theta$가 제2사분면의 각이고 $\sin\theta = \frac{5}{13}$일 때 $\cos\theta$와 $\tan\theta$를 구해 볼게요. $\sin^2\theta + \cos^2\theta = 1$에서 $\cos^2\theta = 1 - \frac{25}{169} = \frac{144}{169}$이므로 $\cos\theta = \pm\frac{12}{13}$이에요. 제2사분면에서 $x < 0$이니 $\cos\theta = -\frac{12}{13}$이고, $\tan\theta = \frac{5}{13} \div \left(-\frac{12}{13}\right) = -\frac{5}{12}$예요.

예시 C(각 변환으로 특수각 식 계산)

$\sin\frac{5\pi}{6} + \cos\frac{4\pi}{3} - \tan\frac{7\pi}{4}$의 값을 구해 볼게요. 먼저 각 항을 $\pi$나 $2\pi$ 기준으로 쪼개요.

$$
\begin{aligned}
\sin\frac{5\pi}{6} &= \sin\left(\pi - \frac{\pi}{6}\right) = \sin\frac{\pi}{6} = \frac{1}{2} \\
\cos\frac{4\pi}{3} &= \cos\left(\pi + \frac{\pi}{3}\right) = -\cos\frac{\pi}{3} = -\frac{1}{2} \\
\tan\frac{7\pi}{4} &= \tan\left(2\pi - \frac{\pi}{4}\right) = -\tan\frac{\pi}{4} = -1
\end{aligned}
$$

세 값을 넣으면 $\frac{1}{2} + \left(-\frac{1}{2}\right) - (-1) = 1$이에요. $\cos\frac{4\pi}{3}$를 $\cos\left(\frac{3\pi}{2} - \frac{\pi}{6}\right) = -\sin\frac{\pi}{6} = -\frac{1}{2}$로 바꿔도 결과는 똑같아요.

## 여기서 주의할 점은 세 가지예요

첫째, 각 변환에서 '바뀐 뒤 함수'의 부호를 붙이는 실수가 매우 잦아요. $\cos\left(\frac{\pi}{2} + \theta\right)$를 바꿀 때 제2사분면에서 $\sin$이 양수라고 $+\sin\theta$로 적으면 틀려요. 부호는 반드시 바뀌기 전 원래 함수인 $\cos$의 제2사분면 부호($-$)를 따라 $-\sin\theta$가 되어야 해요.

둘째, $\sin^2\theta + \cos^2\theta = 1$에서 제곱근을 풀 때 사분면 부호를 빠뜨리기 쉬워요. 제3사분면에서 $\cos\theta = -\frac{3}{5}$이면 $\sin\theta = \frac{4}{5}$가 아니라 $y < 0$이므로 $-\frac{4}{5}$예요.

셋째, 각 변환 공식이 $\theta$가 예각일 때만 성립한다고 오해하는 경우가 많아요. $\theta$를 예각으로 두는 것은 부호를 빨리 찾는 요령일 뿐이에요. 공식 자체는 함수가 정의되는 모든 실수 $\theta$에서 성립해요($\sin$, $\cos$은 모든 실수 $\theta$). 실제로 $\theta = 120^\circ$를 넣어도 $\cos 210^\circ = -\frac{\sqrt{3}}{2}$와 $-\sin 120^\circ = -\frac{\sqrt{3}}{2}$는 정확히 같아요. 아울러 $\sin^2\theta$는 $(\sin\theta)^2$의 약속된 표기이지 $\sin(\theta^2)$이 아니에요.

## 정리: 단위원 좌표 하나면 끝나요

단위원 위의 점 $(\cos\theta, \sin\theta)$ 하나만 떠올리면 사분면 부호, $\sin^2\theta + \cos^2\theta = 1$, $90^\circ$ 회전 각 변환이 모두 한 줄로 이어져요. 각 변환에서는 $n$의 홀짝으로 함수 이름을 정하고, 원래 함수의 부호를 붙이는 순서만 지키면 돼요.

### 직접 해 보기

$\sin\theta + \cos\theta = \frac{1}{2}$일 때, $\sin\theta\cos\theta$와 $\sin^3\theta + \cos^3\theta$의 값을 각각 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

$\sin\theta\cos\theta = -\frac{3}{8}$, $\sin^3\theta + \cos^3\theta = \frac{11}{16}$이에요.

$\sin\theta + \cos\theta = \frac{1}{2}$의 양변을 제곱하면 $\sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta = \frac{1}{4}$이에요. $\sin^2\theta + \cos^2\theta = 1$을 넣으면 $1 + 2\sin\theta\cos\theta = \frac{1}{4}$이므로 $\sin\theta\cos\theta = -\frac{3}{8}$이 돼요.

곱셈공식 변형으로 계산하면 다음과 같아요.

$$
\begin{aligned}
&\sin^3\theta + \cos^3\theta \\
&= (\sin\theta + \cos\theta)^3 \\
&\quad - 3\sin\theta\cos\theta(\sin\theta + \cos\theta) \\
&= \frac{1}{8} - 3\left(-\frac{3}{8}\right)\left(\frac{1}{2}\right) \\
&= \frac{1}{8} + \frac{9}{16} = \frac{11}{16}
\end{aligned}
$$

</details>

## 10초 확인 문제

$\cos\left(\frac{\pi}{2} + \theta\right)$를 간단히 바꾼 식으로 옳은 것은 어느 것일까요?

- A. $\sin\theta$예요.
- B. $-\sin\theta$예요.
- C. $-\cos\theta$예요.
- D. $\cos\theta$예요.

<details class="answer">
<summary>정답 보기</summary>

정답은 **B**예요. $\frac{\pi}{2}$의 $1$배(홀수배)이므로 $\cos$이 $\sin$으로 바뀌고, 제2사분면에서 원래 함수 $\cos$이 음수이므로 $-\sin\theta$예요.

- A를 고르기 쉬운 이유: 바뀐 뒤 함수인 $\sin$의 제2사분면 부호($+$)를 붙여 부호를 틀리기 쉬워요.
- C를 고르기 쉬운 이유: 제2사분면에서 $\cos$이 음수인 점은 맞혔지만, $\frac{\pi}{2}$의 홀수배에서 함수 이름을 바꾸는 단계를 빼먹기 쉬워요.
- D를 고르기 쉬운 이유: $\frac{\pi}{2}$ 회전에서 함수 이름 변경과 사분면 부호 반전을 모두 놓치기 쉬워요.

</details>

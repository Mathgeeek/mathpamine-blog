---
course: middle-3
unit: "도형과 측정"
order: 14
title: "30°, 45°, 60° 삼각비 값: 외우지 말고 삼각형 두 개로"
seoTitle: "특수각 삼각비 값 30° 45° 60° 유도 (중3 수학)"
description: "30°, 45°, 60°의 sin, cos, tan 값을 표로 외우지 않고 정사각형과 정삼각형 반쪽에서 바로 꺼내는 법을 설명해요. 0°와 90° 삼각비 값과 tan 90°를 정할 수 없는 이유까지 한눈에 정리해요."
pubDate: 2026-12-23
category: "교과 개념"
tags: ["중3 수학", "특수각 삼각비", "삼각비의 값", "sin cos tan", "사분원", "직각삼각형"]
heroImage: ./01-thumbnail.jpg
heroAlt: "30°, 45°, 60° 특수각 삼각비 값을 삼각형 두 개로 구하는 요약 카드. 1:1:√2와 1:√3:2 비가 적혀 있음"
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

특수각 삼각비는 $30^\circ$, $45^\circ$, $60^\circ$처럼 자주 쓰는 각의 $\sin$, $\cos$, $\tan$ 값이에요. 세 각의 값은 정사각형 반쪽($1:1:\sqrt{2}$)과 정삼각형 반쪽($1:\sqrt{3}:2$) 두 삼각형에서 바로 나와요.

문구점 삼각자 세트가 늘 두 종류인 까닭도 이 두 도형 때문이에요. 앞에서 배운 삼각비의 뜻과 피타고라스 정리만 있으면 아홉 칸 표를 억지로 외우지 않아도 돼요.

## 삼각형 두 개면 아홉 값이 다 나와요

삼각비는 닮은 직각삼각형에서 크기에 상관없이 각에만 따라 결정돼요. 그래서 가장 간단한 변의 길이를 잡아 두 삼각형을 만들면 편해요.

먼저 한 변의 길이가 $1$인 정사각형을 대각선으로 반 자르면 $45^\circ$ 직각이등변삼각형이 돼요. 피타고라스 정리로 빗변 길이를 구하면 $\sqrt{1^2 + 1^2} = \sqrt{2}$예요. 세 변의 길이의 비가 $1:1:\sqrt{2}$이므로 $45^\circ$의 삼각비는 다음과 같아요.

$$
\begin{aligned}
\sin 45^\circ &= \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} \\
\cos 45^\circ &= \frac{\sqrt{2}}{2} \\
\tan 45^\circ &= 1
\end{aligned}
$$

이번에는 한 변의 길이가 $2$인 정삼각형을 반으로 잘라 볼게요. 한 꼭짓점에서 밑변에 수선을 내리면 밑변이 반으로 나뉘어 $1$이 돼요.

피타고라스 정리로 높이를 구하면 $\sqrt{2^2 - 1^2} = \sqrt{3}$이에요. 이렇게 $30^\circ$, $60^\circ$, $90^\circ$를 가진 직각삼각형의 세 변은 $1:\sqrt{3}:2$가 돼요.

삼각형에서는 작은 각 맞은편에 짧은 변이 와요. $1 < \sqrt{3} < 2$이므로 $30^\circ$ 맞은편이 $1$, $60^\circ$ 맞은편이 $\sqrt{3}$, $90^\circ$ 맞은편이 $2$예요. 이 위치만 머릿속에 띄우면 $30^\circ$와 $60^\circ$의 여섯 값이 5초 안에 나와요.

![왼쪽에 한 변이 1인 정사각형을 대각선으로 반 자른 45°-45°-90° 직각삼각형(변 1, 1, √2)과 오른쪽에 한 변이 2인 정삼각형을 반 자른 30°-60°-90° 직각삼각형(변 1, √3, 2)을 나란히 그린 도식](./02-special-triangles.jpg)

## 0°와 90°는 사분원으로 살펴봐요

$0^\circ$와 $90^\circ$에서는 직각삼각형이 만들어지지 않아요. 그래서 중3 과정에서는 반지름이 $1$인 사분원(원의 $\frac{1}{4}$ 조각)을 써서 값을 정해요.

중심이 원점 $O$이고 반지름이 $1$인 사분원 위의 점 $A$에서 $x$축에 수선의 발 $B$를 내려요. 또 점 $D(1, 0)$에서 위로 수직선을 세워 반직선 $OA$의 연장선과 만나는 점을 $C$라 해요.

빗변 $\overline{OA} = 1$, 밑변 $\overline{OD} = 1$이므로 $\angle AOB = a$라 하면 예각 $a$의 삼각비는 선분 길이 그대로 읽혀요.

$$
\begin{aligned}
\sin a &= \overline{AB} \\
\cos a &= \overline{OB} \\
\tan a &= \overline{CD}
\end{aligned}
$$

각 $a$가 $0^\circ$에 가까워지면 높이 $\overline{AB}$와 $\overline{CD}$는 $0$으로 줄고, 밑변 $\overline{OB}$는 $1$에 가까워져요. 그래서 $\sin 0^\circ = 0$, $\cos 0^\circ = 1$, $\tan 0^\circ = 0$으로 정해요.

반대로 $a$가 $90^\circ$에 가까워지면 $\overline{AB}$는 $1$에, $\overline{OB}$는 $0$에 가까워져요. 그래서 $\sin 90^\circ = 1$, $\cos 90^\circ = 0$이에요.

그런데 $\tan 90^\circ$는 어떨까요? 각이 $90^\circ$가 되면 반직선 $OA$가 세로선 $x = 1$과 평행해져 끝내 만나지 않아요. 교점 $C$가 생기지 않으므로 $\tan 90^\circ$의 값은 **정할 수 없다**고 해요.

![중심이 O이고 반지름이 1인 사분원 위에 30°와 60°의 반직선을 긋고, 수선 AB(sin), 밑변 OB(cos), 접선 CD(tan)의 길이를 표시한 도식. 90°에서 반직선이 접선 x=1과 평행해 만나지 않음을 표시](./03-quarter-circle.jpg)

$0^\circ$부터 $90^\circ$까지 다섯 각의 삼각비 값을 표로 묶어 둘게요. 분모를 $2$로 통일하면 $\sin$의 분자가 $\sqrt{0}, \sqrt{1}, \sqrt{2}, \sqrt{3}, \sqrt{4}$로 커지고, $\cos$은 반대로 내려가는 규칙이 보여요.

| 삼각비 | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin A$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos A$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |
| $\tan A$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | 정할 수 없다 |

## 예시로 특수각 계산 익히기

두 삼각형과 사분원 그림을 떠올리며 세 문제를 풀어 볼게요.

예시 A(특수각 식 계산)

다음 식의 값을 구해 봐요.

$$
\begin{aligned}
&\sin 30^\circ \times \cos 60^\circ \\
&\quad + \sin 60^\circ \times \cos 30^\circ
\end{aligned}
$$

각 자리에 $\frac{1}{2}$과 $\frac{\sqrt{3}}{2}$을 넣으면 깔끔하게 정리돼요.

$$
\begin{aligned}
&\frac{1}{2} \times \frac{1}{2} + \frac{\sqrt{3}}{2} \times \frac{\sqrt{3}}{2} \\
&= \frac{1}{4} + \frac{3}{4} = 1
\end{aligned}
$$

예시 B(특수각이 붙은 삼각형)

$\triangle ABC$의 꼭짓점 $A$에서 변 $BC$에 내린 수선의 발을 $H$라 해요. $\angle B = 45^\circ$, $\angle C = 60^\circ$, $\overline{AC} = 8\text{ cm}$일 때 변 $BC$의 길이를 구해 봐요.

먼저 오른쪽 직각삼각형 $AHC$에서 $30^\circ$-$60^\circ$-$90^\circ$ 비를 써요. 빗변이 $8\text{ cm}$이므로 높이와 밑변은 각각 다음과 같아요.

$$
\begin{aligned}
\overline{AH} &= 8 \times \frac{\sqrt{3}}{2} = 4\sqrt{3}\text{ cm} \\
\overline{CH} &= 8 \times \frac{1}{2} = 4\text{ cm}
\end{aligned}
$$

왼쪽 직각삼각형 $AHB$는 $\angle B = 45^\circ$인 직각이등변삼각형이에요. 따라서 두 변의 길이는 다음과 같아요.

$$
\begin{aligned}
\overline{BH} &= \overline{AH} = 4\sqrt{3}\text{ cm} \\
\overline{BC} &= (4\sqrt{3} + 4)\text{ cm}
\end{aligned}
$$

![삼각형 ABC에서 꼭짓점 A에서 밑변 BC에 수선의 발 H를 내린 도형. 각 B는 45°, 각 C는 60°, AC는 8 cm, AH는 4√3 cm, BH는 4√3 cm, CH는 4 cm로 표기됨](./04-example-triangle.jpg)

예시 C(0°·90° 계산과 대소 비교)

다음 식을 계산해 봐요.

$$
\begin{aligned}
&\cos 0^\circ + \sin 90^\circ \\
&\quad - \tan 0^\circ + 2\tan 45^\circ \\
&= 1 + 1 - 0 + 2 \times 1 = 4
\end{aligned}
$$

그렇다면 $\sin 50^\circ$, $\cos 50^\circ$, $\tan 50^\circ$ 중 어느 쪽이 가장 클지 먼저 짐작해 보세요. $45^\circ$보다 큰 예각에서는 $\cos$이 $\frac{\sqrt{2}}{2}$보다 작아지고, $\sin$은 $\frac{\sqrt{2}}{2}$와 $1$ 사이에 있어요. 반면 $\tan$은 $\tan 45^\circ = 1$을 넘어서므로 대소 관계는 다음과 같아요.

$$
\cos 50^\circ < \sin 50^\circ < \tan 50^\circ
$$

## 여기서 주의할 점은 세 가지예요

특수각 문제에서 자주 나오는 실수 세 가지를 짚고 갈게요.

첫째, 각도가 $2$배라고 삼각비 값도 $2$배가 되지 않아요. $\sin 30^\circ = \frac{1}{2}$이라고 해서 $\sin 60^\circ = 1$로 적기 쉬운데, 실제 $\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0.866$이에요.

둘째, $30^\circ$와 $60^\circ$의 값을 서로 바꾸는 실수가 많아요. $\tan 30^\circ = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$, $\tan 60^\circ = \sqrt{3}$처럼 예각에서 각이 커질수록 $\sin$과 $\tan$은 커지고 $\cos$은 작아진다는 방향을 함께 확인해요.

셋째, $\cos 0^\circ = 0$으로 착각하거나 $\tan 90^\circ$에 숫자를 적으면 안 돼요. 사분원에서 $0^\circ$일 때 밑변 길이는 반지름 전체인 $1$이에요. 또 $\tan 90^\circ$는 무한대라는 수가 있는 게 아니라 값이 **정해지지 않는다**고 써야 정확해요.

## 정리: 표 대신 두 삼각형을 떠올려요

$45^\circ$는 정사각형 반쪽($1:1:\sqrt{2}$), $30^\circ$와 $60^\circ$는 정삼각형 반쪽($1:\sqrt{3}:2$)에서 바로 나와요. $0^\circ$와 $90^\circ$는 반지름이 $1$인 사분원에서 밑변과 높이의 움직임으로 이해하면 헷갈리지 않아요.

### 직접 해 보기

$0^\circ < x < 75^\circ$일 때 $2\cos(x + 15^\circ) = \sqrt{2}$를 만족하는 각 $x$의 크기와 $\tan(2x)$의 값을 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

$x = 30^\circ$, $\tan(2x) = \sqrt{3}$이에요.

양변을 $2$로 나누면 $\cos(x + 15^\circ) = \frac{\sqrt{2}}{2}$예요. 각 $x + 15^\circ$의 범위는 다음과 같고, 이 안에서 코사인 값이 $\frac{\sqrt{2}}{2}$인 각은 $45^\circ$뿐이에요.

$$
15^\circ < x + 15^\circ < 90^\circ
$$

따라서 $x + 15^\circ = 45^\circ$에서 $x = 30^\circ$이고, $2x = 60^\circ$이므로 $\tan(2x) = \tan 60^\circ = \sqrt{3}$이에요.

</details>

## 10초 확인 문제

다음 중 삼각비의 값에 대한 설명으로 옳은 것은 어느 것일까요?

- A. $\sin 60^\circ$는 $\sin 30^\circ$의 $2$배이므로 $1$이에요.
- B. $\cos 0^\circ$는 각이 $0^\circ$이므로 $0$이에요.
- C. $\tan 30^\circ$는 $\frac{\sqrt{3}}{3}$이고, $\tan 60^\circ$는 $\sqrt{3}$이에요.
- D. $\tan 90^\circ$는 가장 큰 값이므로 $1$이에요.

<details class="answer">
<summary>정답 보기</summary>

정답은 **C**예요. $30^\circ$-$60^\circ$-$90^\circ$ 삼각형에서 $\tan 30^\circ = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$, $\tan 60^\circ = \frac{\sqrt{3}}{1} = \sqrt{3}$이에요.

- A를 고르기 쉬운 이유: 각도가 $2$배면 삼각비 값도 $2$배라고 착각하기 쉬워요. 실제 $\sin 60^\circ = \frac{\sqrt{3}}{2}$예요.
- B를 고르기 쉬운 이유: 각이 $0^\circ$이면 모든 삼각비가 $0$일 거라 생각하기 쉬워요. 사분원에서 $0^\circ$일 때 밑변 길이는 $1$이므로 $\cos 0^\circ = 1$이에요.
- D를 고르기 쉬운 이유: $\sin 90^\circ = 1$과 섞어서 $\tan 90^\circ$도 $1$이라고 착각하기 쉬워요. $\tan 90^\circ$는 값을 정할 수 없어요.

</details>

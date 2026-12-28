---
title: "삼각비 뜻: sin, cos, tan 쉽게 이해하기"
seoTitle: "삼각비 뜻: sin, cos, tan 쉽게 이해하기 (중3 수학)"
description: "경사가 같은 언덕이라면 크든 작든 똑같은 비가 숨어 있어요. sin, cos, tan이 무엇을 무엇으로 나눈 값인지, 왜 삼각형의 크기와 상관이 없는지 알아봅니다."
pubDate: 2026-12-18
updatedDate: 2026-12-28
category: "교과 개념"
course: middle-3
unit: "도형과 측정"
order: 13
tags: ["중3", "삼각비 뜻", "사인 코사인 탄젠트", "sin cos tan", "직각삼각형", "삼각비 공식"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중3 수학 도형과 측정 단원의 글 표지. 제목 '삼각비의 뜻', 부제 'sin, cos, tan 쉽게 이해하기'"
prerequisites:
  - slug: pythagorean-theorem-basics
    why: "두 변을 알 때 피타고라스 정리로 남은 변을 구할 수 있어요."
related:
  - slug: trigonometric-functions
    why: "삼각비를 각의 크기에 따른 함수로 확장해요."
  - slug: radians-and-degrees
    why: "각의 크기를 도와 라디안으로 나타내는 방법을 이어서 배워요."
---

경사가 똑같은 비탈길이 두 개 있어요. 하나는 짧고 하나는 깁니다.

짧은 길은 5 m를 걸으면 3 m 높아져요.\
긴 길은 10 m를 걸으면 얼마나 높아질까요?

6 m죠. 길이는 달라도 (높이)÷(걸은 거리)는 둘 다 $\frac35$예요.\
기울어진 각이 같으면 이 값도 같습니다.

이 값에 이름을 붙인 것이 **사인**, $\sin$이에요.

## 세 변의 이름

![직각삼각형 ABC에서 C는 90°이고 A가 기준각이에요. BC는 대변 3, CA는 이웃변 4, AB는 빗변 5예요](./02-ratio-sides.jpg)

직각삼각형에서 각 $A$를 기준으로 볼게요.\
직각과 마주 보는 가장 긴 변이 **빗변**, $A$와 마주 보는 변이 대변(높이라고 불러도 돼요), $A$에 붙어 있는 나머지 한 변이 이웃변(밑변)입니다. 교과서에서는 대변과 이웃변을 높이와 밑변이라고 불러요.

[두 변을 골라 나누는 방법에 하나씩 이름](https://openstax.org/books/precalculus-2e/pages/5-4-right-triangle-trigonometry)이 있어요.

$$
\begin{aligned}
\sin A&=\frac{\text{대변}}{\text{빗변}}\\
\cos A&=\frac{\text{이웃변}}{\text{빗변}}\\
\tan A&=\frac{\text{대변}}{\text{이웃변}}
\end{aligned}
$$

그림에서는 $\sin A=\frac35$, $\cos A=\frac45$, $\tan A=\frac34$이에요.\
이 셋을 통틀어 **삼각비**라고 합니다.

비탈길로 말하면 $\sin$은 걸은 거리에 비해 얼마나 높아졌는지, $\cos$은 걸은 거리에 비해 앞으로 얼마나 갔는지, $\tan$은 앞으로 간 만큼에 비해 얼마나 높아졌는지예요.\
$\tan$은 어디서 본 것 같죠. 일차함수의 기울기와 같은 이야기예요.

($\sin A$는 $\sin$과 $A$를 곱한 게 아니에요. '각 $A$의 사인'이라는 한 덩어리입니다.)

## 크기가 달라도 되는 이유

직각삼각형에서 한 예각의 크기가 같으면 나머지 각도 같아요. 그러면 두 삼각형은 [닮음](/similar-figures-and-ratios/)입니다.\
닮은 삼각형은 모든 변이 똑같은 배수로 커지니, 두 변을 나눈 값은 변하지 않아요.

그래서 $\sin A$를 구할 때 삼각형이 얼마나 큰지는 몰라도 됩니다. 각만 정해지면 값도 정해져요.

거꾸로 비만 알아도 삼각형을 만들 수 있어요.\
$\sin A=\frac{5}{13}$이라면 대변이 5, 빗변이 13인 삼각형을 그려 버리면 됩니다.

![직각삼각형 ABC에서 C는 90°이고 A가 기준각이에요. BC는 대변 5, CA는 이웃변 12, AB는 빗변 13이에요. 아래에는 5² + 12² = 13²이 적혀 있어요](./03-five-twelve-thirteen.jpg)

[피타고라스 정리](/pythagorean-theorem-basics/)로 나머지 변은 12. 그러니 $\cos A=\frac{12}{13}$, $\tan A=\frac{5}{12}$예요.\
실제 삼각형의 빗변이 26이든 1.3이든 답은 같고요.

## 기준이 바뀌면

처음 그림에서 $B$를 기준으로 하면 어떨까요?

빗변은 그대로 5인데, $B$와 마주 보는 변은 이제 4예요. 대변과 이웃변이 서로 바뀌었습니다.\
$\sin B=\frac45$, $\cos B=\frac35$.

![직각삼각형 ABC에서 B가 기준각. CA는 대변 4, BC는 이웃변 3, AB는 빗변 5](./20-reference-angle-b.jpg)

그러니 문제를 풀 때는 기준이 되는 각에 먼저 표시를 하세요. 삼각형이 돌아가 있거나 뒤집혀 있을 때는 더욱요. 왼쪽 아래에 있는 각이 늘 기준인 건 아니니까요.

그런데 $\sin A=\cos B$라는 게 눈에 띄네요. $\cos A=\sin B$이기도 하고요.\
$A$의 대변이 $B$의 이웃변이니 당연한 일입니다. cosine이라는 이름도 '나머지 각(complement)의 사인'에서 왔어요. 이름에 힌트가 있었던 셈이죠.

$30^\circ$, $45^\circ$, $60^\circ$의 값은 자주 쓰여서 [다음 글](/special-angle-trig-values/)에 따로 모았고, 나무의 높이나 삼각형의 넓이를 구하는 데 쓰는 건 [그다음 글](/trigonometric-ratio-applications/)에 있어요.

삼각비는 고등학교에서 [삼각함수](/trigonometric-functions/)로 이어져서 직각삼각형을 벗어나 훨씬 멀리까지 갑니다.

$\sin A$가 1보다 클 수 있을까요? $\tan A$는요?

<details class="answer">
<summary>정답 보기</summary>

$\sin A$는 1보다 클 수 없어요. 빗변이 가장 긴 변이라서 분자가 분모보다 클 수 없으니까요. $\cos A$도 마찬가지고요.

$\tan A$는 얼마든지 커질 수 있어요. 빗변이 끼어 있지 않아서 대변이 이웃변보다 길어도 되거든요. 비탈이 아주 가파르면 100도 넘습니다.

</details>

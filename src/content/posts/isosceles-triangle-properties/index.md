---
course: middle-2
unit: "도형과 측정"
order: 17
title: "이등변삼각형의 성질: 두 밑각이 같은 이유"
seoTitle: "이등변삼각형의 성질, 두 밑각과 수직이등분선 증명 (중2 수학)"
description: "두 변의 길이가 같은 이등변삼각형은 두 밑각의 크기가 같고, 꼭지각의 이등분선이 밑변을 수직이등분해요. 중1에서 배운 삼각형의 SAS·ASA 합동으로 이 성질과 역을 증명하고, 둔각을 밑각으로 착각하는 오개념과 풀이 예시까지 정리해요."
pubDate: 2026-12-23
category: "교과 개념"
tags: ["중2 수학", "이등변삼각형", "이등변삼각형의 성질", "꼭지각", "밑각", "삼각형 합동"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중2 수학 도형과 측정 단원의 글 표지. 제목 '이등변삼각형의 성질', 부제 '두 밑각이 같은 이유'"
prerequisites:
  - slug: triangle-congruence
    why: "이등변삼각형의 성질과 역을 SAS·ASA 합동으로 증명해요."
  - slug: polygon-angles
    why: "삼각형 세 내각의 합이 180°임을 이용해 각의 크기를 구해요."
related:
  - slug: geometric-construction
    why: "각의 이등분선과 수직이등분선 작도가 이등변삼각형 성질과 이어져요."
  - slug: right-triangle-congruence
    why: "직각삼각형 RHS 합동을 이등변삼각형 성질로 증명해요."
---

두 변의 길이가 같은 삼각형을 **이등변삼각형**이라고 해요. 이등변삼각형은 두 밑각의 크기가 같고, 꼭지각의 이등분선이 밑변을 수직이등분해요. 긴 직사각형 색종이 띠를 양쪽 평행한 변이 겹치게 비스듬히 접으면 겹치는 부분에 이등변삼각형이 생겨요. 중1 때 배운 [삼각형의 합동 조건](/triangle-congruence/)과 [삼각형 내각의 합](/polygon-angles/)을 꺼내면 그 이유를 깔끔하게 설명할 수 있어요.

## 이름부터 풀어 보는 이등변삼각형

'이등변(二等邊)'은 두 변이 같다는 뜻이에요. 이름 자체가 이 도형의 정의를 그대로 담고 있어요.

길이가 같은 두 변이 이루는 각을 꼭지각이라고 해요. 꼭지각과 마주 보는 변을 밑변, 밑변의 양 끝 각을 밑각이라고 불러요. 참고로 '꼭지각'은 사이시옷을 넣지 않지만, 삼각형의 뾰족한 점은 '꼭지점'이 아니라 **꼭짓점**이라고 써요.

이등변삼각형 모양의 종이를 꼭지각이 반으로 나뉘게 접어 보세요. 길이가 같은 두 변이 빈틈없이 포개지면서 두 밑각도 겹쳐요. 접힌 자국은 밑변을 반으로 가르고, 양쪽 각도 똑같이 $90^\circ$가 돼요.

이 직관이 모든 이등변삼각형에서 성립함을 보이는 과정이 증명이에요.

## 두 밑각이 같은 이유와 수직이등분선

$\overline{\text{AB}} = \overline{\text{AC}}$인 이등변삼각형 $\text{ABC}$를 그려 봐요. 꼭지각 $\angle\text{A}$의 이등분선이 밑변 $\text{BC}$와 만나는 점을 $\text{D}$라고 해요.

왼쪽 $\triangle\text{ABD}$와 오른쪽 $\triangle\text{ACD}$를 비교하면 세 가지가 같아요.

- $\overline{\text{AB}} = \overline{\text{AC}}$ (이등변삼각형의 뜻)
- $\angle\text{BAD} = \angle\text{CAD}$ (꼭지각의 이등분선)
- $\overline{\text{AD}}$는 공통

두 변의 길이와 그 끼인각이 같으니 $\triangle\text{ABD} \equiv \triangle\text{ACD}$(SAS 합동)예요. 합동인 두 삼각형의 대응각은 같으므로 $\angle\text{B} = \angle\text{C}$가 나와요. 두 밑각의 크기가 같은 이유가 바로 이거예요.

같은 합동에서 대응변 $\overline{\text{BD}} = \overline{\text{CD}}$도 얻어요. 대응각 $\angle\text{ADB} = \angle\text{ADC}$인데, 둘을 더하면 일직선 $180^\circ$이므로 각각 $90^\circ$예요. 따라서 꼭지각의 이등분선은 밑변을 수직이등분해요.

![이등변삼각형 ABC에서 꼭지각 A의 이등분선이 밑변 BC와 만나는 점 D를 그린 도형. AB = 10, AC = 10, BD = 6, DC = 6, AD = 8이고 ∠BAD와 ∠CAD에 같은 각 표시, ∠ADB에 직각 표시, 두 밑각 ∠B와 ∠C에 같은 각 표시가 있음](./02-isosceles-proof.jpg)

거꾸로 두 내각의 크기가 같은 삼각형은 항상 이등변삼각형일까요? 화살표 방향이 반대인 성질(역)도 확인해 봐요.

$\angle\text{B} = \angle\text{C}$인 $\triangle\text{ABC}$에서 $\angle\text{A}$의 이등분선이 $\overline{\text{BC}}$와 만나는 점을 $\text{D}$라 해요. $\angle\text{B} = \angle\text{C}$이고 각의 이등분선이므로 $\angle\text{BAD} = \angle\text{CAD}$예요. 두 쌍의 각이 같고 삼각형 내각의 합은 $180^\circ$이므로 남은 각도 $\angle\text{ADB} = \angle\text{ADC}$로 같아요. 여기에 변 $\text{AD}$가 공통이니 $\triangle\text{ABD} \equiv \triangle\text{ACD}$(ASA 합동)이고, $\overline{\text{AB}} = \overline{\text{AC}}$가 성립해요.

처음에 말한 색종이 띠 접기도 이 역 성질로 풀려요. 접은 각과 원래 각이 같고, 종이띠 양쪽이 평행해 엇각도 같으니 두 내각이 같아져요. 그래서 겹친 삼각형은 언제나 두 변의 길이가 같은 이등변삼각형이 돼요.

![평행한 종이띠를 선분 BC로 접었을 때 겹쳐진 삼각형 ABC. 접은 각 ∠ABC와 엇각 ∠ACB에 같은 각 표시가 있고 두 변 AB = 4.1, AC = 4.1에 같은 길이 표시가 있음](./03-paper-strip-fold.jpg)

## 예시로 각과 길이 구하기

실제 문제로 성질을 써 볼게요.

예시 A(꼭지각에서 밑각 구하기)

$\overline{\text{AB}} = \overline{\text{AC}}$인 이등변삼각형 $\text{ABC}$에서 $\angle\text{A} = 44^\circ$일 때 $\angle\text{B}$를 구해 봐요. 두 밑각이 같으므로 $180^\circ$에서 $44^\circ$를 뺀 $136^\circ$를 둘이 똑같이 나눠 가져요.

$$
\begin{aligned}
\angle\text{B} &= \frac{180^\circ - 44^\circ}{2} \\
&= 68^\circ
\end{aligned}
$$

예시 B(수직이등분선 활용)

$\overline{\text{AB}} = \overline{\text{AC}}$이고 그 길이가 $10\text{ cm}$, $\overline{\text{BC}} = 12\text{ cm}$인 이등변삼각형 $\text{ABC}$가 있어요. $\angle\text{A}$의 이등분선과 $\overline{\text{BC}}$의 교점을 $\text{D}$라 할 때, $\overline{\text{BD}}$의 길이와 $\angle\text{ADB}$를 구해 봐요.

꼭지각의 이등분선은 밑변을 수직이등분해요. 따라서 $\overline{\text{BD}} = \frac{12}{2} = 6\text{ cm}$이고, $\angle\text{ADB} = 90^\circ$예요.

예시 C(꼭지각인지 밑각인지 안 알려 준 경우)

한 내각이 $50^\circ$인 이등변삼각형의 나머지 두 각은 얼마일까요? 답이 한 가지일지 두 가지일지 먼저 짐작해 보세요.

$50^\circ$가 꼭지각이면 두 밑각은 각각 $\frac{180^\circ - 50^\circ}{2} = 65^\circ$이므로 $65^\circ, 65^\circ$예요. 반대로 $50^\circ$가 밑각이면 다른 밑각도 $50^\circ$이고, 꼭지각은 $180^\circ - 50^\circ \times 2$, 즉 $80^\circ$이므로 $50^\circ, 80^\circ$예요.

그렇다면 한 내각이 $100^\circ$일 때는 어떨까요? 밑각이 $100^\circ$면 두 밑각의 합만 $200^\circ$로 $180^\circ$를 넘어요. 그래서 $100^\circ$는 반드시 꼭지각이고, 나머지 두 각은 $40^\circ, 40^\circ$ 한 가지뿐이에요.

## 여기서 주의할 점

문제를 풀 때 자주 빠지는 함정 세 가지를 짚고 갈게요.

첫째, **둔각이나 직각을 밑각으로 착각**하는 실수가 잦아요. 두 밑각의 합이 $180^\circ$보다 작아야 하므로 밑각은 언제나 $90^\circ$ 미만인 예각이에요.

둘째, 밑변을 무조건 그림 아래쪽에 놓인 변으로 보면 틀려요. 삼각형이 옆으로 누워 $\overline{\text{BA}} = \overline{\text{BC}}$라면 꼭지각은 $\angle\text{B}$, 밑변은 $\overline{\text{AC}}$예요. 같은 길이 기호가 붙은 두 변부터 찾는 습관이 중요해요.

셋째, 꼭지각의 이등분선을 그어 역(두 내각이 같으면 이등변삼각형)을 증명할 때 SAS 합동을 쓰면 안 돼요. 아직 증명하지 않은 $\overline{\text{AB}} = \overline{\text{AC}}$를 가정으로 가져다 쓰는 순환논리가 되기 때문이에요. 이 풀이에서는 ASA 합동으로 증명해요.

하나 더 기억해 두세요. 정삼각형도 세 변 중 두 변의 길이가 같으므로 이등변삼각형에 포함돼요.

## 정리: 변에서 각으로, 각에서 변으로

두 변이 같으면 두 밑각이 같고(SAS), 꼭지각의 이등분선은 밑변을 수직이등분해요. 거꾸로 두 내각이 같으면 이등변삼각형이 돼요(ASA). 이 성질은 다음 단원의 [직각삼각형 합동](/right-triangle-congruence/)을 증명하는 발판이 돼요.

### 직접 해 보기

$\overline{\text{AB}} = \overline{\text{AC}}$인 이등변삼각형 $\text{ABC}$에서 변 $\text{BC}$의 연장선 위에 점 $\text{E}$를 잡았어요. $\angle\text{ACE} = 124^\circ$일 때 $\angle\text{A}$의 크기를 구해 보세요.

<details class="answer">
<summary>정답 보기</summary>

정답은 $68^\circ$예요.

일직선은 $180^\circ$이므로 $\angle\text{ACB}$를 먼저 구해요.

$$
\begin{aligned}
\angle\text{ACB} &= 180^\circ - 124^\circ \\
&= 56^\circ
\end{aligned}
$$

이등변삼각형의 두 밑각이 같으므로 $\angle\text{B} = 56^\circ$가 돼요. 따라서 $\angle\text{A}$는 다음과 같아요.

$$
\begin{aligned}
\angle\text{A} &= 180^\circ - 2 \times 56^\circ \\
&= 68^\circ
\end{aligned}
$$

</details>

## 10초 확인 문제

다음 중 이등변삼각형에 대한 설명으로 옳은 것은?

- A. 이등변삼각형의 정의는 두 밑각의 크기가 같은 삼각형이에요.
- B. 정삼각형은 세 변의 길이가 같으므로 이등변삼각형이 아니에요.
- C. 한 내각이 $100^\circ$인 이등변삼각형은 모양이 두 가지로 나와요.
- D. 두 내각의 크기가 같은 삼각형은 항상 이등변삼각형이에요.

<details class="answer">
<summary>정답 보기</summary>

정답은 **D**예요. 두 내각의 크기가 같으면 ASA 합동으로 두 변의 길이가 같아져 이등변삼각형이 돼요.

- A를 고르기 쉬운 이유: '두 밑각의 크기가 같다'는 성질이지 정의가 아니에요. 정의는 '두 변의 길이가 같은 삼각형'이에요.
- B를 고르기 쉬운 이유: '두 변의 길이가 같다'는 조건을 정삼각형도 만족하므로 정삼각형은 이등변삼각형에 포함돼요.
- C를 고르기 쉬운 이유: $100^\circ$는 둔각이라 밑각이 될 수 없어요. 반드시 꼭지각이므로 나머지 두 각은 $40^\circ, 40^\circ$ 한 가지뿐이에요.

</details>

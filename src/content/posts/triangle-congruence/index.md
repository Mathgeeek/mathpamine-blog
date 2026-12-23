---
course: middle-1
unit: "도형과 측정"
order: 22
title: "삼각형의 합동 조건: SSS, SAS, ASA"
seoTitle: "삼각형의 합동 조건 SSS, SAS, ASA 정리 (중1 수학)"
description: "두 도형이 완전히 포개어지는 합동의 뜻과 기호 표기 규칙을 알아봐요. 삼각형의 세 가지 합동 조건인 SSS, SAS, ASA가 작도 조건과 어떻게 이어지는지, 그리고 SSA와 AAA가 합동이 아닌 이유까지 그림과 예시로 정리해요."
pubDate: 2026-12-18
category: "교과 개념"
tags: ["중1", "삼각형의 합동", "SSS 합동", "SAS 합동", "ASA 합동", "도형과 측정"]
heroImage: ./01-thumbnail.jpg
heroAlt: "중1 수학 도형과 측정 단원의 글 표지. 제목 '삼각형의 합동 조건', 부제 'SSS, SAS, ASA'"
prerequisites:
  - slug: geometric-construction
    why: "삼각형이 하나로 작도되는 세 조건을 알고 있어야 합동 조건 세 가지가 자연스럽게 연결돼요."
related: []
---

바로 앞 글에서 삼각형이 하나로 작도되는 조건 세 가지를 살펴봤어요. 이번에는 그 조건으로 두 삼각형이 똑같은지 판별해 볼게요. 삼각형 모양 유리창이 깨져 새 유리를 주문해야 한다면 세 변과 세 각, 여섯 가지를 모두 재야 할까요? 어떤 변과 각을 고르는지에 따라 세 가지 정보만으로도 똑같은 삼각형을 고를 수 있어요.

## 합동은 완전히 포개어지는 관계예요

한 도형의 모양과 크기를 바꾸지 않고 옮기거나 돌리거나 뒤집어서 다른 도형에 빈틈없이 포갤 수 있을 때, 두 도형은 **합동**이라고 해요. '합칠 합(合)'에 '같을 동(同)'을 써서 하나로 합쳤을 때 똑같다는 뜻이에요.

기호로는 등호($=$)에 줄을 하나 더 그은 $\equiv$를 써요. 두 삼각형이 합동이면 $\triangle ABC$ ≡ $\triangle DEF$처럼 나타내요. 이때 포개어지는 꼭짓점끼리 순서를 맞춰 적어야 해요. $A$가 $D$에, $B$가 $E$에, $C$가 $F$에 포개어지면 대응변의 길이가 같고($\overline{AB} = \overline{DE}$, $\overline{BC} = \overline{EF}$, $\overline{CA} = \overline{FD}$), 대응각의 크기도 같아요($\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$).

## 삼각형의 합동 조건 세 가지

두 삼각형이 합동인지 확인하려고 변 세 개와 각 세 개를 전부 비교할 필요는 없어요. 앞에서 본 삼각형 작도 조건을 떠올려 보세요. 조건 하나만 맞아도 삼각형이 단 하나로 결정되니, 같은 조건을 가진 두 삼각형은 모양과 크기가 같을 수밖에 없어요.

변을 뜻하는 Side의 첫 글자 S와 각을 뜻하는 Angle의 첫 글자 A를 써서 세 가지 합동 조건을 줄여 불러요.

- SSS 합동: 대응하는 세 변의 길이가 각각 같을 때
- SAS 합동: 대응하는 두 변의 길이가 각각 같고, 그 **끼인각**의 크기가 같을 때
- ASA 합동: 대응하는 한 변의 길이가 같고, 그 양 끝 각의 크기가 각각 같을 때

![왼쪽부터 차례대로 SSS, SAS, ASA 삼각형 합동 조건을 나타낸 그림. SSS는 세 변이 4 cm, 5 cm, 6 cm인 삼각형 ABC, SAS는 두 변 5 cm, 6 cm와 끼인각 60°가 표시된 삼각형 DEF, ASA는 한 변 6 cm와 양 끝 각 50°, 60°가 표시된 삼각형 GHI로 구성](./02-congruence-conditions.jpg)

## 예시로 합동 조건 판별하기

세 가지 예시로 합동 여부를 따져 볼게요.

예시 A

$\triangle ABC$와 $\triangle DEF$에서 $\overline{AB} = \overline{DE} = 5\text{ cm}$, $\overline{BC} = \overline{EF} = 7\text{ cm}$, $\overline{CA} = \overline{FD} = 8\text{ cm}$예요. 대응하는 세 변의 길이가 모두 같으므로 SSS 합동이에요. 즉, $\triangle ABC$ ≡ $\triangle DEF$예요.

예시 B

두 삼각형에서 한 변이 $6\text{ cm}$이고 그 양 끝 각이 각각 $50^\circ$, $60^\circ$라면 한 변과 양 끝 각이 같으므로 ASA 합동이에요. 참고로 길이가 $6\text{ cm}$인 변의 한쪽 끝 각이 $50^\circ$, 그 변과 마주 보는 각이 $70^\circ$라면 다른 끝 각은 $60^\circ$예요.

예시 C

두 변이 $5\text{ cm}$, $6\text{ cm}$이고 끼인각이 아닌 한 각이 $40^\circ$인 경우는 어떨까요? 합동이 될지 먼저 짐작해 보세요.
이 조건만으로는 합동이라고 단정할 수 없어요. 길이가 $6\text{ cm}$인 선분 $\overline{AB}$의 한쪽 끝 $A$에서 $40^\circ$ 방향으로 반직선을 긋고, 반대쪽 끝 $B$에서 반지름 $5\text{ cm}$인 호를 그리면 반직선과 두 점 $C_1$, $C_2$에서 만나요. 둔각삼각형과 예각삼각형 두 종류가 생기므로 SSA는 합동 조건이 되지 않아요.

![선분 AB의 길이가 6 cm이고 점 A에서 40° 방향으로 뻗은 반직선과, 점 B를 중심으로 반지름 5 cm인 점선 호가 두 점 C1, C2에서 만나 둔각삼각형과 예각삼각형 두 개가 만들어지는 SSA 반례 그림. 길이 6 cm, 5 cm, 각도 40°, 점 A, B, C1, C2와 문구 '둔각삼각형', '예각삼각형' 표기](./03-ssa-aaa-counterexample.jpg)

## 여기서 주의할 점은 세 가지예요

첫째, 두 변과 각 하나가 같다고 바로 SAS 합동이라 쓰면 안 돼요. 그 각이 반드시 두 변 사이의 끼인각인지 확인해야 해요.

둘째, 세 각의 크기가 모두 같은 AAA도 합동이 아니에요. 크기가 다른 두 정삼각형은 세 각이 모두 $60^\circ$지만 포개어지지 않아요. 모양만 같고 크기가 다른 도형은 합동이 아니거든요.

셋째, 합동 기호를 쓸 때 대응 꼭짓점 순서를 지키지 않으면 틀려요. $A$가 $D$에, $B$가 $F$에, $C$가 $E$에 대응한다면 $\triangle ABC$ ≡ $\triangle DFE$라고 써야 해요. 알파벳순으로 $\triangle DEF$라 적으면 대응변과 대응각이 어긋나요. 또 "넓이가 같으면 합동이다"도 틀린 말이에요. 밑변이 $6\text{ cm}$, 높이가 $4\text{ cm}$인 삼각형은 넓이가 모두 $12\text{ cm}^2$지만 모양은 얼마든지 다를 수 있어요.

## 정리: 여섯 개 대신 세 개면 충분해요

두 삼각형이 합동인지는 SSS, SAS, ASA 세 조건 중 하나만 확인하면 돼요. 조건을 고를 때는 끼인각과 양 끝 각의 위치를 살피고, 기호에는 대응 꼭짓점 순서를 정확히 맞춰 적어요.

### 직접 해 보기

$\triangle ABC$와 $\triangle DEF$에서 $\overline{AB} = \overline{DE} = 6\text{ cm}$, $\overline{BC} = \overline{EF} = 8\text{ cm}$, $\angle B = \angle E = 50^\circ$일 때, 두 삼각형이 합동인지 판단하고 합동 조건을 써 보세요.

<details class="answer">
<summary>정답 보기</summary>

합동이에요. $\triangle ABC$ ≡ $\triangle DEF$이고, SAS 합동이에요.

$\angle B$는 두 변 $\overline{AB}$와 $\overline{BC}$의 끼인각이고, $\angle E$는 두 변 $\overline{DE}$와 $\overline{EF}$의 끼인각이에요. 대응하는 두 변의 길이가 각각 $6\text{ cm}$, $8\text{ cm}$로 같고 그 끼인각이 $50^\circ$로 같으므로 SAS 합동이에요.

</details>

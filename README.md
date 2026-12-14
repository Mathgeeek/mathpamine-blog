# Mathpamine 블로그 사이트

수학 이야기 블로그 **Mathpamine**의 사이트 코드와 글입니다. [Astro](https://astro.build)로 만든 정적 사이트이고, GitHub에 올리면 Cloudflare Pages가 자동으로 빌드·배포합니다.

## 새 글 올리는 법

1. `src/content/posts/` 안에 **영문 주소 이름**으로 폴더를 만듭니다. 이 이름이 글 주소가 됩니다.
   예: `src/content/posts/monty-hall-problem/` → `https://사이트주소/monty-hall-problem/`
2. 그 폴더에 `index.md`(글)와 그림 파일(영문 이름, jpg/png)을 넣습니다.
3. `index.md` 맨 위에 아래 정보를 적습니다.

```yaml
---
title: "글 제목 (화면에 크게 보이는 제목)"
seoTitle: "검색 결과에 보일 제목, 60자 이내 (선택)"
description: "검색 결과 아래에 보일 설명, 120~160자"
pubDate: 2026-12-20
category: "확률"            # 같은 이름끼리 묶입니다
tags: ["몬티 홀", "확률"]
heroImage: ./01-thumbnail.jpg  # 대표 그림 (16:9 권장)
heroAlt: "대표 그림 설명"
mpId: "MP-0002"
prerequisites:               # 이 글이 어렵다면 먼저 읽을 기초 개념 글 (폴더 이름)
  - slug: multiplication-rule
    why: "왜 연결하는지 한 줄"
related:                     # 같이 보면 좋은 글
  - slug: birthday-problem-probability
    why: "한 줄 설명"
draft: false                 # true면 공개 사이트에 안 나옵니다
---
```

4. 본문 규칙
   - 글 제목(`# `)은 쓰지 않습니다. 위의 `title`이 제목이 됩니다. 본문은 `## 소제목`부터 시작합니다.
   - 수식: 문장 속은 `$\frac{1}{365}$`, 한 줄 수식은 `$$ ... $$`.
   - 그림: `![그림 설명](./02-image.jpg)` — 설명(alt)은 검색에 쓰이니 꼭 적습니다.
   - 정답 숨기기: `<details class="answer"><summary>정답 보기</summary>` … `</details>` (앞뒤에 빈 줄)
5. 저장소에 올리면(main 브랜치) 1~2분 뒤 사이트에 반영됩니다.

## 글 연결(문어발 구조)

- 아직 없는 글도 slug로 미리 연결해 둘 수 있습니다. 화면에는 그 글이 생길 때 자동으로 나타납니다.
- 예정 글의 제목은 `src/data/planned-posts.json`에 적습니다.
- `npm run links`를 실행하면 `글연결_현황.md`에 **써야 할 글 목록**(많이 연결된 순)과 연결 현황이 정리됩니다.
- 글에는 날짜를 표시하지 않습니다(검색엔진용 구조화데이터에만 들어감).

## 광고 자리

본문의 2·4·6번째 `##` 소제목 앞에 광고 자리가 자동으로 생깁니다. 지금은 비어 있어 화면에 보이지 않습니다.
애드센스 승인 후 `src/site.config.mjs`의 `ADSENSE_CLIENT`, `ADSENSE_IN_ARTICLE_SLOT`만 채우면 광고가 나옵니다.
도메인을 사면 같은 파일의 `SITE_URL`을 바꿉니다.

## 내 컴퓨터에서 미리 보기

```
npm install
npm run dev
```

> Windows의 '스마트 앱 컨트롤'이 켜져 있으면 Astro 컴파일러 파일이 차단됩니다. 그때는
> `npm i --no-save --force @astrojs/compiler-binding-wasm32-wasi@0.6.0` 을 한 번 실행한 뒤 다시 시도하세요.
> (Cloudflare 서버에서는 필요 없습니다.)

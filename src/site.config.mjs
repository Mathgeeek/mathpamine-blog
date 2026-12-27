// 사이트 전체 설정. 도메인을 사면 SITE_URL만 바꾸면 됩니다.
export const SITE_URL = 'https://mathpamine.com';
export const SITE_NAME = 'Mathpamine';
export const SITE_TAGLINE = '수학이 재밌어지는 순간';
export const SITE_DESCRIPTION =
  '초등학생부터 어른까지, 중·고등학교 교과 개념과 신기한 수학 이야기를 쉽게 풀어 주는 블로그. 생일 문제, 몬티 홀, 콜라츠 추측처럼 신기한 수학을 계산까지 따라가 봅니다.';
export const SITE_LANG = 'ko';
export const AUTHOR_NAME = 'Mathpamine';

// 구글 애드센스 승인 후 'ca-pub-XXXXXXXXXXXXXXXX' 형태로 넣습니다.
// 비어 있으면 광고 코드와 광고 자리가 화면에 전혀 나타나지 않습니다.
export const ADSENSE_CLIENT = 'ca-pub-2729923240782909';
// ads.txt와 소유 확인 메타 태그도 ADSENSE_CLIENT 값으로 자동 생성됩니다 (/ads.txt).
// 본문 중간 광고 단위 ID (애드센스에서 '디스플레이/인아티클 광고' 단위를 만들면 생김)
export const ADSENSE_IN_ARTICLE_SLOT = '';

// 검색엔진 소유 확인 코드 (content="..." 안의 값만 넣음)
export const NAVER_SITE_VERIFICATION = '20dfc5a7cb966b4e3fd7eb6f4f0cd5f6fa157b17';
export const GOOGLE_SITE_VERIFICATION = '';

// 구글 애널리틱스 4 측정 ID ('G-XXXXXXXXXX'). 비어 있으면 방문 통계 코드가 들어가지 않습니다.
// 실제 사이트(mathpamine.com)에서만 동작하고, 내 컴퓨터 미리 보기·화면 검사에서는 기록하지 않습니다.
export const GA_MEASUREMENT_ID = 'G-885KMJLQ8M';

// 문의 페이지(/contact/)에 보여 줄 이메일. 비어 있으면 문의 페이지 링크가 메뉴에 나타나지 않습니다.
export const CONTACT_EMAIL = 'hello@mathpamine.com';

// 홈의 '오늘 조회수'. 세는 것은 항상 하고, 화면 표시는 아래 두 값으로 정한다.
// VIEWS_SHOW를 false로 바꾸면 숨긴다. VIEWS_MIN을 올리면 그날 조회수가 그 값 이상일 때만 보인다.
export const VIEWS_SHOW = true;
export const VIEWS_MIN = 0;

// IndexNow 키: 새 글·수정 글 주소를 네이버·Bing에 바로 알릴 때 쓴다(구글은 참여 안 함).
// 사이트에 /<키>.txt 파일(public 폴더)이 같은 값으로 있어야 한다. 바꾸면 그 파일도 같이 바꿀 것.
export const INDEXNOW_KEY = '273bd56b85244e55cc46c0290009778e';

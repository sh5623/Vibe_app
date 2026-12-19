# Brief

## Product verb
뽐낸다(show off). 파피용 밤비가 나비 같은 큰 귀를 뽐내고, 그 얼굴로 반려동물 브랜드의 모델 일을 한다. — 현재 /portfolio 의 부제(«big pretty ears»)와 Modeling Work 에서 뽑은 동사.

## Users and frequency
Assumption: 링크(홈 카드·인스타 프로필·메신저)로 들어와 한두 번 보는 사람 — 밤비를 아는 지인·인스타 팔로워, 그리고 모델을 찾는 반려동물 브랜드 담당자. 대부분 휴대폰으로 본다.

## Screen purpose
첫 화면에서 밤비의 귀에 반하고 → 모델 이력 2건을 본 뒤 → **인스타그램으로 넘어간다**(주 버튼). 첫 화면을 이끄는 것은 밤비의 얼굴과 귀, 모델 이력은 그다음, 인스타그램은 첫 화면과 끝에서 모두 닿는다. (2026-12-19 사용자: «2. 추천»)

## Functions and content
현재 `app/routes/portfolio.tsx` 에서 그대로 옮긴다(문구는 디자인하지 않는다).

- **첫머리:** «HI, I'M BAMBI» · «The cutest Papillon with big pretty ears 🦋» · 인스타그램 링크(`https://www.instagram.com/bambi.__.i`, 새 탭).
- **Profile:** 이름 밤비(Bambi) · 견종 파피용(Papillon) · 생일 2021년 4월생.
- **Charm Points:** 이쁘고 아주 큰 귀(나비 같은 매력!) · 반짝이는 눈망울 · 활발하고 사랑스러운 성격.
- **Modeling Work 2건**(새 탭으로 제품 페이지 이동)
  1. 강아지 미스트 모델 — 펫생각(ThinkPets) · 데일리케어 이지브러싱 강아지 미스트(150ml) 메인 모델
  2. 강아지 영양제 모델 — 마이펫닥터 · 시그니처 기관지 2.0 영양제 모델
- **Photo Gallery:** 사진 8장. 저절로 흐르고 끌어서 넘길 수 있다.
- 라우트 `meta` title «Bambi Portfolio | Vibe».

## Screens
1. `/portfolio` — 주 화면이자 유일한 화면. 홈 `/` 의 «Bambi Portfolio» 카드가 이 페이지로 들어온다(변경 없음).

## Mood words
사랑스러운 · 화사한 · 화보같은 (2026-12-19 사용자가 직접 적음)

## Dislikes
Assumption: 같은 레포의 앞선 작업에서 사용자가 한 말을 이어받는다 — «AI가 만든 티» 나는 화면, 유치해 보이는 것, 진부한 신문 느낌. 현재 /portfolio 가 걸리는 흔한 패턴(남색 그라디언트 바탕, 그라디언트 글자, 유리 카드, 제목 아래 그라디언트 짧은 선, 모든 블록의 같은 fade-up)은 쓰지 않는다.

## Loved references
사용자가 준 세 곳(«꼭 따를 필요는 없고»). 무엇이 좋았는지는 말하지 않았다 — scout 에서 직접 보고 추정을 붙인다.
- https://www.itsasidejob.com/
- https://belleduffner.com/
- https://pivenilya.com/portfolio

## Assets
- 사진: `app/assets/Bambi.jpg`(886²) · `Bambi/Bambi_1~8.jpeg`(1·7번 1772², 3·5번 768×1024, 나머지 886²) · `works/work_1.jpg`(1162², 노란 스튜디오) · `works/work_2.jpg`(996×998, 초록 스튜디오). 귀가 또렷하게 펼쳐진 정면 사진은 3번, 귀가 바람에 날리는 사진은 8번(벚꽃).
- 로고 · 브랜드 글꼴 · 브랜드 색 · 영상 · 3D: 없음.
- 추가 자산: 없음(2026-12-19 사용자: «아니 따로 없어»). 지금 있는 11장으로 만든다. 배경을 지운 컷은 이 사진들에서 직접 만든다.

## Required states
- 폭 1440 · 768 · 390. 390 에서 가로 넘침 없음.
- 모션 줄이기(`prefers-reduced-motion`): 모든 내용이 정지 상태로 다 보이고 저절로 움직이는 것이 없다. (현재는 갤러리가 설정과 무관하게 초당 150px 흐른다 — 2026-12-19 실측)
- 터치 기기: 호버에 기대는 동작은 탭이나 스크롤로 대체.
- 갤러리는 키보드로도 넘길 수 있고, 저절로 움직이면 멈출 수 있다.
- 사진이 늦게 뜰 때 자리가 밀리지 않는다.

## Languages
한국어(설명) + 영어(이름·구간 제목) — 현재와 같다. 한글 글꼴 짝이 필요하다(현재는 시스템 글꼴).

## Stack and constraints
- React Router 7 프레임워크 모드 SPA(`ssr: false`), React 19, TypeScript 6 strict, Tailwind 4 CSS-first, framer-motion 12, lucide-react, Biome.
- 신규 pnpm 의존성 0개 · 신규 파일 ≤ 3개(CLAUDE.md 복잡도 예산). 라우트 모듈은 `meta`·`links`·default 만 export. 라우트 CSS 는 범위 클래스 + `:where()` 규칙.
- 웹폰트는 다른 페이지처럼 라우트 `links` 로(OFL 등 허용 라이선스).
- 이미지: 현재 11장 6.83MB 를 첫 화면에서 모두 받는다(lazy 0/19 — 2026-12-19 실측). 줄인다.
- 배포: Vercel 정적(`build/client`).

## Failure conditions
Assumption:
- 밤비보다 카드·상자가 먼저 보이면 실패.
- 귀가 잘린 사진이 나오면 실패(현재 미스트 화보가 250px 높이로 잘려 귀 윗부분이 없다).
- 휴대폰(390)에서 내용이 넘치거나 한 방이 깨지면 실패.
- 유치하거나 «AI가 만든 티»가 나면 실패.

## Assumptions
- Users and frequency: 페이지에 방문자 설명이 없어 링크 경로(홈 카드·인스타)와 내용(모델 이력)에서 추정.
- Dislikes: 앞선 작업(/dev · /showpiece · Morning Signal)에서 한 말을 이어받음.
- Failure conditions: 현재 화면의 문제에서 뽑음.

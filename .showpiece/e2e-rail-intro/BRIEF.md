# Brief

## Product verb
e2e-rail은 코드 변경이 영향을 줄 수 있는 Playwright 테스트를 근거와 함께 고른다.

## Users and frequency
Assumption: Playwright를 쓰는 프런트엔드 개발자와 Claude Code·Codex 사용자가 도입 여부를 결정할 때 한두 번 방문한다. /dev 포트폴리오에서 연결되는 공개 소개 페이지다.

## Screen purpose
Assumption: 첫 10초 안에 파일 하나를 바꿨을 때 어떤 테스트가 왜 선택되는지 이해하고 ‘설치 명령 보기’로 이동하게 한다.

## Functions and content
요청은 “gh이용해서 vibeapp의 e2e-rail 소개페이지 개편하자”. 기준은 sh5623/Vibe_app의 app/routes/e2e-rail.tsx (6604415)와 공개 [한국어 설명서](https://github.com/sh5623/e2e-rail/blob/v0.4.4/README.ko.md), [릴리스](https://github.com/sh5623/e2e-rail/releases/tag/v0.4.4)다. 2026-12-15 gh로 확인했다.

- 상단과 하단의 Home → /dev, GitHub → https://github.com/sh5623/e2e-rail, 본문 건너뛰기, 설치 구간 이동을 유지한다.
- 고른다 · 남긴다 · 나눈다. 선택 예시, 선택 규칙, 실행 원장과 코드 지문 검증, shadow 비교와 사람의 승격, 머신 락·워커·샤드 측정, 스킬 6개, 한계, 변경 이력, 설치 및 FAQ 6개가 있다.
- 선택 데모는 변경 파일 6개 중 하나를 고르면 범위와 근거가 바뀐다. 주문 필터 → orders와 order-detail, orders.spec.ts → 해당 spec, README.md → 무시, cart.ts → 앱 전수, pnpm-lock.yaml → 모든 앱 전수, 그래프 밖 logo.svg → 앱 전수. 예시 설정과 실제 실행 결과를 구분한다. 소스 변경 때 unmapped·alwaysRun도 포함한다.
- 판단이 불확실하면 전수로 넓힌다. shadow 동안 선택 결과와 전수 결과를 비교하고 사람이 승격한다. 승격 후에도 합본 단계에서 전수를 돌린다. verify로 현재 코드와 기록을 대조한다. 재실행은 진단용이다.
- Claude Code 플러그인과 개인 모드, 팀·CI 프로젝트 모드, Codex를 구분한다. Claude Code는 CLI를 제공하고 Codex는 레포에 고정한 CLI가 필요하다. Node ≥20, Playwright Test ≥1.56, TypeScript ≥5. init, map --check, run --full, shadow 절차를 안내한다.
- 사용자 선택 “A A A” (2026-12-15) — 전면 재탐색, 콘텐츠 재구성, 코드 기반 인터랙션과 SVG. 변경 파일 선택 → 테스트 범위 결정 → 검증 → 설치로 데모를 앞에 두고 반복 설명을 줄인다. Assumption: 명령은 복사할 수 있게 하고 팀 설치 예시의 <태그>를 v0.4.4로 채운다. 현재 v0.4.1까지인 변경 이력을 최신 공개판에 맞춘다.

## Screens
주 화면은 /e2e-rail 한 페이지. /dev, /fe-rail, /showpiece와 제품 CLI는 범위 밖이다.

## Mood words
Assumption: 명료한, 경쾌한, 정밀한.

## Dislikes
사용자가 명시한 비선호는 없다. 기존 모바일 화면에서 통계 아래로 밀린 선택 근거와 좁은 화면의 긴 경로 줄바꿈을 살핀다.

## Loved references
사용자가 A안에서 수락한 방향은 /dev, /showpiece처럼 개성 있는 색감과 인터랙션이다.

## Assets
기존 한국어 원고, 명령과 테스트 선택 예시, Lucide 아이콘, Google Fonts의 IBM Plex Sans KR·JetBrains Mono가 있다. 저장소에서 이 제품 전용 사진·영상·3D·별도 로고 파일은 확인되지 않았다.
사용자 선택에 따라 추가 제공물 없이 기존 예시와 SVG·CSS로 상호작용을 표현한다.

## Required states
1440·768·390px 첫 화면과 전체 흐름, 파일 선택 6종과 선택 이유, 긴 코드·경로, FAQ 열림·닫힘, 설치로 이동, 키보드 포커스, 모션 감소. 복사를 추가하면 성공·실패와 수동 복사를 확인한다.

## Languages
한국어 본문과 영문 명령·파일명·제품명. 좌에서 우로 읽는다.

## Stack and constraints
React 19, React Router 7 SPA, TypeScript, Vite 8, Tailwind 4, framer-motion 12, lucide-react, pnpm. 공통 전역 CSS와 다른 라우트의 스타일을 보존한다. Chromium 기준. 상태는 색과 텍스트 또는 기호를 함께 쓴다. 비교용 기존 캡처는 captures/brief/e2e-rail/에 있다.

## Failure conditions
선택과 전수 검증을 혼동시키거나 알 수 없는 변경을 누락하는 설명, 허구의 성능 수치, 사용할 수 없는 설치 명령, 동작하지 않는 데모·링크·FAQ, 모바일 가로 넘침, 모션을 껐을 때 사라지는 정보.

## Assumptions
- Users and frequency, Screen purpose — 포트폴리오 유입과 현재 설치 버튼을 근거로 도입 검토와 설치를 핵심으로 둔다.
- Functions and content — 실습을 먼저 두고 설치 명령 복사와 공개 태그를 제공하면 다른 문서를 오갈 필요가 줄어든다.
- Mood words — 개발자 도구의 정확성과 파일 선택의 즉각적인 반응을 살린다.

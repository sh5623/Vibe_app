# Brief

## Product verb
만든다(build). 이승호는 화면을 만들고, AI 에이전트가 화면·코드를 만드는 방식(규약·플러그인·스킬)까지 만들어 오픈소스로 공개한 프론트엔드 개발자다. 페이지는 «이 사람이 무엇을 만들었나»를 보여 준다. — 현재 /dev 의 About 문단에서 뽑은 동사.

## Users and frequency
채용 담당자·면접관, 함께 일할 개발자, 그리고 오픈소스 플러그인(fe-rail·showpiece 등)을 보고 넘어온 개발자. 링크로 들어와 한두 번 보는 페이지. 폰으로도 본다. (2026-12-14 사용자: «추천내용대로야»)

## Screen purpose
10초 안에 «7년 차 프론트엔드 개발자이고, AI 개발 도구 다섯 개를 직접 만들어 공개했다»를 알고, **Selected Work 의 프로젝트 하나를 눌러 소개 페이지로 들어간다.** 연락(Email·GitHub)은 마지막 구간의 두 번째 행동. (사용자: «추천내용대로야»)

## Functions and content
현재 `app/routes/dev/*.tsx` 에서 그대로 옮긴다(문구는 디자인하지 않는다).

**내비:** 워드마크 `SH.DEV` + 구간 링크 About · Stack · Work · Contact. 지금 읽고 있는 구간 표시(화면 가운데 띠 기준). 페이지 맨 위 읽기 진행 막대.

**히어로:** «Available for work» 상태 표시 · «Portfolio» · 이름 `SEUNGHO LEE`(현재는 SEUNG / HO LEE 두 줄) · 역할 세 개(Frontend Developer / React / Next.js Developer / Vue.js / Nuxt.js Developer — 지금은 타이핑으로 번갈아 나옴) · 버튼 View Projects(→ #work) · Get in Touch(→ #contact). 현재 한 방: 화면 키보드가 이름을 한 글자씩 쳐서 찍고, 방문자가 실제로 누른 키가 화면 키보드와 이름 글자에 반응(«try typing»).

**흐르는 띠:** React · Next.js · TypeScript · Vue.js · Emotion CSS · Tailwind CSS · Jotai · Redux · React Query · Turborepo · Vite · Frontend Dev.

**About (01):** 네 문단 그대로 — 2026-12-14 사용자가 문구를 갱신해 push(#56·#57, «about내용도 방금 업데이트해서 최신 문구 버전들 push해뒀으니 적용해주고»). 현재 `About.tsx` 기준:
1. AI를 단순한 개발 도구로 쓰지 않고, **개발 워크플로 자체를 AI 중심으로 다시 짠** 프론트엔드 개발자입니다. 스펙 작성부터 구현, 디자인 시스템, 코드 리뷰까지 AI 에이전트와 함께 진행하고, 설계와 규약, 검증 기준은 제가 정합니다. 커리어는 금융·공공 SI에서 시작해 대규모 B2C 서비스와 백오피스, 디자인 시스템 구축을 거쳤습니다.
2. 현재 **서브원**(2026.06~) 프로덕트개발팀 선임으로, 레거시(Thymeleaf) HTML 357장을 90개 화면 그룹·67개 라우트·20개 모달의 React 화면과 디자인 시스템으로 재구성했습니다. 2명이 약 3개월 만에 구현해 2026.11.05 오픈했습니다. 실무에서 겪는 문제를 AI로 풀어내고 있습니다.
3. 이전에는 **여기어때컴퍼니**(2022.03~2026.06)에서 항공·패키지 모바일 웹뷰, 해외 숙소 공급사 관리 시스템, 광고센터 구축과 디자인 시스템 적용을 맡았고, **인우기술**(2019.02~2022.03)에서 금융·공공·제조 고객사의 상담 시스템을 구축했습니다. React · Next.js · TypeScript를 주력으로 Vue.js까지 다룹니다.
4. AI를 쓰며 부딪힌 한계마다 해결책을 직접 만들어 오픈소스로 공개했습니다. **fe-rail**은 스펙 → 구현 → 리뷰 → PR을 역할별 서브에이전트가 나눠 맡고 구현 전에 사람의 승인을 받는 Claude Code 플러그인, **self-improvement**는 재발 지점과 증거가 확인된 규약 공백만 규약으로 고치는 자가개선 루프, **e2e-rail**은 변경이 닿는 부분만 검증하는 에이전틱 E2E 플러그인, **showpiece**는 웹 화면을 요청에서 검수된 코드까지 끌고 가는 디자인 스킬, **railhead**는 에이전트가 환각 없이 일관된 코드를 쓰도록 설계한 React SPA 템플릿입니다.
숫자 네 개: 7+ Years Exp · 10+ Projects · FE Role · 3 Companies.

**Tech Stack (02):** Frontend — React · Next.js · TypeScript · Vue.js / Styling — Emotion CSS · Tailwind CSS · Responsive Design / State & Data — Jotai · Redux · React Query · Vuex · REST API / Build — Turborepo · Vite / Tools — Git·GitHub·GitLab · Yarn·NPM · Recharts · Jira·Confluence · Figma · Slack. (주력 표시가 있는 것과 없는 것 구분 유지.)

**Selected Work (03):** 카드 다섯 장, 누르면 앱 안 소개 페이지로 이동 — 01 fe-rail(`/fe-rail`) · 02 self-improvement(`/self-improvement`) · 03 e2e-rail(`/e2e-rail`) · 04 showpiece(`/showpiece`) · 05 parallel-worktree(`/parallel-worktree`). 설명문·태그는 `Work.tsx` 의 `projects` 배열 그대로. **규칙(CLAUDE.md):** 카드에는 릴리스마다 바뀌는 값(버전·개수·측정치)을 쓰지 않는다.

**Contact:** «LET'S WORK TOGETHER» · Email(`mailto:sh5623789@naver.com`) · GitHub(`https://github.com/sh5623`, 새 탭). 푸터: «SeungHo Lee» 한 줄(2026-12-15 사용자 요청 — «© 2026 이승호» 를 바꾸고 «Built with …»·커서 안내 문구는 뺌).

**라우트 `meta`:** title «이승호 Portfolio | Vibe».

## Screens
1. `/dev` — 주 화면이자 유일한 화면(한 방은 여기에만). 홈 `/` 의 기존 카드가 이 페이지로 들어온다(변경 없음).

## Mood words
장난기 있는 · 공들인 · 또렷한 (사용자: «추천내용대로 해보자») — 사용자가 준 레퍼런스들(butter 의 3D 키링, vs-goods 의 스티커·떠다니는 카드, madewithgsap 의 효과 갤러리, 우리 /showpiece 의 스티커 보드)이 공통으로 «손으로 만든 장난감 같은 오브젝트 하나 + 큰 그로테스크 제목 + 조용한 바탕»이다.

## Dislikes
Assumption: «AI가 만든 티» 나는 화면(사용자가 /showpiece 작업 때 한 말). 현재 /dev 가 걸리는 흔한 패턴 — 보라→파랑(인디고→시안) 그라디언트, 그라디언트 글자, `[ 01 ]` 번호 머리표, 자간 넓은 대문자 모노 라벨, 모든 요소의 똑같은 fade-up, 유리 블러 내비, `transition-all` — 은 쓰지 않는다. 레퍼런스를 통째로 베낀 티.

## Loved references
사용자가 준 여섯 곳(«레퍼런스로는 … 그리고 우리 showpiece 페이지까지»). 무엇이 좋았는지는 말하지 않았으므로 추정을 붙인다.
- https://kite.new/?ref=lapaninja — 사용자 말(화면 기록과 함께): «이런식으로 마우스 커서와 요소들을 직접 선택해서 변경 하는 듯한 모습». 이름표 달린 커서들이 페이지 요소를 직접 고르고(선택 박스·텍스트 선택) 바꾸는 장면이 좋다. 이 환경의 헤드리스 브라우저로는 열리지 않아 사용자의 화면 기록으로 봤다.
- https://plnty.app — Assumption: 흐릿하게 떠 있는 작품 카드 사이로 큰 제목, 화면 위를 돌아다니는 «You» 커서 같은 살아 있는 인터랙션.
- https://vs-goods.store — Assumption: 영상 위에 떠다니는 알림 카드, 비스듬히 붙은 «Cookies» 스티커 라벨, 원근으로 기운 타일 벽. (사용자가 /showpiece 때도 강조한 사이트.)
- https://www.butter.video — Assumption: 제목 위에 매달린 3D 키링 오브젝트(장난감 같은 한 방) + 아주 큰 가는 그로테스크 제목 + 밝은 회색 바탕, 두 조각으로 나뉜 알약 내비.
- https://madewithgsap.com — Assumption: 드래그해서 넘기는 효과 갤러리, 검정 구간의 큰 글자 효과, 라임 포인트 한 색.
- 우리 `/showpiece` — Assumption: 스크롤에 묶인 이야기 보드·스티커·파스텔 빛, 검은 타임라인 패널.

## Assets
사용자: «없음».
- 사진·영상·3D: 없음.
- 로고: 없음 — 워드마크 `SH.DEV` 를 글자로.
- 브랜드 폰트·색: 없음(자유). 현재 `--font-syne`·`--font-mono` 변수는 정의돼 있지 않아 시스템 sans·mono 로 렌더되고 있다.
- 실제 제품 화면: 이 레포의 다섯 소개 페이지(`/fe-rail` · `/self-improvement` · `/e2e-rail` · `/showpiece` · `/parallel-worktree`)는 우리 화면이라 캡처해 썸네일로 써도 된다. `public/showpiece-assets/` 의 시안·그림도 있다.

## Required states
- 폭 1440 · 768 · 390 에서 모두 읽힌다. 390 에서 가로 넘침 없음.
- 모션 줄이기(`prefers-reduced-motion`): 한 방 없이도 모든 내용이 정적으로 다 보인다.
- 터치 기기: 호버·키보드 입력에 기대는 인터랙션은 탭 또는 정지 상태로 대체.
- 긴 한국어 문단(About 4번째 문단은 매우 길다)과 긴 프로젝트 설명이 카드·열을 깨지 않는다.
- 내비 현재 구간 표시 · 읽기 진행 · 외부 링크(GitHub 새 탭) · 메일 링크.
- 키보드 포커스가 보이고, 카드 전체가 하나의 링크로 눌린다.

## Languages
한국어(본문·설명) + 영어(이름·구간 제목·버튼·라벨) — 현재와 같다. 한글 글꼴 짝이 필요하다(현재는 시스템 한글 글꼴).

## Stack and constraints
- React Router 7 프레임워크 모드 SPA(`ssr: false`), React 19, TypeScript 6 strict, Tailwind 4 CSS-first, framer-motion 12, lucide-react. Biome.
- 신규 pnpm 의존성 0개(GSAP·Three.js·Lenis 없이 — CSS·framer-motion·Canvas/SVG 로). 신규 파일 ≤ 3개(CLAUDE.md 복잡도 예산; 기존 `app/routes/dev/*` 는 고쳐 쓰거나 바꿔 쓴다). 라우트 모듈은 `meta`·`links`·default 만 export.
- 웹폰트는 다른 소개 페이지처럼 라우트 `links` 로(OFL 등 허용 라이선스).
- **서체는 CSS 변수로 정의해 실제로 적용되게 한다(사용자 요청 2026-12-14: «폰트도 변수 정의해서 디자인하려는 폰트 적용되게하자»).** 현재 `--font-syne`·`--font-mono` 는 어디에도 정의돼 있지 않아 시스템 sans·mono 로 대체 렌더된다. 새 방향의 서체(라틴 제목·한글 본문·라벨용)를 `/dev` 범위의 변수로 정의하고 `links` 로 불러와, 리뷰에서 계산된 `font-family` 와 실제 로드된 글꼴(`document.fonts`)로 확인한다.
- 기존 단위 테스트 `app/routes/dev/motion.test.ts`·`typing-script.test.ts` — 쓰지 않게 되는 모듈은 테스트와 함께 정리.
- 폭 390 ~ 1440 px+. 터치 영역 44 px. 모션 줄이기 존중(`MotionConfig reducedMotion="user"`).
- 배포: Vercel 정적(`build/client`).

## Failure conditions
Assumption:
- 페이지가 «AI가 만든 티»가 나거나, 지금과 비슷한 인디고 그라디언트 포트폴리오로 보이면 실패.
- 10초 안에 누구이고 무엇을 만들었는지 모르면 실패.
- 프로젝트 소개 페이지로 들어가는 길이 한눈에 안 보이면 실패.
- 폰(390)에서 한 방이 깨지거나 내용이 넘치면 실패.
- 레퍼런스 하나를 통째로 옮긴 것처럼 보이면 실패.
- 고른 서체가 실제로 로드·적용되지 않고 시스템 서체로 대체되면 실패(사용자 요청).

## Assumptions
- Product verb: «만든다» — About 문단(직접 설계·구현·공개)에서 뽑았다.
- Dislikes: /showpiece 작업 때 사용자 말 + 스킬의 흔한 패턴 중 현재 /dev 가 걸리는 것.
- Loved references: kite 를 뺀 각 사이트에서 좋아한 점은 추정.
- Assets: 프로젝트 소개 페이지 캡처를 썸네일로 쓸 수 있다고 가정(우리 화면).
- Failure conditions: 사용자 말이 아직 없어 위 기준을 가정.

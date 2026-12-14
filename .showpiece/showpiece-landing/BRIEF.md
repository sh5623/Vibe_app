# Brief

## Product verb
고르다(pick). showpiece 는 AI 코딩 에이전트가 화면을 곧장 짜지 않게 한다 — 묻고, 실제 사이트를 레퍼런스로 모으고, 확연히 다른 시안 2~3개를 그린 뒤 **사람이 고른 것만** 구현하고 브라우저로 검수한다.

## Users and frequency
- AI 에이전트(Claude Code·Codex)로 화면을 만드는데 결과가 다 비슷하게 «AI가 만든 티» 나서 답답한 프런트엔드 개발자.
- 디자이너 없이 일하는 사람(1인 개발자·작은 팀).
- 한두 번 보고 설치할지 정하는 소개 페이지. 폰으로 많이 본다(사용자 말).

## Screen purpose
10초 안에 «AI 에이전트가 요청 하나를 질문 → 레퍼런스 → 시안 3개 → 선택 → 구현 → 검수로 끌고 가게 하는 스킬»이라는 걸 알고, 메인 버튼 **GitHub 레포 보기**를 누른다.

## Functions and content
사용자 요청과 showpiece 레포(README.ko.md, v0.1.0 · 정식 공개 전)에서 그대로 옮긴다.

**페이지의 핵심(사용자 말):** 스크롤하면 요청 하나가 질문 → 레퍼런스 → 시안 3개 → 선택 → 구현 → 검수를 거쳐 완성 화면이 되는 과정이 보인다.

**메인 버튼:** GitHub 레포 보기 → `https://github.com/sh5623/showpiece`. 레포는 공개로 전환한다(사용자: «어차피 공개할 레포이니»).

**예시 요청(사용자 선택):** 이야기 전체를 레포 `examples/demo-job` 의 가상 가마 센서 **Conelark** 랜딩 페이지 요청 하나로 따라간다. 요청 → 질문 → 레퍼런스 → 시안 a·b·c(Chart recorder · Cone pack · Long night) → 선택 → 구현 → 세 폭 검수. Conelark 사실은 `examples/demo-job/BRIEF.md` 그대로(cone 6 · 1,222 °C · 9 h 42 min 등).

**단계별 사실(이야기에 들어갈 숫자):**
- brief: 프로젝트(스택·토큰·화면)를 먼저 읽고, 찾을 수 없는 결정만 묻는다. 한 번에 최대 5문항 · 최대 3라운드 · 질문마다 추천 답. → `BRIEF.md`
- scout: 실제 운영 중인 사이트를 열어 6~8개를 카드로 남긴다. 카드마다 가져올 아이디어 하나. 쓸 게 없으면 왜 없는지 적는다. → `REFERENCES.md`
- concepts: 진짜 내용과 작동하는 «한 방»이 든 HTML 시안 2~3개. 어느 두 시안이든 6축(배치·서체의 목소리·색의 출발점·한 방의 유형·밀도·모션 수준) 중 4개 이상 달라야 한다. 비교 보드 한 장.
- 고르기: 사용자가 자기 말로 고른다(«B 에 A 의 서체»도 됨). 고르기 전엔 아무것도 구현하지 않는다. → `DIRECTION.md`·`direction.json`·`chosen/`
- build: 프로젝트 자체 스택으로, 한 방 먼저, 그다음 브리프의 화면·상태 전부. 데이터 없는 곳은 가짜 데이터.
- review: 1440 · 768 · 390 px × 모션 줄이기 켬/끔으로 캡처, 대비·제목 비율·포인트 색 면적·모션 시간·터치 영역·가로 넘침을 실측, 만들지 않은 리뷰어가 합격 질문 12개, 고치기 최대 3라운드. 브라우저 없이 한 검수는 «통과»라고 부르지 않는다. → `REVIEW.md`
- 단계마다 `scripts/gate.mjs` 관문 — 칸이 비었거나 할 일 표시가 남아 있으면 멈추고 돌아갈 단계를 알려 준다.

**왜 만들었나(요지):** 금지 목록은 디자인을 만들지 않는다 — 보라→파랑 그라디언트를 막으면 크림+테라코타, 이탤릭 세리프 한 단어, 자간 넓은 대문자 모노 라벨 같은 «2세대 기본값»으로 옮겨 갈 뿐. 잘된 작업은 «레퍼런스 → 다른 시안 몇 개 → 사람이 고름 → 구현 → 브라우저로 확인» 순서를 밟았다.

**무엇이 다른가 5가지:** 순서 강제(gate) · 그려진 시안 중에서 고름 · 피한 것만이 아니라 더한 것도 검사(합격 질문 첫 3개) · 숫자는 실측 · 흔한 패턴 목록은 마지막에만.

**설치:** Claude Code 플러그인(`/plugin marketplace add sh5623/showpiece` → `/plugin install showpiece@showpiece`), `npx skills add sh5623/showpiece -a claude-code`, `npx skills add sh5623/showpiece -a codex`. 필요한 것: Node 20+, (브라우저 검사용) Playwright + Chromium, 웹 접근.

**하지 않는 것:** 이미지·영상·3D 생성 안 함(`ASSET-ORDER.md`로 주문서) · Figma 연동 없음 · 네이티브 앱 없음 · 뒷단 없음 · Playwright 자동 설치 안 함.

**라이선스:** MIT.
- **Samples 구간 (2026-12-14 사용자 추가)**: 사용자 말 «A안 C안 자체도 소개로 쓰는것도 괜찮은거 같아. …/showpiece/.showpiece/landing/concepts/a/index.html 이거는 코덱스 통해서 진행해본건데 이것도 괜찮아서 샘플등 소개로 쓰기에 좋은거 같아». 이 일의 시안 a «Sticker board», c «Timeline», Codex가 같은 주제로 시안 → 구현 → 검수까지 끝낸 페이지 «The proof deck»(사용자가 이어서 준 경로: showpiece 레포 `index.html` + `docs/landing/`)을 브라우저 창 카드로 보여 주고, 누르면 실제 페이지가 열린다.

## Screens
1. `/showpiece` 랜딩 페이지 — 주 화면(한 방은 여기에만).
2. 홈 `/` 에 다른 소개 페이지처럼 `HomeCard` 1장 — Assumption.

## Mood words
화려한 — 색감 · 애니메이션 · 인터랙션이 풍부하게 (사용자 말: «UI/UX 관련 디자인 사이트라서 더 화려해야 해. 색감부터 애니메이션 인터렉션 등 분위기를 바꿔보자»).
이전 답(전문적인 · 고급스러운 브랜드 · 편집적인)은 1차 시안을 본 뒤 사용자가 바꿨다. 1차 시안은 `concepts-r1/` 에 보관.

## Dislikes
«AI가 만든 티» 나는 화면(사용자 말). 1차 시안 a·b·c처럼 차분하고 무채색 위주인 화면 — 디자인 사이트로는 밋밋하다(사용자 말). showpiece README 가 꼽은 기본값도 피한다: 보라→파랑 그라디언트, 가운데 정렬 히어로, 어디에나 Inter, 크림 바탕+테라코타, 한 단어만 기울인 큰 이탤릭 세리프 제목, 자간 넓은 작은 대문자 모노 라벨, 아이콘 격자, 막연한 자랑.

## Loved references
2차(사용자가 직접 준 것, 디자인 기준): https://www.audienceful.com · https://www.dfy.co.kr · **https://vs-goods.store (사용자 강조: «특히 3번째 디자인 같은 느낌»)** · https://www.butter.video. 사용자 말: «해당 내용이 완전 기준은 아니고 내가 아까 제시해준 레퍼런스 사이트들 위주로 봐야 해, 그중 강조한 사이트도». 다른 레퍼런스는 에이전트가 더 찾아도 된다(사용자 허락) → Jitter · Rive · Framer 추가.
1차(README 목록 — Dust, Origin, Hex, Fontsight, brand.ai, Plnty, Incólume)는 차분해서 2차에서 내려놓았다.

## Assets
- 사진·영상·3D: 없음(사용자 말).
- 레포 그림(써도 됨, 사용자 말 · 레포 MIT): `docs/images/flow.svg`(960×272 흐름도), `docs/images/concept-board.png`(1440×900 Conelark 비교 보드), `docs/images/review-captures.png`(2880×1118 세 폭 검수 캡처).
- 실제 작동하는 데모: `examples/demo-job/concepts/a·b·c/index.html` (가상의 가마 센서 Conelark 시안 3개).
- 로고 파일: 없음 → 이름을 글자로 쓴다. 브랜드 폰트·색: 없음(자유).
- `assets/samples/*.jpg` — 위 세 시안을 1440에서 캡처해 세로로 이은 띠(우리 시안의 캡처라 커밋해도 된다). Codex 쪽 원본: showpiece 레포 `index.html`(구현본, 미커밋) — 시안은 `.showpiece/landing/chosen/index.html`.

## Required states
- 핵심 스크롤 이야기: 데스크톱(1440)·태블릿(768)·폰(390) 모두에서 단계가 읽힌다. 폰에서는 연출을 단순하게, 한 방은 남긴다.
- 모션 줄이기(`prefers-reduced-motion`): 스크롤 연출 없이 모든 단계가 정적으로 다 보인다.
- 설치 명령 복사: 기본 · 복사됨 · 복사 실패(클립보드 거부 시 명령을 선택해 둔다).
- 긴 줄: 명령어·파일 경로가 390 px 에서 가로 넘침을 만들지 않는다.

## Languages
English (사용자 말: «설명도 영어로 만들어주면 돼 페이지»). 2차 시안부터 적용. 1차의 «한국어 본문 + 영어 단계명»은 폐기.
글은 짧게 — 설명을 글로 다 담지 않고 그림·움직임·인터랙션이 말하게 한다(사용자 말: «너무 설명 자체를 글로 다 담으려 하지 않아도 될 거 같아. 해당 사이트들이나 우리 샘플에 있는 시안 B, C처럼»). 글 분량만 참고: showpiece 레포 `examples/demo-job/concepts/b`(«Cone pack»), `c`(«Long night») — 큰 활자 한두 줄 + 짧은 문장. 디자인 기준은 아니다 — 디자인은 사용자가 준 레퍼런스(특히 vs-goods)를 따른다.

## Stack and constraints
- React Router 7 프레임워크 모드 SPA(`ssr: false`), React 19, TypeScript 6 strict, Tailwind 4 CSS-first, framer-motion 12, lucide-react. Biome.
- 신규 pnpm 의존성 0개, 신규 파일 ≤ 3개(CLAUDE.md 복잡도 예산). 라우트 모듈은 `meta`·`links`·default 만 export.
- 웹폰트는 다른 소개 페이지처럼 라우트 `links` 로 불러온다(OFL 등 허용 라이선스).
- 폭 390 ~ 1440 px+. 터치 영역 44 px. 모션 줄이기 존중(루트에 `motion-scope`).
- 배포: Vercel 정적(`build/client`). 레포 그림은 `public/` 아래로 복사해 쓴다.
- 라우트 추가 시 CLAUDE.md 표·Directory Structure, README.md 「페이지 구성」 표·트리를 같은 커밋에서 갱신.

## Failure conditions
- 페이지 자체가 «AI가 만든 티»가 나면 실패 — 디자인 스킬 소개 페이지라 가장 치명적.
- 스크롤해도 요청 하나가 완성 화면이 되는 과정이 보이지 않으면 실패(사용자: «그게 페이지의 핵심»).
- 폰에서 그 과정이 깨지거나 읽히지 않으면 실패.
- 10초 안에 무엇을 하는 스킬인지 모르거나, GitHub 레포 보기 버튼을 찾지 못하면 실패.

## Assumptions
- Screens: 홈 `/` 에 `HomeCard` 1장 추가 — 다른 플러그인 소개 페이지가 모두 홈 카드로 들어간다.
- Users and frequency: 링크 공유로 들어와 한두 번 보는 페이지 — 소개 페이지 성격.
- Required states: 설치 명령 복사 버튼 — README 에 설치 명령이 핵심 정보로 있다.

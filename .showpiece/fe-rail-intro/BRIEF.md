# Brief

## Product verb
PR 까지 보내다(ship). fe-rail 은 프런트엔드 기능 요청 하나(`feature.md`)를 레일에 올려 spec → build → review → PR 로 보낸다. 사람은 «구현할까요?»·«커밋할까요?» 두 번만 답하고, 그 사이의 구현·검증·리뷰·커밋·PR 은 에이전트와 훅이 맡는다.

## Users and frequency
- Claude Code 로 Next.js App Router / Vite SPA(TanStack Router · React Router 7·8) + TypeScript 프로젝트를 만드는 프런트엔드 개발자.
- 포트폴리오 `/dev` 의 Selected Work 카드, 홈 `/` 카드, 공개 레포 README 에서 들어와 한두 번 보고 설치할지 정하는 소개 페이지. 매일 쓰는 도구 화면이 아니다.

## Screen purpose
10초 안에 «기능 요청 하나 → 승인 두 번 → PR» 을 하는 Claude Code 플러그인이라는 걸 알고, 메인 버튼 **설치 명령 보기**(설치 구간으로 이동 · 명령 복사)를 누른다. 보조 버튼은 **GitHub에서 보기** → `https://github.com/sh5623/fe-rail`.

## Functions and content
문구의 정본은 **공개 레포 `sh5623/fe-rail` (v1.23.1, README.md · README.ko.md, 2026-12-15 조회)** 다. 사내판(CodeCommit, v1.26.0)은 공개 페이지에 쓰지 않는다(Assumption — 아래).

**구성(사용자 선택 «재구성», 2026-12-15):** 핵심 흐름(요청 하나 → 승인 두 번 → PR)을 중심에 두고 스킬 5 · 에이전트 15 · 훅(가드) · 회귀 테스트 확인 · 설치 · 최근 변경(최신 2~3개) · FAQ 로 다시 짠다. 같은 내용을 반복하던 «스킬 상세» 구간은 스킬 구간에 합친다.

**기존 페이지에서 옮기는 기능(그대로 동작해야 함)**
- 위 바: ← Home(홈으로) · 이름 · 한/EN 언어 토글 · GitHub 링크.
- 한/EN 토글: 페이지 전체 문구가 바뀐다(기본 한국어).
- 스킬 카드를 누르면 해당 스킬 설명으로 이동.
- 설치 명령 블록.
- FAQ.

**내용(공개 README 그대로)**
- 한 줄 소개: 프론트엔드 프로젝트 전용 Claude Code 플러그인. spec → build → review → PR 자동화 워크플로우. Next.js App Router / Vite SPA(TanStack Router·React Router 7·8) + TypeScript, Tailwind v3/v4 와 shadcn/ui 지원.
- 사용 예시(README «사용 예시» 터미널 그대로): `/fe-rail:fe-spec` → feature.md 7개 섹션·미해결 질문 3건 해소 → «풀 자동» → fe-start 가 타입 → 훅 → 컴포넌트 → 테스트, 12개 파일·tsc·lint·테스트 8개 통과 → «커밋하고 PR을 열까요?» 예 → origin/main 동기화 · 빌드·E2E 통과 → 커밋 2개 → 브랜치 푸시 → 드래프트 PR #42. «사람이 개입하는 지점은 "구현할까요?"와 "커밋할까요?" 두 번입니다.»
- 스킬 5: fe-spec(요구사항 → 구조화된 스펙, 다음 단계 라디오 선택·풀 자동 연결) · fe-build(기본 순서 타입→로직 분리→컴포넌트→테스트, 레포 기존 순서·TDD 우선) · fe-review(타입·성능·a11y·품질 4축) · fe-start(셋을 묶어 PR까지) · fe-doc-sync(설치된 프로젝트 스캔 → CLAUDE.md·README.md 수정안). 명령은 `/fe-rail:<이름>`.
- 에이전트 15, 단계별: spec 5(fe-analyst opus · fe-deck-reader sonnet · fe-vision sonnet · fe-researcher sonnet · fe-architect opus) · build 3(fe-explorer haiku · fe-test-author sonnet · fe-build-fixer sonnet) · review 5(fe-reviewer opus · fe-a11y-auditor sonnet · fe-perf-auditor sonnet · fe-test-runner sonnet · fe-refactor-advisor opus) · PR 2(fe-git-operator sonnet · fe-pr-author sonnet). 각자 별도 컨텍스트에서 돈다.
- 훅(현재 페이지에 없음): 정책 «위험은 차단, 품질은 경고». 차단 — guard(`git add .`·force push·`--no-verify`·`rm -rf /`·`DROP TABLE`·`git reset --hard` 등), write-guard(.env·인증서·시크릿 파일), config-protection(strict·린터 설정 약화), task-guard(서브에이전트 프롬프트 인젝션). 경고·자동 — read-guard, lint-fix(Biome·ESLint·oxlint 자동 수정), nextjs-guard, design-nudge, quality-gate(린터+타입체크), doc-sync-check, session-init(버전 알림). 프로파일 `FE_RAIL_HOOK_PROFILE=minimal|standard|strict`.
- 회귀 테스트 확인(test-verify, 현재 페이지에 없음): 고친 동작을 일부러 깨뜨렸을 때 그 테스트가 실제로 실패하는지 격리본에서 잰다. `fe-rail verify-test base|mutate|status|report`. 검증된 조합 npm·pnpm + Vitest 4·5, npm + Jest 30.
- 워크플로우: 원스톱(feature.md → `/fe-rail:fe-start feature.md` → «구현할까요?» → «커밋할까요?» → base 동기화 + 빌드·E2E 1회 → 커밋·푸시 → PR) · fe-spec 핸드오프(풀 자동) · 단계별 수동.
- 설치(공개 README 권장): `/plugin marketplace add sh5623/guardrail` → `/plugin install fe-rail@guardrail` → `/reload-plugins`. fe-rail 만: `/plugin marketplace add sh5623/fe-rail` → `/plugin install fe-rail@fe-rail-market`.
- 전제 조건: Claude Code · Node.js 20+ · pnpm/npm/yarn/bun · gh CLI(PR 자동 생성 시) · TypeScript strict.
- 최근 변경: 공개 README 의 최신 릴리스(v1.23.1 · v1.23.0 · v1.22.x). CLAUDE.md 규칙대로 버전은 이 절에만 쓴다.
- FAQ: 기존 5문항. 공개 README 와 어긋난 답(«Vitest + Testing Library 기본» → 검증된 러너 조합)은 README 기준으로 고친다.
- 라이선스 MIT · 기반 레퍼런스(addyosmani/agent-skills · Chachamaru127/claude-code-harness · garrytan/gstack).

## Screens
1. `/fe-rail` 소개 페이지 — 주 화면(한 방은 여기에만).
2. 다른 화면은 범위 밖: 홈 카드·`/dev` Work 카드는 링크만 그대로 둔다.

## Mood words
정밀한 · 믿음직한 · 생기 있는 (사용자 선택, 2026-12-15).
위험 명령을 막고 검증을 고집하는 하네스라 정밀·믿음직하게, 색은 살린다 — 사용자가 /dev·/showpiece 작업에서 «색감이 너무 없다»고 했다.

## Dislikes
Assumption: «AI가 만든 티» 나는 화면과 색감이 빠진 무채색 화면 — 사용자가 /showpiece·/dev 작업에서 같은 말을 했다(`.showpiece/showpiece-landing/BRIEF.md`, `.showpiece/dev-portfolio/DIRECTION.md`).
지금 페이지에 몰린 기본값도 피한다(사용자가 «새 방향 탐색» 을 고른 이유): 가운데 정렬 히어로, 인디고→에메랄드 그라디언트 강조 글자, 이모지 아이콘 카드 격자, 자간 넓은 대문자 모노 라벨, 모든 블록에 같은 fade-up, 짙은 남색 + 흐린 원형 빛, 같은 내용을 두 번 보여 주는 «스킬 상세» 구간.

## Loved references
None — 사용자가 «없음 — 찾아줘» 를 골랐다. scout 단계에서 실제 운영 중인 사이트를 찾는다.

## Assets
- 사진·영상·3D: None.
- 로고: None → 이름 «fe-rail» 을 글자로 쓴다. 브랜드 서체·색: None(자유).
- 공개 레포 `sh5623/fe-rail`(MIT, 사용자 소유) 의 `docs/assets/workflow.svg`(spec · build · review · PR 흐름도) — 써도 된다(Assumption: 사용자 레포의 그림).
- 실제 데이터: 공개 README 의 사용 예시 터미널 출력, 훅·에이전트·스킬 표, 릴리스 문단 — 그대로 옮긴다.

## Required states
- 한/EN 전환: 레이아웃이 튀지 않고 모든 문구가 바뀐다.
- 모션 줄이기(`prefers-reduced-motion`): 연출 없이 모든 내용이 정적으로 다 보인다(현재 페이지는 첫 화면 캡처에서 히어로가 빈 화면 — 등장 애니메이션 의존).
- 설치 명령 복사: 기본 · 복사됨 · 복사 실패(클립보드 거부 시 명령을 선택해 둔다).
- 긴 줄: 명령어(`/plugin marketplace add sh5623/guardrail`)·훅 이름·에이전트 역할이 390 px 에서 가로 넘침을 만들지 않는다.
- FAQ 열림·닫힘.
- 폭 1440 · 768 · 390.

## Languages
한국어(기본) + English 토글 — 기존 기능을 그대로 옮긴다. 제목 서체는 한글 글리프가 있어야 한다(현재 Syne 은 한글이 없어 system-ui 로 떨어진다).

## Stack and constraints
- React Router 7 프레임워크 모드 SPA(`ssr: false`), React 19, TypeScript 6 strict(`noUncheckedIndexedAccess`), Tailwind 4 CSS-first, framer-motion 12, lucide-react, Biome.
- CLAUDE.md 복잡도 예산: 신규 파일 ≤ 3, 신규 pnpm 의존성 0. 라우트 모듈은 `meta`·`links`·default 만 export.
- 웹폰트는 라우트 `links` 로(OFL 등 허용 라이선스). 페이지 범위 CSS 변수로 정의.
- 공용 모션 헬퍼 `app/components/Motion`(`PageMotion`·`TypeLines`·`EASE_OUT`)을 쓸 수 있다 — 다른 소개 페이지와 `/dev` 가 함께 쓴다(고치면 그쪽도 영향).
- 기존 하위 파일 `app/routes/fe-rail/SkillCard.tsx` 가 있다.
- 폭 390 ~ 1440 px+. 터치 영역 44 px. 모션 줄이기 존중(루트 `motion-scope`).
- 배포 Vercel 정적(`build/client`).

## Failure conditions
- 페이지가 «AI가 만든 티» 가 나면 실패(사용자가 /showpiece·/dev 작업에서 반복한 기준).
- 10초 안에 «기능 요청 하나 → 승인 두 번 → PR» 이 읽히지 않으면 실패.
- 문구·버전·설치 명령이 공개 레포와 어긋나면 실패(현재 페이지는 v1.20.0 에 멈춰 있고 설치 명령도 guardrail 이전 것).
- 폰(390)에서 명령어·표가 넘치거나 핵심 흐름이 읽히지 않으면 실패.

## Assumptions
- Functions and content: 문구 정본은 공개 레포(v1.23.1). 사내 CodeCommit 판(v1.26.0)은 사내 주소·사내 전용 내용이 섞여 있어 공개 페이지에 쓰지 않는다.
- Screen purpose: 메인 버튼은 «설치 명령 보기» — 형제 소개 페이지(/self-improvement·/parallel-worktree·/e2e-rail)가 모두 이 구성이다.
- Languages: 한/EN 토글 유지 — 지금 페이지의 기능이고 공개 README 도 영·한 둘 다 있다.
- Screens: 공유 미리보기(OG 셸) 추가는 범위 밖.

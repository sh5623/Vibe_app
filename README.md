# Vibe App

> React Router 7 (SPA) 기반 개인 포트폴리오 & 인터랙티브 경험 플랫폼

## 페이지 구성

| 경로 | 이름 | 설명 |
|------|------|------|
| `/` | Home | 모든 페이지로 이동하는 카드형 허브 |
| `/tactpin` | Tactpin | 여러 에이전트가 하나의 업무 폴더를 공유하는 [영어](https://seungho-apps.vercel.app/tactpin)·[한국어](https://seungho-apps.vercel.app/tactpin?lang=ko) 소개와 회의록 예시 |
| `/stillflow` | Stillflow | Claude · Codex · Gemini · Grok의 흐름과 질문을 확인하는 Mac 앱. 한영 보드 체험, 영상과 GitHub 다운로드. 이전 `/ello` 주소는 새 페이지로 이동 |
| `/fe-rail` | fe-rail Landing | Claude Code 플러그인 소개 랜딩 — 한/EN 토글, 두 번(«풀 자동» · «예») 눌러 PR까지 가는 터미널 데모(다른 선택지는 실제처럼 멈추거나 다시 묻기), 구간별 에이전트 · 훅 · 회귀 테스트 확인 · 설치 · 최근 변경 · FAQ |
| `/self-improvement` | self-improvement Landing | 자가개선 플러그인 소개 랜딩 — 3원칙, 문서 층 모델, 6단계 루프, 사고에서 나온 규칙, FAQ |
| `/parallel-worktree` | parallel-worktree Landing | 병렬 워크트리 스킬 소개 랜딩 — 컨텍스트 비용 곡선, 세션 vs 워크트리 비교, 스윔레인 사이클, 조용한 실패 6가지, FAQ |
| `/e2e-rail` | e2e-rail Landing | 변경 기준 Playwright E2E 플러그인 소개 랜딩 — 선택 시뮬레이터, 지문·verify 종료 코드, 섀도 모드, 락·워커·샤드, 한계, FAQ |
| `/showpiece` | showpiece Landing | [첫 화면에서 시안 비교와 조합](https://seungho-apps.vercel.app/showpiece), [선택을 반영한 첫 요청문과 설치 명령](https://seungho-apps.vercel.app/showpiece#install), [제품 5종의 시안 10개](https://seungho-apps.vercel.app/showpiece#offline), [구현 후 동작 검증](https://seungho-apps.vercel.app/showpiece#replay)을 제공합니다. |
| `/dev` | Developer Portfolio | 이승호 개발자 포트폴리오 — About · Stack · Work · Contact |
| `/portfolio` | Bambi Portfolio | 반려견 밤비 포트폴리오 — 누르면 팔랑이는 귀, 모델 이력, 저절로 흐르는 사진 갤러리(멈춤·끌기) |
| `/invitation` | 초대장 | 이벤트 초대카드 인터랙티브 경험 |
| `/letter` | 편지 | 생일 인증 후 열람하는 편지 시스템 |
| `/stock` | 주식 대시보드 | 야후 파이낸스 API 연동 실시간 주식 차트 |
| `/otp` | OTP 뷰어 | OTP 코드 조회 |
| `/ahram` | 면접 준비 | 면접 Q&A 열람 (noindex) |
| `/morning-signal` | Morning Signal | 뉴스 대시보드(보기 전용) — 요약 판(지표 칸 = AI·World·GitHub 탭, 눈금 한 개 = 소식 한 건)·목록·곁단(FE에 쓸 레포·FE 영향), Supabase 조회 |
| `/morning-signal/todo` | Morning Signal TO-DO | 할 일 목록 — PIN 4자리 잠금·만들기·상태·첨부, Supabase 저장 (noindex) |

## 기술 스택

- **Framework:** React Router 7.18 (프레임워크 모드, SPA `ssr: false`) + Vite 8 · API 는 루트 `api/*.ts` Vercel Functions
- **Language:** TypeScript 6 (`strict` + `noUncheckedIndexedAccess`)
- **Styling:** Tailwind CSS 4.3 (CSS-first, `@theme` 변수)
- **UI Components:** shadcn/ui (`app/components/ui/` — 수동 수정 금지)
- **Animation:** framer-motion 12 — `motion`, `AnimatePresence`
- **State:** Zustand 5 (전역 UI), TanStack Query 5.101 (서버 상태)
- **Validation:** Zod 4 (`z.email()` / `z.url()` 최상위 함수)
- **Charts:** Recharts 3
- **Icons:** Lucide React
- **Stock Data:** yahoo-finance2 (Vercel Function `api/stock.ts`)
- **Linter/Formatter:** Biome 2.5 (`biome.json`)

## 시작하기

```bash
# 의존성 설치
pnpm install

# .env.local 직접 생성 후 환경변수 설정
# VITE_BIRTHDAY=MMDD  (생일: 월2자리+일2자리, 예: 0314)

# 개발 서버 실행 (localhost:5173)
pnpm dev
```

## 명령어

```bash
pnpm dev          # 개발 서버 (SPA, localhost:5173)
pnpm build        # 프로덕션 빌드 (build/client 정적 파일 — 배포는 Vercel 정적 + api/ 함수 · 끝에 공유 미리보기용 셸 사본 생성)
pnpm check        # biome check --write + Tailwind v3 문법 감지
pnpm typecheck    # react-router typegen && tsc --noEmit
pnpm test         # vitest run
pnpm test:e2e     # playwright test
```

## 프로젝트 구조

```
app/
├── root.tsx                 # HTML 쉘 + 전역 Provider
├── routes/
│   ├── tactpin.tsx          # /tactpin
│   ├── stillflow.tsx        # /stillflow
│   ├── stillflow-redirect.tsx # /ello → /stillflow
│   ├── home.tsx             # /
│   ├── fe-rail.tsx          # /fe-rail
│   ├── fe-rail/             # /fe-rail 전용 문구(content.ts)·터미널 데모(RunDemo.tsx)·CSS(.fr 범위)
│   ├── self-improvement.tsx # /self-improvement
│   ├── parallel-worktree.tsx # /parallel-worktree
│   ├── e2e-rail.tsx         # /e2e-rail
│   ├── showpiece.tsx        # /showpiece
│   ├── showpiece/           # /showpiece 전용 CSS(.sp 범위)
│   ├── dev.tsx              # /dev
│   ├── portfolio.tsx        # /portfolio
│   ├── portfolio/           # /portfolio 전용 첫 화면(FlapHero)·갤러리(Gallery)·CSS(.bp 범위)
│   ├── invitation.tsx       # /invitation
│   ├── letter.tsx           # /letter
│   ├── stock.tsx            # /stock
│   ├── otp.tsx              # /otp
│   ├── ahram.tsx            # /ahram
│   ├── morning-signal.tsx   # /morning-signal
│   ├── morning-signal-todo.tsx # /morning-signal/todo
│   ├── morning-signal-layout.tsx # 두 라우트 공통 레이아웃(글꼴·테마·휴대폰 하단 탭 바)
│   └── morning-signal/      # 전용 컴포넌트·model·CSS (Shell·Nav·Header 공용, todo/ = TO-DO)
├── components/
│   ├── ui/                  # shadcn/ui — 수동 수정 금지
│   ├── react-bits/          # react-bits(shadcn 레지스트리 @react-bits) 받은 효과 — Morning Signal 전용
│   └── [Feature]/           # index.tsx 단일 파일 원칙
├── lib/
│   ├── utils.ts             # cn()
│   └── query-client.ts      # SSR-safe QueryClient
├── store/                   # Zustand (*-store.ts)
├── hooks/                   # TanStack Query (use-*.ts)
├── schemas/                 # Zod (*.schema.ts)
├── styles/
│   └── globals.css          # @import "tailwindcss"
└── assets/                  # 정적 이미지
public/
├── tactpin-assets/          # /tactpin 전용 문서·스크롤 애니메이션·공유 이미지
├── stillflow-assets/        # /stillflow 전용 문서, 예시 보드, 한영 영상과 공유 이미지
└── showpiece-assets/        # /showpiece의 체험용 보드(boards), 제품 5종의 비교 보드·화면·요청문(showcase), 동작 검증 예시(demo)와 공유 이미지
scripts/
└── social-shells.mjs        # 빌드 뒤 공유 미리보기(OG)용 셸 사본 생성
```

## fe-rail 플러그인

이 프로젝트는 [fe-rail](https://github.com/sh5623/fe-rail) Claude Code 플러그인으로 개발되었습니다.
spec → build → review → PR 사이클을 자동화하는 프론트엔드 개발 워크플로우 도구입니다.

```bash
/plugin marketplace add sh5623/fe-rail
/plugin install fe-rail@fe-rail-market
```

## 개발자

이승호 · [GitHub @sh5623](https://github.com/sh5623)

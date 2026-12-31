# CLAUDE.md

## Stack — Ground Truth (버전 고정, 추측 금지)

| Package | Version | 주의사항 |
|---------|---------|---------|
| Vite | 8.0.x | `@react-router/dev/vite` 플러그인 사용. `@vitejs/plugin-react` 별도 불필요 |
| React | 19.x | ref prop 직접 전달. `forwardRef` 금지 |
| React Router | 7.18.x | **프레임워크 모드 · SPA(`ssr: false`)**. `@react-router/dev` 사용 — 아래 §React Router 7 |
| TypeScript | 6.0.x | `strict` + `noUncheckedIndexedAccess` |
| Zod | 4.x | `z.string().email()` 금지 → `z.email()` |
| pnpm | 11.x | npm/yarn 금지 |
| Biome | 2.5.x | `biome.json`만. ESLint/Prettier 없음 |
| Tailwind | 4.3.x | `tailwind.config.js` 없음. CSS-first |
| shadcn/ui | CLI 4.x | `app/components/ui/` — 수동 수정 금지 |
| TanStack Query | 5.101.x | `isLoading` 없음 → `isPending`. 데이터 패칭의 기본(`app/hooks/use-*.ts`) |
| Zustand | 5.0.x | `create()` 패턴. equality fn 2번째 인자 금지 |
| framer-motion | 12.x | 애니메이션. `motion`, `AnimatePresence` |
| Vitest | 4.1.x | `vi.fn()`. `jest.fn()` 금지 |
| RTL | 16.3.x | `@testing-library/user-event` v14 async |
| Playwright | 1.61.x | E2E 전용 |
| Recharts | 3.x | 차트 |
| Lucide React | latest | 아이콘 |

## Commands

```bash
pnpm dev          # 개발 서버 (SPA, localhost:5173)
pnpm build        # 프로덕션 빌드 — build/client 만 만든다(배포는 Vercel 정적 + api/ 함수 · start 스크립트 없음) · 끝에 scripts/social-shells.mjs 실행
pnpm check        # biome check --write + grep 검사(Tailwind v3·Tailwind 이름 충돌·e2e 고정 대기·라우트 CSS 범위 선택자)
pnpm typecheck    # react-router typegen && tsc --noEmit
pnpm test         # vitest run — typecheck 와 동시에 돌리지 않는다(typegen 이 .react-router/types 를 지우는 사이 ENOENT)
pnpm test:e2e     # playwright (e2e/*.e2e.ts)
```

## Project Overview

Vibe App — 개인 포트폴리오 + 인터랙티브 경험. RR7 프레임워크 모드 SPA(`ssr: false`) — Vercel 이 `build/client` 정적 파일 + 루트 `api/*.ts` 함수로 서빙.

| 라우트 | 설명 |
|--------|------|
| `/` | 홈 |
| `/tactpin` | 여러 에이전트가 하나의 업무 폴더를 공유하는 [영어](https://seungho-apps.vercel.app/tactpin)·[한국어](https://seungho-apps.vercel.app/tactpin?lang=ko) 소개와 회의록 예시 |
| `/stillflow` | Stillflow Mac 앱 소개, 이전 `/ello` 주소 리디렉션 |
| `/fe-rail` | fe-rail 플러그인 소개 |
| `/self-improvement` | self-improvement 플러그인 소개 |
| `/parallel-worktree` | parallel-worktree 스킬 소개 |
| `/e2e-rail` | e2e-rail 플러그인 소개 |
| `/showpiece` | showpiece 디자인 스킬 소개 |
| `/dev` | 개발자 포트폴리오 |
| `/portfolio` | Bambi 포트폴리오 |
| `/invitation` | 초대장 |
| `/letter` | 생일 인증 + 편지 |
| `/stock` | 주식 대시보드 |
| `/otp` | OTP 뷰어 |
| `/ahram` | 면접 준비 (noindex) |
| `/morning-signal` | Morning Signal 뉴스 대시보드(보기 전용) |
| `/morning-signal/todo` | Morning Signal TO-DO — PIN 4자리 잠금 할 일 목록 (noindex) |
| `/api/stock` | 주식 데이터 API (Vercel Function `api/stock.ts`) |
| `/api/otp` | OTP API (Vercel Function `api/otp.ts`) |
| `/api/ahram` | 면접 준비 콘텐츠 API (Vercel Function `api/ahram.ts`) |
| `/api/morning-signal` | Morning Signal 조회·적재 API (Vercel Function `api/morning-signal.ts`) |
| `/api/morning-signal-todo` | TO-DO 잠금·CRUD·첨부 API (Vercel Function `api/morning-signal-todo.ts`) |

라우트를 추가·삭제하면 위 표, 아래 Directory Structure, `README.md`의 「페이지 구성」 표와 트리를 **같은 커밋**에서 갱신한다. (#35·#37 두 PR이 연속으로 빠뜨렸고 2026-09-05에 뒤늦게 채웠다.)

소개·포트폴리오 문구에는 **릴리스마다 바뀌는 값(버전·개수·측정치)을 설명에 꼭 필요할 때만** 쓴다 — `/dev` Selected Work 카드(`app/routes/dev/Work.tsx`)에는 쓰지 않고, 플러그인 소개 페이지의 버전은 «최근 변경» 절에 둔다. (2026-10-23 사용자 — 카드 4장의 버전과 «118건 eval» 이 이미 낡아 있었다.)

## Directory Structure

```
app/                         # RR7 appDirectory (source root)
├── root.tsx                 # HTML 쉘 + 전역 Provider
├── routes/
│   ├── tactpin.tsx          # /tactpin
│   ├── stillflow.tsx        # /stillflow
│   ├── stillflow-redirect.tsx # /ello → /stillflow
│   ├── home.tsx             # /
│   ├── fe-rail.tsx          # /fe-rail
│   ├── fe-rail/             # /fe-rail 전용 문구(content.ts)·터미널 데모(RunDemo.tsx)·스타일(fe-rail.css — .fr 범위)
│   ├── self-improvement.tsx # /self-improvement
│   ├── parallel-worktree.tsx # /parallel-worktree
│   ├── e2e-rail.tsx         # /e2e-rail
│   ├── showpiece.tsx        # /showpiece
│   ├── showpiece/           # /showpiece 전용 스타일(showpiece.css — .sp 범위)
│   ├── dev.tsx              # /dev
│   ├── dev/                 # /dev 전용 컴포넌트·스타일(dev.css — .dv 범위)·커서 연출(live-edit.ts)
│   ├── portfolio.tsx        # /portfolio
│   ├── portfolio/           # /portfolio 전용 첫 화면(FlapHero.tsx)·갤러리(Gallery.tsx)·스타일(portfolio.css — .bp 범위)
│   ├── invitation.tsx       # /invitation
│   ├── letter.tsx           # /letter
│   ├── stock.tsx            # /stock
│   ├── otp.tsx              # /otp
│   ├── ahram.tsx            # /ahram
│   ├── morning-signal.tsx   # /morning-signal
│   ├── morning-signal-todo.tsx # /morning-signal/todo
│   ├── morning-signal-layout.tsx # 두 라우트 공통 레이아웃(글꼴·테마·하단 탭 바)
│   └── morning-signal/      # 라우트 전용 컴포넌트(Shell·Nav·Header 공용, todo/ = TO-DO)
├── components/
│   ├── ui/                  # shadcn/ui — 손대지 말 것
│   ├── react-bits/          # react-bits 효과(shadcn 레지스트리 @react-bits, lint 일부 off)
│   └── [Feature]/           # index.tsx 단일 파일 원칙
├── lib/
│   ├── utils.ts             # cn() from shadcn
│   └── query-client.ts      # SSR-safe QueryClient
├── store/                   # Zustand (*-store.ts)
├── hooks/                   # TanStack Query (use-*.ts)
├── schemas/                 # Zod (*.schema.ts)
├── styles/
│   └── globals.css          # @import "tailwindcss"
└── assets/                  # 정적 이미지
e2e/                         # Playwright
public/tactpin-assets/       # /tactpin 전용 문서·스크롤 애니메이션·공유 이미지
public/stillflow-assets/     # /stillflow 문서·보드·한영 영상과 공유 이미지. 프로덕션은 social-shells.mjs가 HTML 문서에 직접 메타데이터를 넣는다.
public/showpiece-assets/     # /showpiece 정적 자산 — 데모 시안 a·b·c(showpiece 레포 사본)·샘플·그림·공유 미리보기(og.png)
scripts/                     # social-shells.mjs — 빌드 뒤 공유 미리보기(OG)용 셸 사본 build/client/<route>/index.html 생성
docs/morning-signal/         # schema.sql · todo-schema.sql · todo-setup.md · todo-mockups/
docs/security/               # pin-attempts.sql — /api/otp PIN 시도 제한(Supabase에서 실행해야 켜진다)
```

## 🔴 React Router 7 — 프레임워크 모드 · SPA (`ssr: false`)

- `react-router.config.ts` 가 `ssr: false` 다(커밋 d8be8cd, Vercel SPA 배포). 빌드는 `build/client` 만 만든다 — 서버 런타임이 없으므로 서버 `loader`·`action`·resource route 는 실행될 곳이 없다.
- 데이터 흐름: `app/hooks/use-*.ts`(TanStack Query) → `fetch('/api/…')` → 루트 `api/*.ts`(Vercel Function). Node 전용 코드(`yahoo-finance2`·`googleapis` 등)는 `api/` 에만 둔다.
- 라우트 모듈은 `meta` 와 default component(필요하면 `clientLoader`)만 export 한다.
- 검증: dev 서버·배포의 HTML 은 `"isSpaMode":true` 셸뿐이라 `curl <라우트> | grep <본문 문구>` 는 언제나 0건이다 — 페이지 내용은 브라우저(Playwright)로 검증한다.
- 공유 미리보기(OG): SNS·메신저 크롤러는 JS 를 실행하지 않아 라우트 `meta` 를 못 본다 — 미리보기가 필요한 라우트는 `scripts/social-shells.mjs` 의 `PAGES` 에 추가하고(title·description 은 라우트 `meta()` 와 같은 문구), `vercel.json` rewrites 에 `/<route>` → `/<route>/index.html` 을 catch-all 앞에 둔다(없으면 빌드가 멈춘다). 그 라우트만 `curl` 에 `og:` 태그가 보인다.
- 라우트 컴포넌트는 브라우저에서만 렌더된다(빌드 때 프리렌더되는 것은 `root.tsx` 셸뿐) — 라우트 안에서는 첫 렌더에 `window`·`matchMedia` 를 바로 읽어도 되고, 하이드레이션 불일치를 피하려는 우회(`useEffect` 로 미루기·서버용 폴백 마크업)는 만들지 않는다.

**import 규칙:**
- `react-router` → 모든 것 (hooks, Link, Form, useNavigation 등)
- `react-router-dom` → **금지** (Biome 강제)
- `RouterProvider`, `createBrowserRouter` → 프레임워크 모드에서 불필요 (금지)
- `@react-router/dev` → **허용** (빌드 필수)

**파일명 규칙:**

| 파일명 | URL |
|--------|-----|
| `home.tsx` | `/` |
| `stock.tsx` | `/stock` |
| `_auth.tsx` | 레이아웃 (URL 없음) |
| `_auth.login.tsx` | `/login` |
| `$.tsx` | 404 splat |

## 🔴 Tailwind 4 — CSS-first

```css
/* app/styles/globals.css */
@import "tailwindcss";

@theme {
  --color-brand: oklch(55% 0.2 240);
  --font-sans: "Inter", sans-serif;
}
```

```typescript
// vite.config.ts
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
export default defineConfig({
  plugins: [reactRouter(), tailwindcss()],
  resolve: { tsconfigPaths: true },
})
```

**금지 (grep 강제):** `tailwind.config.js` · `@tailwind` · `bg-gradient-to-*` → `bg-linear-to-*` · `flex-shrink-0` → `shrink-0`

## 🔴 Zod 4

```typescript
// ✅ v4 최상위 함수
const schema = z.object({ email: z.email(), url: z.url(), id: z.uuid() })
const result = schema.safeParse(input)
if (!result.success) {
  const errors = result.error.flatten()  // errors.fieldErrors.email → string[]
}
// ❌ 금지: z.string().email() / z.string().url() / z.string().uuid()
```

context7 문서: `/websites/zod_dev_v4`

## 🟡 TanStack Query 5 (SSR-safe)

```typescript
// app/lib/query-client.ts — SSR에서 요청별 새 QueryClient
import { isServer, QueryClient } from '@tanstack/react-query'

function makeQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })
}
let browserQueryClient: QueryClient | undefined
export function getQueryClient() {
  if (isServer) return makeQueryClient()
  return (browserQueryClient ??= makeQueryClient())
}
```

**금지:** `isLoading` · `cacheTime` (→ `gcTime`) · `keepPreviousData` (→ `placeholderData`) · `onSuccess`/`onError` on `useQuery`

## 🟡 Zustand 5

```typescript
import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

export const useUiStore = create<UiStore>()(
  devtools((set) => ({ isModalOpen: false, open: () => set({ isModalOpen: true }) }))
)
// 다중 셀렉터: useShallow 사용
const { isOpen, open } = useUiStore(useShallow((s) => ({ isOpen: s.isModalOpen, open: s.open })))
// ❌ 금지: useStore(selector, equalityFn) — v4 패턴
```

## 🟡 React 19

```typescript
// ✅ ref prop 직접, forwardRef 금지
function Input({ ref, ...props }: React.ComponentProps<'input'>) { return <input ref={ref} {...props} /> }
// ✅ useActionState (useFormState 금지)
const [state, action, isPending] = useActionState(formAction, null)
// ❌ React.FC 금지 / ❌ forwardRef 금지
```

## TypeScript 6 Strict

**금지 (Biome 강제):** `any` · `!` non-null assertion  
**사용:** `unknown` + type guard · `satisfies` · `interface` > `type` · `noUncheckedIndexedAccess: true`

## 상태 관리 결정

| 데이터 성격 | 사용 | 금지 |
|------------|------|------|
| 라우트·서버 데이터 | TanStack Query 훅(`app/hooks/use-*.ts` → `/api/*`) | 서버 `loader`(SPA 라 실행 안 됨) |
| 서버 상태 캐시 | TanStack Query | Zustand에 저장 |
| 전역 UI | Zustand | Context API |
| 컴포넌트 로컬 | `useState` | 전역 store |
| 폼 | `useActionState` / `action` | controlled 남발 |

## 환경 변수

`.env.local` (Vite: `import.meta.env.*`):
- `VITE_BIRTHDAY` — `/letter` 생일 인증
- 서버 전용(값은 문서에 쓰지 않는다): `SUPABASE_URL`·`SUPABASE_SERVICE_ROLE_KEY`(ahram 공용)·`MS_INGEST_TOKEN`(Morning Signal 적재)·`MS_TODO_PIN`·`MS_TODO_SECRET`(TO-DO 잠금 — `docs/morning-signal/todo-setup.md`)

## 복잡도 예산 (feature spec 명시 시 오버라이드)

- 신규 파일: ≤ 3개
- 신규 pnpm 의존성: 0개
- 컴포넌트 depth: ≤ 3단계

## 자가개선
규약·문서가 없거나 틀려서 물리면 그 자리만 고치지 말고 규약 자체를 고친다(일반성+증거 충족 시, 같은 작업 단위 안에서).
절차·라우팅·기록: `docs/conventions/CHANGELOG.md` 헤더. 작업 보고에 "자가개선: N건/해당 없음"을 명시한다.

/* /fe-rail 문구·데이터 — 정본은 공개 레포 sh5623/fe-rail v1.23.1 의 README.md · README.ko.md(2026-12-15 조회).
 * 선택지 분기(구현만 · 스펙 수정 · 아니요)는 skills/fe-spec · skills/fe-start 의 SKILL.md 동작을 따른다.
 * 방향: .showpiece/fe-rail-intro/DIRECTION.md (C «두 번 누르기»). 버전은 «최근 변경»(CHANGES)에만 쓴다. */

export type Lang = 'ko' | 'en'
export type L10n = Record<Lang, string>
export type Phase = 'spec' | 'build' | 'review' | 'pr'
export type Model = 'opus' | 'sonnet' | 'haiku'
export type TxKind = 'cmd' | 'info' | 'ok' | 'ask' | 'ans'

export const GITHUB_URL = 'https://github.com/sh5623/fe-rail'

export interface Copy {
  nav: { back: string; github: string; langLabel: string }
  hero: {
    kicker: string
    h1a: string
    h1b: string
    lead: string
    ctaInstall: string
    ctaGithub: string
    twice: string
  }
  demo: {
    termTitle: string
    approvals: string
    you: string
    phases: Record<Phase, string>
    tryHint: string
    replay: string
    stopNote: string
    again: string
    draft: string
    prTitle: string
    prMeta: string
    prChecks: string
  }
  crew: { title: string; desc: string; jump: string; docTitle: string; flowsTitle: string }
  guard: { title: string; desc: string; stopTitle: string; passTitle: string; profileTitle: string }
  verify: { title: string; desc: string; points: readonly string[]; cmdTitle: string }
  install: {
    title: string
    desc: string
    alt: string
    prereq: string
    copy: string
    copied: string
    copyFail: string
  }
  changes: { title: string; desc: string }
  faq: { title: string }
  footer: { license: string; basedOn: string }
}

export const COPY: Record<Lang, Copy> = {
  ko: {
    nav: { back: '← Home', github: 'GitHub', langLabel: '언어' },
    hero: {
      kicker: 'Claude Code 플러그인 · MIT',
      h1a: '누르는 건 두 번,',
      h1b: '나머지는 fe-rail이.',
      lead: '프론트엔드 프로젝트 전용 Claude Code 플러그인. 스펙 → 구현 → 리뷰 → PR을 자동으로 이어 갑니다. Next.js App Router · Vite SPA(TanStack Router · React Router 7·8) + TypeScript, Tailwind v3/v4 · shadcn/ui를 지원합니다.',
      ctaInstall: '설치 명령 보기',
      ctaGithub: 'GitHub에서 보기',
      twice:
        '사람이 개입하는 지점은 "구현할까요?"와 "커밋할까요?" 두 번입니다. 나머지는 전부 자동으로 진행됩니다.',
    },
    demo: {
      termTitle: 'claude — your-app',
      approvals: '승인',
      you: '사람',
      phases: { spec: '스펙', build: '구현', review: '리뷰', pr: 'PR' },
      tryHint: '터미널 안의 선택지를 직접 눌러 보세요. 주황색을 따라가면 PR까지 갑니다.',
      replay: '처음부터 다시',
      stopNote: 'fe-rail도 실제로 여기서 멈춥니다. PR까지 보려면 다시 골라 보세요.',
      again: '다시 고르기',
      draft: 'Draft',
      prTitle: 'feat: 상품 검색 자동완성',
      prMeta: 'feat/product-search-autocomplete → main · 커밋 2개',
      prChecks: '빌드 통과 · E2E 통과',
    },
    crew: {
      title: '구간마다 맡는 에이전트',
      desc: '스킬 다섯 개가 구간을 나누고, 에이전트 15개가 저마다 별도 컨텍스트에서 그 안의 일을 맡습니다. fe-start는 스펙 이후를 한 번에 이어 붙이고, fe-doc-sync는 따로 불러 문서를 맞춥니다.',
      jump: '스킬로 바로 가기',
      docTitle: '문서 맞추기',
      flowsTitle: '세 가지 길',
    },
    guard: {
      title: '위험은 차단, 품질은 경고',
      desc: '되돌릴 수 없는 명령과 설정 약화는 멈춰 세우고, 린트 · 타입 · 문서는 경고나 자동 수정으로 끝냅니다.',
      stopTitle: '멈춰 세움',
      passTitle: '알리고 지나감',
      profileTitle: '세기 조절 · FE_RAIL_HOOK_PROFILE',
    },
    verify: {
      title: '회귀 테스트 확인',
      desc: '이번 수정으로 보장하려는 동작을 일부러 깨뜨렸을 때, 그 동작을 지키는 테스트가 실제로 실패하는지 잽니다. 그 «깨뜨리기»를 사람이나 모델이 작업 트리에서 손으로 하지 않게 합니다.',
      points: [
        '격리본에서만 바꿉니다. 현재 작업을 임시 폴더 둘에 복사해, 하나는 그대로 두고 하나는 수정 전 내용(또는 변이)으로 바꿔 같은 테스트를 돌립니다. 작업 트리와 스테이징은 읽기만 합니다.',
        '케이스마다 판정합니다: 검출 · 미검출 · 원인 미확인 · 측정 불가. 확인하지 못한 결과는 검출로 세지 않습니다.',
        '자동 차단은 검증된 조합에서만 켭니다: npm · pnpm + Vitest 4 · 5, npm + Jest 30. 그 밖의 조합에서는 실행기를 직접 부를 수 있고 훅은 알림만 냅니다.',
      ],
      cmdTitle: 'fe-rail verify-test',
    },
    install: {
      title: '설치',
      desc: 'Claude Code 안에서 guardrail 통합 마켓으로 설치합니다. fe-rail · self-improvement · parallel-worktree · e2e-rail을 마켓 하나로 받습니다.',
      alt: 'fe-rail만 필요하면',
      prereq:
        '필요: Claude Code · Node.js 20 이상 · pnpm / npm / yarn / bun · gh CLI(PR 자동 생성 시) · TypeScript strict',
      copy: '복사',
      copied: '복사됨',
      copyFail: '클립보드를 쓸 수 없어 명령을 선택해 두었어요. ⌘C 또는 Ctrl+C로 복사하세요.',
    },
    changes: {
      title: '최근 변경',
      desc: '공개 레포 README의 최신 릴리스입니다. 전체 기록은 GitHub에 있습니다.',
    },
    faq: { title: '자주 묻는 질문' },
    footer: { license: 'fe-rail · MIT 라이선스', basedOn: '기반 레퍼런스' },
  },
  en: {
    nav: { back: '← Home', github: 'GitHub', langLabel: 'Language' },
    hero: {
      kicker: 'Claude Code plugin · MIT',
      h1a: 'You press twice.',
      h1b: 'fe-rail does the rest.',
      lead: 'A frontend-focused Claude Code plugin that carries spec → build → review → PR on its own, for Next.js App Router · Vite SPA (TanStack Router · React Router 7·8) + TypeScript, with Tailwind v3/v4 and shadcn/ui support.',
      ctaInstall: 'See install command',
      ctaGithub: 'View on GitHub',
      twice:
        'You are asked two things, "Implement?" and "Commit?". Everything else runs unattended.',
    },
    demo: {
      termTitle: 'claude — your-app',
      approvals: 'Approvals',
      you: 'You',
      phases: { spec: 'Spec', build: 'Build', review: 'Review', pr: 'PR' },
      tryHint: 'Press the choices inside the terminal. Follow the orange one to reach the PR.',
      replay: 'Start over',
      stopNote: 'fe-rail really stops here. Choose again to see the PR.',
      again: 'Choose again',
      draft: 'Draft',
      prTitle: 'feat: product search autocomplete',
      prMeta: 'feat/product-search-autocomplete → main · 2 commits',
      prChecks: 'build passed · E2E passed',
    },
    crew: {
      title: 'Who takes each leg',
      desc: 'Five skills split the route, and 15 agents each work inside it in a context of their own. fe-start chains everything after the spec, and fe-doc-sync is called on its own to keep docs in step.',
      jump: 'Jump to a skill',
      docTitle: 'Keep docs in step',
      flowsTitle: 'Three ways to run it',
    },
    guard: {
      title: 'Block what is risky, warn about quality',
      desc: 'Irreversible commands and weakened configs are stopped; lint, types and docs end as a warning or an auto-fix.',
      stopTitle: 'Stops the run',
      passTitle: 'Warns and passes',
      profileTitle: 'Intensity · FE_RAIL_HOOK_PROFILE',
    },
    verify: {
      title: 'Regression-test check',
      desc: 'Measures whether the test that guards a behavior actually fails when that behavior is deliberately broken. The "breaking" stays out of human and model hands.',
      points: [
        'Changes happen only in isolated copies. Your current work is copied twice; one copy keeps the current source and the other swaps in the pre-fix content (or a mutation), and the same tests run in both. Your working tree and index are only read.',
        'Verdicts are per test case: detected · undetected · unconfirmed · unmeasurable. Anything that cannot be confirmed is not counted as detected.',
        'Automatic blocking is on only for verified combinations: npm · pnpm + Vitest 4 · 5, npm + Jest 30. Elsewhere you can call the runner yourself and the hook only notifies.',
      ],
      cmdTitle: 'fe-rail verify-test',
    },
    install: {
      title: 'Install',
      desc: 'Install inside Claude Code from the guardrail marketplace, which carries fe-rail, self-improvement, parallel-worktree and e2e-rail together.',
      alt: 'Only need fe-rail?',
      prereq:
        'Needs: Claude Code · Node.js 20+ · pnpm / npm / yarn / bun · gh CLI (for automatic PRs) · TypeScript strict',
      copy: 'Copy',
      copied: 'Copied',
      copyFail: 'The clipboard is unavailable, so the command is selected. Press ⌘C or Ctrl+C.',
    },
    changes: {
      title: 'Recent changes',
      desc: 'The latest releases from the public README. The full history is on GitHub.',
    },
    faq: { title: 'FAQ' },
    footer: { license: 'fe-rail · MIT License', basedOn: 'Built on' },
  },
}

// ── 데모 터미널: README «사용 예시» 그대로 ─────────────────────────────
export interface TxLine {
  kind: TxKind
  text: string
}

export const TRANSCRIPT: Record<Lang, readonly TxLine[]> = {
  ko: [
    { kind: 'cmd', text: '$ claude' },
    { kind: 'cmd', text: '> /fe-rail:fe-spec' },
    { kind: 'info', text: '[fe-spec] 요구사항 분석 중... (fe-analyst, fe-architect)' },
    { kind: 'ok', text: '✔ feature.md 생성 완료: 7개 섹션, 미해결 질문 3건 해소' },
    { kind: 'ask', text: '다음 단계?' },
    { kind: 'ans', text: '> 풀 자동' },
    { kind: 'info', text: '[fe-start] Phase 2: 타입 → 훅 → 컴포넌트 → 테스트 구현 중' },
    { kind: 'ok', text: '✔ 12개 파일 생성, tsc 통과, lint 통과, 테스트 8개 통과' },
    { kind: 'ask', text: '커밋하고 PR을 열까요?' },
    { kind: 'ans', text: '> 예' },
    { kind: 'ok', text: '✔ origin/main 동기화(상류 커밋 2개) · 빌드 통과 · E2E 통과' },
    { kind: 'ok', text: '✔ 커밋 2개 생성' },
    { kind: 'ok', text: '✔ feat/product-search-autocomplete 브랜치로 푸시' },
    { kind: 'ok', text: '✔ 드래프트 PR: https://github.com/you/your-app/pull/42' },
  ],
  en: [
    { kind: 'cmd', text: '$ claude' },
    { kind: 'cmd', text: '> /fe-rail:fe-spec' },
    { kind: 'info', text: '[fe-spec] Analyzing requirements... (fe-analyst, fe-architect)' },
    { kind: 'ok', text: '✔ feature.md generated: 7 sections, 3 open questions resolved' },
    { kind: 'ask', text: 'Next step?' },
    { kind: 'ans', text: '> Full auto' },
    { kind: 'info', text: '[fe-start] Phase 2: implementing types → hooks → components → tests' },
    { kind: 'ok', text: '✔ 12 files created, tsc clean, lint clean, 8 tests passing' },
    { kind: 'ask', text: 'Commit and open a PR?' },
    { kind: 'ans', text: '> Yes' },
    {
      kind: 'ok',
      text: '✔ Synced with origin/main (2 upstream commits) · build passed · E2E passed',
    },
    { kind: 'ok', text: '✔ 2 commits created' },
    { kind: 'ok', text: '✔ Pushed to feat/product-search-autocomplete' },
    { kind: 'ok', text: '✔ Draft PR: https://github.com/you/your-app/pull/42' },
  ],
}

/** 터미널이 멈추는 두 질문 — TRANSCRIPT 의 ask 줄 위치와 선택지(첫 항목이 PR까지 가는 길) */
export interface Choice {
  label: L10n
  hint: L10n
}
export interface Branch {
  /** stop: fe-rail 도 거기서 멈춘다 · reask: 같은 질문을 다시 묻는다 */
  kind: 'stop' | 'reask'
  answer: L10n
  result: L10n
}
export interface Question {
  at: number
  choices: readonly Choice[]
  /** choices 의 1번부터 — 0번(PR까지 가는 길)은 TRANSCRIPT 를 그대로 잇는다 */
  branches: readonly Branch[]
}

export const QUESTIONS: readonly [Question, Question] = [
  {
    at: 4,
    choices: [
      {
        label: { ko: '풀 자동 (추천)', en: 'Full auto (recommended)' },
        hint: { ko: 'fe-start 파이프라인으로 자동 연결', en: 'hand off to fe-start automatically' },
      },
      {
        label: { ko: '구현만', en: 'Build only' },
        hint: { ko: '스펙을 먼저 확인할게요', en: "I'll review the spec first" },
      },
      { label: { ko: '스펙 수정', en: 'Revise spec' }, hint: { ko: '', en: '' } },
    ],
    branches: [
      {
        kind: 'stop',
        answer: { ko: '> 구현만', en: '> Build only' },
        result: {
          ko: '[fe-build] 코드만 작성하고 멈춥니다 (리뷰 · 커밋 · PR 없음)',
          en: '[fe-build] Writes the code and stops (no review, commit or PR)',
        },
      },
      {
        kind: 'reask',
        answer: { ko: '> 스펙 수정', en: '> Revise spec' },
        result: {
          ko: '[fe-spec] 고칠 부분을 feature.md에 반영하고 다시 묻습니다',
          en: '[fe-spec] Applies your edits to feature.md and asks again',
        },
      },
    ],
  },
  {
    at: 8,
    choices: [
      {
        label: { ko: '예', en: 'Yes' },
        hint: {
          ko: 'base 동기화 → 빌드 · E2E 1회 → type별 분리 커밋 → 드래프트 PR',
          en: 'sync with the base, run build + E2E once, commit by type and open a draft PR',
        },
      },
      {
        label: { ko: '아니요', en: 'No' },
        hint: { ko: '변경을 커밋하지 않고 둡니다', en: 'leave changes uncommitted' },
      },
    ],
    branches: [
      {
        kind: 'stop',
        answer: { ko: '> 아니요', en: '> No' },
        result: {
          ko: '변경은 커밋하지 않은 채 그대로 둡니다 (빌드 · E2E도 돌지 않음)',
          en: 'Changes stay uncommitted (build and E2E do not run)',
        },
      },
    ],
  },
]

// ── 스킬 · 에이전트 · 훅 ─────────────────────────────────────────────
export interface Skill {
  name: string
  cmd: string
  phase: Phase | null
  desc: L10n
}

export const SKILLS: readonly Skill[] = [
  {
    name: 'fe-spec',
    cmd: '/fe-rail:fe-spec',
    phase: 'spec',
    desc: {
      ko: '기능 요구사항을 구조화된 스펙 문서로 만듭니다. 다음 단계(풀 자동 · 구현만 · 스펙 수정)를 고르고, 풀 자동이면 fe-start로 바로 이어집니다.',
      en: 'Turns requirements into a structured spec. Pick the next step (full auto · build only · revise spec); full auto hands off to fe-start.',
    },
  },
  {
    name: 'fe-build',
    cmd: '/fe-rail:fe-build',
    phase: 'build',
    desc: {
      ko: '프론트엔드 구현. 기본 순서는 타입 → 로직 분리 → 컴포넌트 → 테스트이고, 레포의 기존 순서나 TDD가 있으면 그것을 따릅니다.',
      en: "Frontend implementation: types → logic → components → tests by default; follows the repo's existing order or TDD.",
    },
  },
  {
    name: 'fe-review',
    cmd: '/fe-rail:fe-review',
    phase: 'review',
    desc: {
      ko: '타입 · 성능 · a11y · 품질 4축 코드 리뷰.',
      en: '4-axis code review: types · performance · a11y · quality.',
    },
  },
  {
    name: 'fe-start',
    cmd: '/fe-rail:fe-start feature.md',
    phase: 'pr',
    desc: {
      ko: '위 셋을 묶어 PR 생성까지 자동화합니다. 구현할지와 커밋할지만 묻습니다.',
      en: 'All-in-one through PR creation. Asks only whether to implement and whether to commit.',
    },
  },
  {
    name: 'fe-doc-sync',
    cmd: '/fe-rail:fe-doc-sync',
    phase: null,
    desc: {
      ko: '설치된 프로젝트를 훑어(라우트 · 의존성 · 구조 · ENV) 그 프로젝트의 CLAUDE.md · README.md 수정안을 냅니다.',
      en: 'Scans the consumer project (routes · deps · structure · ENV) and proposes updates to its CLAUDE.md and README.md.',
    },
  },
]

export interface Agent {
  name: string
  phase: Phase
  model: Model
  desc: L10n
}

export const AGENTS: readonly Agent[] = [
  {
    name: 'fe-analyst',
    phase: 'spec',
    model: 'opus',
    desc: {
      ko: '요구사항 갭 분석 (6갭 / 7섹션)',
      en: 'Requirements gap analysis (6 gaps / 7 sections)',
    },
  },
  {
    name: 'fe-deck-reader',
    phase: 'spec',
    model: 'sonnet',
    desc: {
      ko: 'PPT · 기획서를 정책 · 화면 · 흐름으로 분해',
      en: 'Breaks decks into policies · screens · flows',
    },
  },
  {
    name: 'fe-vision',
    phase: 'spec',
    model: 'sonnet',
    desc: {
      ko: 'Figma · 스크린샷 · PDF 화면 분석과 시각 충실도 판정',
      en: 'Figma · screenshot · PDF analysis and visual fidelity checks',
    },
  },
  {
    name: 'fe-researcher',
    phase: 'spec',
    model: 'sonnet',
    desc: {
      ko: '외부 문서 · 라이브러리 조사 (Context7 우선)',
      en: 'External docs · library research (Context7 first)',
    },
  },
  {
    name: 'fe-architect',
    phase: 'spec',
    model: 'opus',
    desc: {
      ko: 'Next.js(RSC 경계) / Vite SPA 아키텍처 자문',
      en: 'Next.js (RSC boundaries) / Vite SPA architecture',
    },
  },
  {
    name: 'fe-explorer',
    phase: 'build',
    model: 'haiku',
    desc: { ko: '코드베이스 탐색 (3쿼리 이상)', en: 'Codebase exploration (3+ queries)' },
  },
  {
    name: 'fe-test-author',
    phase: 'build',
    model: 'sonnet',
    desc: {
      ko: 'BDD 시나리오 + TDD Red-Green-Refactor · 회귀 모드',
      en: 'BDD scenarios + TDD Red-Green-Refactor · regression mode',
    },
  },
  {
    name: 'fe-build-fixer',
    phase: 'build',
    model: 'sonnet',
    desc: {
      ko: 'tsc · 린터 오류를 최소 diff로 수정',
      en: 'Minimal-diff fixes for tsc and linter errors',
    },
  },
  {
    name: 'fe-reviewer',
    phase: 'review',
    model: 'opus',
    desc: {
      ko: '타입 · 성능 · a11y · 품질 4축 리뷰',
      en: '4-axis review: type · performance · a11y · quality',
    },
  },
  {
    name: 'fe-a11y-auditor',
    phase: 'review',
    model: 'sonnet',
    desc: { ko: 'a11y 8축 감사 (색 대비 포함)', en: '8-axis a11y audit (color contrast included)' },
  },
  {
    name: 'fe-perf-auditor',
    phase: 'review',
    model: 'sonnet',
    desc: {
      ko: 'Next.js / Vite SPA / Tailwind 성능 감사',
      en: 'Next.js / Vite SPA / Tailwind performance audit',
    },
  },
  {
    name: 'fe-test-runner',
    phase: 'review',
    model: 'sonnet',
    desc: { ko: '테스트 실행 + 실패 분류', en: 'Test execution + failure classification' },
  },
  {
    name: 'fe-refactor-advisor',
    phase: 'review',
    model: 'opus',
    desc: {
      ko: '6차원 리팩토링 분석 + Before/After',
      en: '6-dimension refactoring analysis + Before/After',
    },
  },
  {
    name: 'fe-git-operator',
    phase: 'pr',
    model: 'sonnet',
    desc: {
      ko: '커밋 분리 · 미리 스테이징한 인덱스 보존 · push',
      en: 'Commit splitting · keeps your pre-staged index · push',
    },
  },
  {
    name: 'fe-pr-author',
    phase: 'pr',
    model: 'sonnet',
    desc: {
      ko: '검증 결과로 PR 본문 작성 + PR 생성',
      en: 'PR body from verification results + PR creation',
    },
  },
]

export interface Hook {
  name: string
  stops: boolean
  desc: L10n
}

export const HOOKS: readonly Hook[] = [
  {
    name: 'guard',
    stops: true,
    desc: {
      ko: 'git add . · force push · --no-verify · rm -rf / · DROP TABLE · git reset --hard',
      en: 'git add . · force push · --no-verify · rm -rf / · DROP TABLE · git reset --hard',
    },
  },
  {
    name: 'write-guard',
    stops: true,
    desc: {
      ko: '.env* · 인증서 · 시크릿 파일 생성 · 수정',
      en: 'Creating or editing .env*, certificates and secret files',
    },
  },
  {
    name: 'config-protection',
    stops: true,
    desc: {
      ko: 'strict:false · @ts-nocheck 같은 린터 · TS 설정 약화',
      en: 'Weakening lint or TS config (strict:false, @ts-nocheck)',
    },
  },
  {
    name: 'task-guard',
    stops: true,
    desc: {
      ko: '서브에이전트 프롬프트의 인젝션 · 위험 명령 위임',
      en: 'Injection or risky commands in sub-agent prompts',
    },
  },
  {
    name: 'test-verify-stop',
    stops: true,
    desc: {
      ko: '바꾼 코드를 테스트로 실제 대조한 기록이 없으면 종료를 한 번 막음',
      en: 'Stops the turn once when changed code was never checked against a test',
    },
  },
  {
    name: 'read-guard',
    stops: false,
    desc: { ko: '민감 파일 읽기 경고', en: 'Warns on sensitive file reads' },
  },
  {
    name: 'lint-fix',
    stops: false,
    desc: { ko: 'Biome · ESLint · oxlint 자동 수정', en: 'Biome · ESLint · oxlint auto-fix' },
  },
  {
    name: 'nextjs-guard',
    stops: false,
    desc: {
      ko: "App Router의 'use client' 경계 확인 안내",
      en: "'use client' boundary hints in App Router",
    },
  },
  {
    name: 'design-nudge',
    stops: false,
    desc: {
      ko: '무거운 그림자 · 기본 보라 그라디언트 같은 흔한 디자인 신호 경고',
      en: 'Warns on generic design signals (heavy shadows, default purple gradients)',
    },
  },
  {
    name: 'quality-gate',
    stops: false,
    desc: { ko: '바뀐 파일에 린터 + 타입체크', en: 'Linters + type check on changed files' },
  },
  {
    name: 'doc-sync-check',
    stops: false,
    desc: {
      ko: '코드 · 설정이 바뀌면 fe-doc-sync 안내',
      en: 'Suggests fe-doc-sync when code or config changed',
    },
  },
  {
    name: 'session-init',
    stops: false,
    desc: { ko: '새 버전 안내 (하루 1회)', en: 'New version notice (once a day)' },
  },
]

export const PROFILES: readonly { name: string; desc: L10n }[] = [
  {
    name: 'minimal',
    desc: {
      ko: '차단기 넷(guard · write-guard · task-guard · config-protection)만 남기고 품질 경고 · 자동 정리 · 문서 안내를 끕니다.',
      en: 'Only the four blockers (guard · write-guard · task-guard · config-protection); quality warnings, auto-cleanup and doc-sync prompts are off.',
    },
  },
  {
    name: 'standard',
    desc: {
      ko: '기본값. 차단기에 품질 경고 · 자동 정리 · 문서 안내를 더합니다.',
      en: 'Default. The blockers plus every quality warning, auto-cleanup and doc-sync prompt.',
    },
  },
  {
    name: 'strict',
    desc: {
      ko: 'standard보다 한 단계 위. 지금은 같은 동작이고, 더 엄격한 동작을 위해 비워 둔 자리입니다.',
      en: 'One tier above standard. Same behavior today, reserved for stricter rules later.',
    },
  },
]

export const FLOWS: readonly { name: L10n; steps: L10n; note: L10n }[] = [
  {
    name: { ko: '원스톱', en: 'All-in-one' },
    steps: {
      ko: 'feature.md 작성 → /fe-rail:fe-start feature.md → «구현할까요?» → «커밋할까요?» → base 동기화 + 빌드 · E2E 1회 → 커밋 · 푸시 → PR',
      en: 'Write feature.md → /fe-rail:fe-start feature.md → "Implement?" → "Commit?" → base sync + build · E2E once → commit · push → PR',
    },
    note: {
      ko: '빌드 · E2E는 «커밋할까요?» 승인 뒤, 커밋 직전에 한 번 돕니다.',
      en: 'Build and E2E run once, after you approve "Commit?" and right before the commit.',
    },
  },
  {
    name: { ko: 'fe-spec에서 이어 가기', en: 'Hand off from fe-spec' },
    steps: {
      ko: '/fe-rail:fe-spec → «풀 자동» → fe-start 자동 진행 → «커밋할까요?» → PR',
      en: '/fe-rail:fe-spec → "Full auto" → fe-start runs → "Commit?" → PR',
    },
    note: {
      ko: '«풀 자동» 선택이 첫 번째 승인이 되어 fe-start는 «커밋할까요?»만 묻습니다.',
      en: 'Choosing "Full auto" counts as the first approval, so fe-start only asks "Commit?".',
    },
  },
  {
    name: { ko: '단계별 직접', en: 'Step by step' },
    steps: {
      ko: '/fe-rail:fe-spec → /fe-rail:fe-build → /fe-rail:fe-review → git commit && gh pr create',
      en: '/fe-rail:fe-spec → /fe-rail:fe-build → /fe-rail:fe-review → git commit && gh pr create',
    },
    note: {
      ko: '스킬을 하나씩 불러 단계마다 직접 확인합니다.',
      en: 'Call each skill yourself and check every step.',
    },
  },
]

export const VERIFY_CMDS: Record<Lang, readonly { cmd: string; note: string }[]> = {
  ko: [
    {
      cmd: 'fe-rail verify-test base -- src/price.test.ts',
      note: '수정 전 코드와 대조 (기준 = 턴 시작 HEAD)',
    },
    {
      cmd: 'fe-rail verify-test mutate --file src/submit.ts --find "if (pending) return" --replace "" --test "제출 > 처리 중 다시 눌러도 요청은 한 번" --intent "중복 제출 가드 제거" -- src/submit.test.tsx',
      note: '지정한 줄을 깨뜨려 보기 (새 기능 · 섞인 수정)',
    },
    {
      cmd: 'fe-rail verify-test status -- src/price.test.ts',
      note: '바뀐 테스트를 덮는 기록이 있는가',
    },
    {
      cmd: 'fe-rail verify-test report',
      note: '파일마다 «깨뜨린 동작 → 케이스 → 관측값 → 판정» 또는 «미실행»',
    },
  ],
  en: [
    {
      cmd: 'fe-rail verify-test base -- src/price.test.ts',
      note: 'pre-fix contrast (base = turn-start HEAD)',
    },
    {
      cmd: 'fe-rail verify-test mutate --file src/submit.ts --find "if (pending) return" --replace "" --test "submit > sends one request while pending" --intent "remove double-submit guard" -- src/submit.test.tsx',
      note: 'targeted mutation (new features, mixed changes)',
    },
    {
      cmd: 'fe-rail verify-test status -- src/price.test.ts',
      note: 'is there a record covering the changed tests?',
    },
    {
      cmd: 'fe-rail verify-test report',
      note: 'per changed file: "broken behavior → case → observed → verdict" or "not run"',
    },
  ],
}

export const INSTALL = {
  main: [
    '/plugin marketplace add sh5623/guardrail',
    '/plugin install fe-rail@guardrail',
    '/reload-plugins',
  ],
  alt: ['/plugin marketplace add sh5623/fe-rail', '/plugin install fe-rail@fe-rail-market'],
} as const

export const CHANGES: readonly { version: string; desc: L10n }[] = [
  {
    version: 'v1.23.1',
    desc: {
      ko: '`bin/` 폴더를 일부러 두고, 그 때문에 나는 `claude plugin validate --strict` 경고 하나만 eval이 받아들이게 했습니다. 다른 경고 · 오류나 모르는 출력 줄은 여전히 실패입니다. fe-rail은 Claude Code 전용이라 claude.ai에는 내놓지 않습니다.',
      en: 'Keeps `bin/` on purpose and lets the eval accept only the one `claude plugin validate --strict` warning it causes; any other warning, error or unrecognised line still fails. fe-rail targets Claude Code only, so it is not offered on claude.ai.',
    },
  },
  {
    version: 'v1.23.0',
    desc: {
      ko: '훅이 린터 설정을 Git 루트까지 위로 찾습니다. 루트에만 `biome.json` · `eslint.config.js`를 둔 모노레포에서도 린터가 돕니다. 설정 파일이나 의존성이 있으면 oxlint도 ESLint 자리에서 돕니다.',
      en: 'Hooks now look for linter configs up to the Git root, so monorepos that keep `biome.json` or `eslint.config.js` only at the root get linted. oxlint runs in ESLint’s slot when a config file or dependency is present.',
    },
  },
  {
    version: 'v1.22.x',
    desc: {
      ko: 'v1.22.0: 제품 코드만 고친 턴도 파일마다 테스트와 실제로 대조했는지 보고, 기록이 없으면 종료를 한 번 막습니다. v1.22.1: fe-vision이 Figma MCP를 어떤 방식으로 붙였든 도구를 찾습니다.',
      en: 'v1.22.0: turns that touched only product code are checked per file for a real test contrast, and the first stop is blocked once without one. v1.22.1: fe-vision finds the Figma tools however the Figma MCP is attached.',
    },
  },
]

export const FAQ: Record<Lang, readonly { q: string; a: string }[]> = {
  ko: [
    {
      q: 'fe-rail은 어떤 프로젝트에 쓰나요?',
      a: 'Next.js App Router 또는 Vite SPA(TanStack Router · React Router 7·8) + TypeScript 프로젝트입니다. Tailwind v3/v4와 shadcn/ui를 지원하고, 모노레포에서는 훅이 파일에서 가장 가까운 package.json부터 Git 루트까지 올라가며 설정과 도구를 찾습니다.',
    },
    {
      q: '기존 프로젝트에 설치해도 되나요?',
      a: '네, 신규 · 기존 프로젝트 모두 됩니다. 플러그인은 프로젝트 파일을 고치지 않고 Claude Code 환경에 스킬 · 에이전트 · 훅을 더하는 방식으로 동작합니다.',
    },
    {
      q: 'feature.md를 직접 써야 하나요?',
      a: '아니요. /fe-rail:fe-spec이 요구사항을 받아 feature.md를 만들고, «풀 자동»을 고르면 fe-start로 바로 이어집니다. 직접 써서 /fe-rail:fe-start feature.md로 시작해도 됩니다.',
    },
    {
      q: '훅이 작업을 방해하지 않나요?',
      a: '정책은 «위험은 차단, 품질은 경고»입니다. git add . · force push · --no-verify 같은 되돌릴 수 없는 명령과 설정 약화만 막고, 린트 · 타입 · 문서는 경고나 자동 수정으로 끝납니다. FE_RAIL_HOOK_PROFILE=minimal이면 차단기 넷만 남습니다.',
    },
    {
      q: '테스트는 어떻게 다루나요?',
      a: '테스트는 프로젝트의 test 스크립트로 돌립니다. 바꾼 동작을 격리본에서 일부러 깨뜨려 테스트가 정말 실패하는지 재는 회귀 테스트 확인(fe-rail verify-test)은 npm · pnpm + Vitest 4 · 5, npm + Jest 30 조합에서 자동으로 켜집니다.',
    },
  ],
  en: [
    {
      q: 'What projects is fe-rail for?',
      a: 'Next.js App Router or Vite SPA (TanStack Router · React Router 7·8) projects with TypeScript, with Tailwind v3/v4 and shadcn/ui support. In a monorepo, hooks look for configs and tools from the nearest package.json up to the Git root.',
    },
    {
      q: 'Can I install it in an existing project?',
      a: 'Yes, new and existing projects both work. The plugin does not modify project files; it adds skills, agents and hooks to the Claude Code environment.',
    },
    {
      q: 'Do I need to write feature.md myself?',
      a: 'No. /fe-rail:fe-spec takes your requirements and writes feature.md, and choosing "Full auto" hands off straight to fe-start. You can also write it yourself and start with /fe-rail:fe-start feature.md.',
    },
    {
      q: 'Will the hooks get in my way?',
      a: 'The policy is "block what is risky, warn about quality". Only irreversible commands such as git add . · force push · --no-verify and weakened configs are blocked; lint, types and docs end as warnings or auto-fixes. FE_RAIL_HOOK_PROFILE=minimal keeps only the four blockers.',
    },
    {
      q: 'How are tests handled?',
      a: "Tests run through your project's test script. The regression-test check (fe-rail verify-test) breaks the changed behavior in an isolated copy to see whether the test really fails, and turns on automatically for npm · pnpm + Vitest 4 · 5 and npm + Jest 30.",
    },
  ],
}

export const REFERENCES: readonly { name: string; href: string }[] = [
  { name: 'addyosmani/agent-skills', href: 'https://github.com/addyosmani/agent-skills' },
  {
    name: 'Chachamaru127/claude-code-harness',
    href: 'https://github.com/Chachamaru127/claude-code-harness',
  },
  { name: 'garrytan/gstack', href: 'https://github.com/garrytan/gstack' },
]

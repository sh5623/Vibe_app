import type { CSSProperties } from 'react'
import Stack from './Stack'

/* About 네 문단 — 문구는 여기서만 고친다. 쓰는 곳: 1 히어로 리드 · 2·3 About 프레임 · 4 Selected Work 소개 */
/** 1. 히어로 리드 */
export const ABOUT_INTRO = (
  <>
    AI를 단순한 개발 도구로 쓰지 않고, <strong>개발 워크플로 자체를 AI 중심으로 다시 짠</strong>{' '}
    프론트엔드 개발자입니다. 스펙 작성부터 구현, 디자인 시스템, 코드 리뷰까지 AI 에이전트와 함께
    진행하고, 설계와 규약, 검증 기준은 제가 정합니다. 커리어는 금융·공공 SI에서 시작해 대규모 B2C
    서비스와 백오피스, 디자인 시스템 구축을 거쳤습니다.
  </>
)

/** 2. About 프레임 첫 문단 */
export const ABOUT_NOW = (
  <>
    현재 <strong>서브원</strong>(2026.06~) 프로덕트개발팀 선임으로, 레거시(Thymeleaf) HTML 357장을
    90개 화면 그룹·67개 라우트·20개 모달의 React 화면과 디자인 시스템으로 재구성했습니다. 2명이 약
    3개월 만에 구현해 2026.11.05 오픈했습니다. 실무에서 겪는 문제를 AI로 풀어내고 있습니다.
  </>
)

/** 3. About 프레임 둘째 문단 */
export const ABOUT_BEFORE = (
  <>
    이전에는 <strong>여기어때컴퍼니</strong>(2022.03~2026.06)에서 항공·패키지 모바일 웹뷰, 해외 숙소
    공급사 관리 시스템, 광고센터 구축과 디자인 시스템 적용을 맡았고, <strong>인우기술</strong>
    (2019.02~2022.03)에서 금융·공공·제조 고객사의 상담 시스템을 구축했습니다. React · Next.js ·
    TypeScript를 주력으로 Vue.js까지 다룹니다.
  </>
)

/** 4. Selected Work 소개 */
export const ABOUT_TOOLS = (
  <>
    AI를 쓰며 부딪힌 한계마다 해결책을 직접 만들어 오픈소스로 공개했습니다. <strong>fe-rail</strong>
    은 스펙 → 구현 → 리뷰 → PR을 역할별 서브에이전트가 나눠 맡고 구현 전에 사람의 승인을 받는 Claude
    Code 플러그인, <strong>self-improvement</strong>는 재발 지점과 증거가 확인된 규약 공백만
    규약으로 고치는 자가개선 루프, <strong>e2e-rail</strong>은 변경이 닿는 부분만 검증하는 에이전틱
    E2E 플러그인, <strong>showpiece</strong>는 웹 화면을 요청에서 검수된 코드까지 끌고 가는 디자인
    스킬, <strong>railhead</strong>는 에이전트가 환각 없이 일관된 코드를 쓰도록 설계한 React SPA
    템플릿입니다.
  </>
)

const STATS = [
  { num: '7+', label: 'Years Exp', fill: 'lime' },
  { num: '10+', label: 'Projects', fill: 'sky' },
  { num: 'FE', label: 'Role', fill: 'peach' },
  { num: '3', label: 'Companies', fill: 'violet' },
] as const

export default function About() {
  return (
    <section
      id="about"
      className="dv-frame dv-about"
      data-sel="frame · about"
      aria-labelledby="dv-about-title"
    >
      <span className="dv-flabel">about</span>
      <div className="dv-about-txt" data-nav="about">
        <h2 id="dv-about-title" className="dv-h2">
          About
        </h2>
        <p>{ABOUT_NOW}</p>
        <p>{ABOUT_BEFORE}</p>
        <h3 className="dv-h4">Properties</h3>
        <dl className="dv-props">
          {STATS.map(({ num, label, fill }) => (
            <div
              key={label}
              className="dv-prop"
              style={{ '--dv-f': `var(--dv-${fill})` } as CSSProperties}
            >
              <dt>{label}</dt>
              <dd>{num}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Stack />
    </section>
  )
}

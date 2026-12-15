import type { MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router'

/** 로고·보기 전환 줄(하늘 띠 맨 위)과 휴대폰 하단 탭 바 — 2026-12-15 개편(.showpiece/morning-signal-web). */

export type MsView = 'news' | 'todo'

const ICONS = {
  news: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h13v14H6a2 2 0 0 1-2-2z" />
      <path d="M17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5" />
    </svg>
  ),
  todo: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  ),
} as const

const VIEWS = [
  { key: 'news', label: 'NEWS', to: '/morning-signal' },
  { key: 'todo', label: 'TO-DO', to: '/morning-signal/todo' },
] as const

/** 「동작 줄이기」를 켰는지 — 보기 전환·스크롤을 바로 옮긴다 */
export const reduceMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** 로고 — 세 테마 색 블록(AI · World · GitHub). 첫 화면의 블록 띠와 같은 모양이다 */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="15" width="7.6" height="14" rx="3.2" fill="var(--ai)" />
      <rect x="12.2" y="6" width="7.6" height="23" rx="3.2" fill="var(--world)" />
      <rect x="21.4" y="11" width="7.6" height="18" rx="3.2" fill="var(--gh)" />
    </svg>
  )
}

/** 남은 일 수 — TO-DO 목록을 받은 뒤에만(0 이하·모름이면 숨김) */
function Badge({ n }: { n: number | null }) {
  return n && n > 0 ? <em className="bdg">{n > 99 ? '99+' : n}</em> : null
}

interface TopBarProps {
  view: MsView
  todoCount: number | null
  /** 화면에 다른 큰 제목이 없을 때(PIN·빈 화면) 이름이 h1 이 된다 */
  heading?: boolean
  /** 오른쪽 — 날짜 앞뒤 버튼 */
  children?: ReactNode
}

/** 하늘 띠 맨 윗줄. 휴대폰에서는 보기 전환이 숨고 하단 탭 바가 대신한다. */
export function TopBar({ view, todoCount, heading, children }: TopBarProps) {
  const reduce = reduceMotion()
  const Name = heading ? 'h1' : 'span'
  return (
    <div className="top">
      <Name className="brand">
        <Logo />
        Morning Signal
      </Name>
      <nav className="views" aria-label="보기 전환">
        {VIEWS.map((v) => (
          <Link
            key={v.key}
            to={v.to}
            viewTransition={!reduce}
            aria-current={view === v.key ? 'page' : undefined}
          >
            {v.label}
            {v.key === 'todo' && <Badge n={todoCount} />}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  )
}

interface MobileTabBarProps {
  view: MsView
  todoCount: number | null
}

/** 760px 이하에서만 보인다(CSS). 이미 보고 있는 탭을 누르면 맨 위로 올라간다. */
export function MobileTabBar({ view, todoCount }: MobileTabBarProps) {
  const reduce = reduceMotion()
  const toTop = (e: MouseEvent) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }
  return (
    <nav className="tabbar" aria-label="보기 전환">
      {VIEWS.map((v) => (
        <Link
          key={v.key}
          to={v.to}
          viewTransition={!reduce}
          aria-current={view === v.key ? 'page' : undefined}
          onClick={view === v.key ? toTop : undefined}
        >
          {ICONS[v.key]}
          <span>{v.label}</span>
          {v.key === 'todo' && <Badge n={todoCount} />}
        </Link>
      ))}
    </nav>
  )
}

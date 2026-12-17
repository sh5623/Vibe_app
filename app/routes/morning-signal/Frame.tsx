import type { ReactNode } from 'react'
import LatticeLoader from '@/components/react-bits/LatticeLoader'
import { useMsLayout } from '../morning-signal-layout'
import { TopBar } from './Nav'

interface FrameProps {
  /** 머리줄 오른쪽 — 날짜 이동(NEWS). TO-DO · PIN 은 비운다 */
  date?: ReactNode
  children: ReactNode
}

/** 두 보기가 같이 쓰는 틀 — 머리줄(로고 · 보기 전환 · 날짜) 아래에 그 보기의 요약 판과 두 단이 온다. */
export default function Frame({ date, children }: FrameProps) {
  const { view, todoCount } = useMsLayout()
  return (
    <>
      <TopBar view={view} todoCount={todoCount}>
        {date}
      </TopBar>
      <main className="ms-in ms-main">{children}</main>
    </>
  )
}

/** 빈 날 · 오류 — 흰 판 하나에 두 줄 */
export function StateCard({ title, text }: { title: string; text: string }) {
  return (
    <section className="state">
      <h1>{title}</h1>
      <p className="state-t">{text}</p>
    </section>
  )
}

/** 불러오는 중 — 격자 로더(react-bits LatticeLoader). 라벨은 낭독용 */
export function Wait({ label }: { label: string }) {
  return (
    <div className="wait">
      <LatticeLoader
        idleOpacity={0.35}
        label={label}
        grid={4}
        pattern="sweep"
        shape="square"
        cellSize={12}
        gap={5}
        fontSize={15}
        showTimer={false}
      />
    </div>
  )
}

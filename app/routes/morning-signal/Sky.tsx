import { type ReactNode, useLayoutEffect } from 'react'
import LatticeLoader from '@/components/react-bits/LatticeLoader'
import { useMsLayout } from '../morning-signal-layout'
import { DEFAULT_SKY } from './model'
import { TopBar } from './Nav'

interface SkyProps {
  /** 그날 구성으로 만든 하늘색 — 하단 탭의 고른 칸도 같은 색이 된다 */
  sky?: string
  /** 본문이 없을 때(빈 날·오류·불러오는 중) 화면 전체를 하늘로 채운다 */
  full?: boolean
  /** 맨 윗줄 오른쪽(날짜 앞뒤 버튼) */
  step?: ReactNode
  children?: ReactNode
}

/** 하늘 띠 — 두 보기가 같이 쓰는 첫 화면. 로고·보기 전환 줄 아래에 그 보기의 요약이 온다. */
export default function Sky({ sky = DEFAULT_SKY, full, step, children }: SkyProps) {
  const { view, todoCount, setSky } = useMsLayout()
  useLayoutEffect(() => setSky(sky), [sky, setSky])
  return (
    <header className={full ? 'sky full' : 'sky'}>
      <div className="ms-in">
        <TopBar view={view} todoCount={todoCount}>
          {step}
        </TopBar>
        {children}
      </div>
    </header>
  )
}

/** 하늘 가운데 두 줄 — 빈 날·오류 */
export function SkyMessage({ title, text }: { title: string; text: string }) {
  return (
    <div className="blank">
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  )
}

/** 불러오는 중 — 세 테마 색이 번갈아 켜지는 격자(react-bits LatticeLoader) */
export function SkyWait({ label }: { label: string }) {
  return (
    <div className="wait">
      <LatticeLoader
        idleOpacity={0.45}
        label={label}
        grid={4}
        pattern="sweep"
        shape="square"
        cellSize={14}
        gap={5}
        fontSize={24}
        showTimer={false}
      />
    </div>
  )
}

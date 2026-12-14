import { useLayoutEffect, useRef } from 'react'
import type { LinksFunction } from 'react-router'
import type { Route } from './+types/dev'
import About from './dev/About'
import Contact from './dev/Contact'
import Hero from './dev/Hero'
import { startLiveEdit } from './dev/live-edit'
import Navigation from './dev/Navigation'
import Work from './dev/Work'
import './dev/dev.css'

/* /dev — 개발자 포트폴리오. 방향: .showpiece/dev-portfolio/DIRECTION.md («Live edit · soft»).
 * 크림 캔버스 위 종이 프레임들 + 이름표 달린 Claude·Codex 커서가 페이지를 직접 고치는 미리 짠 장면(dev/live-edit.ts).
 * 서체는 dev.css 의 --dv-font-sans(Wanted Sans)·--dv-font-mono(JetBrains Mono) 이고 아래 links 로 불러온다. */

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css',
  },
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap',
  },
]

export function meta(_: Route.MetaArgs) {
  return [{ title: '이승호 Portfolio | Vibe' }]
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M2 2 L17 9 L10 10.5 L7.5 17 Z" />
    </svg>
  )
}

function SelectionBox({ who }: { who: 'claude' | 'codex' | 'you' }) {
  return (
    <div className={`dv-box dv-box--${who}`} data-le={`box-${who}`} hidden>
      <i />
      <i />
      <i />
      <i />
      <span className="dv-box-name" data-le="box-name" />
      <span className="dv-box-size" data-le="box-size" />
    </div>
  )
}

/** 커서·선택 박스 — 화면 읽기에서는 숨기고(aria-hidden), 포인터를 막지 않는다 */
function AgentLayer() {
  return (
    <>
      <div className="dv-cur dv-cur--you" data-le="cursor-you" hidden aria-hidden="true">
        <Arrow />
        <span className="dv-tag">You</span>
      </div>
      <div className="dv-layer" data-le="layer" aria-hidden="true">
        <div className="dv-cur dv-cur--claude" data-le="cursor-claude">
          <Arrow />
          <span className="dv-tag">Claude</span>
        </div>
        <div className="dv-cur dv-cur--codex" data-le="cursor-codex">
          <Arrow />
          <span className="dv-tag">Codex</span>
        </div>
        <SelectionBox who="claude" />
        <SelectionBox who="codex" />
        <SelectionBox who="you" />
      </div>
    </>
  )
}

export default function DevPortfolio() {
  const rootRef = useRef<HTMLDivElement>(null)

  // 첫 페인트 전에 카드를 흩어 둬야 정리 장면이 깜박이지 않는다
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    return startLiveEdit(root)
  }, [])

  return (
    <div ref={rootRef} className="dv motion-scope">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Work />
        <Contact />
      </main>
      <AgentLayer />
    </div>
  )
}

import { type CSSProperties, createContext, type ReactNode, useContext, useState } from 'react'
import { useMsThemeAttr } from './Header'
import './morning-signal.css'
import ToTop from './ToTop'

type CssVars = CSSProperties & Record<`--${string}`, string>

/**
 * `.ms` 루트 요소 — 시트·토스트를 여기로 포털하면 본문 쌓임 맥락 밖에서 그려져 하단 탭 바까지 덮는다.
 * 선택자는 `.ms` 아래 그대로 맞는다.
 */
const MsRootContext = createContext<HTMLElement | null>(null)
export const useMsRoot = () => useContext(MsRootContext)

// 글꼴 — React 19 가 <head> 로 끌어올린다. Do Hyeon(큰 글자)·Pretendard(본문)가 개편 글꼴이고,
// Gothic A1·JetBrains Mono 는 모습을 그대로 두기로 한 PIN 화면만 쓴다(todo.css 「PIN 잠금」).
const FONT_URLS = [
  'https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Gothic+A1:wght@400;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap',
  'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
]

interface ShellProps {
  children: ReactNode
  /** 그날 하늘색(linear-gradient) — 하늘 띠와 하단 탭의 고른 칸이 같이 쓴다 */
  sky: string
  /** 휴대폰 하단 탭 바 — 보기를 바꿔도 그대로 있다 */
  nav: ReactNode
}

/** 뉴스·TO-DO 공통 껍데기 — 글꼴, 밝은 화면 속성, 하늘색, 하단 탭 바, 맨 위로 버튼 */
export default function Shell({ children, sky, nav }: ShellProps) {
  useMsThemeAttr()
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const style: CssVars = { '--sky': sky }
  return (
    <div className="ms" ref={setRoot} style={style}>
      {FONT_URLS.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      <MsRootContext.Provider value={root}>
        <div className="ms-view">{children}</div>
        {nav}
        <ToTop />
      </MsRootContext.Provider>
    </div>
  )
}

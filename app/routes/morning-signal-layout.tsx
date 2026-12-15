import { useMemo, useState } from 'react'
import { Outlet, useLocation, useOutletContext } from 'react-router'
import { DEFAULT_SKY } from './morning-signal/model'
import { MobileTabBar, type MsView } from './morning-signal/Nav'
import Shell from './morning-signal/Shell'
import './morning-signal/todo/todo.css'

/**
 * News·TO-DO 공통 레이아웃 — 껍데기(글꼴·밝은 화면 속성·하단 탭 바)를 한 번만 마운트한다.
 * 하늘 띠(로고·보기 전환·그날 요약)는 보기마다 그리고, 하늘색과 TO-DO 배지 수만 여기로 올려
 * 하단 탭 바와 나눠 쓴다.
 */
export interface MsLayoutContext {
  view: MsView
  /** 남은 일 수 — 목록을 받기 전이거나 잠겨 있으면 null */
  todoCount: number | null
  setTodoCount: (n: number | null) => void
  setSky: (sky: string) => void
}

export const useMsLayout = () => useOutletContext<MsLayoutContext>()

export default function MorningSignalLayout() {
  const { pathname } = useLocation()
  const view: MsView = pathname.replace(/\/$/, '').endsWith('/todo') ? 'todo' : 'news'
  const [sky, setSky] = useState(DEFAULT_SKY)
  const [todoCount, setTodoCount] = useState<number | null>(null)
  const ctx = useMemo<MsLayoutContext>(
    () => ({ view, todoCount, setTodoCount, setSky }),
    [view, todoCount]
  )
  return (
    <Shell sky={sky} nav={<MobileTabBar view={view} todoCount={todoCount} />}>
      <Outlet context={ctx} />
    </Shell>
  )
}

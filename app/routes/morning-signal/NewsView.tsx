import { type ReactNode, useLayoutEffect, useState } from 'react'
import type { DaySummary, Feeds, GhItem, Theme } from '../../../api/morning-signal'
import type { AlertItem, Story } from './model'
import { reduceMotion } from './Nav'
import NewsList from './NewsList'
import NewsRail from './NewsRail'
import NewsSum from './NewsSum'

const FLASH_MS = 1200

/** 표에서 소식 하나를 펼치고 화면 가운데로 옮긴다 — 다른 줄은 접고, 어디로 왔는지 잠깐 테두리를 두른다 */
function reveal(k: number) {
  const li = document.querySelector<HTMLElement>(`.ms [data-story="${k}"]`)
  const details = li?.querySelector('details')
  if (!li || !details) return
  for (const d of document.querySelectorAll<HTMLDetailsElement>('.ms .lines details[open]'))
    if (d !== details) d.open = false
  details.open = true
  details.querySelector('summary')?.focus({ preventScroll: true })
  li.scrollIntoView({ block: 'center', behavior: reduceMotion() ? 'auto' : 'smooth' })
  li.classList.remove('flash')
  void li.offsetWidth
  li.classList.add('flash')
  setTimeout(() => li.classList.remove('flash'), FLASH_MS)
}

interface NewsViewProps {
  day: DaySummary
  feeds: Feeds
  stories: Story[]
  alerts: AlertItem[]
  renderAdd: (g: GhItem) => ReactNode
}

/**
 * NEWS 본문 — 요약 판(지표 칸 = 탭) 아래에 넓은 목록 판 · 좁은 곁단.
 * 휴대폰은 요약 → 목록 → 곁단 한 단. 탭은 날짜를 옮겨도 그대로 둔다.
 */
export default function NewsView({ day, feeds, stories, alerts, renderAdd }: NewsViewProps) {
  const [tab, setTab] = useState<Theme>('ai')
  /** 마지막으로 연 소식 — n 은 같은 소식을 다시 눌러도 다시 열리게 */
  const [focus, setFocus] = useState<{ k: number; n: number } | null>(null)
  const [seen, setSeen] = useState(day.date)
  // 날짜가 바뀌면 고른 눈금 표시를 지운다(렌더 중 상태 맞추기 — 커밋 전에 다시 렌더된다)
  if (seen !== day.date) {
    setSeen(day.date)
    setFocus(null)
  }

  // 탭을 바꾼 렌더가 커밋된 뒤에 펼친다(숨어 있던 판은 그 전에 자리가 없다)
  useLayoutEffect(() => {
    if (focus) reveal(focus.k)
  }, [focus])

  const open = (k: number) => {
    const s = stories.find((x) => x.k === k)
    if (!s) return
    setTab(s.theme)
    setFocus((f) => ({ k, n: (f?.n ?? 0) + 1 }))
  }
  const pick = (t: Theme) => {
    setTab(t)
    setFocus(null)
  }

  return (
    <>
      <NewsSum
        day={day}
        feeds={feeds}
        stories={stories}
        alerts={alerts}
        tab={tab}
        onTab={pick}
        onOpen={open}
        cur={focus?.k ?? null}
      />
      <div className="main news">
        <NewsList feeds={feeds} stories={stories} tab={tab} onOpen={open} renderAdd={renderAdd} />
        <NewsRail feeds={feeds} renderAdd={renderAdd} />
      </div>
    </>
  )
}

import { type ReactNode, useLayoutEffect, useRef } from 'react'
import type { Feeds, GhItem, Theme } from '../../../api/morning-signal'
import type { Story } from './model'
import { reduceMotion } from './Nav'
import ThemePanel, { FePicks } from './ThemePanel'

const FLASH_MS = 1200
/** CSS 의 두 칸 경계와 같은 값 */
const TWO_COLS = '(min-width: 981px)'
/** 두 칸 높이 차가 이보다 크면 배치를 바꾼다 — 소식 세 줄쯤 */
const WIDE_GAP = 240

const behavior = (): ScrollBehavior => (reduceMotion() ? 'auto' : 'smooth')

/** 소식 하나를 펼치고 화면 가운데로 옮긴다 — 다른 줄은 접고, 어디로 왔는지 잠깐 테두리를 두른다 */
export function openStory(k: number) {
  const li = document.querySelector<HTMLElement>(`.ms [data-story="${k}"]`)
  const details = li?.querySelector('details')
  if (!li || !details) return
  for (const d of document.querySelectorAll<HTMLDetailsElement>('.ms .lines details[open]'))
    if (d !== details) d.open = false
  details.open = true
  details.querySelector('summary')?.focus({ preventScroll: true })
  li.scrollIntoView({ block: 'center', behavior: behavior() })
  li.classList.add('flash')
  setTimeout(() => li.classList.remove('flash'), FLASH_MS)
}

export function jumpToPanel(theme: Theme) {
  document
    .querySelector(`.ms [data-panel="${theme}"]`)
    ?.scrollIntoView({ block: 'start', behavior: behavior() })
}

/** 판 안 마지막 내용의 아래 끝 — 판 자체는 옆 칸에 맞춰 늘어날 수 있다 */
const endOf = (panel: Element) => panel.lastElementChild?.getBoundingClientRect().bottom ?? 0

/** 두 판의 아래 끝이 가장 가까워지는 너비 비율을 찾아 넣는다. 남은 차이(앞 − 뒤)를 돌려준다 */
function fit(main: HTMLElement, a: Element, b: Element): number {
  const set = (ratio: number) => main.style.setProperty('--cols', `${ratio.toFixed(2)}fr 1.25fr`)
  let best = { ratio: 0.7, diff: Number.POSITIVE_INFINITY }
  for (let i = 0; i <= 40; i++) {
    const ratio = 0.7 + i * 0.02
    set(ratio)
    const diff = endOf(a) - endOf(b)
    if (Math.abs(diff) < Math.abs(best.diff) - 0.5) best = { ratio, diff }
  }
  set(best.ratio)
  return best.diff
}

/**
 * 소식 수가 날마다 달라 고정 비율이면 한쪽이 길게 빈다 — 비율을 재서 두 칸 아래 끝을 맞춘다.
 * 그래도 왼쪽(AI + World)이 많이 길면 둘을 나란히 놓고 GitHub 는 아래에 넓게 편다(CSS [data-wide]).
 * 펼칠 때마다 다시 맞추면 읽던 자리가 움직이므로 날짜·창 너비·글꼴이 바뀔 때만 잰다.
 */
function balance(main: HTMLElement) {
  main.style.removeProperty('--cols')
  delete main.dataset.wide
  if (!matchMedia(TWO_COLS).matches) return
  const [left, right] = main.children
  const [first, second] = left?.children ?? []
  const other = right?.lastElementChild
  if (!first || !second || !other) return
  if (fit(main, second, other) > WIDE_GAP) {
    main.dataset.wide = ''
    fit(main, first, second)
  }
}

interface NewsBoardProps {
  date: string
  feeds: Feeds
  stories: Story[]
  renderAdd: (g: GhItem) => ReactNode
}

/** NEWS 본문 — 휴대폰은 AI → World → GitHub 한 칸, 데스크톱은 두 칸 */
export default function NewsBoard({ date, feeds, stories, renderAdd }: NewsBoardProps) {
  const ref = useRef<HTMLElement>(null)
  // biome-ignore lint/correctness/useExhaustiveDependencies: 날짜나 소식이 바뀌면 높이가 달라져 다시 잰다
  useLayoutEffect(() => {
    const main = ref.current
    if (!main) return
    const run = () => balance(main)
    run()
    // 본문 글꼴은 글자 묶음별로 나뉘어 그려진 뒤에야 받기 시작한다 — fonts.ready 는 그 전에 끝날 수 있어
    // 받은 묶음이 생길 때마다 다시 잰다. 줄을 펼쳐 새 글자가 온 경우는 빼서 읽던 자리를 지킨다
    const onFonts = () => !main.querySelector('details[open]') && run()
    document.fonts?.addEventListener('loadingdone', onFonts)
    window.addEventListener('resize', run)
    return () => {
      document.fonts?.removeEventListener('loadingdone', onFonts)
      window.removeEventListener('resize', run)
    }
  }, [date, stories])

  const panel = (theme: Theme) => (
    <ThemePanel key={theme} theme={theme} feed={feeds[theme]} stories={stories}>
      {theme === 'gh' && <FePicks feed={feeds.gh} renderAdd={renderAdd} />}
    </ThemePanel>
  )
  // GitHub 가 비면 짧은 판 둘(AI·GitHub)을 왼쪽에 모은다
  const [left, right]: [Theme[], Theme[]] = feeds.gh?.items.length
    ? [['ai', 'world'], ['gh']]
    : [['ai', 'gh'], ['world']]
  return (
    <main className="ms-in mosaic news" ref={ref}>
      <div className="mcol">{left.map(panel)}</div>
      <div className="mcol">{right.map(panel)}</div>
    </main>
  )
}

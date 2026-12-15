import { type CSSProperties, type KeyboardEvent, type PointerEvent, useRef, useState } from 'react'
import { type Story, TAB_LABEL } from './model'

type CssVars = CSSProperties & Record<`--${string}`, string>

/** 이 폭부터 마우스 손님에게 말풍선을 띄운다 — CSS 의 휴대폰 경계(760px)와 같은 값 */
const isPhone = () => window.innerWidth <= 760
/** 손을 뗀 뒤 따라오는 click 을 무시하는 시간 */
const CLICK_GUARD_MS = 400

interface BlockStripProps {
  stories: Story[]
  /** 훑는 중인 소식 — 하늘 띠가 제목을 띄운다 */
  active: number | null
  onScrub: (k: number | null) => void
  onPick: (k: number) => void
}

/**
 * 오늘 소식 블록 — 한 칸이 소식 한 건, 높이가 무게다.
 * 휴대폰: 손가락으로 훑으면 제목이 바뀌고 떼면 그 소식이 열린다. 데스크톱: 올리면 제목, 누르면 열린다.
 * 키보드: 탭으로 한 번 들어와 좌우 화살표로 옮긴다(블록 수만큼 탭을 누르지 않게).
 */
export default function BlockStrip({ stories, active, onScrub, onPick }: BlockStripProps) {
  const ref = useRef<HTMLDivElement>(null)
  // 포인터 이벤트 사이에는 렌더를 기다리지 않는다 — 지금 짚은 블록은 ref 가 정본이고 active 는 화면용이다
  const at = useRef<number | null>(null)
  const guard = useRef(false)
  const [tip, setTip] = useState<number | null>(null)
  const [tabStop, setTabStop] = useState(0)

  const move = (k: number | null) => {
    if (at.current === k) return
    at.current = k
    onScrub(k)
  }
  /** 손가락 가로 위치에서 가장 가까운 블록 */
  const nearest = (x: number): number | null => {
    let best: { k: number; d: number } | null = null
    for (const el of ref.current?.querySelectorAll<HTMLElement>('.blk') ?? []) {
      const r = el.getBoundingClientRect()
      const d = Math.abs((r.left + r.right) / 2 - x)
      if (!best || d < best.d) best = { k: Number(el.dataset.k), d }
    }
    return best?.k ?? null
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && !isPhone()) return
    e.currentTarget.setPointerCapture(e.pointerId)
    move(nearest(e.clientX))
  }
  const onMove = (e: PointerEvent) => {
    if (at.current !== null) move(nearest(e.clientX))
  }
  const onUp = () => {
    const k = at.current
    if (k === null) return
    guard.current = true
    setTimeout(() => {
      guard.current = false
    }, CLICK_GUARD_MS)
    move(null)
    onPick(k)
  }
  const onKey = (e: KeyboardEvent) => {
    const last = stories.length - 1
    const to =
      e.key === 'ArrowRight'
        ? Math.min(last, tabStop + 1)
        : e.key === 'ArrowLeft'
          ? Math.max(0, tabStop - 1)
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null
    if (to === null) return
    e.preventDefault()
    ref.current?.querySelector<HTMLElement>(`.blk[data-k="${to}"]`)?.focus()
  }

  return (
    <div
      ref={ref}
      className={stories.length > 22 ? 'strip dense' : 'strip'}
      role="toolbar"
      aria-label="오늘 소식 블록 — 누르면 그 소식으로"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={() => move(null)}
      onPointerLeave={() => setTip(null)}
      onKeyDown={onKey}
    >
      {stories.map((s, i) => {
        const style: CssVars = { '--c': `var(--${s.theme})`, '--h': `${s.height}px` }
        return (
          <button
            key={s.k}
            type="button"
            className={s.k === active ? 'blk on' : 'blk'}
            data-k={s.k}
            style={style}
            tabIndex={i === tabStop ? 0 : -1}
            aria-label={`${TAB_LABEL[s.theme]} · ${s.title}`}
            onFocus={(e) => {
              setTabStop(i)
              if (e.currentTarget.matches(':focus-visible')) setTip(s.k)
            }}
            onBlur={() => setTip(null)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && !isPhone() && setTip(s.k)}
            onClick={() => {
              if (guard.current) return
              setTip(null)
              onPick(s.k)
            }}
          >
            <i />
            {/* 이름은 버튼(aria-label)이 이미 갖고 있다 — 말풍선은 눈으로 보는 사람 몫 */}
            {tip === s.k && (
              <span
                className={i > stories.length / 2 ? 'tip end' : 'tip'}
                aria-hidden="true"
              >{`${TAB_LABEL[s.theme]} · ${s.title}`}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

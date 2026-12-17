import {
  type CSSProperties,
  type KeyboardEvent,
  type SyntheticEvent,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type { DaySummary, Feeds, Theme } from '../../../api/morning-signal'
import {
  type AlertItem,
  dateParts,
  headlineParts,
  kstTime,
  pad2,
  type Story,
  TAB_LABEL,
  THEME_ORDER,
  WD_KO,
} from './model'

type CssVars = CSSProperties & Record<`--${string}`, string>

interface NewsSumProps {
  day: DaySummary
  feeds: Feeds
  stories: Story[]
  alerts: AlertItem[]
  /** 고른 탭 */
  tab: Theme
  onTab: (t: Theme) => void
  /** 소식 하나를 연다 — 그 탭으로 바꾸고 표에서 펼친다 */
  onOpen: (k: number) => void
  /** 마지막으로 연 소식 — 그 눈금에 테두리 */
  cur: number | null
}

interface Tip {
  text: string
  /** 요약 판 안 좌표 — 눈금 위 가운데 */
  x: number
  y: number
}

/** 눈금이 많으면 사이를 좁힌다 */
const tickGap = (n: number) => (n > 40 ? 1 : n > 24 ? 2 : 3)

/**
 * NEWS 요약 판 — 메타 줄 · 오늘의 한 줄 · 큰 총수 + 지표 칸 줄.
 * 테마 칸이 곧 탭이고, 칸 안 눈금 하나가 소식 한 건(높이 = FE 영향, 빨강 = FE 높음)이다.
 * 눈금에 올리면 제목이 뜨고, 누르면 그 탭으로 바뀌어 표에서 그 소식이 열린다. 마지막 칸은 챙길 것.
 */
export default function NewsSum({
  day,
  feeds,
  stories,
  alerts,
  tab,
  onTab,
  onOpen,
  cur,
}: NewsSumProps) {
  const boxRef = useRef<HTMLElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const [tip, setTip] = useState<Tip | null>(null)
  /** 테마 칸마다 Tab 으로 들어올 눈금(k) — 화살표로 옮긴 자리를 기억한다 */
  const [rove, setRove] = useState<Partial<Record<Theme, number>>>({})
  const head = headlineParts(day.headline, day.highlight)
  const p = dateParts(day.date)
  const clock = kstTime(day.updatedAt)

  // 말풍선이 판 밖으로 나가지 않게 가장자리에서 민다
  useLayoutEffect(() => {
    const el = tipRef.current
    const box = boxRef.current
    if (!tip || !el || !box) return
    const half = el.offsetWidth / 2
    const x = Math.max(half + 8, Math.min(box.clientWidth - half - 8, tip.x))
    el.style.left = `${x}px`
  }, [tip])

  const showTip = (e: SyntheticEvent<HTMLButtonElement>) => {
    const box = boxRef.current
    if (!box) return
    const r = e.currentTarget.getBoundingClientRect()
    const s = box.getBoundingClientRect()
    setTip({
      text: e.currentTarget.getAttribute('aria-label') ?? '',
      x: r.left + r.width / 2 - s.left,
      y: r.top - s.top,
    })
  }
  const hideTip = () => setTip(null)

  // 화살표 · Home · End 로 같은 칸 안 눈금을 옮겨 다닌다
  const onKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    const list = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('.tk')]
    const at = list.indexOf(document.activeElement as HTMLButtonElement)
    if (at < 0) return
    const to =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? Math.min(list.length - 1, at + 1)
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? Math.max(0, at - 1)
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? list.length - 1
              : -1
    if (to < 0) return
    e.preventDefault()
    list[to]?.focus()
  }

  return (
    <section className="sum" aria-label="오늘 요약" ref={boxRef}>
      <div className="sum-h">
        <div className="sum-l">
          <p className="meta">
            <span>{`${p.y}년 ${p.m}월 ${p.d}일 ${WD_KO[p.wd] ?? ''}요일`}</span>
            {clock && <span>{`${clock} 업데이트`}</span>}
          </p>
          <h1 className={head ? 'headline' : 'headline none'}>
            {head ? (
              <>
                {head.before}
                {head.mark && <mark>{head.mark}</mark>}
                {head.after}
              </>
            ) : (
              '오늘의 한 줄이 아직 없어요.'
            )}
          </h1>
        </div>
        <p className="tot">
          <b>{stories.length}</b>
          <span>오늘 소식</span>
        </p>
      </div>
      <div className="kpis">
        {THEME_ORDER.map((t) => {
          const feed = feeds[t]
          const mine = stories.filter((s) => s.theme === t)
          const hi = mine.filter((s) => s.impact === 'high').length
          const on = t === tab
          const entry = rove[t] ?? mine.find((s) => s.k === cur)?.k ?? mine[0]?.k
          const gap: CssVars = {
            '--tick-gap': `${tickGap(mine.length)}px`,
            '--n': String(mine.length),
          }
          return (
            <div key={t} className={on ? 'kpi on' : 'kpi'} data-t={t}>
              <button
                type="button"
                className="k-btn"
                aria-pressed={on}
                aria-controls="ms-list"
                onClick={() => onTab(t)}
              >
                <span className="k-l">
                  {TAB_LABEL[t]}
                  {hi > 0 && <i className="k-hi">FE 높음 {hi}</i>}
                </span>
                {feed ? (
                  <span className="k-n">{mine.length}</span>
                ) : (
                  <span className="k-n bad">수집 실패</span>
                )}
              </button>
              {feed &&
                (mine.length > 0 ? (
                  <div
                    className="ticks"
                    role="toolbar"
                    aria-label={`${TAB_LABEL[t]} 소식 ${mine.length}건`}
                    style={gap}
                    onKeyDown={onKeys}
                  >
                    {mine.map((s) => (
                      <button
                        key={s.k}
                        type="button"
                        className={`tk ${s.impact ?? 'none'}${s.k === cur ? ' cur' : ''}`}
                        data-k={s.k}
                        tabIndex={s.k === entry ? 0 : -1}
                        aria-label={`${pad2(s.k + 1)} ${TAB_LABEL[t]} · ${s.title}`}
                        onClick={() => {
                          hideTip()
                          onOpen(s.k)
                        }}
                        onPointerEnter={showTip}
                        onPointerLeave={hideTip}
                        onFocus={(e) => {
                          setRove((r) => ({ ...r, [t]: s.k }))
                          showTip(e)
                        }}
                        onBlur={hideTip}
                      />
                    ))}
                  </div>
                ) : (
                  <span className="k-zero">새 소식 없음</span>
                ))}
            </div>
          )
        })}
        <div className="kpi k-alerts">
          <span className="k-l">챙길 것{alerts.length > 0 && <b>{alerts.length}</b>}</span>
          {alerts.length > 0 ? (
            <ul className="stk" aria-label="챙길 것">
              {alerts.map((a, i) => {
                const k = a.k
                const inner = (
                  <>
                    <b>{a.chip}</b>
                    <span>{a.title}</span>
                  </>
                )
                return (
                  // biome-ignore lint/suspicious/noArrayIndexKey: 같은 종류·제목이 겹칠 수 있어 인덱스를 함께 쓴다
                  <li key={`${a.kind}|${a.title}|${i}`} className={`k-${a.kind}`}>
                    {k !== null ? (
                      <button type="button" onClick={() => onOpen(k)}>
                        {inner}
                      </button>
                    ) : (
                      <div className="stk-i">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="stk none">오늘은 챙길 것 없음</p>
          )}
        </div>
      </div>
      {tip && (
        <div className="sk-tip" role="tooltip" ref={tipRef} style={{ left: tip.x, top: tip.y }}>
          {tip.text}
        </div>
      )}
    </section>
  )
}

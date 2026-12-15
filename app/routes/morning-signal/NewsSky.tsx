import { type CSSProperties, useState } from 'react'
import type { DaySummary, Feeds, Theme } from '../../../api/morning-signal'
import BlockStrip from './BlockStrip'
import { DateButton, DateStep } from './Header'
import {
  type AlertItem,
  headlineParts,
  type Story,
  skyGradient,
  TAB_LABEL,
  THEME_ORDER,
} from './model'
import Sky from './Sky'

type CssVars = CSSProperties & Record<`--${string}`, string>

interface NewsSkyProps {
  days: DaySummary[]
  /** 고른 날짜 — 상세가 아직 앞 날짜일 때도 날짜 글자는 바로 바뀐다 */
  cur: string
  day: DaySummary
  feeds: Feeds
  stories: Story[]
  alerts: AlertItem[]
  onGo: (date: string) => void
  /** 소식 하나를 연다 */
  onPick: (k: number) => void
  /** 그 테마의 판으로 옮긴다(휴대폰) */
  onJump: (theme: Theme) => void
}

/** NEWS 첫 화면 — 날짜 · 오늘의 한 줄 · 챙길 것 · 소식 수 · 블록 띠 */
export default function NewsSky(props: NewsSkyProps) {
  const { days, cur, day, feeds, stories, alerts, onGo, onPick, onJump } = props
  const [scrub, setScrub] = useState<number | null>(null)
  const head = headlineParts(day.headline, day.highlight)
  const reading = scrub === null ? undefined : stories[scrub]
  const sky = skyGradient(THEME_ORDER.map((t) => [t, feeds[t]?.items.length ?? 0] as const))

  return (
    <Sky sky={sky} step={<DateStep days={days} cur={cur} onGo={onGo} />}>
      <DateButton days={days} cur={cur} onGo={onGo} />
      <div className="head">
        <div className="head-l">
          <h1 className="hl">
            {head ? (
              <>
                {head.before}
                {head.mark && <mark>{head.mark}</mark>}
                {head.after}
              </>
            ) : (
              '오늘의 한 줄이 아직 없어요'
            )}
          </h1>
          {alerts.length > 0 ? (
            <ul className="stk" aria-label="챙길 것">
              {alerts.map((a, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: 같은 종류·제목이 겹칠 수 있어 인덱스를 함께 쓴다
                <li key={`${a.kind}|${a.title}|${i}`}>
                  <b>{a.chip}</b>
                  <span>{a.title}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="stk calm">오늘은 챙길 것 없음</p>
          )}
        </div>
        {/* 휴대폰 전용 줄 — 평소에는 테마 바로가기, 블록을 훑는 동안에는 짚은 소식의 제목 */}
        <div className={reading ? 'deck scrub' : 'deck'}>
          <div className="jump">
            {THEME_ORDER.map((t) => {
              const c: CssVars = { '--c': `var(--${t})` }
              const feed = feeds[t]
              return (
                <button key={t} type="button" style={c} onClick={() => onJump(t)}>
                  <i />
                  {TAB_LABEL[t]} {feed ? feed.items.length : <span className="bad">실패</span>}
                </button>
              )
            })}
          </div>
          {reading && (
            <p className="read" style={{ '--c': `var(--${reading.theme})` } as CssVars}>
              <i />
              <span>{reading.title}</span>
            </p>
          )}
        </div>
        <p className="tot">
          <b>{stories.length}</b>
          <span>오늘 소식</span>
        </p>
      </div>
      <BlockStrip
        key={day.date}
        stories={stories}
        active={scrub}
        onScrub={setScrub}
        onPick={onPick}
      />
    </Sky>
  )
}

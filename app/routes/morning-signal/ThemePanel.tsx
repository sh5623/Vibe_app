import type { ReactNode } from 'react'
import type { Feed, GhItem, Theme } from '../../../api/morning-signal'
import { fePicks, type Story, type StoryFact, safeUrl, TAB_LABEL } from './model'

const EMPTY_TEXT: Record<Theme, { none: string; miss: string }> = {
  ai: { none: '검증된 AI 뉴스가 없는 날이에요.', miss: 'AI 뉴스를' },
  world: {
    none: '검증된 시사·경제·상식 뉴스가 없는 날이에요.',
    miss: '시사·경제·상식 뉴스를',
  },
  gh: { none: '정리된 GitHub 트렌딩이 없는 날이에요.', miss: 'GitHub 트렌딩을' },
}

function Fact({ text, kind }: StoryFact) {
  if (kind === 'stars')
    return (
      <span>
        <i className="w">오늘 </i>
        {text}
      </span>
    )
  return <span className={kind}>{text}</span>
}

/** 소식 한 줄 — 누르면 요약 · FE 메모 · 원문 링크가 펼쳐진다 */
function Line({ s }: { s: Story }) {
  return (
    <li data-story={s.k}>
      <details>
        <summary>
          <span className="t">{s.title}</span>
          {s.facts.length > 0 && (
            <span className="m">
              {s.facts.map((f) => (
                <Fact key={f.text} {...f} />
              ))}
            </span>
          )}
        </summary>
        <div className="more">
          {s.summary && <p>{s.summary}</p>}
          {s.note && (
            <p>
              <b>{s.note.label}</b> {s.note.text}
            </p>
          )}
          {s.detail && <p>{s.detail}</p>}
          {s.link && (
            <a href={s.link.href} target="_blank" rel="noopener">
              {s.link.label}
            </a>
          )}
          {!s.summary && !s.note && !s.detail && !s.link && <p>추가 정보가 없어요.</p>}
        </div>
      </details>
    </li>
  )
}

interface FePicksProps {
  feed: Feed<'gh'> | undefined
  /** 「TO-DO 담기」 버튼 자리 */
  renderAdd: (g: GhItem) => ReactNode
}

/** FE 영향이 높은 레포 — GitHub 판 맨 위, 오늘 별 증가 많은 순 */
export function FePicks({ feed, renderAdd }: FePicksProps) {
  const picks = fePicks(feed)
  if (picks.length === 0) return null
  return (
    <ul className="picks" aria-label="FE에 쓸 레포">
      {picks.map((g) => (
        <li key={g.repo}>
          <a href={safeUrl(g.url) ?? `https://github.com/${g.repo}`} target="_blank" rel="noopener">
            <b>{g.repo}</b>
            <span className="hot">FE 높음</span>
          </a>
          {renderAdd(g)}
        </li>
      ))}
    </ul>
  )
}

interface ThemePanelProps {
  theme: Theme
  feed: Feed | undefined
  stories: Story[]
  /** 줄 목록 위(GitHub 판의 FE 추천) */
  children?: ReactNode
}

/** 테마 판 — 제목 · 건수 · 줄 목록. 바탕색이 그 테마의 블록 색과 같은 계열이다 */
export default function ThemePanel({ theme, feed, stories, children }: ThemePanelProps) {
  const id = `ms-${theme}`
  const own = stories.filter((s) => s.theme === theme)
  return (
    <section className={`pan ${theme}`} data-panel={theme} aria-labelledby={id}>
      <div className="pan-h">
        <h2 id={id}>{TAB_LABEL[theme]}</h2>
        {feed ? <small>{own.length}건</small> : <small className="bad">수집 실패</small>}
      </div>
      {children}
      {own.length > 0 ? (
        // key: 날짜가 바뀌거나 그날 피드를 다시 받으면 새로 그려 펼침을 닫는다
        <ul className="lines" key={`${feed?.date}|${feed?.generatedAt}`}>
          {own.map((s) => (
            <Line key={s.k} s={s} />
          ))}
        </ul>
      ) : (
        <p className="empty">
          {feed
            ? `${EMPTY_TEXT[theme].none}${feed.note ? ` ${feed.note}` : ''}`
            : `이 날짜의 ${EMPTY_TEXT[theme].miss} 가져오지 못했어요. 그날 수집 루틴을 다시 돌리면 채워져요.`}
        </p>
      )}
    </section>
  )
}

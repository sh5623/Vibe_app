import { Fragment, type ReactNode } from 'react'
import type { Feed, Feeds, GhItem, Theme } from '../../../api/morning-signal'
import { otherFirsts, pad2, type Story, TAB_LABEL, THEME_ORDER } from './model'

const EMPTY_TEXT: Record<Theme, { none: string; miss: string }> = {
  ai: { none: '검증된 AI 뉴스가 없는 날이에요.', miss: 'AI 뉴스를' },
  world: {
    none: '검증된 시사·경제·상식 뉴스가 없는 날이에요.',
    miss: '시사·경제·상식 뉴스를',
  },
  gh: { none: '정리된 GitHub 트렌딩이 없는 날이에요.', miss: 'GitHub 트렌딩을' },
}

/** 소식 한 줄 — 번호 | 제목 + 작은 정보 | 게재일 또는 오늘 늘어난 별. 누르면 요약 · FE 메모 · 원문(+ FE 높음 레포는 TO-DO 담기) */
function Line({ s, add }: { s: Story; add?: ReactNode }) {
  const bare = !s.summary && !s.note && !s.detail && !s.link && !add
  return (
    <li data-story={s.k}>
      <details>
        <summary>
          <span className="no">{pad2(s.k + 1)}</span>
          <span className="ttl">
            <span className={s.theme === 'gh' ? 't repo' : 't'}>{s.title}</span>
            {s.facts.length > 0 && (
              <span className="m">
                {s.facts.map((f, i) => (
                  <Fragment key={f.text}>
                    {i > 0 && <i aria-hidden="true">·</i>}
                    <span className={f.kind}>{f.text}</span>
                  </Fragment>
                ))}
              </span>
            )}
          </span>
          {s.side && <span className={s.side.star ? 'r star' : 'r'}>{s.side.text}</span>}
        </summary>
        <div className="more">
          {s.summary && <p>{s.summary}</p>}
          {s.note && (
            <div className="note">
              <b>{s.note.label}</b>
              <p>{s.note.text}</p>
            </div>
          )}
          {s.detail && <p className="info">{s.detail}</p>}
          {(s.link || add) && (
            <div className="acts">
              {s.link && (
                <a className="btn" href={s.link.href} target="_blank" rel="noopener">
                  {s.link.label} ↗
                </a>
              )}
              {add}
            </div>
          )}
          {bare && <p>추가 정보가 없어요.</p>}
        </div>
      </details>
    </li>
  )
}

/** 한 테마의 줄 목록 — 고른 탭만 보이고 나머지는 hidden(눈금이 다른 탭 소식을 열 때 바로 찾게) */
function FeedPanel({
  theme,
  feed,
  stories,
  hidden,
  renderAdd,
}: {
  theme: Theme
  feed: Feed | undefined
  stories: Story[]
  hidden: boolean
  renderAdd: (g: GhItem) => ReactNode
}) {
  const own = stories.filter((s) => s.theme === theme)
  // GitHub 줄 i 번째 = 그날 gh 피드 i 번째 항목(storiesOf 가 피드 순서 그대로 편다)
  const gh = theme === 'gh' ? ((feed?.items ?? []) as GhItem[]) : []
  const addFor = (s: Story, i: number) => {
    const g = gh[i]
    return g?.repo && s.impact === 'high' ? renderAdd(g) : undefined
  }
  return (
    <div className="feedpan" data-panel={theme} hidden={hidden}>
      {own.length > 0 ? (
        // key: 날짜가 바뀌거나 그날 피드를 다시 받으면 새로 그려 펼침을 닫는다
        <ul className="lines" key={`${feed?.date}|${feed?.generatedAt}`}>
          {own.map((s, i) => (
            <Line key={s.k} s={s} add={addFor(s, i)} />
          ))}
        </ul>
      ) : (
        <p className="empty">
          {feed
            ? `${EMPTY_TEXT[theme].none}${feed.note ? ` ${feed.note}` : ''}`
            : `이 날짜의 ${EMPTY_TEXT[theme].miss} 가져오지 못했어요. 그날 수집 루틴을 다시 돌리면 채워져요.`}
        </p>
      )}
    </div>
  )
}

interface NewsListProps {
  feeds: Feeds
  stories: Story[]
  tab: Theme
  onOpen: (k: number) => void
  /** FE 높음 레포 줄의 「TO-DO 담기」(곁단 FE에 쓸 레포와 같은 버튼 — 담긴 상태를 같이 쓴다) */
  renderAdd: (g: GhItem) => ReactNode
}

/** NEWS 목록 판 — 고른 탭의 소식 표. 4건 미만이면 아래에 다른 테마 첫 소식 */
export default function NewsList({ feeds, stories, tab, onOpen, renderAdd }: NewsListProps) {
  const feed = feeds[tab]
  const n = stories.filter((s) => s.theme === tab).length
  const others = otherFirsts(stories, tab)
  return (
    <section className="list" id="ms-list" aria-labelledby="ms-list-h">
      <header className="list-h">
        <h2 id="ms-list-h">{TAB_LABEL[tab]} 소식</h2>
        {feed ? <span className="cnt">{n}건</span> : <span className="cnt bad">수집 실패</span>}
      </header>
      {THEME_ORDER.map((t) => (
        <FeedPanel
          key={t}
          theme={t}
          feed={feeds[t]}
          stories={stories}
          hidden={t !== tab}
          renderAdd={renderAdd}
        />
      ))}
      {others.length > 0 && (
        <div className="others">
          <h3>다른 테마 첫 소식</h3>
          <ul>
            {others.map((s) => (
              <li key={s.k}>
                <button type="button" onClick={() => onOpen(s.k)}>
                  <span>
                    {TAB_LABEL[s.theme]} {pad2(s.k + 1)}
                  </span>
                  <b>{s.title}</b>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

import type { ReactNode } from 'react'
import type { Feeds, GhItem } from '../../../api/morning-signal'
import { fePicks, impactMix, safeUrl } from './model'

interface NewsRailProps {
  feeds: Feeds
  /** 「TO-DO 담기」 버튼 자리 */
  renderAdd: (g: GhItem) => ReactNode
}

const MIX = [
  ['high', '높음'],
  ['mid', '중간'],
  ['low', '낮음'],
] as const

/** NEWS 곁단 — FE에 쓸 레포(TO-DO 담기) · FE 영향(높음 · 중간 · 낮음) */
export default function NewsRail({ feeds, renderAdd }: NewsRailProps) {
  const gh = feeds.gh
  const picks = fePicks(gh)
  const mix = impactMix(feeds)
  const n = mix.high + mix.mid + mix.low
  return (
    <aside className="rail">
      {/* GitHub 를 못 가져온 날은 칸째 숨긴다 — 「수집 실패」는 GitHub 칸 · 목록이 한 번만 말한다 */}
      {gh && (
        <section className="card" aria-labelledby="ms-picks-h">
          <h3 id="ms-picks-h">FE에 쓸 레포{picks.length > 0 && <span>{picks.length}</span>}</h3>
          {picks.length > 0 ? (
            <ul className="picks" aria-label="FE에 쓸 레포">
              {picks.map((g) => {
                const sub = [g.language, g.starsToday && `오늘 ${g.starsToday}`]
                  .filter(Boolean)
                  .join(' · ')
                return (
                  <li key={g.repo}>
                    <a
                      className="pk-h"
                      href={safeUrl(g.url) ?? `https://github.com/${g.repo}`}
                      target="_blank"
                      rel="noopener"
                    >
                      <b>{g.repo}</b>
                      {sub && <small>{sub}</small>}
                    </a>
                    <div className="pk-f">{renderAdd(g)}</div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="empty">
              {gh.items.length > 0
                ? '오늘은 FE 영향이 높은 레포가 없어요'
                : '오늘은 GitHub 소식이 없어요'}
            </p>
          )}
        </section>
      )}
      <section className="card" aria-labelledby="ms-mix-h">
        <h3 id="ms-mix-h">FE 영향{n > 0 && <span className="k">AI·GitHub {n}건</span>}</h3>
        {n > 0 ? (
          <>
            <div className="mixbar" aria-hidden="true">
              {MIX.filter(([k]) => mix[k] > 0).map(([k]) => (
                <i key={k} className={k} style={{ flex: mix[k] }} />
              ))}
            </div>
            <dl className="mix-dl">
              {MIX.map(([k, label]) => (
                <div key={k} className={k}>
                  <dt>{label}</dt>
                  <dd>{mix[k]}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="empty">FE 영향을 매긴 소식이 없어요.</p>
        )}
      </section>
    </aside>
  )
}

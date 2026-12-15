import { type CSSProperties, type ReactNode, useState } from 'react'
import { useDoneHistory, useTodoList } from '@/hooks/use-morning-signal-todo'
import type { Theme } from '../../../../api/morning-signal'
import type { Todo } from '../../../../api/morning-signal-todo'
import { labelKo, skyGradient } from '../model'
import Sky, { SkyMessage, SkyWait } from '../Sky'
import TodoList, { TodoLoader, TodoRow } from './TodoList'
import {
  doneDays,
  doneGroups,
  doneSpan,
  doneTime,
  doneToday,
  dueLeft,
  dueText,
  dueWithin,
  importantPending,
  kstToday,
  type PendingFilter,
} from './todo-model'

// TO-DO 보드 — 하늘 띠(날짜 · 상태별 수 · 블록)와 판 넷. 색은 NEWS 와 같은 세 가지를 상태에 쓴다:
// 진행 중 = 보라(ai) · 할 일 = 살구(gh) · 완료 = 초록(world).
// 휴대폰은 중요 → 남은 일 → 마감 임박 → 완료 기록, 데스크톱은 왼쪽 남은 일 · 오른쪽 중요와 마감 임박 · 아래 완료 기록.

type CssVars = CSSProperties & Record<`--${string}`, string>

/** 마감 임박 = 오늘부터 이 일수 뒤까지(지난 것 포함) */
const DUE_DAYS = 3
/** 완료 기록 범위(일) */
const DONE_DAYS = 7

const FILTERS: readonly (readonly [PendingFilter, string])[] = [
  ['all', '전체'],
  ['todo', '할 일'],
  ['progress', '진행 중'],
]

/** 블록이 이보다 많으면 사이를 좁힌다 */
const DENSE = 24

const PLUS = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)
/** 완료 기록 체크 */
const CHECK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 12.5 4 4 8-8.5" />
  </svg>
)

/** 마감이 가까운 것 → 시각 → 먼저 추가한 것 */
function byDue(a: Todo, b: Todo): number {
  const ka = `${a.dueDate ?? '9999-12-31'} ${a.dueTime ?? '99:99'}`
  const kb = `${b.dueDate ?? '9999-12-31'} ${b.dueTime ?? '99:99'}`
  return ka.localeCompare(kb) || a.createdAt.localeCompare(b.createdAt)
}

interface TodoBoardProps {
  onOpen: (id: string) => void
  onCreate: () => void
  /** 방금 만든 할 일 — 남은 일에서 등장 모션 */
  newId?: string | null
  onError: (m: string) => void
  /** 남은 일 수 — TO-DO 배지 */
  onPendingCount: (n: number) => void
}

interface PanelProps {
  /** 격자 자리 이름 — imp · list · due · done */
  area: string
  /** 바탕색 — 상태와 같은 계열(plain 은 무채색) */
  tone: Theme | 'plain'
  title: string
  /** 제목 옆 작은 글자 */
  small?: ReactNode
  /** 제목 줄 오른쪽(거르기 · Add) */
  tools?: ReactNode
  children: ReactNode
}

function Panel({ area, tone, title, small, tools, children }: PanelProps) {
  const id = `td-${area}`
  return (
    <section
      className={`pan ${tone}`}
      style={{ gridArea: area }}
      data-area={area}
      aria-labelledby={id}
    >
      <div className={tools ? 'pan-h has-tools' : 'pan-h'}>
        <h2 id={id}>{title}</h2>
        {small && <small>{small}</small>}
        {tools}
      </div>
      {children}
    </section>
  )
}

export default function TodoBoard({
  onOpen,
  onCreate,
  newId,
  onError,
  onPendingCount,
}: TodoBoardProps) {
  const list = useTodoList(true)
  const done = useDoneHistory(DONE_DAYS, true)
  const [filter, setFilter] = useState<PendingFilter>('all')
  /** 완료 기록에서 고른 날(KST `YYYY-MM-DD`, 없으면 전체) */
  const [doneDay, setDoneDay] = useState<string | null>(null)
  /** 상태 시트를 연 할 일 — 「남은 일」과 「중요」가 같은 시트를 연다 */
  const [statusFor, setStatusFor] = useState<Todo | null>(null)

  if (list.isPending) {
    return (
      <Sky full>
        <SkyWait label="불러오는 중" />
      </Sky>
    )
  }
  if (list.isError && !list.data) {
    return (
      <Sky full>
        <SkyMessage title="목록을 불러오지 못했어요" text="잠시 뒤 새로고침해 주세요." />
      </Sky>
    )
  }

  const today = kstToday(new Date())
  const pending = (list.data.pages[0]?.pending ?? []).filter((t) => t.status !== 'done')
  const nTodo = pending.filter((t) => t.status === 'todo').length
  const nProg = pending.filter((t) => t.status === 'in_progress').length
  // 하늘 띠의 「오늘 완료」 — 완료 기록(최근 7일) 중 오늘(KST) 것만
  const nDone = doneToday(done.data ?? [], today)
  const imp = importantPending(pending)
  const soon = pending.filter((t) => dueWithin(t, today, DUE_DAYS)).sort(byDue)
  // 완료 기록 — 막대 7칸(오늘−6 … 오늘) · 막대 밖(−7일)에 걸린 완료는 보이지 않는다 · 고른 날이 0건이 되면 선택을 푼다
  const days = doneDays(done.data ?? [], today, DONE_DAYS)
  const doneTotal = days.reduce((n, d) => n + d.count, 0)
  const doneMax = Math.max(1, ...days.map((d) => d.count))
  const pickedDay = doneDay && days.some((d) => d.date === doneDay && d.count > 0) ? doneDay : null
  const groups = doneGroups(done.data ?? [], today).filter(
    (g) => g.date >= (days[0]?.date ?? '') && (!pickedDay || g.date === pickedDay)
  )

  const states: { label: string; n: number; theme: Theme }[] = [
    { label: '진행 중', n: nProg, theme: 'ai' },
    { label: '할 일', n: nTodo, theme: 'gh' },
    { label: '오늘 완료', n: nDone, theme: 'world' },
  ]
  const total = nProg + nTodo
  const blocks = states.flatMap((s) =>
    Array.from({ length: s.n }, (_, i) => ({ id: `${s.theme}-${i}`, theme: s.theme }))
  )
  const color = (theme: Theme): CssVars => ({ '--c': `var(--${theme})` })

  return (
    <>
      <Sky sky={skyGradient(states.map((s) => [s.theme, blocks.length ? s.n : 1] as const))}>
        <p className="dt">{labelKo(today)}</p>
        <div className="head td">
          <div className="head-l">
            {total === 0 ? (
              <h1 className="h1">남은 일이 없어요</h1>
            ) : (
              <h1 className="h1">
                {/* 넓은 화면은 문장, 휴대폰은 색 이름표를 겸한 두 조각 — 한쪽만 보인다(CSS) */}
                <span className="wide">
                  남은 일 {total}개 — 진행 중 {nProg} · 할 일 {nTodo}
                </span>
                <span className="slim">
                  {states.slice(0, 2).map((s) => (
                    <span key={s.theme}>
                      <i style={color(s.theme)} />
                      {s.label} {s.n}
                    </span>
                  ))}
                </span>
              </h1>
            )}
            <p className="sub">
              {nDone > 0 && <i style={color('world')} />}
              오늘 완료 {nDone} · {DUE_DAYS}일 안 마감 {soon.length}
            </p>
          </div>
          <p className="tot">
            <b>{total}</b>
            <span>남은 일</span>
          </p>
        </div>
        {blocks.length > 0 && (
          <>
            <ul className="lg">
              {states.map((s) => (
                <li key={s.theme}>
                  <i style={color(s.theme)} />
                  {s.label} {s.n}
                </li>
              ))}
            </ul>
            <div className={blocks.length > DENSE ? 'bar dense' : 'bar'} aria-hidden="true">
              {blocks.map((b) => (
                <i key={b.id} style={color(b.theme)} />
              ))}
            </div>
          </>
        )}
      </Sky>

      <main className="ms-in mosaic todo-board">
        <Panel area="imp" tone="gh" title="중요" small={imp.length || undefined}>
          {imp.length === 0 ? (
            <p className="empty">중요 표시한 일이 없어요</p>
          ) : (
            <ul className="tasks">
              {imp.map((t) => {
                const due = dueText(t)
                return (
                  <TodoRow
                    key={t.id}
                    t={t}
                    className="imp"
                    meta={<span>{due ? `마감 ${due} · ${dueLeft(t, today)}` : '마감 없음'}</span>}
                    onStatus={setStatusFor}
                    onOpen={onOpen}
                  />
                )
              })}
            </ul>
          )}
        </Panel>

        <Panel
          area="list"
          tone="ai"
          title="남은 일"
          tools={
            <>
              <fieldset className="flt" aria-label="상태로 거르기">
                {FILTERS.map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={filter === k}
                    onClick={() => setFilter(k)}
                  >
                    {label}
                  </button>
                ))}
              </fieldset>
              <button type="button" className="add" aria-label="Add — 새 할 일" onClick={onCreate}>
                {PLUS}
                Add
              </button>
            </>
          }
        >
          <TodoList
            onOpen={onOpen}
            filter={filter}
            statusFor={statusFor}
            onStatusFor={setStatusFor}
            newId={newId}
            onError={onError}
            onPendingCount={onPendingCount}
          />
        </Panel>

        <Panel area="due" tone="world" title="마감 임박" small={`${DUE_DAYS}일 안`}>
          {soon.length === 0 ? (
            <p className="empty">{DUE_DAYS}일 안에 마감인 일이 없어요</p>
          ) : (
            <ul className="tasks">
              {soon.map((t) => (
                <li key={t.id} className="trow no-ck">
                  <button type="button" className="trow-tx" onClick={() => onOpen(t.id)}>
                    <span className="trow-tt">{t.title}</span>
                    <span className="trow-mt">마감 {dueText(t)}</span>
                  </button>
                  <span className="pill soon">{dueLeft(t, today)}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          area="done"
          tone="plain"
          title="완료 기록"
          small={
            !done.isPending && !done.isError && doneTotal > 0
              ? `${DONE_DAYS}일 ${doneTotal}건`
              : undefined
          }
        >
          {done.isPending ? (
            <TodoLoader label="완료 기록 불러오는 중" />
          ) : done.isError ? (
            <p className="empty">완료 기록을 불러오지 못했어요</p>
          ) : groups.length === 0 ? (
            <p className="empty">최근 {DONE_DAYS}일 완료한 일이 없어요</p>
          ) : (
            <div className="done-in">
              {/* 날짜 막대 — 그날 완료 수 · 누르면 그날만, 다시 누르면 전체 · 0건은 막힘(이름 있는 group = fieldset, 거르기와 같다) */}
              <fieldset
                className={pickedDay ? 'dbars picked' : 'dbars'}
                aria-label="날짜별 완료 수"
              >
                {days.map((d) => {
                  const [, m, dd] = d.date.split('-').map(Number)
                  const h = d.count ? Math.max(12, Math.round((d.count / doneMax) * 100)) : 0
                  const bar: CssVars = { '--h': `${h}%` }
                  return (
                    <button
                      key={d.date}
                      type="button"
                      className={d.isToday ? 'dbar is-today' : 'dbar'}
                      data-day={d.date}
                      aria-pressed={pickedDay === d.date}
                      aria-label={`${m}월 ${dd}일 완료 ${d.count}건`}
                      title={`${m}월 ${dd}일 · ${d.count}건`}
                      disabled={d.count === 0}
                      onClick={() => setDoneDay(pickedDay === d.date ? null : d.date)}
                    >
                      <span className="dbar-col">
                        <i style={bar} />
                      </span>
                      <span className="dbar-d">{d.md}</span>
                    </button>
                  )
                })}
              </fieldset>
              <div className="dlog">
                {groups.map((g) => (
                  <section key={g.date} className="dgrp" data-day={g.date}>
                    <h3 className="dgrp-h">
                      {g.label} <b>{g.items.length}</b>
                    </h3>
                    <ol>
                      {g.items.map((t) => {
                        const span = doneSpan(t)
                        return (
                          <li key={t.id} className="dn">
                            <span className="dn-ck" aria-hidden="true">
                              {CHECK}
                            </span>
                            <button type="button" className="dn-tx" onClick={() => onOpen(t.id)}>
                              <span className="dn-tt">{t.title}</span>
                              {span && <span className="dn-s">{span}</span>}
                            </button>
                            <time dateTime={t.doneAt ?? undefined}>{doneTime(t)}</time>
                          </li>
                        )
                      })}
                    </ol>
                  </section>
                ))}
              </div>
            </div>
          )}
        </Panel>
      </main>
    </>
  )
}

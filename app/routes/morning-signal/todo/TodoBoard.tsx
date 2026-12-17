import { type CSSProperties, type ReactNode, useState } from 'react'
import { useDoneHistory, useTodoList } from '@/hooks/use-morning-signal-todo'
import type { Todo } from '../../../../api/morning-signal-todo'
import Frame, { StateCard, Wait } from '../Frame'
import { labelKo } from '../model'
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

// TO-DO 보드 — NEWS 와 같은 뼈대: 요약 판(메타 · 「남은 일 N개」 · 큰 총수 + 거르기 칸 셋 · 마감 임박 칸) 아래
// 넓은 남은 일 판 · 좁은 곁단(중요 · 완료 기록). 휴대폰은 요약 → 남은 일 → 중요 → 완료 기록 한 단.
// 색 뜻: 진행 중 = 하늘 짙은 · 할 일 = 하늘(고른 칸) / 회색 · 빨강은 마감 임박에만.

type CssVars = CSSProperties & Record<`--${string}`, string>

/** 마감 임박 = 오늘부터 이 일수 뒤까지(지난 것 포함) */
const DUE_DAYS = 3
/** 완료 기록 범위(일) */
const DONE_DAYS = 7

const FILTERS: readonly (readonly [PendingFilter, string])[] = [
  ['all', '전체'],
  ['progress', '진행 중'],
  ['todo', '할 일'],
]

/** 요약 판 마감 임박 칸에 보이는 줄 수 — 넘치면 「외 N건」 */
const DUE_ROWS = 4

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
  /** 자리 이름 — list · imp · done */
  area: string
  title: string
  /** 제목 옆 작은 글자(건수) */
  small?: ReactNode
  /** 제목 줄 오른쪽(Add) */
  tools?: ReactNode
  children: ReactNode
}

function Panel({ area, title, small, tools, children }: PanelProps) {
  const id = `td-${area}`
  return (
    <section className="pan" data-area={area} aria-labelledby={id}>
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
      <Frame>
        <Wait label="불러오는 중" />
      </Frame>
    )
  }
  if (list.isError && !list.data) {
    return (
      <Frame>
        <StateCard title="목록을 불러오지 못했어요" text="잠시 뒤 새로고침해 주세요." />
      </Frame>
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

  const total = nProg + nTodo
  const anyItem = (list.data.pages[0]?.items.length ?? 0) > 0
  // 거르기 칸 — 칸마다 그 상태의 남은 일이 눈금 하나씩(진행 중 → 할 일 순, 중요는 높게, 마감 임박은 빨강)
  const cells = FILTERS.map(([k, label]) => {
    const mine = pending
      .filter(
        (t) => k === 'all' || (k === 'progress' ? t.status === 'in_progress' : t.status === 'todo')
      )
      .sort((a, b) => Number(b.status === 'in_progress') - Number(a.status === 'in_progress'))
    return { k, label, mine }
  })
  const soonIds = new Set(soon.map((t) => t.id))
  const tickGap: CssVars = {
    '--tick-gap': `${pending.length > 40 ? 1 : pending.length > 24 ? 2 : 3}px`,
    '--n': String(pending.length),
  }

  return (
    <Frame>
      <section className="sum td-sum" aria-label="할 일 요약">
        <div className="sum-h">
          <div className="sum-l">
            <p className="meta">
              <span>{labelKo(today)}</span>
              <span>오늘 완료 {nDone}</span>
              <span>
                {DUE_DAYS}일 안 마감 {soon.length}
              </span>
            </p>
            <h1 className="headline">
              {total > 0 ? (
                <>
                  남은 일 {total}개 — <em>진행 중 {nProg}</em> · 할 일 {nTodo}
                </>
              ) : anyItem ? (
                '남은 일이 없어요'
              ) : (
                '아직 할 일이 없어요'
              )}
            </h1>
          </div>
          <p className="tot">
            <b>{total}</b>
            <span>남은 일</span>
          </p>
        </div>
        <div className="kpis">
          {cells.map((c) => {
            const on = filter === c.k
            return (
              <div key={c.k} className={on ? 'kpi on' : 'kpi'} data-f={c.k}>
                <button
                  type="button"
                  className="k-btn"
                  aria-pressed={on}
                  aria-controls="td-pending"
                  onClick={() => setFilter(c.k)}
                >
                  <span className="k-l">{c.label}</span>
                  <span className="k-n">{c.mine.length}</span>
                </button>
                {c.mine.length > 0 ? (
                  <div className="ticks" style={tickGap} aria-hidden="true">
                    {c.mine.map((t) => (
                      <span
                        key={t.id}
                        className={`tk ${t.status === 'in_progress' ? 'ip' : 'td'}${t.important ? ' imp' : ''}${soonIds.has(t.id) ? ' soon' : ''}`}
                      />
                    ))}
                  </div>
                ) : (
                  <span className="k-zero">없음</span>
                )}
              </div>
            )
          })}
          <div className="kpi td-due" data-area="due">
            <span className="k-l">
              <span id="td-due">마감 임박 · {DUE_DAYS}일 안</span>
              {soon.length > 0 && <b className="cnt">{soon.length}</b>}
            </span>
            {soon.length === 0 ? (
              <p className="k-zero">{DUE_DAYS}일 안에 마감인 일이 없어요</p>
            ) : (
              <ul className="due-rows" aria-labelledby="td-due">
                {soon.slice(0, DUE_ROWS).map((t) => (
                  <li key={t.id}>
                    <button type="button" className="lk" onClick={() => onOpen(t.id)}>
                      {t.title}
                    </button>
                    <span className="left">{dueLeft(t, today)}</span>
                    <span className="when">{dueText(t)}</span>
                  </li>
                ))}
                {soon.length > DUE_ROWS && <li className="more">외 {soon.length - DUE_ROWS}건</li>}
              </ul>
            )}
          </div>
        </div>
      </section>

      <div className="main todo-board">
        <Panel
          area="list"
          title="남은 일"
          small={`${cells.find((c) => c.k === filter)?.mine.length ?? 0}건`}
          tools={
            <button type="button" className="add" aria-label="Add — 새 할 일" onClick={onCreate}>
              {PLUS}
              Add
            </button>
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

        <div className="rail">
          <Panel area="imp" title="중요" small={imp.length || undefined}>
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
            area="done"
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
        </div>
      </div>
    </Frame>
  )
}

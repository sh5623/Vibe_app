import { type ReactNode, useEffect, useState } from 'react'
import LatticeLoader from '@/components/react-bits/LatticeLoader'
import { springDone } from '@/components/react-bits/SpringCheck'
import { useTodoList, useUpdateTodo } from '@/hooks/use-morning-signal-todo'
import type { Todo, TodoStatus } from '../../../../api/morning-signal-todo'
import { SAVE_FAILED, StatusIcon, StatusSheet, statusClass } from './TodoSheets'
import {
  dueText,
  filterPending,
  isDueSoon,
  kstToday,
  type PendingFilter,
  pendingGroup,
  STATUS_LABEL,
  splitPending,
} from './todo-model'

// 「남은 일」 목록 — 보드(TodoBoard)의 남은 일 판 본문.
// 중요 표시는 제목 옆 별(★)뿐 — 진행 중 → 할 일 묶음에 섞여 들어가고, 따로 모은 목록은 「중요」 판에 있다.
// 거르기(전체·진행 중·할 일 — 요약 판의 칸)와 상태 시트를 열 할 일은 보드가 정한다(「중요」 판에서도 상태를 바꾸므로).

/** DONE 이 된 줄이 「남은 일」에서 빠지기까지 — 체크 모션(~0.45s) + 접힘(0.36s) + 여유 */
const LEAVE_MS = 850
const ENTER_MS = 900
/** 줄 끝 상태 칩 — 할 일 회색 · 진행 중 하늘 옅은 바탕 · 완료 하늘 짙은 글자. 빠지는 동안의 DONE 은 완료 */
const STATUS_PILL: Record<TodoStatus, string> = {
  todo: 'pill s-todo',
  in_progress: 'pill s-progress',
  done: 'pill s-done',
}

const STAR_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
  </svg>
)

type Group = 'progress' | 'todo'

interface Leaving {
  todo: Todo
  /** DONE 으로 바꾸기 전 상태 — 거르기에 맞는지 볼 때 */
  from: TodoStatus
  group: Group
  index: number
}

/** `YYYY-MM-DD` → `M/D` */
function md(date: string): string {
  const [, m = '', d = ''] = date.split('-')
  return `${Number(m)}/${Number(d)}`
}

/** 남은 일 줄의 작은 정보 — 등록일 · 마감 · 딸린 것 */
function rowMeta(t: Todo, today: string): ReactNode {
  const due = dueText(t)
  return (
    <>
      <span>{md(t.createdDate)} 등록</span>
      {due && <span className={isDueSoon(t, today) ? 'soon' : undefined}>마감 {due}</span>}
      {t.body && <span>메모</span>}
      {t.link && <span>링크</span>}
      {t.attachments.length > 0 && <span>첨부</span>}
    </>
  )
}

interface TodoRowProps {
  t: Todo
  /** 제목 아래 작은 정보 — span 을 나란히 두면 가운뎃점으로 이어진다 */
  meta: ReactNode
  /** 제목 옆 별 */
  star?: boolean
  className?: string
  onStatus: (t: Todo) => void
  onOpen: (id: string) => void
}

/** 할 일 한 줄 — 상태 동그라미 | 제목 + 작은 정보 | 상태 알약. 「남은 일」과 「중요」가 같이 쓴다 */
export function TodoRow({ t, meta, star, className, onStatus, onOpen }: TodoRowProps) {
  return (
    <li
      className={`trow s-${statusClass(t.status)}${className ? ` ${className}` : ''}`}
      data-id={t.id}
    >
      <button
        type="button"
        className="trow-ck"
        aria-label="상태 바꾸기"
        onClick={() => onStatus(t)}
      >
        <StatusIcon />
      </button>
      <button type="button" className="trow-tx" onClick={() => onOpen(t.id)}>
        <span className="trow-h">
          <span className="trow-tt">{t.title}</span>
          {star && (
            <span className="star" role="img" aria-label="중요">
              {STAR_ICON}
            </span>
          )}
        </span>
        <span className="trow-mt">{meta}</span>
      </button>
      <span className={STATUS_PILL[t.status]}>{STATUS_LABEL[t.status]}</span>
    </li>
  )
}

/** 목록 로더 — 회전 고리 대신 격자(react-bits LatticeLoader · 4×4 sweep, 초시계 없음). 라벨은 낭독용으로만 쓴다 */
export function TodoLoader({ label }: { label: string }) {
  return (
    <span className="todo-loader">
      <LatticeLoader
        idleOpacity={0.45}
        label={label}
        grid={4}
        pattern="sweep"
        cellSize={5}
        gap={3}
        showTimer={false}
      />
    </span>
  )
}

interface TodoListProps {
  onOpen: (id: string) => void
  /** 상태 거르기 — 전체 · 할 일 · 진행 중 */
  filter: PendingFilter
  /** 상태 시트를 연 할 일 */
  statusFor: Todo | null
  onStatusFor: (t: Todo | null) => void
  /** 방금 만든 할 일 — 등장 모션을 준다 */
  newId?: string | null
  onError?: (message: string) => void
  /** 남은 일 수(거르기와 무관)가 바뀔 때 — 하단 탭 TO-DO 배지용 */
  onPendingCount?: (n: number) => void
}

export default function TodoList({
  onOpen,
  filter,
  statusFor,
  onStatusFor,
  newId,
  onError,
  onPendingCount,
}: TodoListProps) {
  const list = useTodoList(true)
  const update = useUpdateTodo()
  const [leaving, setLeaving] = useState<Map<string, Leaving>>(new Map())
  const [entering, setEntering] = useState<Set<string>>(new Set())

  const today = kstToday(new Date())
  const pages = list.data?.pages ?? []
  const pendingAll = pages[0]?.pending ?? []
  const items = pages[0]?.items ?? []

  // 빠지는 중인 줄은 원래 자리에 남겨 두었다가 접는다
  const live = pendingAll.filter((t) => t.status !== 'done' && !leaving.has(t.id))
  const loaded = pages.length > 0
  // 탭 배지 — 목록을 받은 뒤에만 알린다(모르는 동안 0을 보이지 않게)
  useEffect(() => {
    if (loaded) onPendingCount?.(live.length)
  }, [loaded, live.length, onPendingCount])
  const split = splitPending(filterPending(live, filter))
  for (const l of leaving.values()) {
    if (filterPending([{ ...l.todo, status: l.from }], filter).length === 0) continue
    const arr = split[l.group]
    arr.splice(Math.min(l.index, arr.length), 0, l.todo)
  }
  const rest = [...split.progress, ...split.todo]

  const markEntering = (id: string) => {
    setEntering((s) => new Set(s).add(id))
    setTimeout(
      () =>
        setEntering((s) => {
          const n = new Set(s)
          n.delete(id)
          return n
        }),
      ENTER_MS
    )
  }

  const pick = (s: TodoStatus) => {
    const t = statusFor
    onStatusFor(null)
    if (!t || t.status === s) return
    if (s === 'done' && t.status !== 'done') {
      const group: Group = pendingGroup(t)
      const index = split[group].findIndex((x) => x.id === t.id)
      setLeaving((m) =>
        new Map(m).set(t.id, { todo: { ...t, status: 'done' }, from: t.status, group, index })
      )
      // DONE이 되는 순간 스프링(react-bits SpringCheck) — 줄이 .s-done 으로 다시 그려진 다음 프레임에 건다(저장은 아래에서 바로 보낸다)
      requestAnimationFrame(() =>
        springDone(document.querySelectorAll(`.ms .trow[data-id="${CSS.escape(t.id)}"]`))
      )
      setTimeout(
        () =>
          setLeaving((m) => {
            const n = new Map(m)
            n.delete(t.id)
            return n
          }),
        LEAVE_MS
      )
    } else {
      markEntering(t.id)
    }
    update.mutate(
      { id: t.id, patch: { status: s } },
      {
        onError: (e) => {
          if (e.code !== 'LOCKED_SESSION') onError?.(SAVE_FAILED)
        },
      }
    )
  }

  if (list.isPending) return <TodoLoader label="불러오는 중" />
  if (list.isError && !list.data) return <p className="empty">목록을 불러오지 못했어요</p>

  const row = (t: Todo) => (
    <TodoRow
      key={t.id}
      t={t}
      meta={rowMeta(t, today)}
      star={t.important}
      className={
        leaving.has(t.id) ? 'leaving' : entering.has(t.id) || t.id === newId ? 'enter' : undefined
      }
      onStatus={onStatusFor}
      onOpen={onOpen}
    />
  )

  return (
    <div className="todo-pending" id="td-pending">
      {live.length === 0 && leaving.size === 0 ? (
        <p className="empty">
          남은 일이 없어요.{' '}
          {items.length === 0 ? 'Add로 첫 할 일을 넣어 보세요.' : 'Add로 다음 할 일을 넣어 보세요.'}
        </p>
      ) : rest.length === 0 ? (
        <p className="empty">이 상태의 할 일이 없어요.</p>
      ) : (
        <ul className="tasks">{rest.map(row)}</ul>
      )}
      <StatusSheet todo={statusFor} onPick={pick} onClose={() => onStatusFor(null)} />
    </div>
  )
}

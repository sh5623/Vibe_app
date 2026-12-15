import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useMsDay, useMsDays } from '@/hooks/use-morning-signal'
import { useTodoList, useTodoSession } from '@/hooks/use-morning-signal-todo'
import type { Route } from './+types/morning-signal'
import AddToTodo from './morning-signal/AddToTodo'
import { DateButton, DateStep } from './morning-signal/Header'
import { alertItems, pickInitialDate, storiesOf } from './morning-signal/model'
import NewsBoard, { jumpToPanel, openStory } from './morning-signal/NewsBoard'
import NewsSky from './morning-signal/NewsSky'
import Sky, { SkyMessage, SkyWait } from './morning-signal/Sky'
import { dueWithin, kstToday } from './morning-signal/todo/todo-model'
import { useMsLayout } from './morning-signal-layout'

const EMPTY = {
  title: '아직 저장된 뉴스가 없어요',
  text: '매일 아침 7시 전에 첫 브리핑이 들어와요.',
}
const TOAST_MS = 3000
const ERROR = { title: '데이터를 불러오지 못했어요', text: '연결을 확인하고 새로고침해 주세요.' }

export function meta(_: Route.MetaArgs) {
  return [{ title: 'Morning Signal | Vibe' }]
}

export default function MorningSignal() {
  const navigate = useNavigate()
  const daysQ = useMsDays()
  const days = daysQ.data
  const [cur, setCur] = useState<string | null>(null)

  // 처음 한 번은 해시가 가리키는 날짜(없으면 최신)로 정하고, 이후 목록에서 사라지면 최신으로 옮긴다.
  // 렌더 중 setState — 이전 렌더 정보로 상태를 맞추는 React 권장 패턴(커밋 전에 다시 렌더된다).
  const last = days?.at(-1)
  if (days && last) {
    const next =
      cur === null
        ? (pickInitialDate(days, window.location.hash.slice(1)) ?? last.date)
        : days.some((d) => d.date === cur)
          ? cur
          : last.date
    if (next !== cur) setCur(next)
  }

  // 날짜가 바뀔 때마다 해시를 맞춘다(레퍼런스 history.replaceState — 스크롤은 건드리지 않는다)
  useEffect(() => {
    if (cur && window.location.hash !== `#${cur}`) {
      navigate({ hash: cur }, { replace: true, preventScrollReset: true })
    }
  }, [cur, navigate])

  const go = (date: string) => {
    if (days?.some((d) => d.date === date)) setCur(date)
  }

  // 목록의 updatedAt 이 바뀌면 키가 바뀌어 그날 상세를 새로 받는다(레퍼런스 lastStamp)
  const curDay = days?.find((d) => d.date === cur)
  const dayQ = useMsDay(curDay ? curDay.date : null, curDay?.updatedAt)
  // 날짜를 옮기는 동안은 직전 날짜의 상세가 placeholder 로 남는다 — 화면은 view.day.date 기준으로 그린다
  const view = dayQ.data

  // TanStack v5 는 백그라운드 재조회가 실패해도 data 를 남긴 채 isError 를 켠다.
  // 보여 줄 데이터가 없을 때만 오류 화면을 띄우고, 이미 그린 화면은 그대로 둔다.
  const failed = (daysQ.isError && !days) || (dayQ.isError && !view)
  const state = failed ? ERROR : days?.length === 0 ? EMPTY : null

  const stories = useMemo(() => (view ? storiesOf(view.feeds) : []), [view])
  const { setTodoCount } = useMsLayout()

  // 챙길 것의 마감 임박 할 일 — 세션이 풀려 있을 때만(잠겨 있으면 PIN 을 묻지 않고 그냥 뺀다)
  const unlocked = useTodoSession().data?.unlocked === true
  const todos = useTodoList(unlocked)
  const pendingTodos = todos.data?.pages[0]?.pending
  const dueSoon = useMemo(() => {
    const today = kstToday(new Date())
    return (pendingTodos ?? []).filter((t) => dueWithin(t, today, 1))
  }, [pendingTodos])

  // 하단 탭 TO-DO 배지 — 목록을 받은 뒤에만(모르는 동안 낡은 값·0 을 보이지 않게), 잠기면 뺀다
  const pendingCount = pendingTodos ? pendingTodos.filter((t) => t.status !== 'done').length : null
  useEffect(
    () => setTodoCount(unlocked && pendingCount !== null ? pendingCount : null),
    [unlocked, pendingCount, setTodoCount]
  )

  // 「TO-DO에 담았어요」·저장 실패 토스트(TO-DO 화면과 같은 todo-toast)
  const [toast, setToast] = useState<{ message: string; key: number } | null>(null)
  const notify = useCallback((message: string) => setToast({ message, key: Date.now() }), [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), TOAST_MS)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <>
      {state ? (
        // 목록은 받았는데 그날 상세만 실패했으면 다른 날짜로 옮겨 갈 수 있게 날짜 이동을 남긴다
        <Sky full step={days && cur && <DateStep days={days} cur={cur} onGo={go} />}>
          {days && cur && <DateButton days={days} cur={cur} onGo={go} />}
          <SkyMessage {...state} />
        </Sky>
      ) : days && cur && view ? (
        <>
          <NewsSky
            days={days}
            cur={cur}
            day={view.day}
            feeds={view.feeds}
            stories={stories}
            alerts={alertItems(view.feeds, dueSoon)}
            onGo={go}
            onPick={openStory}
            onJump={jumpToPanel}
          />
          <NewsBoard
            date={view.day.date}
            feeds={view.feeds}
            stories={stories}
            renderAdd={(g) => <AddToTodo item={g} onNotify={notify} />}
          />
        </>
      ) : (
        <Sky full>
          <SkyWait label="신호 수신 중" />
        </Sky>
      )}
      <div className={`todo-toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        {toast?.message}
      </div>
    </>
  )
}

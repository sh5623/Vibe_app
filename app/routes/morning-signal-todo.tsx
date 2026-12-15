import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTodoSession } from '@/hooks/use-morning-signal-todo'
import type { Route } from './+types/morning-signal-todo'
import { DEFAULT_SKY } from './morning-signal/model'
import { TopBar } from './morning-signal/Nav'
import { useMsRoot } from './morning-signal/Shell'
import PinGate from './morning-signal/todo/PinGate'
import TodoBoard from './morning-signal/todo/TodoBoard'
import { CreateSheet, DetailSheet } from './morning-signal/todo/TodoSheets'
import { useMsLayout } from './morning-signal-layout'

const TOAST_MS = 3000
const NEW_ROW_MS = 900

export function meta(_: Route.MetaArgs) {
  return [{ title: 'TO-DO | Morning Signal' }, { name: 'robots', content: 'noindex, nofollow' }]
}

export default function MorningSignalTodo() {
  const session = useTodoSession()
  const root = useMsRoot()
  const unlocked = session.data?.unlocked === true

  const [creating, setCreating] = useState(false)
  const [detailId, setDetailId] = useState<string | null>(null)
  const [newId, setNewId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ message: string; key: number } | null>(null)
  const [pending, setPending] = useState<number | null>(null)

  const notify = useCallback((message: string) => setToast({ message, key: Date.now() }), [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), TOAST_MS)
    return () => clearTimeout(t)
  }, [toast])
  useEffect(() => {
    if (!newId) return
    const t = setTimeout(() => setNewId(null), NEW_ROW_MS)
    return () => clearTimeout(t)
  }, [newId])
  // 잠기면(세션 만료) 열린 시트를 닫는다
  useEffect(() => {
    if (!unlocked) {
      setCreating(false)
      setDetailId(null)
      setPending(null)
    }
  }, [unlocked])
  // TO-DO 배지(하늘 띠의 보기 전환 · 하단 탭 바)
  const { setTodoCount, setSky } = useMsLayout()
  useEffect(() => setTodoCount(unlocked ? pending : null), [unlocked, pending, setTodoCount])
  // 잠금 화면에는 하늘 띠가 없다 — 고른 탭의 색을 기본값으로 돌린다
  useLayoutEffect(() => {
    if (!unlocked) setSky(DEFAULT_SKY)
  }, [unlocked, setSky])

  // 토스트는 시트 위에 떠야 한다 — 시트와 같은 .ms 루트로 포털
  const toastEl = (
    <div className={`todo-toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
      {toast?.message}
    </div>
  )

  return (
    <>
      {unlocked ? (
        <>
          <TodoBoard
            onOpen={setDetailId}
            onCreate={() => setCreating(true)}
            newId={newId}
            onError={notify}
            onPendingCount={setPending}
          />
          <CreateSheet
            open={creating}
            onClose={() => setCreating(false)}
            onCreated={(t) => setNewId(t.id)}
            notify={notify}
          />
          <DetailSheet id={detailId} onClose={() => setDetailId(null)} notify={notify} />
        </>
      ) : (
        // PIN 화면은 개편 전 모습(옅은 배경 · 카드)을 그대로 둔다 — 로고·보기 전환만 새 모양(2026-12-15 사용자 결정)
        <div className="ms-lock">
          <div className="aurora" aria-hidden="true" />
          <header className="ms-in">
            <TopBar view="todo" todoCount={null} heading />
          </header>
          <main>
            {!session.isPending && (
              <PinGate
                lockedUntil={session.data?.lockedUntil ?? null}
                configError={session.error?.code === 'TODO_NOT_CONFIGURED'}
              />
            )}
          </main>
        </div>
      )}
      {root ? createPortal(toastEl, root) : toastEl}
    </>
  )
}

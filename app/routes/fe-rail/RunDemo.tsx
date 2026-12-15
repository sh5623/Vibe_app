import { useEffect, useRef, useState } from 'react'
import { type Copy, type Lang, type Phase, QUESTIONS, TRANSCRIPT, type TxKind } from './content'

/* 시그니처 — 방문자가 사람 몫인 두 번(«풀 자동» · «예»)을 직접 눌러야 PR 창이 뜨는 터미널.
 * 다른 선택지는 fe-rail 이 실제로 하는 대로 멈추거나(구현만 · 아니요) 다시 묻는다(스펙 수정).
 * 모션 최소화면 처음부터 끝난 상태(두 답 · PR 창 · 승인 2 / 2)를 보여 주고, «처음부터 다시»로 줄이 즉시 나오게 눌러 볼 수 있다. */

interface Shown {
  id: number
  kind: TxKind
  text: string
}
type Mode = 'play' | 'final'

const PHASES: readonly Phase[] = ['spec', 'build', 'review', 'pr']
/** 단계 띠에서 사람 승인 매듭이 붙는 자리 — 스펙 뒤(구현할까요?) · 리뷰 뒤(커밋할까요?) */
const KNOT_AFTER: Partial<Record<Phase, 1 | 2>> = { spec: 1, review: 2 }

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

export function RunDemo({ lang, t }: { lang: Lang; t: Copy['demo'] }) {
  const reduced = useReducedMotion()
  const [mode, setMode] = useState<Mode>(reduced ? 'final' : 'play')
  const [run, setRun] = useState(0)
  const [lines, setLines] = useState<Shown[]>([])
  const [asking, setAsking] = useState<0 | 1 | null>(null)
  const [stopped, setStopped] = useState(false)
  const [approved, setApproved] = useState(0)
  const [phase, setPhase] = useState(0)
  const [prOpen, setPrOpen] = useState(false)
  const pickRef = useRef<((choice: number) => void) | null>(null)
  const againRef = useRef<(() => void) | null>(null)
  const touchedRef = useRef(false)
  const logRef = useRef<HTMLDivElement>(null)
  const firstOptRef = useRef<HTMLButtonElement>(null)
  const againBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (reduced) setMode('final')
  }, [reduced])

  useEffect(() => {
    let alive = true
    let seq = run * 1000
    const tx = TRANSCRIPT[lang]
    const instant = mode === 'final' || reduced
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        setTimeout(resolve, instant ? 0 : ms)
      })
    const push = (kind: TxKind, text: string) => {
      if (!alive) return
      seq += 1
      const id = seq
      setLines((prev) => [...prev, { id, kind, text }])
    }
    const playRange = async (from: number, to: number) => {
      for (let i = from; i < to; i++) {
        const line = tx[i]
        if (!alive || !line) return false
        push(line.kind, line.text)
        await wait(line.kind === 'cmd' ? 480 : 360)
      }
      return alive
    }
    const choose = (q: 0 | 1) =>
      new Promise<number>((resolve) => {
        pickRef.current = resolve
        setAsking(q)
      })
    const ask = async (q: 0 | 1) => {
      const question = QUESTIONS[q]
      const prompt = tx[question.at]
      if (!prompt) return false
      for (;;) {
        push('ask', prompt.text)
        const choice = await choose(q)
        if (!alive) return false
        const branch = choice > 0 ? question.branches[choice - 1] : undefined
        if (!branch) return true
        push('ans', branch.answer[lang])
        await wait(360)
        push('info', branch.result[lang])
        await wait(360)
        if (!alive) return false
        if (branch.kind === 'reask') continue
        setStopped(true)
        await new Promise<void>((resolve) => {
          againRef.current = resolve
        })
        if (!alive) return false
        setStopped(false)
        setLines((prev) => prev.slice(0, -3))
      }
    }

    touchedRef.current = false
    setAsking(null)
    setStopped(false)
    pickRef.current = null
    againRef.current = null
    if (mode === 'final') {
      setLines(tx.map((line, i) => ({ id: seq + i, kind: line.kind, text: line.text })))
      setApproved(2)
      setPhase(PHASES.length)
      setPrOpen(true)
      return () => {
        alive = false
      }
    }
    setLines([])
    setApproved(0)
    setPhase(0)
    setPrOpen(false)
    const play = async () => {
      await wait(500)
      if (!(await playRange(0, QUESTIONS[0].at))) return
      if (!(await ask(0))) return
      setApproved(1)
      setPhase(1)
      if (!(await playRange(QUESTIONS[0].at + 1, QUESTIONS[1].at))) return
      setPhase(2)
      await wait(800)
      if (!alive || !(await ask(1))) return
      setApproved(2)
      setPhase(3)
      if (!(await playRange(QUESTIONS[1].at + 1, tx.length))) return
      setPhase(PHASES.length)
      setPrOpen(true)
    }
    void play()
    return () => {
      alive = false
    }
  }, [lang, mode, run, reduced])

  // 터미널 안에서만 끝으로 내린다(페이지는 스크롤하지 않는다)
  useEffect(() => {
    const log = logRef.current
    if (log && lines.length + (asking === null ? 0 : 1) + (stopped ? 1 : 0) > 0)
      log.scrollTop = log.scrollHeight
  }, [lines, asking, stopped])

  // 방문자가 누른 뒤에만 다음 선택지로 초점을 옮긴다(처음 들어왔을 때 초점을 뺏지 않는다)
  useEffect(() => {
    if (asking !== null && touchedRef.current) firstOptRef.current?.focus({ preventScroll: true })
  }, [asking])
  useEffect(() => {
    if (stopped && touchedRef.current) againBtnRef.current?.focus({ preventScroll: true })
  }, [stopped])

  const onPick = (choice: number) => {
    touchedRef.current = true
    const resolve = pickRef.current
    pickRef.current = null
    setAsking(null)
    resolve?.(choice)
  }
  const onAgain = () => {
    touchedRef.current = true
    const resolve = againRef.current
    againRef.current = null
    resolve?.()
  }
  const onReplay = () => {
    setMode('play')
    setRun((n) => n + 1)
  }

  const question = asking === null ? null : QUESTIONS[asking]
  const promptText = question ? (TRANSCRIPT[lang][question.at]?.text ?? '') : ''

  return (
    <div className="fr-stage">
      <div className="fr-strip">
        {PHASES.map((p, i) => {
          const knot = KNOT_AFTER[p]
          const state = i < phase ? 'is-done' : i === phase ? 'is-on' : ''
          return (
            <span key={p} className="fr-strip-part">
              <span className={`fr-seg fr-seg--${p} ${state}`}>{t.phases[p]}</span>
              {knot ? (
                <span
                  className={`fr-knot${approved >= knot ? ' is-done' : ''}`}
                  title={`${t.you} ${knot}`}
                >
                  {knot}
                </span>
              ) : null}
            </span>
          )
        })}
        <span className="fr-counter">
          {t.approvals} <b>{approved}</b> / 2
        </span>
      </div>

      <div className="fr-win fr-term">
        <div className="fr-winbar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{t.termTitle}</span>
        </div>
        <div className="fr-log" ref={logRef} role="log" aria-label={t.termTitle}>
          {lines.map((line) => (
            <div
              key={line.id}
              className={`fr-ln fr-ln--${line.kind}${mode === 'play' ? ' is-new' : ''}`}
            >
              {line.text}
            </div>
          ))}
          {question ? (
            <fieldset className="fr-opts">
              <legend className="fr-sr">{promptText}</legend>
              {question.choices.map((c, i) => (
                <button
                  key={c.label.en}
                  ref={i === 0 ? firstOptRef : undefined}
                  type="button"
                  className={`fr-opt${i === 0 ? ' is-go' : ''}`}
                  onClick={() => onPick(i)}
                >
                  <span aria-hidden="true">{i === 0 ? '❯ ' : '  '}</span>
                  <b>{c.label[lang]}</b>
                  {c.hint[lang] ? `: ${c.hint[lang]}` : ''}
                </button>
              ))}
            </fieldset>
          ) : null}
          {stopped ? (
            <div className="fr-stopnote">
              <span>{t.stopNote}</span>
              <button ref={againBtnRef} type="button" className="fr-again" onClick={onAgain}>
                {t.again}
              </button>
            </div>
          ) : null}
          {prOpen && mode === 'play' ? <span className="fr-caret" aria-hidden="true" /> : null}
        </div>
      </div>

      <div className={`fr-win fr-pr${prOpen ? ' is-open' : ''}`} aria-hidden={!prOpen}>
        <div className="fr-winbar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>github.com · you/your-app · #42</span>
        </div>
        <div className="fr-pr-body">
          <span className="fr-badge">{t.draft}</span>
          <p className="fr-pr-title">
            {t.prTitle} <em>#42</em>
          </p>
          <p className="fr-pr-meta">{t.prMeta}</p>
          <p className="fr-pr-checks">{t.prChecks}</p>
        </div>
      </div>

      <div className="fr-under">
        <span>{t.tryHint}</span>
        <button type="button" className="fr-replay" onClick={onReplay}>
          {t.replay}
        </button>
      </div>
    </div>
  )
}

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  currentMoment,
  type Design,
  describePick,
  isSelection,
  type Mix,
  MOMENTS,
  readShop,
  type Selection,
} from './live-shop'

const names = ['Studio', 'Inside pocket']
const choices = [0, 1] as const
const letter = (id: Design) => (id ? 'B' : 'A')
const mixFor = (layout: Design): Mix => ({ layout, type: layout, palette: layout })

export function Compare({
  url,
  mix,
  setMix,
}: {
  url: string
  mix: Mix | null
  setMix: (value: Mix | null) => void
}) {
  const [sources, setSources] = useState<string[]>()
  const [selection, setSelection] = useState<Selection>(MOMENTS[0])
  const [active, setActive] = useState<Design>(1)
  const [failed, setFailed] = useState(false)
  const [weak, setWeak] = useState(false)
  const frames = useRef<(HTMLIFrameElement | null)[]>([])
  const serial = useRef(0)
  const mixer = useRef<HTMLHeadingElement>(null)
  const picks = useRef<(HTMLButtonElement | null)[]>([])
  const wrapper = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(url, { signal: ctrl.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Preview unavailable')
        return res.text()
      })
      .then((html) => {
        if (!ctrl.signal.aborted) setSources(readShop(html))
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setFailed(true)
      })
    return () => ctrl.abort()
  }, [url])

  useEffect(() => {
    const parent = wrapper.current
    if (!parent || !sources) return
    const observer = new ResizeObserver((entries) => {
      for (const { target, contentRect } of entries) {
        if (contentRect.width > 0)
          (target as HTMLElement).style.setProperty('--scale', String(contentRect.width / 390))
      }
    })
    for (const box of parent.querySelectorAll('.shop-screen')) observer.observe(box)
    return () => observer.disconnect()
  }, [sources])

  const setMoment = useCallback((next: Selection, except?: number) => {
    setSelection(next)
    frames.current.forEach((frame, i) => {
      if (i !== except)
        frame?.contentWindow?.postMessage(
          { kind: 'sling-select', ...next, reset: except === undefined },
          '*'
        )
    })
  }, [])

  useEffect(() => {
    const receive = (e: MessageEvent) => {
      const index = frames.current.findIndex((el) => el && el.contentWindow === e.source)
      if (index < 0) return
      const message = e.data
      if (message?.kind === 'sling-choice' && isSelection(message)) {
        const { size, color, item } = message as Selection
        setMoment({ size, color, item }, index)
      }
      if (
        message?.kind === 'sp-preview' &&
        message.seq === serial.current &&
        index === mix?.layout
      ) {
        setWeak(!message.applied || message.overflow || message.weak)
      }
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [mix, setMoment])

  useEffect(() => {
    const seq = ++serial.current
    setWeak(false)
    frames.current.forEach((frame, i) => {
      const style = mix?.layout === i ? mix : null
      frame?.contentWindow?.postMessage(
        { kind: 'sp-change', type: style?.type ?? i, palette: style?.palette ?? i, seq },
        '*'
      )
    })
  }, [mix])

  function revealDemo() {
    const box = wrapper.current
    if (!box || window.innerWidth > 940) return
    const top = box.getBoundingClientRect().top
    if (top < 72 || top > 120) box.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  function pick(layout: Design) {
    setActive(layout)
    setMix(mixFor(layout))
    requestAnimationFrame(() => {
      revealDemo()
      mixer.current?.focus({ preventScroll: true })
    })
  }
  function compare() {
    setMix(null)
    requestAnimationFrame(() => picks.current[active]?.focus({ preventScroll: true }))
  }

  const sold = currentMoment(selection) === 'Sold out'
  return (
    <section className="hero" aria-labelledby="pick-title">
      <div className="mesh" aria-hidden="true" />
      <div className="hero-copy">
        <p className="kick">Design skill for Claude Code &amp; Codex</p>
        <h1 id="pick-title">
          Pick before
          <br />
          it’s <span className="stk k-violet">built.</span>
        </h1>
        <p className="lede">
          Give your agent one brief. Compare working designs, mix their type and colors, then check
          that your choices survive the build.
        </p>
        <div className="ctas">
          {!mix && !failed && (
            <button
              type="button"
              className="btn btn-ink btn-lg"
              onClick={() => {
                setMoment(sold ? MOMENTS[0] : MOMENTS[1])
                revealDemo()
              }}
            >
              {sold ? (
                <>
                  Reset demo <RotateCcw aria-hidden="true" />
                </>
              ) : (
                <>
                  Try the demo <ArrowRight aria-hidden="true" />
                </>
              )}
            </button>
          )}
          {mix ? (
            <a className="btn btn-ghost btn-lg" href={url} target="_blank" rel="noreferrer">
              Full board <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <a className="btn btn-ghost btn-lg" href="#install">
              Install
            </a>
          )}
          {mix && (
            <a className="replay-link" href="#replay">
              See the replay ↓
            </a>
          )}
        </div>
        <p className="hero-hint" aria-live="polite">
          {failed
            ? 'Open the standalone demo in a new tab.'
            : mix
              ? 'Use your pick to shape the first prompt for your project.'
              : sold
                ? '5 L Lake is sold out in both. Pick a design to mix its style.'
                : 'Watch the 5 L bag sell out. No sign-in needed.'}
        </p>
      </div>
      <section
        ref={wrapper}
        className="shop-demo"
        aria-label="Live product page comparison"
        data-active={active}
      >
        {failed ? (
          <a className="shop-backup" href={url} target="_blank" rel="noreferrer">
            <img src="/showpiece-assets/live-mix.png" alt="Switch sling comparison" />
            Open the standalone board <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <>
            <div className="shop-controls">
              <span className="shop-caption">
                <i aria-hidden="true" /> Live demo
              </span>
              <fieldset className="shop-states" disabled={!sources}>
                <legend className="vh">Show the same state in both designs</legend>
                {MOMENTS.map((m) => (
                  <button
                    type="button"
                    key={m.label}
                    aria-pressed={m.label === currentMoment(selection)}
                    onClick={() => {
                      setMoment(m)
                      revealDemo()
                    }}
                  >
                    {m.label}
                  </button>
                ))}
              </fieldset>
              {!mix && (
                <fieldset className="shop-tabs">
                  <legend className="vh">Switch designs</legend>
                  {choices.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active === id}
                      aria-label={`Show ${letter(id)} · ${names[id]}`}
                      onClick={() => {
                        setActive(id)
                        revealDemo()
                      }}
                    >
                      <b>{letter(id)}</b>
                    </button>
                  ))}
                </fieldset>
              )}
            </div>
            <div className="shop-pair">
              {choices.map((id) => (
                <div
                  key={id}
                  className="shop-card"
                  data-side={id}
                  hidden={!!mix && mix.layout !== id}
                >
                  <div className="shop-head">
                    <span>
                      <b>{letter(id)}</b> {names[id]}
                    </span>
                    {mix?.layout === id ? (
                      <button className="shop-pick" type="button" onClick={compare}>
                        <ArrowLeft size={15} aria-hidden="true" /> Compare
                      </button>
                    ) : (
                      <button
                        ref={(el) => {
                          picks.current[id] = el
                        }}
                        disabled={!sources}
                        className="shop-pick"
                        type="button"
                        onClick={() => pick(id)}
                      >
                        Pick {letter(id)} <SlidersHorizontal size={15} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <div className="shop-screen">
                    <img
                      alt=""
                      aria-hidden="true"
                      width={546}
                      height={1182}
                      src={`/showpiece-assets/boards/shop-${id === 0 ? 'a' : 'b'}-phone.jpg`}
                    />
                    {sources?.[id] ? (
                      <iframe
                        title={`Design ${letter(id)} · ${names[id]}`}
                        sandbox="allow-scripts"
                        srcDoc={sources[id]}
                        ref={(el) => {
                          frames.current[id] = el
                        }}
                        onLoad={(e) => {
                          const frame = e.currentTarget.contentWindow
                          frame?.postMessage(
                            {
                              kind: 'sling-select',
                              size: selection.size,
                              color: selection.color,
                              item: selection.item,
                            },
                            '*'
                          )
                          if (mix?.layout === id)
                            frame?.postMessage(
                              {
                                kind: 'sp-change',
                                type: mix.type,
                                palette: mix.palette,
                                seq: serial.current,
                              },
                              '*'
                            )
                        }}
                      />
                    ) : null}
                  </div>
                </div>
              ))}
              {mix && (
                <div className="shop-mixer">
                  <h3 ref={mixer} tabIndex={-1}>
                    Mix design {letter(mix.layout)}
                  </h3>
                  <p>
                    Keep the layout. Borrow the type or colors from{' '}
                    {letter(mix.layout === 0 ? 1 : 0)}.
                  </p>
                  {(['type', 'palette'] as const).map((field) => (
                    <fieldset key={field}>
                      <legend>{field === 'type' ? 'Typography' : 'Colors'}</legend>
                      {choices.map((id) => (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={mix[field] === id}
                          aria-label={`${field === 'type' ? 'Typography' : 'Colors'} from ${letter(id)}`}
                          onClick={() => setMix({ ...mix, [field]: id })}
                        >
                          {field === 'type' ? (
                            <span className={id ? 'type-b' : 'type-a'}>Aa</span>
                          ) : (
                            <i className={id ? 'swatch-b' : 'swatch-a'} aria-hidden="true" />
                          )}
                          {letter(id)} {mix[field] === id && <Check size={15} aria-hidden="true" />}
                        </button>
                      ))}
                    </fieldset>
                  ))}
                  <div aria-live="polite" className="shop-reply">
                    <b>{weak ? 'Check this mix' : 'Your pick'}</b>
                    <p>
                      {weak
                        ? 'Check the contrast and layout in the full board before choosing.'
                        : `${describePick(mix)}. Your first prompt now includes this direction.`}
                    </p>
                  </div>
                  <div className="shop-next">
                    {!weak && <a href="#install">Use this pick ↓</a>}
                    <button
                      className="shop-reset"
                      type="button"
                      onClick={() => setMix(mixFor(mix.layout))}
                    >
                      Reset style
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </section>
  )
}

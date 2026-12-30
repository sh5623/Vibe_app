import { ArrowUp, ArrowUpRight, Download, Maximize2, X } from 'lucide-react'
import { type CSSProperties, type ReactNode, type Ref, useEffect, useRef, useState } from 'react'
import type { LinksFunction } from 'react-router'
import type { Route } from './+types/showpiece'
import { Compare } from './showpiece/Compare'
import { firstBrief, type Mix, readBoard } from './showpiece/live-shop'
import './showpiece/showpiece.css'
import './showpiece/compare.css'

/* /showpiece — 디자인 스킬 showpiece 소개 랜딩.
 * 방향: .showpiece/showpiece-landing/DIRECTION.md (a + c 혼합 «Sticker board × Timeline»).
 * 스토리는 스크롤 위치로 보드 요소의 클래스만 바꾼다(React 상태 없음) — 스크롤마다 다시 그리지 않기 위해서다.
 * 데모 시안 a·b·c와 비교 보드는 showpiece 레포 examples/demo-job/concepts 의 사본이다. */

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Boldonse&family=Work+Sans:wght@400..700&family=Space+Mono:wght@400;700&display=swap',
  },
]

// 공유 미리보기(OG)는 여기가 아니라 scripts/social-shells.mjs 가 셸 사본에 넣는다 — title·description 을 바꾸면 거기도 같이 바꾼다.
export function meta(_: Route.MetaArgs) {
  return [
    { title: 'showpiece | Claude Code · Codex Skill' },
    {
      name: 'description',
      content:
        'Try working designs, mix type and colors live, then check that the interactions you approved still work after Claude Code or Codex builds the screen.',
    },
  ]
}

const GITHUB_URL = 'https://github.com/sh5623/showpiece'
const ASSETS = '/showpiece-assets'
const BOARD_URL = `${ASSETS}/demo/showpiece.html`
const MIX_URL = `${ASSETS}/boards/shop.html`
const DEMO = {
  a: `${ASSETS}/demo/a.html`,
  b: `${ASSETS}/demo/b.html`,
  c: `${ASSETS}/demo/c.html`,
} as const
type ConceptId = keyof typeof DEMO
const CONCEPT_IDS: readonly ConceptId[] = ['a', 'b', 'c']

/** 데모 시안을 measure.mjs 로 잰 결과(2026-12-14, 1440·768·390) */
const FINAL: Record<ConceptId, { name: string; verdict: string }> = {
  a: { name: 'Chart recorder', verdict: '7 pass · 2 need a reason' },
  b: { name: 'Cone pack', verdict: '8 pass · 1 needs a reason' },
  c: { name: 'Long night', verdict: '7 pass · 2 need a reason' },
}

const CAPS: readonly (readonly [string, string, string])[] = [
  ['00', 'One prompt', 'Where most agents start coding.'],
  ['01', 'Ask', 'Up to five questions per round, each with a suggested answer.'],
  ['02', 'Scout', 'Study real sites or use the local material you have.'],
  ['03', 'Draw three', 'Check the first view on desktop and phone before choosing.'],
  ['04', 'You pick', 'Mix type and color live. Confirm the direction before your agent builds it.'],
  ['05', 'Build', 'Your stack. Real states. One bold move.'],
  ['06', 'Check', 'Replay approved actions in the build. Review the design with fresh eyes.'],
]
const LAST_STAGE = 6

const QUESTIONS: readonly { cls: string; at: string; r: string; q: string; a: ReactNode }[] = [
  {
    cls: 'q1',
    at: '.06',
    r: '-2deg',
    q: 'Who is it for?',
    a: (
      <>
        Potters who fire at home <em>RECOMMENDED</em>
      </>
    ),
  },
  {
    cls: 'q2',
    at: '.26',
    r: '1.5deg',
    q: 'What should it never look like?',
    a: 'Beige. Hands in clay.',
  },
  { cls: 'q3', at: '.46', r: '-1deg', q: 'Three mood words?', a: 'Precise · bold · cinematic' },
]

const REFS: readonly {
  k: string
  kind: string
  type: string
  x: number
  y: number
  r: number
  at: string
}[] = [
  { k: 'k-sky', kind: 'Brand shop', type: 'Roobert 120 / 500', x: 4, y: 16, r: -9, at: '0' },
  {
    k: 'k-pink',
    kind: 'Newsletter tool',
    type: 'Inter 84 + pixel 118',
    x: 36,
    y: 9,
    r: 6,
    at: '.08',
  },
  { k: 'k-ink', kind: 'Studio site', type: 'Acumin Wide 32', x: 72, y: 16, r: -5, at: '.16' },
  { k: 'k-lime', kind: 'Meeting app', type: 'DieGrotesk 108', x: 10, y: 42, r: 7, at: '.24' },
  {
    k: 'k-mint',
    kind: 'Motion tool',
    type: 'TWK Lausanne 80 / 800',
    x: 44,
    y: 36,
    r: -7,
    at: '.32',
  },
  {
    k: 'k-peach',
    kind: 'Animation tool',
    type: 'Orbitron 48 / 900',
    x: 70,
    y: 44,
    r: 10,
    at: '.4',
  },
  {
    k: 'k-violet',
    kind: 'Site builder',
    type: 'GT Walsheim 54 / 500',
    x: 22,
    y: 66,
    r: -4,
    at: '.48',
  },
]

const MEASURES: readonly {
  k: string
  at: string
  x: number
  y: number
  r: string
  body: ReactNode
}[] = [
  {
    k: 'k-mint',
    at: '.24',
    x: 0,
    y: 52,
    r: '-3deg',
    body: (
      <>
        Body contrast<b>7.16</b>
      </>
    ),
  },
  {
    k: 'k-mint',
    at: '.34',
    x: 58,
    y: 50,
    r: '4deg',
    body: (
      <>
        Overflow at 390<b>0</b>
      </>
    ),
  },
  {
    k: 'k-lime',
    at: '.44',
    x: 30,
    y: 61,
    r: '2deg',
    body: (
      <>
        Motion<b>150 ms</b>
      </>
    ),
  },
  {
    k: 'k-mint',
    at: '.54',
    x: 2,
    y: 71,
    r: '1.5deg',
    body: (
      <>
        Heading ratio<b>5.12</b>
      </>
    ),
  },
  {
    k: 'k-pink',
    at: '.64',
    x: 40,
    y: 78,
    r: '-2.5deg',
    body: '2 of 5 taps under 44 px → needs a reason',
  },
]

const SAMPLES: readonly {
  id: string
  name: string
  tool: 'Claude Code' | 'Codex'
  sub: string
  href: string
  r: string
  mixed: boolean
}[] = [
  {
    id: 'sticker-board',
    name: 'Sticker board',
    tool: 'Claude Code',
    sub: 'Concept a',
    href: `${ASSETS}/samples/sticker-board.html`,
    r: '-2deg',
    mixed: true,
  },
  {
    id: 'timeline',
    name: 'Timeline',
    tool: 'Claude Code',
    sub: 'Concept c',
    href: `${ASSETS}/samples/timeline.html`,
    r: '1.5deg',
    mixed: true,
  },
  {
    id: 'proof-deck',
    name: 'The proof deck',
    tool: 'Codex',
    sub: 'Concept a',
    href: `${ASSETS}/samples/proof-deck.html`,
    r: '-1deg',
    mixed: false,
  },
]

const WHY: readonly { k: string; r: string; t: string; d: string }[] = [
  {
    k: 'k-sky',
    r: '-2deg',
    t: 'Asks first',
    d: 'Up to five questions per round, each with a suggested answer.',
  },
  {
    k: 'k-lime',
    r: '1.5deg',
    t: 'References',
    d: 'Study live sites when available. Offline, start with local examples or the brief.',
  },
  {
    k: 'k-pink',
    r: '-1deg',
    t: 'You pick',
    d: 'See prices and trade-offs before you choose. Mix fonts and colors across designs.',
  },
  {
    k: 'k-mint',
    r: '2deg',
    t: 'Checked',
    d: 'Compare the same moment in every design. Replay the approved steps after implementation.',
  },
]

const INSTALL: readonly { label: string; cmd: string }[] = [
  {
    label: 'Claude Code plugin',
    cmd: '/plugin marketplace add sh5623/showpiece\n/plugin install showpiece@showpiece',
  },
  { label: 'Claude Code · skills', cmd: 'npx skills add sh5623/showpiece -a claude-code' },
  { label: 'Codex', cmd: 'npx skills add sh5623/showpiece -a codex' },
]

const LETTERS: readonly { id: string; ch: string; c: string }[] = [
  { id: 's', ch: 's', c: 'var(--sky)' },
  { id: 'h', ch: 'h', c: 'var(--violet)' },
  { id: 'o', ch: 'o', c: 'var(--peach)' },
  { id: 'w', ch: 'w', c: 'var(--pink)' },
  { id: 'p', ch: 'p', c: 'var(--lime)' },
  { id: 'i', ch: 'i', c: 'var(--mint)' },
  { id: 'e1', ch: 'e', c: 'var(--sky)' },
  { id: 'c', ch: 'c', c: 'var(--pink)' },
  { id: 'e2', ch: 'e', c: 'var(--lime)' },
]

const WIDTHS: readonly (readonly [number, number])[] = [
  [1440, 900],
  [768, 900],
  [390, 844],
]

/** CSS 사용자 속성(--x 등)을 style 에 넘긴다 */
const vars = (o: Record<string, string | number>): CSSProperties => o as CSSProperties

/** 스크롤 진행도 f(0–6.999)를 보드에 반영한다: 단계 클래스·요소 등장·타임라인·캡션 */
function applyStage(root: HTMLElement, f: number, live: boolean) {
  const s = Math.min(LAST_STAGE, Math.floor(f))
  const lp = f - s
  const prev = root.dataset.st === undefined ? -1 : Number(root.dataset.st)
  root.dataset.st = String(s)
  for (let i = 0; i <= LAST_STAGE; i++) {
    root.classList.toggle(`st-${i}`, s === i)
    root.classList.toggle(`ge${i}`, f >= i)
  }
  root.classList.toggle('picked', f >= 4.35)
  root.querySelectorAll<HTMLElement>('[data-in]').forEach((el) => {
    const a = Number(el.dataset.in)
    const at = Number(el.dataset.at ?? 0)
    const out = el.dataset.out === undefined ? 99 : Number(el.dataset.out)
    el.classList.toggle('on', (s > a || (s === a && lp >= at)) && s < out)
    el.classList.toggle('past', s >= out)
  })
  root.querySelectorAll<HTMLElement>('[data-k]').forEach((c) => {
    c.classList.toggle('lit', Number(c.dataset.k) <= s)
  })
  const ph = root.querySelector<HTMLElement>('.ph')
  if (ph) ph.style.left = `${((f / 7) * 100).toFixed(2)}%`
  if (s === prev) return
  const cap = CAPS[s]
  if (cap) {
    const [n, t, l] = cap
    const set = (sel: string, text: string) => {
      const el = root.querySelector(sel)
      if (el) el.textContent = text
    }
    set('.cap-n span', n)
    set('.cap-t', t)
    set('.cap-l', l)
    set('.tlc', `${n} ${t}`)
    const tl = root.querySelector('.tl')
    if (live && tl) {
      tl.setAttribute('aria-valuenow', String(s))
      tl.setAttribute('aria-valuetext', `${n} ${t}`)
    }
  }
  // Build 단계에 들어설 때마다 데모 b 를 다시 불러 그 페이지의 가열 애니메이션을 다시 보여 준다
  if (live && s === 5 && prev >= 0 && prev < 5) {
    const win = root.querySelector<HTMLIFrameElement>('.win iframe')
    if (win) win.src = DEMO.b
  }
}

/** 1:1 크기로 그린 iframe 을 틀 폭에 맞춰 줄인다(--k 는 ResizeObserver 가 넣는다) */
function LiveFrame({
  w,
  h,
  src,
  title,
  show,
  onLoad,
}: {
  w: number
  h: number
  src: string
  title: string
  show: boolean
  onLoad?: (frame: HTMLIFrameElement) => void
}) {
  return (
    <div className="ifr" style={vars({ '--iw': w, '--ih': h })}>
      {show && (
        <iframe
          src={src}
          title={title}
          tabIndex={-1}
          aria-hidden="true"
          loading="lazy"
          onLoad={onLoad && ((e) => onLoad(e.currentTarget))}
        />
      )}
    </div>
  )
}

/** 시안 c 의 밤(#night, 9장면)에서 콘 6 이 눕는 장면의 한가운데 */
const NIGHT_STOP = 5.5 / 9

/**
 * 시안 c 는 스크롤로 밤을 진행시키는데 액자 안에서는 스크롤할 수 없다.
 * 시안 b 처럼 열리면 한 번, 콘 6 이 눕는 장면까지 액자 안 문서를 스스로 스크롤한다.
 * #night 가 없는 시안(a·b)이나 동작 줄이기 설정이면 아무것도 하지 않는다.
 */
function playNight(frame: HTMLIFrameElement) {
  const doc = frame.contentDocument
  const win = frame.contentWindow
  const night = doc?.getElementById('night')
  if (!doc || !win || !night) return
  if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ms = 6000
  let start = 0
  const step = (now: number) => {
    if (frame.contentDocument !== doc) return
    if (!start) start = now
    const p = Math.min(1, (now - start) / ms)
    const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2
    win.scrollTo(0, (night.offsetHeight - win.innerHeight) * NIGHT_STOP * e)
    if (p < 1) win.requestAnimationFrame(step)
  }
  doc.fonts.ready.then(() => win.setTimeout(() => win.requestAnimationFrame(step), 400))
}

function Clip({
  s,
  e,
  c,
  k,
  children,
}: {
  s: number
  e: number
  c?: string
  k?: number
  children?: ReactNode
}) {
  return (
    <span
      className={c ? 'clip' : 'clip ghost'}
      data-k={k}
      style={vars(c ? { '--s': s, '--e': e, '--c': c } : { '--s': s, '--e': e })}
    >
      {children}
    </span>
  )
}

function Timeline({ live }: { live: boolean }) {
  const a11y = live
    ? {
        role: 'slider',
        tabIndex: 0,
        'aria-label': 'Story timeline. Drag, or use the arrow keys to move between stages.',
        'aria-valuemin': 0,
        'aria-valuemax': LAST_STAGE,
        'aria-valuenow': 0,
        'aria-valuetext': '00 One prompt',
      }
    : { 'aria-hidden': true }
  return (
    <div className="tl" {...a11y}>
      <div className="tl-head">
        <span>conelark-landing</span>
        <b className="tlc">00 One prompt</b>
        <span className="hint">drag or use ← →</span>
      </div>
      <div className="tl-grid">
        <div className="trk">
          <span className="tn">YOU</span>
          <Clip s={0} e={1} c="var(--peach)" k={0}>
            prompt
          </Clip>
          <Clip s={1.3} e={2} c="var(--peach)" k={1}>
            answers
          </Clip>
          <Clip s={4} e={5} c="var(--pink)" k={4}>
            pick
          </Clip>
        </div>
        <div className="trk">
          <span className="tn">AGENT</span>
          <Clip s={1} e={2} c="var(--sky)" k={1}>
            ask
          </Clip>
          <Clip s={2} e={3} c="var(--violet)" k={2}>
            scout
          </Clip>
          <Clip s={3} e={4} c="var(--peach)" k={3}>
            draw ×3
          </Clip>
          <Clip s={4} e={5}>
            waiting
          </Clip>
          <Clip s={5} e={6} c="var(--lime)" k={5}>
            build
          </Clip>
          <Clip s={6} e={7} c="var(--mint)" k={6}>
            check
          </Clip>
        </div>
        <div className="trk lanes">
          <span className="tn">a b c</span>
          <span
            className="lane"
            data-k={3}
            style={vars({ '--s': 3, '--e': 4.5, '--c': 'var(--pink)', '--t': 0 })}
          />
          <span
            className="lane cut"
            style={vars({ '--s': 4.5, '--e': 7, '--c': 'var(--pink)', '--t': 0 })}
          />
          <span
            className="lane"
            data-k={3}
            style={vars({ '--s': 3, '--e': 4.5, '--c': 'var(--sky)', '--t': '6px' })}
          />
          <span
            className="lane"
            data-k={5}
            style={vars({ '--s': 4.5, '--e': 7, '--c': 'var(--sky)', '--t': '6px' })}
          />
          <span
            className="lane"
            data-k={3}
            style={vars({ '--s': 3, '--e': 4.5, '--c': 'var(--violet)', '--t': '12px' })}
          />
          <span
            className="lane cut"
            style={vars({ '--s': 4.5, '--e': 7, '--c': 'var(--violet)', '--t': '12px' })}
          />
        </div>
        <div className="ph" />
      </div>
    </div>
  )
}

/** 스크롤 스토리 보드. stage 가 있으면 그 장면에 멈춘 정지 보드(모션 줄이기)다 */
function Board({ ref, stage }: { ref?: Ref<HTMLDivElement>; stage?: number }) {
  const live = stage === undefined
  const showWin = live || (stage ?? 0) >= 5
  const showFrames = live || stage === LAST_STAGE
  return (
    <div className="board" ref={ref} data-static={live ? undefined : stage}>
      <div className="mesh" aria-hidden="true" />
      <div className="dots" aria-hidden="true" />
      <div className="cap" aria-live={live ? 'polite' : undefined}>
        <p className="cap-n">
          <span>00</span> / 06
        </p>
        <h2 className="cap-t">One prompt</h2>
        <p className="cap-l">Where most agents start coding.</p>
      </div>
      <div className="scene">
        <div className="tilt">
          <div className="el card req" data-in="0" data-out="5">
            <span className="av">YOU</span>
            <p className="who">
              You<time>now</time>
            </p>
            <p className="msg">Make a landing page for Conelark, our kiln sensor.</p>
          </div>

          {QUESTIONS.map((q, i) => (
            <div
              key={q.cls}
              className={`el card q ${q.cls}`}
              data-in="1"
              data-at={q.at}
              data-out="2"
              style={vars({ '--r': q.r, '--fx': '24cqw', '--fy': 0, '--ox': '-30cqw', '--oy': 0 })}
            >
              <p className="qh">
                <i>{i + 1}</i>QUESTION {i + 1} OF 5
              </p>
              <p className="qt">{q.q}</p>
              <span className="chip">{q.a}</span>
            </div>
          ))}
          <div
            className="el file f-brief"
            data-in="1"
            data-at=".7"
            data-out="3"
            style={vars({ '--r': '-8deg', '--fy': '-14cqh', '--fr': '-18deg' })}
          >
            <b>BRIEF.md</b>
            <i>13 sections, filled</i>
          </div>

          {REFS.map((r, i) => (
            <div
              key={r.kind}
              className={`el ref ${r.k}`}
              data-in="2"
              data-at={r.at}
              data-out="3"
              style={vars({
                '--x': r.x,
                '--y': r.y,
                '--r': `${r.r}deg`,
                '--fy': '-14cqh',
                '--fr': `${r.r * 2}deg`,
                '--oy': '16cqh',
              })}
            >
              <b>
                Ref {String(i + 1).padStart(2, '0')}
                <span className="ref-sep"> · </span>
                {r.kind}
              </b>
              <small>{r.type}</small>
            </div>
          ))}
          <div
            className="el file"
            data-in="2"
            data-at=".62"
            data-out="3"
            style={vars({
              '--x': 60,
              '--y': 68,
              '--w': 26,
              '--r': '5deg',
              '--fy': '-14cqh',
              '--fr': '14deg',
              '--oy': '16cqh',
            })}
          >
            <b>REFERENCES.md</b>
            <i>one idea from each</i>
          </div>
          <p
            className="el note-s"
            data-in="2"
            data-at=".74"
            data-out="3"
            style={vars({ '--x': 0, '--y': 94, '--w': 60, '--fy': '2cqh' })}
          >
            The 7 sites behind this page — captured, measured.
          </p>

          <div
            className="el plane"
            data-in="3"
            data-out="5"
            style={vars({ '--fy': 0, '--fs': 1, '--oy': 0 })}
          >
            <div className="cc ca" data-in="3" data-at=".06" data-out="5">
              <span>
                <b>a</b>Chart recorder
              </span>
            </div>
            <div className="cc cb" data-in="3" data-at=".26" data-out="5">
              <span>
                <b>b</b>Cone pack
              </span>
            </div>
            <div className="cc cc3" data-in="3" data-at=".46" data-out="5">
              <span>
                <b>c</b>Long night
              </span>
            </div>
          </div>
          <div
            className="el stk k-mint"
            data-in="3"
            data-at=".7"
            data-out="4"
            style={vars({
              '--x': 62,
              '--y': 86,
              '--r': '-4deg',
              '--fs': 1.3,
              '--fy': 0,
              width: 'max-content',
            })}
          >
            6 / 6 axes apart
          </div>

          <div
            className="el cursor"
            data-in="4"
            data-at=".05"
            data-out="5"
            style={vars({ '--x': 50, '--y': 36, '--fx': '30cqw', '--fy': '20cqh', '--fs': 1 })}
          >
            <svg viewBox="0 0 142 112" aria-hidden="true">
              <path className="cur-arrow" d="M6 5 74 38 44 44 32 72Z" />
              <rect className="cur-tag" x="45" y="53" width="91" height="50" rx="12" />
              <text x="90" y="88" textAnchor="middle">
                You
              </text>
            </svg>
          </div>
          <div
            className="el pick k-pink"
            data-in="4"
            data-at=".35"
            data-out="5"
            style={vars({
              '--x': 30,
              '--y': -6,
              '--w': 17,
              '--r': '-14deg',
              '--fs': 1.7,
              '--fy': 0,
            })}
          >
            PICK!
          </div>
          <div
            className="el card bubble"
            data-in="4"
            data-at=".6"
            data-out="5"
            style={vars({ '--x': 46, '--y': 82, '--w': 50, '--r': '1.5deg', '--fy': '5cqh' })}
          >
            “Go with b. The cones say it.”<small>— you, in your own words (example)</small>
          </div>

          <div
            className="el win"
            data-in="5"
            style={vars({ '--fx': '-14cqw', '--fy': 0, '--fs': 0.5 })}
          >
            <div className="bar">
              <i />
              <i />
              <i />
              <span>conelark.app · concept b, live</span>
            </div>
            <LiveFrame
              w={1440}
              h={900}
              src={DEMO.b}
              title="Concept b, Cone pack, running at 1440 pixels"
              show={showWin}
            />
          </div>
          <div
            className="el stk k-lime"
            data-in="5"
            data-at=".3"
            data-out="6"
            style={vars({
              '--x': 68,
              '--y': 72,
              '--r': '6deg',
              '--fs': 1.4,
              '--fy': 0,
              width: 'max-content',
            })}
          >
            Anton poster type
          </div>
          <div
            className="el stk k-mint"
            data-in="5"
            data-at=".48"
            data-out="6"
            style={vars({
              '--x': 4,
              '--y': 80,
              '--r': '-5deg',
              '--fs': 1.4,
              '--fy': 0,
              width: 'max-content',
            })}
          >
            Cones bend with heat
          </div>
          <div
            className="el stk k-peach"
            data-in="5"
            data-at=".66"
            data-out="6"
            style={vars({
              '--x': 38,
              '--y': 88,
              '--r': '3deg',
              '--fs': 1.4,
              '--fy': 0,
              width: 'max-content',
            })}
          >
            Waitlist · 3 states
          </div>

          <div
            className="el frame f768"
            data-in="6"
            data-at=".06"
            style={vars({ '--x': 60, '--y': 2, '--w': 22, '--fx': '10cqw', '--fy': 0 })}
          >
            <LiveFrame
              w={768}
              h={900}
              src={DEMO.b}
              title="Concept b at 768 pixels"
              show={showFrames}
            />
            <small>768</small>
          </div>
          <div
            className="el frame f390"
            data-in="6"
            data-at=".14"
            style={vars({ '--x': 85, '--y': 2, '--w': 13, '--fx': '10cqw', '--fy': 0 })}
          >
            <LiveFrame
              w={390}
              h={844}
              src={DEMO.b}
              title="Concept b at 390 pixels"
              show={showFrames}
            />
            <small>390</small>
          </div>
          {MEASURES.map((m) => (
            <div
              key={m.at}
              className={`el mp ${m.k}`}
              data-in="6"
              data-at={m.at}
              style={vars({ '--x': m.x, '--y': m.y, '--r': m.r, '--fs': 1.3, '--fy': 0 })}
            >
              {m.body}
            </div>
          ))}
          <div
            className="el verdict k-ink"
            data-in="6"
            data-at=".8"
            style={vars({ '--r': '-6deg', '--fs': 1.6, '--fy': 0 })}
          >
            8 pass · 1 needs a reason
          </div>
        </div>
      </div>
      <Timeline live={live} />
    </div>
  )
}

function GithubButton({ className, children }: { className: string; children: ReactNode }) {
  return (
    <a className={className} href={GITHUB_URL} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

function BoardLink() {
  return (
    <a className="btn btn-ink btn-lg" href={BOARD_URL} target="_blank" rel="noreferrer">
      Try Conelark <ArrowUpRight aria-hidden="true" />
    </a>
  )
}

function ReplayExample() {
  const [broken, setBroken] = useState(true)
  const report = broken ? 'different' : 'preserved'
  return (
    <section className="replay-case" id="replay" aria-labelledby="replayTitle">
      <div className="replay-result">
        <div>
          <h2 id="replayTitle">Did the build keep your choice?</h2>
          <p>
            Both builds say “Sold out.” Only one blocks the purchase. Compare the same test on
            desktop and phone.
          </p>
          <fieldset className="seg">
            <legend className="vh">Choose a recorded test run</legend>
            <button type="button" aria-pressed={!broken} onClick={() => setBroken(false)}>
              Working build
            </button>
            <button type="button" aria-pressed={broken} onClick={() => setBroken(true)}>
              Broken build
            </button>
          </fieldset>
        </div>
        <div className="replay-outcome" aria-live="polite" aria-atomic="true" data-result={report}>
          <strong>{broken ? 'Step 7 · Button still enabled' : 'Step 7 · Purchase blocked'}</strong>
          <p>
            {broken
              ? '2 of 4 runs matched. The bag could be added at both phone and desktop widths.'
              : '4 of 4 runs matched. The unavailable option stayed disabled at both widths.'}
          </p>
          <a href={`${ASSETS}/demo/${report}.html`} target="_blank" rel="noreferrer">
            Read the {broken ? 'regression' : 'matching'} report ↗
          </a>
        </div>
      </div>
    </section>
  )
}

const SHOWCASE_URL = `${ASSETS}/showcase`
const SHOWCASE = [
  {
    id: 'stay',
    label: 'Hotel',
    name: 'Nagi',
    views: ['First light', 'The guest ledger'],
    task: 'Find a weekend for two at a lakeside retreat. Try the full dates, then save another stay.',
  },
  {
    id: 'chair',
    label: 'Furniture',
    name: 'Foldform',
    views: ['Material study', 'Plan view'],
    task: 'Inspect the velvet or the frame. Add two chairs and check that delivery is charged once.',
  },
  {
    id: 'run',
    label: 'Race',
    name: 'Nightshift',
    views: ['After dark', 'River loop'],
    task: 'Pick a Seoul night run. Try the full 10K, then make a sample bib for the 21K.',
  },
  {
    id: 'pulse',
    label: 'API',
    name: 'Pulse',
    views: ['Night globe', 'Distance chart'],
    task: 'Follow a slow API route. Open the incident, then return to the overview.',
  },
  {
    id: 'press',
    label: 'Print',
    name: 'Overtone',
    views: ['The workbench', 'Ink field'],
    task: 'Change the form, ink and line density. Pin a print, make another, then recall the first.',
  },
] as const

function DesignPreview({
  board,
  initial,
  phone,
  onDismiss,
}: {
  board: (typeof SHOWCASE)[number]
  initial: number
  phone: boolean
  onDismiss: () => void
}) {
  const [active, setActive] = useState(initial)
  const [sources, setSources] = useState<string[]>()
  const [failed, setFailed] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const url = `${SHOWCASE_URL}/${board.id}.html`

  useEffect(() => {
    const modal = dialog.current
    if (!modal) return
    modal.showModal()
    const ctrl = new AbortController()
    fetch(url, { signal: ctrl.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Board unavailable')
        return res.text()
      })
      .then((html) => {
        if (!ctrl.signal.aborted) setSources(readBoard(html))
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setFailed(true)
      })
    const onFrameClose = (event: MessageEvent) => {
      const frame = modal.querySelector<HTMLIFrameElement>('iframe:not([hidden])')
      if (frame && event.source === frame.contentWindow && event.data?.kind === 'sp-close')
        modal.close()
    }
    window.addEventListener('message', onFrameClose)
    return () => {
      ctrl.abort()
      window.removeEventListener('message', onFrameClose)
      modal.close()
    }
  }, [url])

  return (
    <dialog
      ref={dialog}
      className="design-preview"
      aria-label={board.name}
      data-phone={phone}
      onClose={(e) => {
        if (!e.currentTarget.open) onDismiss()
      }}
    >
      <div className="preview-bar">
        <strong>{board.name}</strong>
        <fieldset className="seg">
          <legend className="vh">Design</legend>
          {board.views.map((name, i) => (
            <button
              type="button"
              key={name}
              aria-label={`View ${name}`}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              {i === 0 ? 'A' : 'B'}
            </button>
          ))}
        </fieldset>
        <a className="board-text-link" href={url} target="_blank" rel="noreferrer">
          Mix both ↗
        </a>
        <button
          type="button"
          className="btn btn-ink"
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      {sources ? (
        sources.map((src, i) => (
          <iframe
            key={board.views[i]}
            hidden={i !== active}
            title={`${board.name} · ${board.views[i]}`}
            sandbox="allow-scripts"
            srcDoc={src}
          />
        ))
      ) : (
        <p role="status">
          {failed
            ? 'Preview unavailable. Use Mix both to open the original board.'
            : 'Loading designs…'}
        </p>
      )}
    </dialog>
  )
}

function Showcase() {
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 700px)').matches)
  const board = SHOWCASE[selected] ?? SHOWCASE[0]
  const url = `${SHOWCASE_URL}/${board.id}`
  return (
    <section className="offline-boards" id="offline" aria-labelledby="offlineH">
      <div className="gallery-title">
        <h2 id="offlineH">
          Five briefs. <span className="stk k-mint">Ten designs.</span>
        </h2>
        <a className="board-text-link" href={`${SHOWCASE_URL}/showpiece-gallery.zip`} download>
          Download all five <Download size={17} aria-hidden="true" />
        </a>
      </div>
      <p className="lede">
        Open a preview to try it here. Each board lets you mix both designs in one offline HTML
        file.
      </p>
      <fieldset className="gallery-list">
        <legend className="vh">Choose a brief</legend>
        {SHOWCASE.map((item, i) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <img
              src={`${SHOWCASE_URL}/${item.id}-cover.jpg`}
              width={320}
              height={180}
              loading="lazy"
              alt=""
            />
            <span>{item.label}</span>
          </button>
        ))}
      </fieldset>
      <div className="gallery-bar">
        <div className="brief-line" aria-live="polite" aria-atomic="true">
          <h3>
            {board.name}
            {board.id === 'run' && <small lang="ko">한국어</small>}
          </h3>
          <p>{board.task}</p>
        </div>
        <fieldset className="seg">
          <legend className="vh">Preview size</legend>
          <button type="button" onClick={() => setPhone(false)} aria-pressed={!phone}>
            Desktop
          </button>
          <button type="button" onClick={() => setPhone(true)} aria-pressed={phone}>
            Phone
          </button>
        </fieldset>
      </div>
      <div className="board-pair" data-phone={phone} key={board.id}>
        {board.views.map((view, i) => (
          <button
            key={view}
            type="button"
            aria-label={`Try ${board.name} · ${view}`}
            aria-haspopup="dialog"
            onClick={() => setPreview(i)}
          >
            <img
              src={`${url}-${i === 0 ? 'a' : 'b'}${phone ? '-phone' : ''}.jpg`}
              width={phone ? 390 : 1440}
              height={phone ? 844 : 900}
              alt={`${board.name} · ${view}`}
              loading="lazy"
            />
            <span className="board-label">
              <b className={i === 0 ? 'k-sky' : 'k-pink'}>{i === 0 ? 'A' : 'B'}</b> {view}
              <Maximize2 size={17} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      {preview !== null && (
        <DesignPreview
          board={board}
          initial={preview}
          phone={phone}
          onDismiss={() => setPreview(null)}
        />
      )}
      <div className="ctas">
        <a className="btn btn-ink" href={`${url}.html`} target="_blank" rel="noreferrer">
          Mix both designs <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="btn btn-ghost" href={`${url}.html`} download={`${board.id}.html`}>
          Save HTML <Download aria-hidden="true" />
        </a>
        <a className="board-text-link" href={`${url}.txt`} target="_blank" rel="noreferrer">
          Read the brief ↗
        </a>
      </div>
      <p className="board-how">
        Fictional products, working controls. The hotel, chair and race briefs include AI-generated
        photography.
      </p>
    </section>
  )
}

function Final() {
  const [id, setId] = useState<ConceptId>('b')
  const info = FINAL[id]
  return (
    <section className="final" aria-labelledby="finalH">
      <h2 id="finalH">
        One prompt in.
        <br />A <span className="stk k-lime">checked</span> screen out.
      </h2>
      <fieldset className="seg">
        <legend className="vh">Which concept to show</legend>
        {CONCEPT_IDS.map((c) => (
          <button key={c} type="button" data-c={c} aria-pressed={id === c} onClick={() => setId(c)}>
            <b>{c}</b>
            {FINAL[c].name}
          </button>
        ))}
      </fieldset>
      <div className="rcard">
        <div className="mesh" aria-hidden="true" />
        <figure className="final-shot" data-final="">
          {WIDTHS.map(([w, h]) => (
            <div key={w} className={`dev d${w}`}>
              <LiveFrame
                w={w}
                h={h}
                src={DEMO[id]}
                title={`Concept ${id}, ${info.name}, at ${w} pixels`}
                show
                onLoad={playNight}
              />
              <small>{w}</small>
            </div>
          ))}
        </figure>
        <p className="fcap">
          <span className="stk k-ink">{info.verdict}</span>
          <a href={DEMO[id]} target="_blank" rel="noreferrer">
            Open concept {id} live <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </p>
      </div>
      <p className="lede board-tip">
        Pick B and try A’s typography. Compare the mix with the original, then save the HTML or copy
        your choice into chat. Confirm it before the build.
      </p>
      <div className="ctas">
        <BoardLink />
        <a className="btn btn-ghost btn-lg" href={BOARD_URL} download="showpiece.html">
          Download HTML <Download aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function Samples() {
  return (
    <section className="samples" id="samples" aria-labelledby="samplesH">
      <p className="kick">Samples</p>
      <h2 id="samplesH">
        Before it was
        <br />
        <span className="stk k-pink">this page.</span>
      </h2>
      <p className="lede">
        This page mixes the first two. The third was drawn in Codex. Open one and scroll.
      </p>
      <div className="s-row">
        {SAMPLES.map((s) => (
          <a
            key={s.id}
            className="sample"
            href={s.href}
            target="_blank"
            rel="noreferrer"
            style={vars({ '--r': s.r, '--max': '-66.667%' })}
            aria-label={
              s.name +
              ', ' +
              s.sub.toLowerCase() +
              (s.tool === 'Codex' ? ', drawn in Codex' : ', drawn in Claude Code') +
              '. Opens in a new tab.'
            }
          >
            {s.mixed && (
              <span className="stk k-lime mixed" aria-hidden="true">
                mixed in
              </span>
            )}
            <div className="s-win">
              <div className="bar">
                <i />
                <i />
                <i />
                <span>{s.id}</span>
              </div>
              <div className="vp">
                <img
                  src={`${ASSETS}/samples/${s.id}.jpg`}
                  alt=""
                  width={960}
                  height={1800}
                  loading="lazy"
                />
              </div>
            </div>
            <p className="s-meta">
              <b>{s.name}</b>
              <span className={`tag ${s.tool === 'Codex' ? 'k-ink' : 'k-peach'}`}>{s.tool}</span>
            </p>
            <p className="s-sub">
              {s.sub} · <span>open live ↗</span>
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}

type CopyState = 'idle' | 'copied' | 'failed'
const COPY_TEXT: Record<CopyState, { button: string; status: string }> = {
  idle: { button: 'Copy', status: '' },
  copied: { button: 'Copied', status: 'Copied to your clipboard.' },
  failed: {
    button: 'Copy failed',
    status: 'Text selected. Use your device’s Copy command.',
  },
}

function CopyBlock({ text, label }: { text: string; label: string }) {
  const [copy, setCopy] = useState<CopyState>('idle')
  const pre = useRef<HTMLPreElement>(null)
  useEffect(() => {
    if (copy === 'idle') return
    const timer = window.setTimeout(() => setCopy('idle'), copy === 'copied' ? 2200 : 5500)
    return () => window.clearTimeout(timer)
  }, [copy])

  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopy('copied')
    } catch {
      const node = pre.current
      const selection = window.getSelection()
      if (node && selection) {
        const range = document.createRange()
        range.selectNodeContents(node)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setCopy('failed')
    }
  }
  return (
    <div className="copy-block">
      <div className="code">
        <pre ref={pre}>{text}</pre>
        <button
          className="btn btn-paper"
          type="button"
          data-state={copy}
          aria-label={copy === 'idle' ? `Copy ${label}` : COPY_TEXT[copy].button}
          onClick={doCopy}
        >
          {COPY_TEXT[copy].button}
        </button>
      </div>
      <output className="copy-status" aria-live="polite">
        {COPY_TEXT[copy].status}
      </output>
    </div>
  )
}

function Install({ mix }: { mix: Mix | null }) {
  const [tab, setTab] = useState(0)
  const item = INSTALL[tab] ?? INSTALL[0]
  const [sample, setSample] = useState(false)
  const prompt = firstBrief(mix, sample)
  return (
    <section className="install" id="install" aria-labelledby="installH">
      <p className="kick">Claude Code &amp; Codex · MIT license</p>
      <h2 id="installH">Try it in your project.</h2>
      <div className="install-steps">
        <div>
          <h3>
            <b className="k-sky">1</b> Install showpiece
          </h3>
          <fieldset className="tabs">
            <legend className="vh">Installation method</legend>
            {INSTALL.map((it, k) => (
              <button
                key={it.label}
                type="button"
                aria-pressed={tab === k}
                onClick={() => setTab(k)}
              >
                {it.label}
              </button>
            ))}
          </fieldset>
          <p>
            {tab === 0
              ? 'Run each command in Claude Code, in order.'
              : 'Run in your terminal from the project folder.'}
          </p>
          {item?.cmd.split('\n').map((cmd, i) => (
            <CopyBlock key={cmd} label={`${item.label} command ${i + 1}`} text={cmd} />
          ))}
        </div>
        <div>
          <h3>
            <b className="k-lime">2</b> Give it a brief
          </h3>
          <p>
            Start a new {tab === 2 ? 'Codex' : 'Claude Code'} chat.{' '}
            {mix
              ? 'This prompt uses the direction you picked.'
              : 'Use your own project or try the shop example.'}
          </p>
          <fieldset className="tabs">
            <legend className="vh">Prompt for</legend>
            <button type="button" aria-pressed={!sample} onClick={() => setSample(false)}>
              My project
            </button>
            <button type="button" aria-pressed={sample} onClick={() => setSample(true)}>
              Demo shop
            </button>
          </fieldset>
          <CopyBlock key={prompt} text={prompt} label="first prompt" />
          <p>You’ll get an HTML board to try. Your agent waits for your choice before building.</p>
          <a href={MIX_URL} target="_blank" rel="noreferrer">
            See an example board ↗
          </a>
        </div>
      </div>
    </section>
  )
}

export default function ShowpiecePage() {
  // The static SPA shell has no hash target until this route mounts.
  useEffect(() => {
    const hash = window.location.hash
    if (!['#offline', '#replay', '#install', '#story', '#samples'].includes(hash)) return
    const reveal = () => {
      if (window.scrollY === 0 && window.location.hash === hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      }
    }
    if (document.readyState === 'complete') reveal()
    else window.addEventListener('load', reveal, { once: true })
    return () => window.removeEventListener('load', reveal)
  }, [])

  const [mix, setMix] = useState<Mix | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const storyRef = useRef<HTMLElement>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const root = rootRef.current
    const story = storyRef.current
    if (!root || !story) return

    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement
        const iw = Number.parseFloat(getComputedStyle(el).getPropertyValue('--iw'))
        if (iw > 0) el.style.setProperty('--k', (el.clientWidth / iw).toFixed(4))
      }
    })
    root.querySelectorAll<HTMLElement>('.ifr').forEach((el) => {
      ro.observe(el)
    })
    root.querySelectorAll<HTMLElement>('[data-static]').forEach((b) => {
      applyStage(b, Number(b.dataset.static) + 0.999, false)
    })
    if (reduce) return () => ro.disconnect()

    const board = boardRef.current
    const finalShot = root.querySelector<HTMLElement>('[data-final]')
    const samples = root.querySelectorAll<HTMLElement>('.sample')
    const storyTop = () => story.getBoundingClientRect().top + window.scrollY
    const span = () => story.offsetHeight - window.innerHeight
    const fOf = () => Math.min(6.999, Math.max(0, -story.getBoundingClientRect().top / span()) * 7)
    const goTo = (p: number) =>
      window.scrollTo({ top: storyTop() + span() * Math.min(1, Math.max(0, p)), behavior: 'auto' })

    let raf = 0
    const update = () => {
      raf = 0
      if (board) applyStage(board, fOf(), true)
      if (finalShot) {
        const top = finalShot.getBoundingClientRect().top
        const ft = Math.min(
          1,
          Math.max(0, (top - window.innerHeight * 0.25) / (window.innerHeight * 0.75))
        )
        finalShot.style.setProperty('--ft', ft.toFixed(3))
      }
      const wide = window.innerWidth > 760
      samples.forEach((s, i) => {
        const r = s.getBoundingClientRect()
        const p = (window.innerHeight - r.top) / (window.innerHeight + r.height)
        const t = Math.min(1, Math.max(0, (p - 0.28 - (wide ? i * 0.06 : 0)) / 0.42))
        s.style.setProperty('--sp', (t * t * (3 - 2 * t)).toFixed(3))
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      root.style.setProperty('--mx', ((e.clientX / window.innerWidth - 0.5) * 40).toFixed(1))
      root.style.setProperty('--my', ((e.clientY / window.innerHeight - 0.5) * 40).toFixed(1))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('pointermove', onPointer)
    update()

    // 타임라인: 끌어서 이동, 화살표 키로 단계 이동
    const tl = board?.querySelector<HTMLElement>('.tl')
    const grid = tl?.querySelector<HTMLElement>('.tl-grid')
    let drag = false
    const scrub = (e: PointerEvent) => {
      if (!grid) return
      const r = grid.getBoundingClientRect()
      goTo((e.clientX - r.left) / r.width)
    }
    const down = (e: PointerEvent) => {
      drag = true
      tl?.setPointerCapture(e.pointerId)
      scrub(e)
    }
    const move = (e: PointerEvent) => {
      if (drag) scrub(e)
    }
    const up = () => {
      drag = false
    }
    const key = (e: KeyboardEvent) => {
      const s = Number(board?.dataset.st ?? 0)
      const next =
        e.key === 'ArrowRight' || e.key === 'ArrowUp'
          ? s + 1
          : e.key === 'ArrowLeft' || e.key === 'ArrowDown'
            ? s - 1
            : e.key === 'Home'
              ? 0
              : e.key === 'End'
                ? LAST_STAGE
                : null
      if (next === null) return
      e.preventDefault()
      goTo((Math.min(LAST_STAGE, Math.max(0, next)) + 0.95) / 7)
    }
    tl?.addEventListener('pointerdown', down)
    tl?.addEventListener('pointermove', move)
    tl?.addEventListener('pointerup', up)
    tl?.addEventListener('pointercancel', up)
    tl?.addEventListener('keydown', key)

    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onPointer)
      tl?.removeEventListener('pointerdown', down)
      tl?.removeEventListener('pointermove', move)
      tl?.removeEventListener('pointerup', up)
      tl?.removeEventListener('pointercancel', up)
      tl?.removeEventListener('keydown', key)
    }
  }, [reduce])

  return (
    <div className="sp motion-scope" ref={rootRef}>
      <header className="nav">
        <a className="logo" href="#top">
          <i aria-hidden="true">
            <b className="lb" style={{ background: 'var(--sky)' }} />
            <b className="lb" style={{ background: 'var(--pink)' }} />
            <b className="lb" style={{ background: 'var(--lime)' }} />
          </i>
          showpiece
        </a>
        <nav className="pill" aria-label="Page">
          <a href="#top">Live demo</a>
          <a href="#offline">Examples</a>
          <a href="#replay">Replay</a>
          <a href="#story">How it works</a>
          <a href="#install">Install</a>
        </nav>
        <GithubButton className="btn btn-ink">
          <span>
            <span className="hide-s">View on </span>GitHub
          </span>
        </GithubButton>
      </header>

      <main id="top">
        <Compare url={MIX_URL} mix={mix} setMix={setMix} />
        <Install mix={mix} />

        <Showcase />
        <ReplayExample />
        <section
          ref={storyRef}
          className={reduce ? 'story is-static' : 'story'}
          id="story"
          aria-label="How one prompt becomes a checked screen"
        >
          {reduce ? CAPS.map((c, s) => <Board key={c[0]} stage={s} />) : <Board ref={boardRef} />}
        </section>

        <Final />
        <Samples />

        <section className="why" aria-label="What is different">
          {WHY.map((w) => (
            <article key={w.t} className={w.k} style={vars({ '--r': w.r })}>
              <h3>{w.t}</h3>
              <p>{w.d}</p>
            </article>
          ))}
        </section>

        <div className="finish-link">
          <a className="btn btn-ink btn-lg" href="#install">
            Install showpiece <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </main>

      <footer className="foot">
        <p className="word" aria-hidden="true">
          {LETTERS.map((l) => (
            <span key={l.id} style={vars({ '--c': l.c })}>
              {l.ch}
            </span>
          ))}
        </p>
        <div className="foot-row">
          <p>Screens only — no servers, databases or sign-in. MIT.</p>
          <p>This page was made with showpiece.</p>
          <GithubButton className="btn btn-paper">View on GitHub</GithubButton>
        </div>
      </footer>
    </div>
  )
}

/* /dev 의 한 방 — 이름표 달린 Claude·Codex 커서가 페이지 요소를 직접 골라 고치는 «미리 짠 장면».
 * 방향: .showpiece/dev-portfolio/DIRECTION.md 의 Signature move · Motion budget.
 * React 상태 없이 data-le 표식이 붙은 DOM 을 직접 만진다 — 매 프레임 다시 그리지 않기 위해서다.
 * startLiveEdit 이 돌려주는 함수가 관찰자·리스너·타이머를 거두고, 진행 중이던 장면은 다음 대기에서 멈춘다. */

export const ROLES = [
  'Frontend Developer',
  'React / Next.js Developer',
  'Vue.js / Nuxt.js Developer',
] as const

/** 연출 시간(ms) — DIRECTION.md «Motion budget» 과 같은 값 */
export const TIMING = {
  type: 32,
  roleRest: 1150,
  stickerRest: 1500,
  userPause: 3200,
  shuffleIdle: 6500,
  remessAfter: 2500,
  travel: 560,
  drag: 600,
} as const

export interface Offset {
  x: number
  y: number
  r: number
}

export const ZERO: Offset = { x: 0, y: 0, r: 0 }

export type AgentKey = 'claude' | 'codex'

/** 카드는 순서대로 번갈아 맡는다 — Claude 1·3·5번, Codex 2·4번 */
export function agentFor(index: number): AgentKey {
  return index % 2 === 0 ? 'claude' : 'codex'
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

export function lerpOffset(a: Offset, b: Offset, t: number): Offset {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, r: a.r + (b.r - a.r) * t }
}

/** 조용한 시간을 쌓는다 — 한 번이라도 조용하지 않으면 처음부터 다시 센다 */
export function accumulateCalm(acc: number, dt: number, calm: boolean): number {
  return calm ? acc + dt : 0
}

interface ScatterInput {
  index: number
  cardCenter: number
  boardCenter: number
  narrow: boolean
  rand: () => number
}

/** 흩어진 자리. 넓은 화면의 양끝 카드는 보드 안쪽으로만 비켜서 프레임 밖으로 잘리지 않는다. */
export function scatterOffset({
  index,
  cardCenter,
  boardCenter,
  narrow,
  rand,
}: ScatterInput): Offset {
  const between = (lo: number, hi: number) => lo + rand() * (hi - lo)
  const sign = () => (rand() < 0.5 ? -1 : 1)
  const tenth = (n: number) => Math.round(n * 10) / 10
  if (narrow) {
    const s = index % 2 === 0 ? 1 : -1
    return {
      x: Math.round(s * between(4, 9)),
      y: Math.round(between(-22, 22)),
      r: tenth(s * between(2.5, 4)),
    }
  }
  const inward = cardCenter < boardCenter - 10 ? 1 : cardCenter > boardCenter + 10 ? -1 : sign()
  return {
    x: Math.round(inward * between(14, 40)),
    y: Math.round(sign() * between(10, 44)),
    r: tenth(sign() * between(2, 6)),
  }
}

class Stopped extends Error {}

type Part = string | { b: string }
const BOTH: Part[] = [{ b: 'Claude' }, ', ', { b: 'Codex' }]

function say(el: HTMLElement | null, parts: Part[]) {
  if (!el) return
  el.replaceChildren(
    ...parts.map((part) => {
      if (typeof part === 'string') return document.createTextNode(part)
      const b = document.createElement('b')
      b.textContent = part.b
      return b
    })
  )
}

interface Agent {
  key: AgentKey
  name: string
  cursor: HTMLElement
  box: HTMLElement
  at: { x: number; y: number }
  lock: Promise<unknown>
  picked: HTMLElement | null
}

interface Stage {
  root: HTMLElement
  layer: HTMLElement
  hero: HTMLElement
  role: HTMLElement
  board: HTMLElement
  you: HTMLElement
  youBox: HTMLElement
  toastHero: HTMLElement | null
  toastWork: HTMLElement | null
  claude: Agent
  codex: Agent
  stickers: HTMLElement[]
  cards: HTMLElement[]
  narrow: boolean
}

/** 시작 — 모션 줄이기나 폭(900px 경계)이 바뀌면 처음부터 다시 건다. 돌려주는 함수로 멈춘다. */
export function startLiveEdit(root: HTMLElement): () => void {
  const label = root.querySelector<HTMLElement>('[data-le="hero-label"]')
  const showWidth = () => {
    if (label) label.textContent = `hero — ${document.documentElement.clientWidth}`
  }
  showWidth()
  window.addEventListener('resize', showWidth)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const narrow = window.matchMedia('(max-width: 899px)')
  let stop = () => {}
  let mode = ''
  const restart = () => {
    // 전체 페이지 캡처 같은 일시적 뷰포트 변경은 값이 그대로여도 change 를 보낸다 — 실제로 바뀐 때만 다시 건다
    const next = `${reduce.matches}:${narrow.matches}`
    if (next === mode) return
    mode = next
    stop()
    stop = reduce.matches ? still(root) : play(root, narrow.matches)
  }
  restart()
  reduce.addEventListener('change', restart)
  narrow.addEventListener('change', restart)
  return () => {
    stop()
    window.removeEventListener('resize', showWidth)
    reduce.removeEventListener('change', restart)
    narrow.removeEventListener('change', restart)
  }
}

/** 모션 줄이기 — 연출 없이 정리된 카드와 정적인 문장만 */
function still(root: HTMLElement): () => void {
  for (const card of root.querySelectorAll<HTMLElement>('[data-le="card"]'))
    card.style.transform = ''
  say(root.querySelector<HTMLElement>('[data-le="toast-hero"]'), [
    ...BOTH,
    ' edit this page when motion is on',
  ])
  say(root.querySelector<HTMLElement>('[data-le="toast-work"]'), [
    ...BOTH,
    ' arrange these cards when motion is on',
  ])
  return () => {}
}

function play(root: HTMLElement, narrow: boolean): () => void {
  const get = (key: string) => root.querySelector<HTMLElement>(`[data-le="${key}"]`)
  const agent = (key: AgentKey, name: string): Agent | null => {
    const cursor = get(`cursor-${key}`)
    const box = get(`box-${key}`)
    if (!cursor || !box) return null
    return {
      key,
      name,
      cursor,
      box,
      at: { x: -200, y: -200 },
      lock: Promise.resolve(),
      picked: null,
    }
  }
  const layer = get('layer')
  const hero = get('hero')
  const role = get('role')
  const board = get('board')
  const you = get('cursor-you')
  const youBox = get('box-you')
  const claude = agent('claude', 'Claude')
  const codex = agent('codex', 'Codex')
  if (!layer || !hero || !role || !board || !you || !youBox || !claude || !codex) return () => {}
  return direct({
    root,
    layer,
    hero,
    role,
    board,
    you,
    youBox,
    toastHero: get('toast-hero'),
    toastWork: get('toast-work'),
    claude,
    codex,
    stickers: [...root.querySelectorAll<HTMLElement>('[data-le="sticker"]')],
    cards: [...board.querySelectorAll<HTMLElement>('[data-le="card"]')],
    narrow,
  })
}

function direct(s: Stage): () => void {
  const { root, layer, hero, role, board, you, youBox, claude, codex, stickers, cards, narrow } = s
  const agents = [claude, codex]
  const ac = new AbortController()
  const { signal } = ac
  const observers: IntersectionObserver[] = []
  const timers = new Set<number>()
  const offsets = new Map<HTMLElement, Offset>()
  let pausedUntil = 0
  let heroOn = true
  let working = false

  // ── 시간 ── 멈춘 뒤 깨어난 대기는 Stopped 를 던져 장면을 끝낸다
  const alive = () => {
    if (signal.aborted) throw new Stopped()
  }
  const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms)).then(alive)
  const frame = () =>
    new Promise<number>((done) => requestAnimationFrame(done)).then((t) => {
      alive()
      return t
    })
  const until = async (ok: () => boolean) => {
    while (!ok()) await wait(150)
  }
  const idle = async (ms: number, calm: () => boolean) => {
    let acc = 0
    let last = performance.now()
    while (acc < ms) {
      await wait(200)
      const now = performance.now()
      acc = accumulateCalm(acc, now - last, calm())
      last = now
    }
  }
  const later = (ms: number, job: () => void) => {
    const id = window.setTimeout(() => {
      timers.delete(id)
      if (!signal.aborted) job()
    }, ms)
    timers.add(id)
    return id
  }
  const spawn = (job: () => Promise<unknown>) => {
    job().catch((error: unknown) => {
      if (!(error instanceof Stopped)) console.error(error)
    })
  }
  const watch = (
    el: Element,
    threshold: number[],
    onChange: (e: IntersectionObserverEntry) => void
  ) => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) onChange(entry)
      },
      { threshold }
    )
    observer.observe(el)
    observers.push(observer)
  }
  const userFree = () => performance.now() >= pausedUntil
  const heroFree = () => userFree() && heroOn && !working

  // ── 자리 ── 커서·선택 박스는 레이어 기준 좌표로 둔다(스크롤과 무관)
  const rel = (el: Element) => {
    const r = el.getBoundingClientRect()
    const l = layer.getBoundingClientRect()
    return { x: r.left - l.left, y: r.top - l.top, w: r.width, h: r.height }
  }
  const edge = () => layer.clientWidth + 10
  const place = (a: Agent, x: number, y: number) => {
    a.at = { x, y }
    a.cursor.style.transform = `translate(${x}px, ${y}px)`
    // 오른쪽 가장자리에서는 이름표를 커서 왼쪽에 둬 잘리지 않게 한다
    a.cursor.classList.toggle('is-flip', x > layer.clientWidth - 84)
  }
  const travel = async (
    a: Agent,
    x: number,
    y: number,
    ms: number,
    onStep?: (e: number) => void
  ) => {
    const from = a.at
    const t0 = performance.now()
    for (;;) {
      const now = await frame()
      const t = Math.min(1, Math.max(0, (now - t0) / ms))
      const e = easeInOutCubic(t)
      const bend = onStep ? 0 : Math.sin(t * Math.PI) * 22
      place(a, from.x + (x - from.x) * e + bend * 0.3, from.y + (y - from.y) * e - bend)
      onStep?.(e)
      if (t >= 1) return
    }
  }
  const select = (box: HTMLElement, el: Element, name: string, badge?: string) => {
    const r = rel(el)
    box.hidden = false
    box.style.left = `${r.x - 4}px`
    box.style.top = `${r.y - 4}px`
    box.style.width = `${r.w + 8}px`
    box.style.height = `${r.h + 8}px`
    const nameEl = box.querySelector('[data-le="box-name"]')
    if (nameEl) nameEl.textContent = name
    const sizeEl = box.querySelector('[data-le="box-size"]')
    if (sizeEl) sizeEl.textContent = badge ?? `${Math.round(r.w)} × ${Math.round(r.h)}`
  }
  const release = (a: Agent) => {
    a.box.hidden = true
    a.picked?.classList.remove('is-picked')
    a.picked = null
  }
  // 커서 하나는 한 번에 한 가지 일만 — 히어로 편집과 카드 정리가 같은 커서를 동시에 끌지 않게 줄을 세운다
  const withAgent = (a: Agent, job: () => Promise<void>) => {
    const run = a.lock.then(job)
    a.lock = run.catch(() => undefined)
    return run
  }

  // ── 카드 ──
  const setOffset = (card: HTMLElement, m: Offset) => {
    offsets.set(card, m)
    card.style.transform =
      m.x || m.y || m.r ? `translate(${m.x}px, ${m.y}px) rotate(${m.r}deg)` : ''
  }
  const scatterFor = (card: HTMLElement) =>
    scatterOffset({
      index: cards.indexOf(card),
      cardCenter: card.offsetLeft + card.offsetWidth / 2,
      boardCenter: board.offsetLeft + board.offsetWidth / 2,
      narrow,
      rand: Math.random,
    })
  const cardName = (card: HTMLElement) => card.querySelector('h3')?.textContent ?? ''
  /** 커서가 카드를 집어 끌어 옮긴다 — 카드와 선택 박스가 커서를 따라온다 */
  const drag = async (a: Agent, card: HTMLElement, to: Offset, badge?: string) => {
    const target = card.querySelector('[data-sel]') ?? card
    const name = target.getAttribute('data-sel') ?? ''
    if (a.picked && a.picked !== card) a.picked.classList.remove('is-picked')
    a.picked = card
    card.classList.add('is-picked')
    const r = rel(target)
    await travel(a, r.x + r.w * 0.62, r.y + 26, TIMING.travel)
    select(a.box, target, name)
    await wait(200)
    const from = offsets.get(card) ?? ZERO
    const start = a.at
    await travel(a, start.x + (to.x - from.x), start.y + (to.y - from.y), TIMING.drag, (e) => {
      setOffset(card, lerpOffset(from, to, e))
      select(a.box, target, name, badge)
    })
    setOffset(card, to)
    select(a.box, target, name, badge)
    await wait(240)
  }

  // ── 방문자 ── 마우스는 «You» 커서가 되고, 누른 요소를 선택하면 에이전트가 잠시 기다린다
  const hideYou = () => {
    you.hidden = true
    root.classList.remove('dv--you')
  }
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      if (you.hidden) {
        you.hidden = false
        root.classList.add('dv--you')
      }
      you.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      you.classList.toggle('is-flip', e.clientX > document.documentElement.clientWidth - 84)
    },
    { signal }
  )
  document.addEventListener(
    'mouseout',
    (e) => {
      if (!e.relatedTarget) hideYou()
    },
    { signal }
  )
  let restoreToast = 0
  root.addEventListener(
    'click',
    (e) => {
      const target = e.target instanceof Element ? e.target.closest('[data-sel]') : null
      if (!target) {
        youBox.hidden = true
        return
      }
      const name = target.getAttribute('data-sel') ?? ''
      select(youBox, target, name)
      pausedUntil = performance.now() + TIMING.userPause
      const toast = target.closest('#work') ? s.toastWork : s.toastHero
      if (!toast) return
      const before = [...toast.childNodes].map((n) => n.cloneNode(true))
      say(toast, [{ b: 'You' }, ` selected ${name} · agents wait`])
      clearTimeout(restoreToast)
      timers.delete(restoreToast)
      restoreToast = later(TIMING.userPause, () => toast.replaceChildren(...before))
    },
    { signal }
  )

  watch(hero, [0, 0.25], (e) => {
    heroOn = e.intersectionRatio >= 0.25
  })
  // 첫 화면부터 둘은 이미 문서 안에 있다 — Claude 는 역할 줄 끝, Codex 는 첫 스티커 옆
  const nearRight = (x: number) => Math.min(x, layer.clientWidth - 90)
  const r0 = rel(role)
  place(claude, nearRight(r0.x + r0.w + 4), r0.y + r0.h * 0.62)
  const s0 = stickers[0] ? rel(stickers[0]) : null
  if (s0) place(codex, nearRight(s0.x + s0.w - 10), s0.y + s0.h - 6)
  else place(codex, edge(), 460)
  for (const card of cards) setOffset(card, scatterFor(card))

  // ── 히어로: Claude 가 역할 문구를 골라 그 위에 다음 역할을 바로 고쳐 친다 ──
  spawn(async () => {
    let index = 0
    await wait(400)
    for (;;) {
      await until(heroFree)
      await withAgent(claude, async () => {
        if (!heroFree()) return
        const r = rel(role)
        await travel(claude, r.x + r.w + 4, r.y + r.h * 0.62, 520)
        const picked = document.createElement('span')
        picked.className = 'dv-role-sel'
        picked.textContent = ROLES[index] ?? ''
        role.replaceChildren(picked)
        await wait(260)
        index = (index + 1) % ROLES.length
        const next = ROLES[index] ?? ''
        const text = document.createTextNode('')
        const caret = document.createElement('span')
        caret.className = 'dv-caret'
        role.replaceChildren(text, caret)
        // 히어로를 벗어나거나 보드 일이 생기면 남은 글자를 한 번에 채우고 바로 손을 뗀다
        for (let i = 1; i <= next.length && heroFree(); i++) {
          text.data = next.slice(0, i)
          const c = rel(caret)
          place(claude, c.x + c.w + 3, c.y + c.h * 0.66)
          await wait(TIMING.type)
        }
        if (heroFree()) await wait(180)
        role.textContent = next
      })
      await wait(TIMING.roleRest)
    }
  })

  // ── 히어로: Codex 가 스티커를 하나씩 골라 돌리거나 칠을 바꾼다 ──
  spawn(async () => {
    const fills = ['sky', 'violet', 'peach', 'pink', 'mint', 'lime']
    const turns = [6, -7, 3, -4, 8]
    let n = 0
    await wait(900)
    for (;;) {
      await until(heroFree)
      await withAgent(codex, async () => {
        const sticker = stickers[n % Math.max(1, stickers.length)]
        if (!heroFree() || !sticker) return
        const name = sticker.getAttribute('data-sel') ?? ''
        const r = rel(sticker)
        await travel(codex, r.x + r.w - 10, r.y + r.h - 6, 760)
        select(codex.box, sticker, name)
        await wait(320)
        let badge: string
        if (n % 2 === 0) {
          const turn = turns[n % turns.length] ?? 4
          sticker.style.setProperty('--dv-r', `${turn}deg`)
          badge = `rotate ${turn}°`
        } else {
          const fill = fills[(n * 2 + 1) % fills.length] ?? 'mint'
          sticker.style.setProperty('--dv-f', `var(--dv-${fill})`)
          badge = `fill · ${fill}`
        }
        select(codex.box, sticker, name, badge)
        if (heroFree()) await wait(560)
        select(codex.box, sticker, name, badge)
        if (heroFree()) await wait(520)
        release(codex)
        if (heroFree())
          await travel(codex, Math.min(layer.clientWidth - 90, r.x + r.w + 40), r.y - 40, 560)
        n++
      })
      await wait(TIMING.stickerRest)
    }
  })

  if (!narrow) wideBoard()
  else narrowBoard()

  /** 넓은 화면 — 둘이 동시에 정리하고, 조용히 6.5초가 지나면 다시 흐트러뜨렸다가 또 정리한다 */
  function wideBoard() {
    let boardOn = false
    let overBoard = false
    watch(board, [0, 0.3], (e) => {
      boardOn = e.intersectionRatio >= 0.3
    })
    board.addEventListener(
      'pointerenter',
      (e) => {
        if (e.pointerType === 'mouse') overBoard = true
      },
      { signal }
    )
    board.addEventListener(
      'pointerleave',
      () => {
        overBoard = false
      },
      { signal }
    )
    // 방문자가 카드를 읽는 중(마우스가 보드 위·포커스가 카드)이면 흐트러뜨리지 않는다
    const calm = () =>
      boardOn && userFree() && !overBoard && !board.contains(document.activeElement)
    const pass = (kind: 'arrange' | 'scatter') =>
      Promise.all(
        agents.map((a) =>
          withAgent(a, async () => {
            release(a)
            for (const card of cards.filter((_, i) => agentFor(i) === a.key)) {
              // 방문자가 보드를 떠나면 다음 카드는 돌아올 때까지 기다린다
              await until(() => userFree() && boardOn)
              if (kind === 'arrange') await drag(a, card, ZERO)
              else {
                const m = scatterFor(card)
                await drag(a, card, m, `rotate ${m.r}°`)
              }
            }
            release(a)
          })
        )
      )
    spawn(async () => {
      for (;;) {
        await until(() => boardOn && userFree())
        working = true
        say(s.toastWork, [...BOTH, ' are arranging Selected Work'])
        await pass('arrange')
        const b = rel(board)
        await Promise.all([
          travel(claude, b.x + b.w - 190, b.y + b.h - 150, 600),
          travel(codex, b.x + b.w - 110, b.y + b.h - 80, 600),
        ])
        working = false
        say(s.toastWork, ['Arranged · ', ...BOTH, ' shuffle again soon'])
        await idle(TIMING.shuffleIdle, calm)
        working = true
        say(s.toastWork, [...BOTH, ' are shuffling Selected Work'])
        await pass('scatter')
        working = false
        await wait(700)
      }
    })
  }

  /** 좁은 화면 — 카드가 화면에 들어올 때마다 번갈아 와서 바로 세우고, 화면 밖에 2.5초 있었던 카드는 다시 기울여 둔다 */
  function narrowBoard() {
    interface CardState {
      on: boolean
      messy: boolean
      queued: boolean
      timer: number
    }
    const state = new Map<HTMLElement, CardState>()
    const offscreen = (el: Element) => {
      const r = el.getBoundingClientRect()
      return r.bottom < 0 || r.top > window.innerHeight
    }
    const remessLater = (card: HTMLElement, st: CardState) => {
      clearTimeout(st.timer)
      timers.delete(st.timer)
      st.timer = later(TIMING.remessAfter, () => {
        if (st.on || st.queued || st.messy) return
        if (offscreen(card)) {
          setOffset(card, scatterFor(card))
          st.messy = true
        } else remessLater(card, st)
      })
    }
    const fix = async (a: Agent, card: HTMLElement, st: CardState) => {
      await until(userFree)
      if (!st.on) {
        st.queued = false
        return
      }
      const r = rel(card)
      place(a, edge(), r.y + 60)
      say(s.toastWork, [{ b: a.name }, ` is arranging ${cardName(card)}`])
      await drag(a, card, ZERO)
      release(a)
      st.messy = false
      st.queued = false
      if (!st.on) remessLater(card, st)
      await travel(a, edge(), a.at.y + 50, 480)
      say(s.toastWork, [...BOTH, ' are standing by'])
    }
    cards.forEach((card, i) => {
      const st: CardState = { on: false, messy: true, queued: false, timer: 0 }
      state.set(card, st)
      const a = agentFor(i) === 'claude' ? claude : codex
      watch(card, [0, 0.45], (e) => {
        st.on = e.intersectionRatio >= 0.45
        if (st.on) {
          clearTimeout(st.timer)
          if (st.messy && !st.queued) {
            st.queued = true
            spawn(() => withAgent(a, () => fix(a, card, st)))
          }
        } else if (!st.messy && !st.queued) remessLater(card, st)
      })
    })
  }

  return () => {
    ac.abort()
    for (const observer of observers) observer.disconnect()
    for (const id of timers) clearTimeout(id)
    for (const a of agents) release(a)
    youBox.hidden = true
    hideYou()
  }
}

import { ArrowUp } from 'lucide-react'
import { type PointerEvent, useRef, useState } from 'react'
import { Link } from 'react-router'
import { type Color, Friend } from './Art'

const friends = { yellow: '노랑', green: '초록', purple: '보라' }
type Grip = {
  id: number
  x: number
  y: number
  dx: number
  dy: number
  vx: number
  vy: number
  time: number
}
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function Toy({ color }: { color: Color }) {
  const grip = useRef<Grip | null>(null)
  const [happy, setHappy] = useState(false)
  const [tossed, setTossed] = useState(false)
  const animation = useRef<Animation | null>(null)
  function grab(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return
    const tile = e.currentTarget
    const matrix = new DOMMatrix(
      getComputedStyle(tile).transform === 'none' ? undefined : getComputedStyle(tile).transform
    )
    const dx = matrix.m41
    const dy = matrix.m42
    animation.current?.cancel()
    tile.style.transform = `translate(${dx}px,${dy}px)`
    tile.setPointerCapture(e.pointerId)
    grip.current = {
      id: e.pointerId,
      x: e.clientX - dx,
      y: e.clientY - dy,
      dx,
      dy,
      vx: 0,
      vy: 0,
      time: e.timeStamp,
    }
    setHappy(true)
  }
  function drag(e: PointerEvent<HTMLButtonElement>) {
    const g = grip.current
    if (!g || g.id !== e.pointerId) return
    const tile = e.currentTarget
    const stage = tile.offsetParent
    if (!stage) return
    const x = clamp(
      e.clientX - g.x,
      -tile.offsetLeft,
      stage.clientWidth - tile.offsetLeft - tile.offsetWidth
    )
    const y = clamp(
      e.clientY - g.y,
      -tile.offsetTop,
      stage.clientHeight - tile.offsetTop - tile.offsetHeight
    )
    const dt = Math.max(8, e.timeStamp - g.time)
    g.vx = (x - g.dx) / dt
    g.vy = (y - g.dy) / dt
    g.dx = x
    g.dy = y
    g.time = e.timeStamp
    tile.style.transform = `translate(${x}px,${y}px)`
  }
  function toss(tile: HTMLButtonElement, g?: Grip) {
    animation.current?.cancel()
    tile.style.removeProperty('transform')
    setTossed((v) => !v)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !tile.animate) {
      setHappy(false)
      return
    }
    const stage = tile.offsetParent
    if (!stage) return
    const x = g?.dx ?? 0,
      y = g?.dy ?? 0
    const height = tile.offsetHeight
    const distance = Math.max(0, tile.offsetTop)
    const vx = clamp((g?.vx ?? 0) * 100, -height, height)
    const vy = clamp((g?.vy ?? 0) * 100, -height * 1.6, height)
    const farX = clamp(
      x + vx,
      -tile.offsetLeft,
      stage.clientWidth - tile.offsetWidth - tile.offsetLeft
    )
    const farY = clamp(
      y + (Math.abs(vy) > 18 ? vy : -height * 1.3),
      -distance,
      stage.clientHeight - height - distance
    )
    const spin = color === 'green' ? -1 : 1
    const frame = (dx: number, dy: number, angle: number, offset: number, easing: string) => ({
      transform: `translate(${dx}px,${dy}px) rotate(${angle * spin}deg)`,
      offset,
      easing,
    })
    // Follow the throw, then bounce back to each tile's own perch.
    setHappy(true)
    const flight = tile.animate(
      [
        frame(x, y, 0, 0, 'ease-out'),
        frame(farX, farY, 24, 0.28, 'ease-in'),
        frame(0, 0, -9, 0.6, 'ease-out'),
        frame(0, -height * 0.28, 6, 0.78, 'ease-in'),
        frame(0, 0, 0, 1, 'ease-out'),
      ],
      { duration: 740 }
    )
    animation.current = flight
    flight.onfinish = () => setHappy(false)
  }
  function drop(e: PointerEvent<HTMLButtonElement>) {
    const g = grip.current
    if (!g || e.pointerId !== g.id) return
    grip.current = null
    toss(e.currentTarget, g)
  }
  return (
    <button
      type="button"
      className={`ello-toy ello-toy-${color}`}
      aria-label={`${friends[color]} 친구 튕기기`}
      onPointerDown={grab}
      onPointerMove={drag}
      onPointerUp={drop}
      onLostPointerCapture={drop}
      onClick={(e) => {
        if (e.detail === 0) toss(e.currentTarget)
      }}
    >
      <Friend color={color} happy={happy || tossed} />
    </button>
  )
}

export function Playground() {
  return (
    <footer className="ello-footer" id="friends">
      <div className="ello-wrap">
        <div className="ello-fun">
          <div>
            <h2>잠깐, 놀다 갈래요?</h2>
            <p>친구들을 톡 누르거나 잡아당겼다 놓아 보세요.</p>
          </div>
          <a href="#top">
            맨 위로 <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="ello-play">
          <span className="ello-word" aria-hidden="true">
            Ello
          </span>
          <Toy color="yellow" />
          <Toy color="green" />
          <Toy color="purple" />
        </div>
        <div className="ello-bottom">
          <span>Ello for Mac</span>
          <Link to="/">Vibe App 홈</Link>
        </div>
      </div>
    </footer>
  )
}

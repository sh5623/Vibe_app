import {
  type AnimationEvent,
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import flapBody from '@/assets/Bambi/web/flap-body.webp'
import flapEarLeft from '@/assets/Bambi/web/flap-ear-left.webp'
import flapEarRight from '@/assets/Bambi/web/flap-ear-right.webp'

/* 첫 화면 — 귀를 누르면 양쪽 귀가 나비 날개처럼 팔랑이고 손그림 나비가 날아오른다(파피용 = 나비).
 * 사진 한 장(Bambi_3)을 몸통·왼쪽 귀·오른쪽 귀로 나눠 같은 자리에 겹쳤다. 세 장의 크기는 모두 768×1024 다. */

type Side = 'left' | 'right'

interface Fly {
  id: number
  side: Side
  /** 옆으로 날아가는 거리(px). 왼쪽은 음수 */
  drift: number
}

/** 귀가 접히는 축의 방향(사진 좌표). 축이 지나는 점은 portfolio.css 의 .ear-left·.ear-right transform-origin */
const AXIS: Record<Side, string> = { left: '-116, 395, 0', right: '122, 395, 0' }
const FLAP_DEGREES = [0, 58, -12, 50, -8, 26, 0]

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function flap(ear: HTMLImageElement | null, side: Side, strength = 1) {
  if (!ear || prefersStill()) return
  const sign = side === 'left' ? strength : -strength
  for (const running of ear.getAnimations()) running.cancel()
  ear.animate(
    FLAP_DEGREES.map((deg) => ({ transform: `rotate3d(${AXIS[side]}, ${deg * sign}deg)` })),
    { duration: 880, easing: 'ease-in-out' }
  )
}

/** 화살표: 첫 줄은 귀(바탕 위라 테두리 없음), 나머지는 털 위를 지나므로 밝은 테두리를 깐다 */
const ARROWS = {
  wide: [
    'M-62 196C-30 172 6 174 44 196M28 176l17 21-27 5',
    'M392 104C420 128 436 158 440 200M426 184l15 19 13-21',
    'M706 590C640 560 520 500 428 392M434 420l-8-30 29 9',
  ],
  tall: [
    'M120 -14C122 14 130 34 146 56M124 48l23 10 3-26',
    'M500 14C502 70 480 130 448 188M428 166l19 24 26-16',
    'M640 1030C660 1004 664 980 654 946M636 968l17-25 22 21',
  ],
} as const

function Arrows({ layout }: { layout: keyof typeof ARROWS }) {
  const [ear, ...onFur] = ARROWS[layout]
  return (
    <svg className={`arrows arrows-${layout}`} viewBox="0 0 768 1024" aria-hidden="true">
      {onFur.map((d) => (
        <path key={d} className="halo" d={d} />
      ))}
      {[ear, ...onFur].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

function Butterfly({ fly, onGone }: { fly: Fly; onGone: (id: number) => void }) {
  const style = {
    '--drift': `${fly.drift}px`,
    '--lean': fly.side === 'left' ? -1 : 1,
  } as CSSProperties
  return (
    <span
      className={`fly fly-${fly.side}`}
      style={style}
      aria-hidden="true"
      onAnimationEnd={(e: AnimationEvent) => {
        if (e.target === e.currentTarget) onGone(fly.id)
      }}
    >
      <svg viewBox="0 0 64 52" aria-hidden="true">
        <g className="wing">
          <path d="M31 27C26 12 12 3 6 9c-5 6 3 18 23 19" />
          <path d="M30 29C18 29 10 36 14 42c5 6 14-2 17-12" />
        </g>
        <g className="wing">
          <path d="M33 27C38 12 52 3 58 9c5 6-3 18-23 19" />
          <path d="M34 29c12 0 20 7 16 13-5 6-14-2-17-12" />
        </g>
        <path d="M32 22v15M32 22c-1-5-4-8-7-9M32 22c1-5 4-8 7-9" />
      </svg>
    </span>
  )
}

export function FlapHero({ instagram }: { instagram: string }) {
  const bodyRef = useRef<HTMLImageElement>(null)
  const leftRef = useRef<HTMLImageElement>(null)
  const rightRef = useRef<HTMLImageElement>(null)
  const nextId = useRef(0)
  const [ready, setReady] = useState(false)
  const [flies, setFlies] = useState<Fly[]>([])

  /** 양쪽 귀를 팔랑이고, 받은 쪽 귀 끝에서 나비를 한 마리씩 날린다 */
  const flutter = useCallback((from: readonly Side[]) => {
    if (prefersStill()) return
    flap(leftRef.current, 'left')
    flap(rightRef.current, 'right')
    const dogWidth = bodyRef.current?.clientWidth ?? 400
    const born = from.map((side) => {
      nextId.current += 1
      const distance = dogWidth * (0.1 + Math.random() * 0.2)
      return { id: nextId.current, side, drift: side === 'left' ? -distance : distance }
    })
    setFlies((now) => [...now, ...born])
  }, [])

  // 세 장이 모두 준비된 뒤에 함께 보여 준다 — 몸통만 먼저 뜨면 귀 없는 강아지가 잠깐 보인다
  useEffect(() => {
    let alive = true
    let timer = 0
    const parts = [bodyRef.current, leftRef.current, rightRef.current]
    void Promise.allSettled(parts.map((img) => img?.decode())).then(() => {
      if (!alive) return
      setReady(true)
      timer = window.setTimeout(() => flutter(['left', 'right']), 700)
    })
    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [flutter])

  return (
    <section className="hero">
      <p className="tagline">
        The cutest Papillon
        <br />
        with big pretty ears 🦋
      </p>
      <a className="follow" href={instagram} target="_blank" rel="noopener noreferrer">
        Follow on Instagram
      </a>

      <div className={ready ? 'dog is-ready' : 'dog'}>
        <img
          ref={bodyRef}
          src={flapBody}
          alt="정면을 보고 앉아 귀를 활짝 편 밤비"
          width={768}
          height={1024}
        />
        <img
          ref={leftRef}
          className="ear-left"
          src={flapEarLeft}
          alt=""
          width={768}
          height={1024}
        />
        <img
          ref={rightRef}
          className="ear-right"
          src={flapEarRight}
          alt=""
          width={768}
          height={1024}
        />

        {/* 같은 문장이 바로 아래 Charm Points 에 있어 스크린리더에는 한 번만 읽힌다 */}
        <div aria-hidden="true">
          <Arrows layout="wide" />
          <Arrows layout="tall" />
          <p className="memo memo-ear">
            이쁘고 아주 큰 귀
            <br />
            (나비 같은 매력!)
          </p>
          <p className="memo memo-eye">반짝이는 눈망울</p>
          <p className="memo memo-heart">
            활발하고 <br />
            사랑스러운 성격
          </p>
          <p className="memo memo-hint">귀를 톡 건드려 보세요</p>
        </div>

        <button
          type="button"
          className="touch touch-left"
          aria-label="왼쪽 귀 팔랑이기"
          onClick={() => flutter(['left'])}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') flap(leftRef.current, 'left', 0.55)
          }}
        />
        <button
          type="button"
          className="touch touch-right"
          aria-label="오른쪽 귀 팔랑이기"
          onClick={() => flutter(['right'])}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') flap(rightRef.current, 'right', 0.55)
          }}
        />
        {flies.map((fly) => (
          <Butterfly
            key={fly.id}
            fly={fly}
            onGone={(id) => setFlies((now) => now.filter((f) => f.id !== id))}
          />
        ))}
      </div>

      <h1>HI, I’M BAMBI</h1>
    </section>
  )
}

import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { type PointerEvent, useEffect, useRef, useState } from 'react'

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
}

/** 흐르는 속도(px/초) */
const SPEED = 45
/** 손으로 넘긴 뒤 다시 흐르기까지 기다리는 시간(ms) */
const HOLD_MS = 2500
/** 같은 묶음을 세 번 이어 붙여, 어느 쪽으로 넘겨도 끝이 보이지 않게 한다 */
const COPIES = ['first', 'second', 'third'] as const

/** 묶음 하나의 폭 = 두 번째 묶음 첫 사진까지의 거리 */
function loopWidth(strip: HTMLElement, count: number): number {
  const first = strip.children[0]
  const second = strip.children[count]
  if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return 0
  return second.offsetLeft - first.offsetLeft
}

/**
 * 저절로 흐르는 사진 띠. 마우스를 올리거나, 만지거나, 키보드로 들어오면 멈추고
 * 멈춤 버튼으로 완전히 세울 수 있다. 모션 줄이기 설정이면 멈춘 채로 시작한다.
 */
export function Gallery({ photos }: { photos: readonly Photo[] }) {
  const stripRef = useRef<HTMLUListElement>(null)
  const holdUntil = useRef(0)
  const hovering = useRef(false)
  const drag = useRef<{ x: number; left: number } | null>(null)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const count = photos.length

  const hold = () => {
    holdUntil.current = performance.now() + HOLD_MS
  }

  // 가운데 묶음에서 시작해야 왼쪽으로도 바로 넘길 수 있다
  useEffect(() => {
    const strip = stripRef.current
    if (strip) strip.scrollLeft = loopWidth(strip, count)
  }, [count])

  useEffect(() => {
    const strip = stripRef.current
    if (!strip || !playing) return
    let frame = 0
    let last = 0
    let pos = strip.scrollLeft

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const elapsed = last ? Math.min(60, now - last) : 0
      last = now
      const resting =
        hovering.current ||
        drag.current !== null ||
        now < holdUntil.current ||
        strip.matches(':focus-visible')
      if (resting) {
        pos = strip.scrollLeft
        return
      }
      // scrollLeft 를 정수로 자르는 브라우저가 있어 소수 위치는 pos 에 따로 쌓는다
      if (Math.abs(strip.scrollLeft - pos) > 2) pos = strip.scrollLeft
      pos += (elapsed / 1000) * SPEED
      const loop = loopWidth(strip, count)
      const end = Math.min(loop * 2, strip.scrollWidth - strip.clientWidth)
      if (loop > 0 && pos >= end) pos -= loop
      strip.scrollLeft = pos
    }

    // 화면에 보일 때만 움직인다
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry?.isIntersecting) frame = requestAnimationFrame(tick)
    })
    watcher.observe(strip)
    return () => {
      watcher.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [playing, count])

  const step = (direction: 1 | -1) => {
    const strip = stripRef.current
    const card = strip?.children[0]
    if (!strip || !(card instanceof HTMLElement)) return
    hold()
    const loop = loopWidth(strip, count)
    const distance = card.offsetWidth + 12
    const end = strip.scrollWidth - strip.clientWidth
    if (direction === -1 && strip.scrollLeft < distance) strip.scrollLeft += loop
    if (direction === 1 && strip.scrollLeft + distance > end) strip.scrollLeft -= loop
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.scrollBy({ left: direction * distance, behavior: still ? 'auto' : 'smooth' })
  }

  // 터치는 브라우저의 기본 스크롤을 쓰고, 마우스만 끌기를 직접 처리한다
  const startDrag = (e: PointerEvent<HTMLUListElement>) => {
    hold()
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const moveDrag = (e: PointerEvent<HTMLUListElement>) => {
    if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x)
  }
  const endDrag = () => {
    if (!drag.current) return
    drag.current = null
    hold()
  }

  return (
    <section className="block-s" aria-labelledby="bp-gallery">
      <div className="head">
        <h2 id="bp-gallery">Photo Gallery</h2>
        <div className="controls">
          <button
            type="button"
            aria-label={playing ? '자동 넘김 멈추기' : '자동 넘김 켜기'}
            onClick={() => setPlaying((now) => !now)}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
          <button type="button" aria-label="이전 사진" onClick={() => step(-1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label="다음 사진" onClick={() => step(1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        ref={stripRef}
        className="strip"
        aria-label="밤비 사진"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: 가로로 스크롤되는 영역이라 키보드 화살표로 넘기려면 포커스를 받아야 한다
        tabIndex={0}
        onPointerEnter={(e) => {
          hovering.current = e.pointerType === 'mouse'
        }}
        onPointerLeave={() => {
          hovering.current = false
        }}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchMove={hold}
        onWheel={hold}
      >
        {COPIES.map((copy) =>
          photos.map((photo) => (
            <li key={`${copy}-${photo.src}`} aria-hidden={copy === 'first' ? undefined : true}>
              <img
                src={photo.src}
                alt={copy === 'first' ? photo.alt : ''}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                draggable={false}
              />
            </li>
          ))
        )}
      </ul>
    </section>
  )
}

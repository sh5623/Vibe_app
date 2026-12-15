import { useEffect, useRef, useState } from 'react'
import { createSignals, drawPortrait } from './portrait'

const scenes = [
  [
    '실수에서 배우는 AI',
    'AI가 첫 차트에 상승 색상 #34d399를 직접 썼습니다. 지금은 이 파일만 고칩니다.',
  ],
  [
    '같은 실수일까?',
    '두 번째 차트에도 같은 값이 있습니다. 규칙을 만들기 전에 색상의 용도부터 확인합니다.',
  ],
  [
    '두 기억이 이어집니다',
    '두 차트 모두 상승을 나타냅니다. AI가 프로젝트에 새 규칙을 남깁니다. “상승 색상은 CHART.up을 쓴다.”',
  ],
  [
    '이번엔 처음부터 다르게',
    '새 차트를 맡기자 AI가 프로젝트 규칙을 읽고 처음부터 CHART.up을 씁니다.',
  ],
] as const

export default function MemoryStory() {
  const track = useRef<HTMLElement>(null)
  const face = useRef<HTMLCanvasElement>(null)
  const signals = useRef<HTMLCanvasElement>(null)
  const [scene, setScene] = useState(0)

  const [title, description] = scenes[scene] ?? scenes[0]

  useEffect(() => {
    const section = track.current
    const stage = section?.querySelector('.si-stage')
    if (!section || !stage || !face.current || !signals.current) return
    drawPortrait(face.current)
    const paint = createSignals(signals.current)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let last = -1
    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = section.getBoundingClientRect()
      const distance = height - stage.clientHeight
      // Respond to the first scroll and leave half a scene to read the completed portrait.
      const progress = Math.max(
        0,
        Math.min(scenes.length - 1, (-top / distance) * (scenes.length - 0.5))
      )
      const current = Math.round(progress)
      const value = reduce.matches ? current : progress
      if (value === last) return
      if (current !== Math.round(last)) setScene(current)
      paint?.(value)
      last = value
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    const observer = new ResizeObserver(schedule)
    observer.observe(section)
    observer.observe(stage)
    window.addEventListener('scroll', schedule, { passive: true })
    reduce.addEventListener('change', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      reduce.removeEventListener('change', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  function restart() {
    track.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    track.current?.focus({ preventScroll: true })
  }

  return (
    <section
      ref={track}
      className="si-story"
      tabIndex={-1}
      aria-label="AI가 프로젝트 규칙을 고치는 과정"
    >
      <div className="si-stage">
        <div className="si-portrait" aria-hidden="true">
          <canvas ref={face} width="2300" height="1080" />
          <canvas className="si-signals" ref={signals} width="800" height="520" />
        </div>
        <div className="si-tools">
          CLAUDE CODE
          <br />+ CODEX
        </div>
        <div className="si-progress" aria-hidden="true">
          {scene < 2 ? '#34d399' : 'CHART.up'} &nbsp; / &nbsp; 0{scene + 1} &nbsp;—&nbsp; 04
          <div>
            {scenes.map(([title], i) => (
              <i key={title} className={scene >= i ? 'si-lit' : undefined} />
            ))}
          </div>
        </div>
        <div className="si-caption">
          <div aria-live="polite" aria-atomic="true">
            <div key={scene} className="si-scene">
              <h1>{title}</h1>
              <p>{description}</p>
            </div>
          </div>
          {scene === scenes.length - 1 ? (
            <button type="button" className="si-replay" onClick={restart}>
              <span aria-hidden="true">↺</span>처음부터
            </button>
          ) : (
            <span className="si-scroll" aria-hidden="true">
              스크롤해서 이어보기 ↓
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

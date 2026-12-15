import { useEffect, useRef, useState } from 'react'

const tracks = [
  { name: 'A', from: 54, to: 127, bend: 360, join: 850, duration: 1100 },
  { name: 'B', from: 175, to: 175, bend: 360, join: 850, duration: 1700 },
  { name: 'C', from: 296, to: 223, bend: 620, join: 1150, duration: 2300 },
]
const stripes = Array.from({ length: 11 }, (_, i) => i - 5)
const messages = ['A · 검증 중', 'A 반영 → B 검증', 'B 반영 → C 검증', 'A → B → C 반영 완료']

function stripePath({ from, to, bend, join }: (typeof tracks)[number], offset: number) {
  const y = from + offset * 8
  const end = to + offset * 4.5
  return `M0 ${y} H${bend} C${bend + 255} ${y} ${join - 255} ${end} ${join} ${end} H1440`
}

export default function MergeDemo() {
  const scene = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const [step, setStep] = useState(-1)
  const playing = step >= 0 && step < tracks.length
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function play() {
    const root = scene.current
    if (!root || playing) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compact = window.matchMedia('(max-width:600px)')
    const started = performance.now()
    const paths = root.querySelectorAll<SVGPathElement>('path[data-center]')
    const labels = root.querySelectorAll<HTMLElement>('.pw-marker')
    const lanes = tracks.map(({ duration }, i) => {
      const path = paths.item(i)
      return { duration, path, length: path.getTotalLength(), label: labels.item(i) }
    })
    let last = -1
    function tick(now: number) {
      const elapsed = motion.matches ? Infinity : now - started
      lanes.forEach(({ duration, path, length, label }, i) => {
        const t = Math.min(1, elapsed / duration)
        const end = length - (compact.matches ? 110 + i * 145 : 105 + i * 82)
        const point = path.getPointAtLength(145 + (end - 145) * t * t * (3 - 2 * t))
        // SVG는 가로세로 비율이 바뀌어도 글자와 원은 찌그러지지 않게 별도 레이어에 둔다.
        label.style.left = `${(100 * point.x) / 1440}%`
        label.style.top = `${(100 * point.y) / 350}%`
      })
      const done = tracks.filter((track) => elapsed >= track.duration).length
      if (last !== done) {
        setStep(done)
        last = done
      }
      if (done < tracks.length) frame.current = requestAnimationFrame(tick)
    }
    tick(started)
  }

  return (
    <>
      <div className="pw-scene" ref={scene}>
        <svg
          role="img"
          aria-label="서로 다른 세 워크트리 A, B, C에서 진행한 작업을 차례로 main에 반영하는 예시"
          viewBox="0 0 1440 350"
          preserveAspectRatio="none"
        >
          {tracks.map((track) => (
            <g key={track.name}>
              {stripes.map((offset) => (
                <path
                  key={offset}
                  data-center={offset === 0 ? '' : undefined}
                  d={stripePath(track, offset)}
                />
              ))}
            </g>
          ))}
        </svg>
        {tracks.map((track) => (
          <span
            className="pw-marker"
            key={track.name}
            aria-hidden="true"
            style={{ top: `${(track.from / 350) * 100}%` }}
          >
            {track.name}
          </span>
        ))}
      </div>
      <div className="pw-controls">
        <button type="button" onClick={play} aria-disabled={playing}>
          {playing ? '합치는 중' : step === -1 ? '합치는 순서 보기' : '다시 보기'}
        </button>
        <span role="status">{messages[step] ?? 'A + B + C → main'}</span>
      </div>
    </>
  )
}

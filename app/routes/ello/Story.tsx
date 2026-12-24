import {
  type MotionValue,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useRef, useState } from 'react'
import { Friend, Scene, Star } from './Art'

const steps = [
  {
    color: 'yellow',
    label: '작업 중',
    title: '회의록을 정리하는 동안',
    text: '노란 친구가 움직이면 아직 작업 중이에요. 창을 오가며 확인하지 않고 하던 일에 집중할 수 있어요.',
  },
  {
    color: 'purple',
    label: '답변 대기',
    title: '내 답이 필요할 때',
    text: '“참석자에게도 보낼까요?”처럼 내 결정이 필요한 순간에는 엘로가 물음표를 띄워요.',
  },
  {
    color: 'green',
    label: '완료',
    title: '회의록이 완성되면',
    text: '엘로가 웃으며 초록색 체크 표시를 보여줘요. 그때 돌아와서 결과를 확인하세요.',
  },
] as const

function Phrase({
  index,
  progress,
  children,
}: {
  index: number
  progress: MotionValue<number>
  children: React.ReactNode
}) {
  const reduced = useReducedMotion()
  const from = index * 0.23
  const opacity = useTransform(progress, [from, from + 0.3], [0.35, 1])
  const y = useTransform(progress, [from, from + 0.3], [18, 0])
  const rotate = useTransform(
    progress,
    [from, from + 0.35],
    [index === 1 ? 50 : -52, index === 1 ? 12 : -8]
  )
  const scale = useTransform(progress, [from, from + 0.27, from + 0.36], [0.55, 1.1, 1])
  const color = steps[index]?.color ?? 'yellow'
  const friend = (
    <motion.span className="ello-inset" style={reduced ? undefined : { rotate, scale }}>
      <Friend color={color} happy={color === 'green'} />
    </motion.span>
  )
  return (
    <motion.span className="ello-phrase" style={reduced ? undefined : { opacity, y }}>
      {index !== 0 && friend}
      {children}
      {index === 0 && friend}
    </motion.span>
  )
}

export function Prelude() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 60%'] })
  return (
    <div className="ello-prelude" ref={ref}>
      <p>
        <Phrase index={0} progress={scrollYProgress}>
          일을 맡기고 나면
        </Phrase>
        <Phrase index={1} progress={scrollYProgress}>
          자꾸 창을 열어보게 되죠.
        </Phrase>
        <Phrase index={2} progress={scrollYProgress}>
          이제 엘로가 알려드릴게요.
        </Phrase>
      </p>
    </div>
  )
}

export function Story() {
  const track = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const visible = useInView(panel, { amount: 0.4 })
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const { scrollYProgress: passage } = useScroll({
    target: track,
    offset: ['start end', 'end start'],
  })
  const scale = useTransform(passage, [0, 0.27, 0.73, 1], [0.35, 1, 1, 0.35])
  const step = useTransform(scrollYProgress, (p) => Math.round(p * (steps.length - 1)))
  const turn = useTransform(scrollYProgress, [0, 1], [-30, 70])
  useMotionValueEvent(step, 'change', setActive)

  function goTo(i: number) {
    if (!track.current || !panel.current) return
    const bounds = track.current.getBoundingClientRect()
    const distance = bounds.height - panel.current.offsetHeight
    window.scrollTo({
      top: window.scrollY + bounds.top + (distance * i) / (steps.length - 1),
      behavior: 'instant',
    })
  }

  return (
    <section ref={track} id="story" className="ello-story" aria-label="엘로와 함께 회의록 정리하기">
      <div className="ello-pin" ref={panel}>
        <div className="ello-wrap ello-story-inner">
          <div className="ello-frames" data-visible={visible} aria-live="polite">
            <motion.div
              aria-hidden="true"
              className="ello-shape"
              data-phase={active}
              style={{ scale }}
            />
            {steps.map(({ color, title, text }, i) => (
              <article key={color} data-color={color} data-active={i === active}>
                <div className="ello-art">
                  <motion.div className="ello-trail" aria-hidden="true" style={{ rotate: turn }}>
                    <svg aria-hidden="true" viewBox="-14 -14 28 28">
                      <Star />
                    </svg>
                  </motion.div>
                  <Scene color={color} />
                </div>
                <div className="ello-copy">
                  <div className="ello-chapter">
                    <Friend color={color} happy={color === 'green'} />
                    회의록 정리 <span className="ello-count">0{i + 1} / 03</span>
                  </div>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="ello-timeline">
            <div className="ello-progress" aria-hidden="true">
              <motion.div style={{ scaleX: scrollYProgress }} />
            </div>
            {steps.map(({ label, color }, i) => (
              <button type="button" key={color} onClick={() => goTo(i)} aria-pressed={active === i}>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

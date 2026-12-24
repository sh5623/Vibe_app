import { Plus } from 'lucide-react'
import { type PointerEvent, useState } from 'react'
import { Friend, Hills, Mascot, type Mood, Star } from './ello/Art'
import { Playground } from './ello/Playground'
import { Prelude, Story } from './ello/Story'
import './ello/ello.css'

export function meta() {
  return [
    { title: 'Ello · 바탕화면에서 만나는 AI 작업 알리미' },
    {
      name: 'description',
      content:
        'AI에게 맡긴 일이 끝났는지, 내 답변이 필요한지 엘로가 표정으로 알려드려요. Mac용 무료 베타를 준비하고 있어요.',
    },
  ]
}

export const links = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' as const },
  { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Jua&display=swap' },
  { rel: 'icon', href: '/ello-assets/agent.svg', type: 'image/svg+xml' },
]

const moods = [
  ['work', '작업 중', '회의록 정리 중이에요'],
  ['ask', '답변 대기', '참석자에게도 보낼까요?'],
  ['done', '완료', '회의록을 다 정리했어요!'],
  ['rest', '휴식', '오늘 할 일을 마쳤어요'],
] as const

function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const sky = event.currentTarget
  const box = sky.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width
  const y = (event.clientY - box.top) / box.height
  sky.style.setProperty('--look-x', String(Math.max(-1, Math.min(1, (x - 0.7) * 3))))
  sky.style.setProperty('--look-y', String(y * 2 - 1))
}

function Demo() {
  const [mood, setMood] = useState<Mood>('work')
  const index = moods.findIndex(([id]) => id === mood)
  const message = moods[index]?.[2]
  const next = moods[(index + 1) % moods.length] ?? moods[0]
  return (
    <div className="ello-demo">
      <p className="ello-bubble" aria-live="polite" aria-atomic="true">
        {message}
      </p>
      <button
        type="button"
        className="ello-stage"
        aria-label={`엘로의 다음 표정 보기, ${next[1]}`}
        onClick={() => setMood(next[0])}
      >
        <Mascot key={mood} mood={mood} />
        <span className="ello-orbit ello-mint">
          <Friend color="green" happy={mood === 'done'} />
        </span>
        <span className="ello-orbit ello-lilac">
          <Friend color="purple" happy={mood === 'done'} />
        </span>
        <svg className="ello-star" viewBox="-14 -14 28 28" aria-hidden="true">
          <Star />
        </svg>
        <svg className="ello-star ello-tiny" viewBox="-14 -14 28 28" aria-hidden="true">
          <Star />
        </svg>
      </button>
      <fieldset className="ello-choices" aria-label="엘로의 상태를 바꿔 보세요">
        {moods.map(([id, label]) => (
          <button type="button" key={id} aria-pressed={mood === id} onClick={() => setMood(id)}>
            {label}
          </button>
        ))}
      </fieldset>
    </div>
  )
}

function Intro() {
  return (
    <section
      className="ello-sky"
      id="top"
      onPointerMove={followPointer}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty('--look-x')
        event.currentTarget.style.removeProperty('--look-y')
      }}
    >
      <Hills />
      <header className="ello-wrap ello-header">
        <a href="#top" className="ello-brand">
          <img src="/ello-assets/agent.svg" width="38" height="36" alt="" />
          Ello
        </a>
        <nav aria-label="엘로 둘러보기">
          <a href="#story">엘로 소개</a>
          <a href="#faq">자주 묻는 질문</a>
        </nav>
      </header>
      <div className="ello-hero ello-wrap">
        <div className="ello-intro">
          <p className="ello-kicker">Ello for Mac</p>
          <h1>
            안녕하세요,
            <br />
            <span>엘로예요.</span>
          </h1>
          <p className="ello-lede">
            AI에게 맡긴 일이 끝났는지, 내 답변이 필요한지
            <br className="ello-wide" /> Mac 바탕화면에서 표정으로 알려드려요.
          </p>
          <details className="ello-beta">
            <summary>
              무료 베타 준비 중 <Plus className="ello-plus" size={20} aria-hidden="true" />
            </summary>
            <p>
              지금은 Mac용 엘로를 다듬고 있어요. 베타가 열리면 이 페이지에서 무료로 받을 수 있어요.
            </p>
          </details>
        </div>
        <Demo />
      </div>
    </section>
  )
}

const questions = [
  [
    '지금 다운로드할 수 있나요?',
    'Mac용 무료 베타를 준비하고 있어요. 공개되면 이 페이지에서 바로 받을 수 있어요.',
  ],
  [
    'Claude나 Codex가 꼭 필요한가요?',
    '개인 할 일은 계정 없이 쓸 수 있어요. 내 환경에 맞는 자동화 추천을 받으려면 Claude Code나 Codex 계정을 연결해 주세요. 추천에는 연결한 계정의 사용량이 차감될 수 있어요.',
  ],
  [
    '어떤 작업이 엘로에게 보이나요?',
    'Orca에 연결한 작업의 진행 상황과 답변 요청을 알려줘요. Claude나 Codex에서 나눈 모든 대화를 자동으로 가져오지는 않아요.',
  ],
  [
    '바탕화면의 엘로는 옮길 수 있나요?',
    '네. 방해되지 않는 자리로 끌어다 놓으세요. 자세히 보고 싶을 때는 엘로를 더블클릭하세요.',
  ],
]

function Questions() {
  return (
    <section id="faq" className="ello-wrap ello-faq">
      <h2>자주 묻는 질문</h2>
      <div>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus className="ello-plus" size={22} aria-hidden="true" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default function Ello() {
  return (
    <div className="ello-root">
      <main>
        <Intro />
        <Prelude />
        <Story />
        <Questions />
      </main>
      <Playground />
    </div>
  )
}

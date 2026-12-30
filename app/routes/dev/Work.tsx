import { ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { ABOUT_TOOLS } from './About'

/* Selected Work — 색 카드 다섯 장. 흩어지고 정리되는 움직임은 live-edit.ts 가 data-le="card" 에 붙인다.
 * 카드에는 릴리스마다 바뀌는 값(버전·개수·측정치)을 쓰지 않는다(CLAUDE.md). */

interface Project {
  name: string
  fill: 'sky' | 'violet' | 'peach' | 'pink' | 'mint'
  desc: string
  tags: string[]
  href: string
}

const projects: Project[] = [
  {
    name: 'fe-rail',
    fill: 'sky',
    desc: 'spec → build → review → PR 사이클을 자동화하는 Claude Code 프론트엔드 개발 하네스. 전용 에이전트·스킬과 차단/경고 훅으로 구성되고, 검증 결과를 exit code·리비전과 함께 PR 본문까지 전달. 회귀 eval과 plugin validate --strict를 릴리스마다 통과.',
    tags: ['Claude Code', 'Next.js', 'Vite', 'TypeScript', 'Hooks', 'Eval'],
    href: '/fe-rail',
  },
  {
    name: 'self-improvement',
    fill: 'violet',
    desc: '규약·문서·절차에 물리면 그 자리만 우회하지 않고 규약 자체를 고치는 증거 기반 자가개선 Claude Code 플러그인. 감지→분류→검증→규약화→전파→기록 6단계 프로토콜, 문서 층 모델, 기존 시스템을 표 이식 없이 등록하는 형식 맵.',
    tags: ['Claude Code', 'Markdown', 'Hooks', 'Automation'],
    href: '/self-improvement',
  },
  {
    name: 'e2e-rail',
    fill: 'peach',
    desc: '변경이 닿을 수 있는 Playwright spec만 근거와 함께 고르는 Claude Code · Codex 플러그인. 모든 실행을 검증한 코드의 지문에 묶어 원장에 남기고, 측정값으로 워커와 샤드를 정하며, 판정할 수 없으면 좁히지 않고 전수로 넓힙니다. 섀도 모드에서 선택의 hit을 쌓은 뒤에만 사람이 승격.',
    tags: ['Claude Code', 'Codex', 'Playwright', 'Node CLI', 'CI Sharding'],
    href: '/e2e-rail',
  },
  {
    name: 'showpiece',
    fill: 'pink',
    desc: 'Claude Code와 Codex를 위한 웹 디자인 스킬. HTML 파일 하나에서 시안 두세 개를 조작하고 서체와 색상을 조합합니다. 오프라인에서도 휴대폰 첫 화면의 가격이나 핵심 문구가 빠지지 않았는지 확인할 수 있습니다. 배차 관제부터 분수 학습까지 다섯 제품의 비교 보드를 체험해 보세요.',
    tags: ['Claude Code', 'Codex', 'UI Design', 'Playwright', 'Node CLI'],
    href: '/showpiece',
  },
  {
    name: 'parallel-worktree',
    fill: 'mint',
    desc: '격리된 git 워크트리에서 코딩 서브에이전트를 병렬로 돌리고 끝난 것부터 수확해 상류에 올리는 Claude Code 스킬. 오케스트레이터 컨텍스트 비용을 모델링해 잡일을 트랙으로 밀어내고, 수확 순서·통합 워크트리 고정·배포 전 검증을 런북으로 고정.',
    tags: ['Claude Code', 'git worktree', 'Orchestration', 'Runbook'],
    href: '/parallel-worktree',
  },
]

export default function Work() {
  return (
    <section id="work" className="dv-frame dv-work" data-nav="work" aria-labelledby="dv-work-title">
      <span className="dv-flabel">selected work</span>
      <div className="dv-intro">
        <h2 id="dv-work-title" className="dv-h2">
          Selected Work
        </h2>
        <p>{ABOUT_TOOLS}</p>
      </div>
      <div className="dv-toast dv-toast--work" aria-hidden="true">
        <span className="dv-sw">
          <i className="dv-sw-claude" />
          <i className="dv-sw-codex" />
        </span>
        <span data-le="toast-work">
          <b>Claude</b>, <b>Codex</b> are standing by
        </span>
      </div>
      <div className="dv-board" data-le="board">
        {projects.map(({ name, fill, desc, tags, href }) => (
          <article
            key={href}
            className="dv-art"
            data-le="card"
            style={{ '--dv-f': `var(--dv-${fill})` } as CSSProperties}
          >
            <span className="dv-flabel">{href}</span>
            <Link to={href} className="dv-art-in" data-sel={`frame · ${name}`}>
              <h3>{name}</h3>
              <p>{desc}</p>
              <span className="dv-chips">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </span>
              <span className="dv-go">
                Open <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

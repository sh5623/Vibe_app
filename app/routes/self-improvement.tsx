import { Link, type LinksFunction } from 'react-router'
import { FAQ, Guide } from './self-improvement/Guide'
import Install from './self-improvement/Install'
import MemoryStory from './self-improvement/MemoryStory'
import './self-improvement/page.css'

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Orbit&display=swap',
  },
  {
    rel: 'stylesheet',
    href: 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css',
  },
]

export function meta() {
  return [
    { title: 'self-improvement | Claude Code · Codex' },
    {
      name: 'description',
      content:
        '반복되는 실수를 프로젝트 규칙으로 남기는 Claude Code·Codex 플러그인. 차트 코드 예시로 규칙을 추가하는 조건을 확인하고 환경별 설치 명령을 복사하세요.',
    },
  ]
}

const repo = 'https://github.com/sh5623/self-improvement'

export default function SelfImprovementPage() {
  return (
    <div className="si-page motion-scope">
      <a className="si-skip" href="#guide">
        본문으로 건너뛰기
      </a>
      <nav className="si-wrap si-nav" aria-label="페이지 상단">
        <a href="#main" className="si-brand">
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            {[0, 25, 50, 75, 100, 125, 150].map((angle) => (
              <ellipse
                key={angle}
                cx="16"
                cy="16"
                rx="6"
                ry="14"
                transform={`rotate(${angle} 16 16)`}
              />
            ))}
          </svg>
          self-improvement
        </a>
        <div className="si-links">
          <Link to="/dev">← Home</Link>
          <a href={repo} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a className="si-start" href="#install">
            설치하기 ↓
          </a>
        </div>
      </nav>
      <main id="main">
        <MemoryStory />
        <Guide />
        <Install />
        <FAQ />
      </main>
      <footer className="si-wrap si-footer">
        <Link to="/dev">← Home</Link>
        <span>self-improvement · MIT</span>
        <a href={repo} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
      </footer>
    </div>
  )
}

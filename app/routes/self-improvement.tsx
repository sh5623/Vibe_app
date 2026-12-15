import { Link, type LinksFunction } from 'react-router'
import { FAQ, Guide } from './self-improvement/Guide'
import Install from './self-improvement/Install'
import PrinterDemo from './self-improvement/PrinterDemo'
import './self-improvement/page.css'

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+KR:wght@700&display=swap',
  },
  {
    rel: 'stylesheet',
    href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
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
      <a className="si-skip" href="#main">
        본문으로 건너뛰기
      </a>
      <nav className="si-wrap si-nav" aria-label="페이지 상단">
        <a href="#main" className="si-brand">
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 13V4H27V13M9 26H4V13H32V26H27M10 21H26V32H10Z" />
            <path d="M15 26h6M9 17h1" />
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
        <PrinterDemo />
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

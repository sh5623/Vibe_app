import { Link, type LinksFunction } from 'react-router'
import { FAQ, Guide } from './parallel-worktree/Guide'
import Install from './parallel-worktree/Install'
import MergeDemo from './parallel-worktree/MergeDemo'
import './parallel-worktree/page.css'

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Anton&family=Black+Han+Sans&display=swap',
  },
  {
    rel: 'stylesheet',
    href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
  },
]

export function meta() {
  return [
    { title: 'parallel-worktree | Claude Code Skill' },
    {
      name: 'description',
      content:
        'Claude Code가 에이전트마다 별도 Git 워크트리를 배정합니다. 작업을 동시에 진행하고 먼저 끝난 것부터 검증해 하나씩 합칩니다.',
    },
  ]
}

const repo = 'https://github.com/sh5623/parallel-worktree'

export default function ParallelWorktreePage() {
  return (
    <main className="pw-page motion-scope">
      <header className="pw-poster">
        <nav className="pw-nav" aria-label="페이지 상단">
          <b>CLAUDE CODE SKILL</b>
          <a href={repo} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </nav>
        <h1 className="pw-title">
          <span className="sr-only">parallel-worktree</span>
          <svg aria-hidden="true" viewBox="0 0 1360 218" preserveAspectRatio="none">
            <text
              x="-4"
              y="194"
              textLength="1366"
              lengthAdjust="spacingAndGlyphs"
              fontSize="206"
              letterSpacing="-2"
            >
              PARALLEL-WORKTREE
            </text>
          </svg>
        </h1>
        <MergeDemo />
        <div className="pw-lead">
          <h2>
            작업은 동시에.
            <br />
            반영은 하나씩.
          </h2>
          <p>
            Claude Code가 에이전트마다 별도 워크트리를 배정합니다. 먼저 끝난 작업부터 검증하고
            하나씩 합칩니다.
          </p>
          <a className="pw-install" href="#install">
            설치 방법<span aria-hidden="true">↓</span>
          </a>
        </div>
      </header>
      <div className="pw-body">
        <Guide />
        <Install />
        <FAQ />
        <footer className="pw-footer">
          <Link to="/dev">← 포트폴리오</Link>
          <a href={repo} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </footer>
      </div>
    </main>
  )
}

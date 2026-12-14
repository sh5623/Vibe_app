import { useState } from 'react'
import { Link, type LinksFunction } from 'react-router'
import type { Route } from './+types/e2e-rail'
import { FAQ, Verification } from './e2e-rail/Guide'
import Install from './e2e-rail/Install'
import SelectionMap, { type Example, examples, fileName } from './e2e-rail/SelectionMap'
import './e2e-rail/rail.css'

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=JetBrains+Mono:wght@100..800&display=swap',
  },
  {
    rel: 'stylesheet',
    href: 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css',
  },
]

export function meta(_: Route.MetaArgs) {
  return [
    { title: 'e2e-rail | Playwright E2E · Claude Code · Codex' },
    {
      name: 'description',
      content:
        '바꾼 파일을 고르면 어떤 Playwright 테스트가 필요한지 노선도에서 확인할 수 있습니다. e2e-rail의 선택 근거와 실행 기록 검증 방법, 설치 명령을 살펴보세요.',
    },
  ]
}

const repo = 'https://github.com/sh5623/e2e-rail'

export default function E2eRailPage() {
  const [example, setExample] = useState<Example>(examples[0])
  return (
    <div className="rail-page motion-scope">
      <a className="rail-skip" href="#main">
        본문으로 건너뛰기
      </a>
      <nav aria-label="페이지 상단">
        <a className="rail-brand" href="#main">
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
          >
            <path d="M2 11H14Q18 11 21 15L27 22Q30 25 34 25M2 25H14Q18 25 21 21L27 14Q30 11 34 11" />
          </svg>
          e2e-rail
        </a>
        <div className="rail-tools">
          <Link to="/dev">← Home</Link>
          <a href={repo} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a className="rail-start" href="#install">
            설치하기 <span aria-hidden="true">↓</span>
          </a>
        </div>
      </nav>
      <main id="main">
        <header className="rail-hero">
          <div className="rail-copy">
            <div className="rail-kicker">PLAYWRIGHT &nbsp; / &nbsp; E2E</div>
            <h1>
              바뀐 코드가
              <br />
              닿는 곳<b>까지.</b>
            </h1>
            <p>
              코드를 고치면 어떤 테스트를 돌려야 할까요?
              <br />
              e2e-rail이 그 경로를 따라 찾아냅니다.
            </p>
            <label className="rail-input">
              변경 파일
              <span className="rail-choice">
                <span aria-hidden="true">{fileName(example)}</span>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path stroke="currentColor" strokeWidth="1.8" d="m3 6 5 5 5-5" />
                </svg>
                <select
                  value={example.file}
                  onChange={(e) =>
                    setExample(examples.find((item) => item.file === e.target.value) ?? examples[0])
                  }
                >
                  {examples.map((item) => (
                    <option key={item.file} value={item.file}>
                      {fileName(item)}
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <div className="rail-shortcuts">
              다른 예시로 보기
              {[examples[3], examples[2]].map((item) => (
                <button key={item.file} type="button" onClick={() => setExample(item)}>
                  {fileName(item)}
                </button>
              ))}
            </div>
          </div>
          <SelectionMap example={example} />
        </header>
        <div className="rail-report" role="status" aria-atomic="true">
          <strong>
            예시 · {example.scope} {example.count}개
          </strong>
          <span>{example.reason}</span>
          <small>예시 앱 &nbsp; / &nbsp; 06 TESTS</small>
        </div>
        <div className="rail-guide">
          <Verification example={example} repo={repo} />
          <Install />
          <FAQ repo={repo} />
        </div>
      </main>
      <footer>
        <Link to="/dev">← Home</Link>
        <span>e2e-rail · MIT</span>
        <a href={repo} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
      </footer>
    </div>
  )
}

import { useRef, useState } from 'react'

const pin = 'pnpm add -D github:sh5623/e2e-rail#v0.4.4'
const methods = [
  {
    name: 'Claude Code',
    command:
      '/plugin marketplace add sh5623/guardrail\n/plugin install e2e-rail@guardrail\n/reload-plugins',
    note: (
      <>
        플러그인에 CLI가 포함됩니다. 혼자 쓰면 <code>e2e-rail init --personal</code>로 설정과 실행
        기록을 홈 디렉터리에 두세요. 팀과 공유할 때는 팀 · CI 탭의 명령으로 버전을 고정하세요.
      </>
    ),
  },
  {
    name: 'Codex',
    command: [
      pin,
      'codex plugin marketplace add https://github.com/sh5623/e2e-rail.git',
      'codex plugin add e2e-rail@e2e-rail-codex',
    ].join('\n'),
    note: (
      <>
        Codex 플러그인은 CLI를 포함하지 않아 첫 줄에서 프로젝트에 설치합니다. 새 세션의{' '}
        <code>/hooks</code>에서 SessionStart 명령을 검토한 뒤 신뢰를 설정하세요.
      </>
    ),
  },
  {
    name: '팀 · CI',
    command: pin,
    note: (
      <>
        개발 환경과 CI에서 같은 버전을 사용합니다. 저장소에 고정한 CLI는{' '}
        <code>pnpm exec e2e-rail</code>로 실행하세요. Claude Code 플러그인도 이 버전을 우선합니다.
      </>
    ),
  },
] as const

function Commands({ command }: { command: string }) {
  const code = useRef<HTMLElement>(null)
  const [message, setMessage] = useState('')
  async function copy() {
    setMessage('')
    try {
      await navigator.clipboard.writeText(command)
      setMessage('명령을 복사했습니다.')
    } catch {
      if (!code.current) return
      const selection = window.getSelection()
      selection?.selectAllChildren(code.current)
      setMessage('자동 복사를 사용할 수 없습니다. 위 명령을 직접 복사해 주세요.')
    }
  }
  return (
    <>
      <div className="rail-snippet">
        <code ref={code}>{command}</code>
        <button type="button" onClick={copy}>
          복사
        </button>
      </div>
      <div role="status" className="rail-message">
        {message}
      </div>
    </>
  )
}

export default function Install() {
  const [method, setMethod] = useState<(typeof methods)[number]>(methods[0])
  return (
    <section id="install" aria-labelledby="install-title">
      <small>02 / INSTALL · v0.4.4</small>
      <h2 id="install-title">어디에서 쓰시나요?</h2>
      <p>Node 20 이상 · Playwright Test 1.56 이상 · TypeScript 5 이상</p>
      <fieldset className="rail-methods" aria-label="설치 환경">
        {methods.map((item) => (
          <button
            type="button"
            key={item.name}
            onClick={() => setMethod(item)}
            aria-pressed={item === method}
          >
            {item.name}
          </button>
        ))}
      </fieldset>
      <Commands key={method.name} command={method.command} />
      <p>{method.note}</p>
      <details>
        <summary>프로젝트를 처음 설정할 때</summary>
        <p>
          프로젝트 루트에서 다음 순서로 진행하세요. 개인 모드는 플러그인의 <code>e2e-rail</code>{' '}
          명령을 쓰고 첫 단계에서 <code>init --personal</code>을 사용합니다.
        </p>
        <ol>
          <li>
            <code>pnpm exec e2e-rail init</code>으로 앱 목록과 설정 파일을 만듭니다.
          </li>
          <li>
            <code>pnpm exec e2e-rail map --check</code>로 테스트와 경로의 연결을 점검합니다.
          </li>
          <li>
            전체 실행 명령을 <code>pnpm exec e2e-rail run --full</code>로 바꾸고, 매 라운드가 끝날
            때 shadow 스킬로 선택 결과와 비교합니다.
          </li>
        </ol>
      </details>
    </section>
  )
}

import { useRef, useState } from 'react'

const methods = [
  {
    name: 'Claude Code',
    shell: 'Claude Code',
    commands: [
      '/plugin marketplace add sh5623/guardrail',
      '/plugin install self-improvement@guardrail',
      '/reload-plugins',
    ],
    next: 'Claude Code에서 위 명령을 한 줄씩 실행한 뒤, 적용할 프로젝트에서 초기화하세요.',
    init: '/self-improvement:si-init',
  },
  {
    name: 'Codex',
    shell: '터미널',
    commands: [
      'codex plugin marketplace add https://github.com/sh5623/self-improvement.git',
      'codex plugin add self-improvement@self-improvement-codex',
      'codex plugin list',
    ],
    next: '새 Codex 세션에서 /hooks를 열고 이 플러그인의 SessionStart 명령을 검토한 뒤 신뢰를 허용하세요. 새 세션을 한 번 더 열고 프로젝트를 초기화하세요.',
    init: '$self-improvement:si-init',
  },
] as const

function Command({ title, text }: { title: string; text: string }) {
  const ref = useRef<HTMLElement>(null)
  const [status, setStatus] = useState('')
  async function copy() {
    setStatus('')
    try {
      await navigator.clipboard.writeText(text)
      setStatus('복사 완료')
    } catch {
      if (ref.current) window.getSelection()?.selectAllChildren(ref.current)
      setStatus('자동 복사를 사용할 수 없어요. 명령을 직접 복사해 주세요.')
    }
  }
  return (
    <div className="si-command">
      <div>
        <strong>{title}</strong>
        <button type="button" aria-label={`${title} 명령 복사`} onClick={copy}>
          명령 복사
        </button>
      </div>
      <code ref={ref}>{text}</code>
      <span role="status">{status}</span>
    </div>
  )
}

export default function Install() {
  const [method, setMethod] = useState<(typeof methods)[number]>(methods[0])
  return (
    <section className="si-section" id="install" aria-labelledby="install-title">
      <div className="si-wrap si-cols">
        <div>
          <span className="si-label">INSTALL</span>
          <h2 id="install-title">프로젝트에 적용하기</h2>
          <p>
            두 도구를 함께 쓴다면 각각 한 번씩 초기화하세요. 프로젝트 규칙과 변경 이력은 한 파일에
            함께 남습니다.
          </p>
        </div>
        <div>
          <fieldset className="si-methods" aria-label="설치 환경">
            {methods.map((m) => (
              <button
                type="button"
                key={m.name}
                aria-pressed={m === method}
                onClick={() => setMethod(m)}
              >
                {m.name}
              </button>
            ))}
          </fieldset>
          <div key={method.name}>
            <Command title={method.shell} text={method.commands.join('\n')} />
            <p>{method.next}</p>
            <Command title="프로젝트 초기화" text={method.init} />
          </div>
        </div>
      </div>
    </section>
  )
}

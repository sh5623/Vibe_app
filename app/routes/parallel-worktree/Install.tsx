import { useState } from 'react'

const commands = [
  '/plugin marketplace add sh5623/parallel-worktree',
  '/plugin install parallel-worktree@parallel-worktree',
  '/reload-plugins',
]

export default function Install() {
  const [status, setStatus] = useState('')
  async function copy(command: string, number: number, code: Element | null) {
    try {
      await navigator.clipboard.writeText(command)
      setStatus(`${number}번째 명령 복사 완료`)
    } catch {
      if (code) window.getSelection()?.selectAllChildren(code)
      setStatus(`${number}번째 명령을 직접 복사해 주세요.`)
    }
  }
  return (
    <section id="install" className="pw-section" aria-labelledby="pw-install-title">
      <h2 id="pw-install-title">Claude Code에 설치하기</h2>
      <p>Claude Code에서 한 줄씩 실행하세요.</p>
      <ol className="pw-commands">
        {commands.map((command, i) => (
          <li key={command}>
            <code>{command}</code>
            <button
              type="button"
              onClick={(event) => copy(command, i + 1, event.currentTarget.previousElementSibling)}
              aria-label={`${i + 1}번째 명령 복사`}
            >
              복사
            </button>
          </li>
        ))}
      </ol>
      <div className="pw-feedback" role="status">
        {status}
      </div>
      <p>
        설치 후 <b>“이 프로젝트에 parallel worktree 세팅해줘”</b>라고 요청하세요. 처음에는 동시에 두
        작업을 맡기고, 프로젝트에 맞게 조정하세요.
      </p>
      <p>
        fe-rail이나 self-improvement와 함께 쓰려면{' '}
        <a href="https://github.com/sh5623/guardrail" target="_blank" rel="noopener noreferrer">
          sh5623/guardrail 마켓 ↗
        </a>
        에서 설치할 수 있습니다.
      </p>
    </section>
  )
}

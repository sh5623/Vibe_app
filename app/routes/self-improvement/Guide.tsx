const steps = [
  ['감지', '차트의 상승 색상이 파일에 직접 적혀 있어요.'],
  [
    '분류',
    '같은 문제가 생길 곳을 찾습니다. 이 예시에서는 KospiChart.tsx 82행과 LgCnsChart.tsx 49행입니다.',
  ],
  ['검증', '두 파일의 #34d399가 모두 상승을 뜻하는지 확인합니다. 다른 용도로 쓴 값은 제외합니다.'],
  ['규약화', 'chart-colors.ts에 CHART.up을 정의하고 두 차트에서 함께 씁니다.'],
  ['전파', '다른 차트를 추가하는 사람도 공통 상수를 찾도록 차트 개발 문서에 사용법을 적습니다.'],
  ['기록', '변경 이유와 파일 위치를 프로젝트의 기존 이력에 남깁니다.'],
] as const

const cases = [
  [
    '정상 데이터를 오류로 분류한 사례',
    '“합계는 항상 100”이라는 규칙 때문에 정상 데이터 13건이 오류로 분류됐습니다. 이후에는 규칙을 쓰기 전에 반례를 찾고, 어떤 조건에서 적용하는지와 예외를 함께 적습니다.',
  ],
  [
    '변경 기록이 949줄까지 쌓인 사례',
    '문서 맨 위에 분량 제한을 적어 뒀지만 새 기록을 쓸 때는 아무도 확인하지 않았습니다. 이제 기록을 추가할 때마다 개수를 세고, 한도를 넘은 오래된 기록을 보관소로 옮깁니다.',
  ],
  [
    '성능 개선 발표를 당일에 철회한 사례',
    '이미 캐시에 데이터가 있는 상태로 측정해 첫 실행의 지연을 놓쳤습니다. 개선 전후 모두 캐시가 비어 있는 상태에서 측정하도록 기준을 정했습니다.',
  ],
] as const

const questions = [
  [
    '어떤 프로젝트에서 쓸 수 있나요?',
    '프런트엔드, 백엔드, 스크립트, 문서 저장소에서 사용할 수 있습니다. Claude Code 또는 플러그인과 /hooks를 지원하는 Codex CLI가 필요합니다. Codex 초기화 도우미는 Python 3.9 이상을 사용하며, 수동 초기화 절차도 제공합니다.',
  ],
  [
    '매번 직접 실행해야 하나요?',
    '세션을 시작할 때 SessionStart 훅이 작업 지침을 불러옵니다. 작업을 마치기 전에 에이전트가 반복될 문제를 확인합니다. 직접 점검을 요청할 때는 si-improve에 문제와 재발 지점, 증거를 알려 주세요.',
  ],
  [
    '규칙은 어디에 남나요?',
    '린트, 타입 검사, 테스트로 잡을 수 있으면 도구 설정에 먼저 반영합니다. 판단이 필요한 규칙은 해당 경로의 지침이나 작업별 문서에 씁니다. 모든 작업에 필요한 내용만 상시 지침에 두고, 쓰지 않는 규칙은 보관소로 옮깁니다.',
  ],
  [
    '이미 팀에서 쓰는 규칙이 있다면요?',
    'si-init이 기존 문서의 위치와 기록 형식을 등록합니다. 공통 규칙과 변경 이력은 그대로 유지하며, Claude Code는 CLAUDE.md에서, Codex는 AGENTS.override.md 또는 AGENTS.md에서 해당 문서를 찾습니다.',
  ],
  [
    '규칙이 계속 쌓이면 어떻게 하나요?',
    'si-archive로 정해 둔 분량을 넘긴 문서를 정리할 수 있습니다. 더 이상 쓰지 않는 규칙이나 중복 조항을 지목하면 분량과 관계없이 정리합니다.',
  ],
  [
    '규칙을 고칠 때마다 승인이 필요한가요?',
    '플러그인은 별도 승인 단계를 추가하지 않습니다. 현재 작업의 권한과 저장소의 변경·커밋 절차를 따릅니다. Claude Code의 convention-smith는 판단과 초안 작성만 맡고, Codex에서는 별도 에이전트 등록이 필요 없습니다.',
  ],
  [
    'fe-rail과 함께 설치할 수 있나요?',
    '네. Claude Code에서는 guardrail 마켓을 한 번 등록하고 필요한 플러그인을 각각 설치하면 됩니다. Codex에서는 self-improvement 저장소에서 직접 설치하세요.',
  ],
] as const

function Answers({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="si-answers">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  )
}

export function Guide() {
  return (
    <>
      <section className="si-section">
        <div className="si-wrap si-cols">
          <div>
            <span className="si-label">HOW IT WORKS</span>
            <h2>
              한 번 고친 색상,
              <br />
              다음 차트에도.
            </h2>
            <p>
              두 곳에서 같은 값을 발견했다면 용도까지 확인합니다. 그래야 다음 차트를 만들 때도 같은
              규칙을 쓸 수 있어요.
            </p>
            <div className="si-diff">
              <span>차트 코드 변경 예시</span>
              <code>
                <del>− color: '#34d399'</del>
                <ins>+ color: CHART.up</ins>
              </code>
            </div>
          </div>
          <ol className="si-steps">
            {steps.map(([name, description], i) => (
              <li key={name}>
                <span className="si-label">0{i + 1}</span>
                <strong>{name}</strong>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="si-section">
        <div className="si-wrap si-cols">
          <div>
            <span className="si-label">FIELD NOTES</span>
            <h2>실수에서 배운 규칙</h2>
            <a
              className="si-source"
              href="https://github.com/sh5623/self-improvement/blob/main/README.ko.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub에서 전체 사례 보기 ↗
            </a>
          </div>
          <Answers items={cases} />
        </div>
      </section>
    </>
  )
}

export function FAQ() {
  return (
    <section className="si-section">
      <div className="si-wrap si-cols">
        <div>
          <span className="si-label">FAQ</span>
          <h2>자주 묻는 질문</h2>
        </div>
        <Answers items={questions} />
      </div>
    </section>
  )
}

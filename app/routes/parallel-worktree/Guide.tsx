import type { ReactNode } from 'react'

const isolation = [
  [
    '작업 폴더',
    '두 에이전트가 같은 파일을 덮어쓸 수 있습니다.',
    '각자 자기 폴더와 브랜치에 씁니다.',
  ],
  [
    'Git 인덱스',
    '커밋할 파일을 함께 관리해 index.lock 충돌이 날 수 있습니다.',
    '각자 커밋할 변경을 따로 준비합니다.',
  ],
  [
    '검사',
    '같은 폴더에서 동시에 검사하다가 테스트 파일 515개 중 134개를 건너뛴 사례가 있습니다.',
    '작업별로 변경을 확인하고, 합칠 때는 순서대로 검사합니다.',
  ],
  [
    '컨텍스트',
    '두 세션에서 같은 저장소 상태를 다시 읽을 수 있습니다.',
    '작업을 맡긴 뒤 불필요한 진행 확인을 줄입니다.',
  ],
] as const

const cycle = [
  ['1', '상태 확인', '인수인계 기록과 Git 이력을 대조합니다.'],
  [
    '2',
    '작업 분리',
    '서로 겹치지 않는 작업을 고르고, 각 에이전트가 건드리지 않을 파일을 명시합니다.',
  ],
  ['3', '작업 배정', '시작 전에 지시서를 파일로 준비하고 에이전트에게 경로를 알려줍니다.'],
  ['3a', '시작 점검', '첫 턴에 기준 커밋과 지시서, 환경 설정이 맞는지 확인합니다.'],
  [
    '4',
    '대기',
    '에이전트가 일하는 동안 진행 상태를 반복해서 묻거나 다른 잡일로 턴을 늘리지 않습니다.',
  ],
  [
    '5',
    '결과 반영',
    '작업이 끝났는지 확인하고 커밋을 고정합니다. 최신 변경을 반영하고 충돌을 해결한 뒤 검사하고 푸시합니다.',
  ],
  ['6', '정리 전 확인', '워크트리를 지우기 전에 실행 중인 에이전트가 없는지 다시 확인합니다.'],
  ['7', '기록', '인수인계 기록을 갱신하고 다음 작업의 지시서를 파일로 남깁니다.'],
  [
    '8',
    '세션 정리',
    '실행 중인 작업이 없을 때 컨텍스트를 비웁니다. 다음 작업은 3단계에서 배정합니다.',
  ],
] as const

const failures = [
  [
    '미커밋 변경이 사라졌습니다',
    '수정 중인 파일에 git checkout <file>을 실행하면 그날의 변경까지 지울 수 있습니다. 변경 파일 수만으로는 잃어버린 작업을 알기 어렵습니다.',
  ],
  [
    '첫 커밋만 적용하면 검사가 깨집니다',
    '내 워크트리에 두 번째 커밋까지 있을 때는 검사를 통과해도 다른 사람이 첫 커밋에서 작업을 시작하면 실패합니다. 각 커밋을 따로 확인하세요.',
  ],
  [
    '전송 경로가 바뀌어도 테스트가 통과합니다',
    '예전 경로에서 데이터가 사라졌는지만 확인하면 새 경로로 잘못 보낸 경우를 놓칩니다. 도착해야 하는 경로에서도 검증하세요.',
  ],
  [
    '잘못된 기본값을 규칙으로 삼았습니다',
    '코드를 일부러 바꿔도 검사가 통과한다면 규칙의 전제를 확인하세요. 라이브러리 기본값은 사용 중인 버전의 소스와 대조합니다.',
  ],
  [
    '문서에 적힌 문제가 재발했습니다',
    '사람이 매번 기억하고 검사해야 하는 규칙을 자동 검사로 옮깁니다.',
  ],
  [
    '우회 방법이 인수인계 문서에 남았습니다',
    '다음 세션이 우회 방법을 승인된 절차로 읽고 반복할 수 있습니다. 코드와 함께 인수인계 문서도 확인하세요.',
  ],
] as const

const fixes = [
  [
    '스킬이 실행되지 않는 문제',
    'YAML 설명에 들어간 콜론 때문에 메타데이터를 읽지 못했습니다. 설명 형식을 바꾸고 푸시할 때마다 CI에서 검사합니다.',
  ],
  [
    '루트 설정 변경이 검사를 건너뛰는 문제',
    '문서나 작업 기록만 바뀐 경우에만 검사를 생략합니다. 루트 설정과 의존성 변경은 전체를 검사합니다.',
  ],
  [
    '로그 요약 중 사라진 종료 코드',
    '검사 종료 코드를 먼저 저장한 뒤 로그를 요약하고 원래 코드로 종료합니다.',
  ],
  [
    '뒤늦게 도착한 작업 지시서',
    '에이전트가 파일을 읽기 전에 지시서를 준비하고 시작 직후에 기준 커밋과 환경을 확인합니다.',
  ],
  [
    '작업 중인 브랜치에 실행한 rebase',
    '에이전트가 멈췄는지 확인하고 커밋을 고정한 다음 rebase를 실행합니다.',
  ],
] as const

const questions = [
  [
    '세션을 여러 개 여는 것과 뭐가 다른가요?',
    '같은 폴더에서 세션을 더 열면 작업 파일과 Git 인덱스를 공유합니다. 워크트리는 두 가지를 모두 분리합니다. 세션 분할은 작업을 관리하는 오케스트레이터의 컨텍스트를 줄일 때 유용합니다.',
  ],
  [
    '동시에 몇 개까지 돌릴 수 있나요?',
    '처음에는 두 개를 권합니다. 위 그림은 세 작업을 예로 든 것입니다. 컴퓨터가 감당할 수 있는 수를 확인해 프로젝트별 설정에 기록하세요.',
  ],
  [
    '끝날 때마다 새 일을 맡길까요, 모두 끝날 때까지 기다릴까요?',
    '시간이 우선이면 끝나는 대로 다음 작업을 맡기세요(stagger). 토큰을 아끼려면 한 묶음이 끝난 뒤 세션을 정리하세요(batch). 작업 단위를 작게 나누면 완료 시점의 차이도 줄어듭니다.',
  ],
  [
    '빌드나 별도 런타임이 필요한가요?',
    '스킬 한 개와 참고 파일 세 개로 구성됩니다. 별도 훅이나 의존성이 없고, ~/.claude/skills/에 스킬 폴더를 복사해도 됩니다.',
  ],
  [
    'fe-rail, self-improvement와 함께 쓸 수 있나요?',
    '네. Claude Code에서 sh5623/guardrail 마켓을 추가하면 세 플러그인을 한곳에서 설치할 수 있습니다.',
  ],
] as const

type Entries = ReadonlyArray<readonly [string, string]>

function EntriesList({
  entries,
  group,
  firstOpen = false,
}: {
  entries: Entries
  group: string
  firstOpen?: boolean
}) {
  return (
    <div className="pw-list">
      {entries.map(([title, body], index) => (
        <details key={title} name={group} open={firstOpen && index === 0}>
          <summary>{title}</summary>
          <p>{body}</p>
        </details>
      ))}
    </div>
  )
}

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section className="pw-section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function CostCurve() {
  // 표본 세션의 추정식 c₀·n + g·n²/2. 두 곡선의 차이가 턴마다 쌓이는 제곱항이다.
  const x = (n: number) => 24 + (528 * n) / 319
  const scale = 166 / 68_000_000
  const linear = (n: number) => 192 - scale * 62_000 * n
  const y = (n: number) => linear(n) - (scale * 947 * n * n) / 2
  const curve = `M24 192 Q288 ${linear(319 / 2)} 552 ${y(319)}`
  return (
    <figure className="pw-cost">
      <svg
        viewBox="0 0 576 232"
        role="img"
        aria-label="누적 컨텍스트가 턴 수의 제곱에 비례하는 항 때문에 가파르게 증가합니다. 30턴 추정 2.3M, 319턴 실측 68.0M."
      >
        <path d="M24 18V192H562" fill="none" stroke="currentColor" />
        <path d={curve} stroke="currentColor" fill="none" strokeWidth="4" />
        <path
          d={`M24 192L552 ${linear(319)}`}
          fill="none"
          stroke="currentColor"
          strokeDasharray="7 5"
          strokeWidth="2"
        />
        <path
          d={`M${x(30)} 192V${y(30)} M552 192V${y(319)}`}
          stroke="currentColor"
          strokeDasharray="2 3"
        />
        <circle cx={x(30)} cy={y(30)} r="6" />
        <circle cx="552" cy={y(319)} r="6" />
        <text x={x(30)} y="160">
          2.3M 추정
        </text>
        <text x="534" y="29" textAnchor="end">
          68.0M 실측
        </text>
        <text x={x(30)} y="220" textAnchor="middle">
          30턴
        </text>
        <text x="560" y="220" textAnchor="end">
          319턴
        </text>
      </svg>
      <figcaption>
        실선은 누적 컨텍스트(c₀·n + g·n²/2), 점선은 턴마다 같은 양만 읽는 경우(c₀·n)입니다.
      </figcaption>
    </figure>
  )
}

export function Guide() {
  return (
    <>
      <Section title="작업마다 워크트리 하나">
        <p>
          같은 폴더에서 세션을 두 개 열면 두 에이전트가 같은 파일과 Git 인덱스에 씁니다. 워크트리를
          나누면 각자 다른 폴더와 브랜치에서 작업합니다.
        </p>
        <div className="pw-compare">
          <div className="pw-row" aria-hidden="true">
            <span />
            <b>한 폴더에서 여러 세션</b>
            <b>에이전트별 워크트리</b>
          </div>
          {isolation.map(([label, shared, separate]) => (
            <div className="pw-row" key={label}>
              <h3>{label}</h3>
              <p>
                <strong>한 폴더에서 여러 세션</strong>
                {shared}
              </p>
              <p>
                <strong>에이전트별 워크트리</strong>
                {separate}
              </p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="기다릴 때는 몇 턴이 들까요?">
        <p>
          진행 상황을 물을 때마다 오케스트레이터가 대화 기록을 다시 읽습니다. 일이 끝날 때까지
          조용히 기다리면 추가 턴이 들지 않습니다.
        </p>
        <CostCurve />
        <p>
          한 세션에서 <b>319턴 동안 6,800만 토큰</b>을 읽었습니다. 같은 모델에 작업 배정과 결과
          확인에 쓴 약 30턴만 넣으면 230만 토큰으로 추정됩니다. 30턴은 별도로 실행해 측정한 값이
          아닙니다.
        </p>
        <p>
          이 표본에서 누적 컨텍스트의 <b>71%</b>가 제곱항에서 나왔고, 청구 금액의 <b>64%</b>는 캐시
          읽기에 쓰였습니다. 프로젝트에 따라 두 비율은 달라집니다.
        </p>
      </Section>
      <Section title="작업을 나누고 합치는 순서" id="cycle">
        <p>각 워크트리에서 병렬로 작업해도 결과를 반영할 때는 한 번에 하나씩 진행합니다.</p>
        <ol className="pw-cycle">
          {cycle.map(([number, label, desc]) => (
            <li key={number}>
              <span>{number}</span>
              <b>{label}</b>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="검사를 통과해도 놓치는 6가지">
        <p>린트, 타입 검사, 단위 테스트와 E2E 검사를 모두 통과한 뒤에도 발견된 사례입니다.</p>
        <EntriesList entries={failures} group="pw-failures" firstOpen />
      </Section>
      <Section title="언제 나눠서 일할까요?">
        <p>이 프로젝트에서는 아래 네 조건을 모두 만족할 때 워크트리를 나눴습니다.</p>
        <ul className="pw-conditions">
          <li>각 작업에 30분 이상 걸려서 준비와 인수인계에 드는 시간을 감당할 수 있습니다.</li>
          <li>두 작업이 같은 파일을 동시에 고치지 않습니다.</li>
          <li>변경 사항을 확인할 린트, 타입 검사, 테스트가 있습니다.</li>
          <li>여러 워크트리에서 빌드와 테스트를 실행할 컴퓨터 자원이 충분합니다.</li>
        </ul>
      </Section>
      <Section title="v0.4.0에서 고친 문제">
        <p>
          2026년 9월 리뷰에서 재현한 결함 다섯 가지입니다. 대기 중에는 잡일과 반복 조회를 피하도록
          규칙을 좁혔습니다. 재현은 다른 에이전트에게 맡겨도 최종 판정은 오케스트레이터가 합니다.
        </p>
        <EntriesList entries={fixes} group="pw-fixes" />
      </Section>
    </>
  )
}

export function FAQ() {
  return (
    <Section title="자주 묻는 질문">
      <EntriesList entries={questions} group="pw-faq" firstOpen />
    </Section>
  )
}

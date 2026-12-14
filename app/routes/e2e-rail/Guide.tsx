import type { Example } from './SelectionMap'

const questions = [
  [
    '선택할 테스트를 놓치면 어떻게 되나요?',
    '처음에는 shadow 모드에서 전체 테스트를 계속 돌립니다. 선택 목록이 전체 실행의 실패를 잡았는지 비교하고, 연속 적중 기준(기본 3회)을 채우면 사람이 승격합니다. 승격해도 변경 사항을 합칠 때는 전체를 다시 실행합니다.',
  ],
  [
    '어떤 프로젝트에서 쓸 수 있나요?',
    'Playwright Test 1.56 이상과 TypeScript 5 이상을 쓰는 Node 20 이상 프로젝트에서 사용할 수 있습니다. 선택 실행과 샤드 실행에는 Playwright의 --test-list 기능이 필요합니다.',
  ],
  [
    'Claude Code 없이도 쓸 수 있나요?',
    '네. 별도 런타임 의존성이 없는 Node CLI를 스크립트나 CI에서 직접 호출할 수 있습니다. Codex에서는 프로젝트에 CLI를 설치한 뒤 플러그인을 함께 사용하세요.',
  ],
  [
    '경로를 모르는 테스트가 많으면요?',
    '소스가 바뀔 때마다 경로를 매핑하지 못한 테스트(unmapped)와 항상 실행하도록 정한 테스트(alwaysRun)를 함께 돌립니다. map --check로 목록을 확인하고 테스트가 방문하는 경로를 명시하면 범위를 더 정확히 정할 수 있습니다.',
  ],
  [
    '에이전트가 테스트를 자동으로 돌리나요?',
    'autopilot 스킬은 코드 변경 뒤 테스트를 고르고 실행한 다음 검증하도록 안내합니다. Claude Code의 Stop 훅은 검증 기록이 없을 때 한 번 더 요청합니다. 실행은 에이전트가 맡고 Codex에는 이 Stop 훅이 없습니다.',
  ],
  [
    'fe-rail이나 self-improvement와 함께 쓸 수 있나요?',
    '네. Claude Code에서는 sh5623/guardrail 마켓에서 각 플러그인을 따로 설치해 함께 사용할 수 있습니다.',
  ],
] as const

export function Verification({ example, repo }: { example: Example; repo: string }) {
  return (
    <section aria-labelledby="verify-title">
      <small>01 / SELECT → RUN → VERIFY</small>
      <h2 id="verify-title">지금 코드로 돌린 테스트일까요?</h2>
      <p>
        e2e-rail은 실행할 때마다 코드의 지문을 기록합니다. <code>verify</code>는 이 기록을 현재
        코드와 대조합니다. 통과한 뒤에 파일을 고쳤다면 다시 검증해야 합니다.
      </p>
      <p>
        처음에는 선택한 목록을 전체 실행 결과와 비교합니다. 이 단계를 <b>shadow</b>라고 합니다.
        선택한 테스트가 모두 통과해도 전체 결과는 따로 확인합니다.
      </p>
      <div className="rail-actions">
        <a className="rail-start" href="#install">
          설치 명령 보기 <span aria-hidden="true">↓</span>
        </a>
        <a href={`${repo}/blob/v0.4.4/README.ko.md`} target="_blank" rel="noopener noreferrer">
          판정 규칙 읽기 ↗
        </a>
      </div>
      <details>
        <summary>선택 예시의 근거와 한계</summary>
        <p>
          위 예시는 앱 한 개에 테스트 여섯 개가 모두 매핑된 경우입니다. 파일을 바꾸면 이곳의 판정
          근거도 함께 바뀝니다.
        </p>
        <dl className="rail-rules">
          <dt>변경 파일</dt>
          <dd>
            <code>{example.file}</code>
          </dd>
          <dt>판정 규칙</dt>
          <dd>
            <code>{example.rule}</code>
          </dd>
          <dt>실행 범위</dt>
          <dd>
            {example.scope} {example.count}개 · {example.reason}
          </dd>
        </dl>
        <p>
          소스 변경은 import 관계를 거슬러 올라가 방문 경로, API 모의 요청, 테스트의 직접 의존성을
          찾습니다. 공용 파일은 모든 앱을, 영향 범위를 판단하기 어려운 파일은 해당 앱 전체를
          확인합니다.
        </p>
        <p>
          클릭으로만 연결되는 화면이나 동적 경로는 놓칠 수 있습니다. 앱의 공통 레이아웃과 라우터는{' '}
          <code>tiers.full</code>에 넣고 Vite 별칭은 TypeScript의 <code>paths</code>에도 등록하세요.
        </p>
      </details>
      <details>
        <summary>실행 기록에서 확인하는 항목</summary>
        <p>
          커밋, 커밋 전 변경, 새 파일, 설정, Playwright 버전을 지문에 담습니다. 미리보기 모드에서는
          빌드 결과도 포함합니다. 실행 기록은 프로젝트 모드에서 <code>.e2e-rail/ledger.jsonl</code>
          에 남습니다.
        </p>
        <p>
          같은 앱과 모드에서 현재 지문과 일치하는 기록을 찾습니다.{' '}
          <code>verify --require full</code>은 전체 실행 또는 완성된 샤드 세트를 확인합니다. 실패한
          테스트만 다시 돌린 결과는 진단용이며, 필터로 좁힌 실행도 전체 통과로 인정하지 않습니다.
        </p>
      </details>
      <details>
        <summary>동시에 돌릴 테스트 수와 분산 실행</summary>
        <p>
          한 머신에서 무거운 실행은 한 번에 하나씩 처리합니다. <code>measure workers</code>로 같은
          테스트 목록을 여러 워커 수로 실행해 소요 시간과 재시도 횟수를 비교합니다.
        </p>
        <p>
          <code>shard plan</code>은 오래 걸린 테스트부터 예상 시간이 가장 짧은 묶음에 배정합니다.{' '}
          <code>shard merge</code>는 모든 묶음이 같은 코드에서 통과했는지 확인합니다.
        </p>
      </details>
    </section>
  )
}

export function FAQ({ repo }: { repo: string }) {
  return (
    <section aria-labelledby="faq-title">
      <small>03 / FAQ</small>
      <h2 id="faq-title">자주 묻는 질문</h2>
      {questions.map(([question, answer], index) => (
        <details key={question} name="rail-faq" open={index === 0}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
      <details name="rail-faq">
        <summary>Claude Code와 Codex에서 쓰는 스킬 6개</summary>
        <p>
          처음 설정은 <code>init</code>, 변경 영향 분석은 <code>select</code>, 실행과 검증은{' '}
          <code>gate</code>가 맡습니다. <code>autopilot</code>은 코드 변경 뒤 이 과정을 이어서
          진행합니다.
        </p>
        <p>
          시간과 부하를 비교할 때는 <code>measure</code>, 선택 결과를 전체 결과와 대조할 때는{' '}
          <code>shadow</code>를 사용합니다.
        </p>
      </details>
      <details name="rail-faq">
        <summary>최근 변경 사항 · v0.4.4</summary>
        <p>
          <b>v0.4.4</b> React Router에서 경로 구조를 유지하는 래퍼 함수까지 추적합니다. 경로가 바뀔
          가능성이 있으면 <code>map --check</code>에 미확정으로 표시합니다.
        </p>
        <p>
          <b>v0.4.3</b> 반복문과 테스트 내부 상수로 작성한 방문 경로와 API 요청도 값이 바뀌지
          않는다고 확인할 수 있으면 분석합니다.
        </p>
        <a href={`${repo}/blob/v0.4.4/CHANGELOG.md`} target="_blank" rel="noopener noreferrer">
          전체 변경 이력 ↗
        </a>
      </details>
    </section>
  )
}

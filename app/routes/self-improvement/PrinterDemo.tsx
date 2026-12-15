import { useState } from 'react'

const examples = [
  {
    label: '한 곳',
    verdict: '한 파일만 수정',
    output: 'KospiChart.tsx',
    paper: 'white',
    secondFile: null,
    reason: 'KospiChart.tsx 한 곳에서만 색상 값을 발견했어요. 이번 작업에서만 수정합니다.',
  },
  {
    label: '증거 부족',
    verdict: '검증 대기',
    output: '? #34d399',
    paper: '#ffdc9c',
    secondFile: '미확인',
    reason: '두 파일에서 같은 문제가 의심되지만 두 번째 파일의 색상 값은 아직 확인하지 못했어요.',
  },
  {
    label: '두 곳 확인',
    verdict: '공통 규칙 추가',
    output: '+ CHART.up',
    paper: '#9df2bd',
    secondFile: 'LgCns:49',
    reason: '두 파일에서 같은 상승 색상을 직접 썼어요. 이제 CHART.up으로 통일합니다.',
  },
] as const

type Example = (typeof examples)[number]

export default function PrinterDemo() {
  const [example, setExample] = useState<Example>(examples[2])
  return (
    <>
      <header className="si-wrap si-demo">
        <div className="si-lead">
          <div className="si-label">CLAUDE CODE &nbsp;+&nbsp; CODEX</div>
          <h1>
            반복되는 실수,
            <br />
            <span>규칙으로 남겨요.</span>
          </h1>
          <p>
            같은 문제가 두 곳 이상에서 확인되면
            <br />
            self-improvement가 프로젝트 규칙을 고칩니다.
          </p>
          <fieldset className="si-case">
            <legend>차트 색상 예시 · 상황을 골라 보세요</legend>
            <div className="si-options">
              {examples.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={example === item}
                  onClick={() => setExample(item)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <Printer example={example} />
      </header>
      <div className="si-wrap si-explain">
        <div role="status" aria-atomic="true">
          <b>{example.verdict}</b>
          <span>{example.reason}</span>
        </div>
        <a href="#install">설치 명령 보기 ↓</a>
      </div>
    </>
  )
}

function Printer({ example }: { example: Example }) {
  return (
    <svg className="si-printer" viewBox="0 0 660 580" aria-hidden="true">
      <defs>
        <pattern id="si-grain" patternUnits="userSpaceOnUse" width="5" height="5">
          <circle cx="2" cy="2" r=".9" fill="#312264" opacity=".32" />
        </pattern>
        <pattern id="si-rib" patternUnits="userSpaceOnUse" width="9" height="9">
          <path d="M4 0 V9" stroke="#241d3d" strokeWidth="4" />
        </pattern>
      </defs>
      <g stroke="#251e40" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="351" cy="462" rx="272" ry="44" stroke="none" fill="#d9d0f4" />
        <path
          d="M157 412v34q0 9 9 9h64q9 0 9-9v-34m236 0v34q0 9 9 9h54q9 0 9-9v-34"
          fill="#302550"
        />
        <path d="M168 149Q174 129 195 129H498Q521 129 529 148L593 277H107Z" fill="#c6b6ff" />
        <path d="M164 200l-32 76h454l-34-76" fill="url(#si-grain)" stroke="none" />
        <rect x="182" y="162" width="332" height="27" rx="12" fill="#382663" />
        <g key={example.label} className="si-sheet">
          <g transform="rotate(-8 273 165)">
            <path d="M197 171V31h152v140" fill="#fffdf6" />
            <path d="M213 55h45m-45 15h96" strokeWidth="5" />
            <path
              d="M213 104l21-16 22 10 24-19 23 9 25-12"
              fill="none"
              stroke="#159561"
              strokeWidth="5"
            />
            <text
              x="214"
              y="134"
              fontSize="18"
              stroke="none"
              fontWeight="600"
              fontFamily="var(--si-mono)"
            >
              Kospi:82
            </text>
          </g>
          <g opacity={example.secondFile ? 1 : 0.2} transform="rotate(8 420 172)">
            <path d="M337 175V25h152v150" fill="#fffdf6" />
            <path d="M353 49h34m-34 14h93" strokeWidth="5" />
            <path
              d="M355 103l23-19 24 6 22-13 24 8 19-15"
              fill="none"
              stroke="#159561"
              strokeWidth="5"
            />
            <text
              x="351"
              y="132"
              fontSize="18"
              stroke="none"
              fontWeight="600"
              fontFamily="var(--si-mono)"
            >
              {example.secondFile ?? ''}
            </text>
          </g>
        </g>
        <rect x="167" y="172" width="362" height="38" fill="#a48aef" rx="12" />
        <rect x="182" y="185" width="329" height="10" rx="5" fill="#382663" />
        <path d="M154 216Q158 205 171 205H527Q543 205 548 216L599 290H98Z" fill="#faf5ea" />
        <path d="M168 222h152m-161 13h152m-161 13h152" strokeWidth="5" />
        <path fill="#a996e2" d="M421 221h80l12 26h-83z" />
        <rect x="96" y="262" width="506" height="179" rx="34" fill="#9274eb" />
        <rect x="96" y="262" width="466" height="179" rx="34" fill="#b59cff" />
        <path d="M562 301h40v100h-40z" fill="url(#si-grain)" stroke="none" />
        <rect x="114" y="280" width="430" height="138" rx="22" fill="#efe9ff" />
        <circle cx="148" cy="313" r="10" fill={example.paper} />
        <circle cx="179" cy="313" r="10" fill="#ffab75" />
        <rect x="399" y="305" width="116" height="16" fill="url(#si-rib)" stroke="none" />
        <g fill="#251e40">
          <rect x="302" y="302" width="6" height="15" rx="3" />
          <rect x="345" y="302" width="6" height="15" rx="3" />
        </g>
        <path d="M316 318q10 13 21 0" fill="none" />
        <rect x="144" y="349" width="371" height="44" rx="15" fill="#372656" />
        <path d="M158 379h341" stroke="#0e0827" strokeWidth="9" />
        <g className="si-slip" key={example.verdict}>
          <path
            d="M180 378H480Q480 492 507 542L488 534 474 546 458 536 442 546 425 535 410 546 393 536 375 546 358 536 342 546 325 536 308 546 291 536 274 546 257 536 240 546 223 536 206 546 189 536 173 546 154 536Q180 488 180 378Z"
            fill={example.paper}
          />
          <path d="M192 399H467M184 505h291" strokeWidth="2" strokeDasharray="6 7" />
          <g fill="#201b34" stroke="none" textAnchor="middle">
            <text x="330" y="444" fontSize="32" fontWeight="850">
              {example.verdict}
            </text>
            <text x="330" y="483" fontSize="21" fontWeight="600" fontFamily="var(--si-mono)">
              {example.output}
            </text>
          </g>
        </g>
        <path
          d="M80 159l7 21 21 7-21 7-7 21-7-21-21-7 21-7zM553 63l9 27 27 9-27 9-9 27-9-27-27-9 27-9z"
          fill="#ffca6b"
        />
        <path d="M588 199l21-22m-9 40 32-5M96 484l-18 17m8-40-28 4" fill="none" strokeWidth="6" />
      </g>
    </svg>
  )
}

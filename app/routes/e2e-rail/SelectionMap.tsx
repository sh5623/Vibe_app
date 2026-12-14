import { useId } from 'react'

// 시작점에서 갈라지는 순서대로 위에 그린다. 열차와 선이 같은 경로를 쓴다.
const stations = [
  {
    name: 'orders',
    color: '#2458de',
    y: 60,
    path: 'M55 282 H130 Q176 282 176 236 V113 Q176 60 229 60',
  },
  {
    name: 'order-detail',
    color: '#f57347',
    y: 157,
    path: 'M55 282 H214 Q259 282 259 237 V205 Q259 157 307 157',
  },
  {
    name: 'cart',
    color: '#299b79',
    y: 244,
    path: 'M55 282 H268 Q291 282 307 266 L314 259 Q329 244 350 244',
  },
  {
    name: 'login',
    color: '#aa80f0',
    y: 331,
    path: 'M55 282 H268 Q291 282 308 299 L326 317 Q340 331 364 331',
  },
  {
    name: 'profile',
    color: '#e7508c',
    y: 425,
    path: 'M55 282 H172 Q217 282 217 327 V378 Q217 425 264 425',
  },
  {
    name: 'checkout',
    color: '#e8ad16',
    y: 516,
    path: 'M55 282 H89 Q126 282 126 319 V463 Q126 516 179 516',
  },
]

export const examples = [
  {
    file: 'src/features/orders/OrderSearchFilter.tsx',
    count: 2,
    scope: '선택',
    reason: '주문 목록과 상세 화면에서 이 필터를 씁니다.',
    rule: 'route:orders · api:**/api/orders/**',
  },
  {
    file: 'e2e/orders.spec.ts',
    count: 1,
    scope: '선택',
    reason: '테스트 파일 자체가 바뀌어 해당 테스트를 고릅니다.',
    rule: 'spec-self:e2e/orders.spec.ts',
  },
  {
    file: 'README.md',
    count: 0,
    scope: '실행 대상',
    reason: '이 예시에서는 문서 변경을 실행 대상에서 제외합니다.',
    rule: 'ignore: **/*.md',
  },
  {
    file: 'src/stores/cart.ts',
    count: stations.length,
    scope: '앱 전수',
    reason: '공용 스토어는 앱 전체에 영향을 줄 수 있습니다.',
    rule: 'tier-full:src/stores/**',
  },
  {
    file: 'pnpm-lock.yaml',
    count: stations.length,
    scope: '모든 앱 전수',
    reason: '모든 앱이 공유하는 의존성 파일입니다.',
    rule: 'shared:pnpm-lock.yaml',
  },
  {
    file: 'src/assets/logo.svg',
    count: stations.length,
    scope: '앱 전수',
    reason: '영향을 추적할 수 없어 앱 전체로 넓힙니다.',
    rule: 'graph-unresolved:src/assets/logo.svg',
  },
] as const

export type Example = (typeof examples)[number]
export const fileName = (example: Example) => example.file.split('/').pop()

function Train({ station, index }: { station: (typeof stations)[number]; index: number }) {
  const x = 411 - (index % 3) * 24
  return (
    <g
      className="rail-train"
      style={{ offsetPath: `path("${station.path} H${x}")`, animationDelay: `${index * 105}ms` }}
    >
      <rect
        x="-42"
        y="-19"
        width="84"
        height="38"
        rx="17"
        fill={station.color}
        stroke="var(--ink)"
        strokeWidth="3.5"
      />
      <rect x="-35" y="-13" width="70" height="20" rx="9" fill="#fbfaff" />
      <path d="M-22 -4h9m8 0h9m8 0h9" stroke="var(--ink)" strokeLinecap="round" strokeWidth="7" />
      <circle cx="31" cy="10" r="3.4" fill="#fff" />
    </g>
  )
}

export default function SelectionMap({ example }: { example: Example }) {
  const dots = useId()
  const active = stations.slice(0, example.count)
  return (
    <svg className="rail-map" viewBox="0 0 700 572" role="img">
      <title>
        {fileName(example)} 변경 시 선택할 테스트 {active.map((s) => s.name).join(', ') || '없음'}
      </title>
      <defs>
        <pattern id={dots} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#b8c6e3" />
        </pattern>
      </defs>
      <rect x="8" y="4" width="676" height="564" rx="54" fill={`url(#${dots})`} />
      {stations
        .map((station, index) => {
          const selected = index < example.count
          const color = selected ? station.color : '#c4d0e8'
          const path = `${station.path} H480`
          return (
            <g key={station.name}>
              <path d={path} fill="none" stroke={color} strokeWidth="22" strokeLinecap="round" />
              {selected && (
                <path
                  d={path}
                  strokeDasharray="6 8"
                  stroke="#f7f5ff"
                  strokeWidth="2.5"
                  fill="none"
                />
              )}
              <g transform={`translate(480 ${station.y})`}>
                <circle
                  r="20"
                  fill="var(--paper)"
                  stroke={selected ? 'var(--ink)' : '#8c96b7'}
                  strokeWidth="4"
                />
                <circle r="10" fill={color} />
                <text x="34" y="7" fontSize="22" fill={selected ? 'var(--ink)' : '#596482'}>
                  {station.name}
                </text>
              </g>
            </g>
          )
        })
        .reverse()}
      <circle cx="55" cy="282" r="26" fill="var(--paper)" stroke="var(--ink)" strokeWidth="5" />
      <circle cx="55" cy="282" r="14" fill="var(--ink)" />
      <text x="55" y="237" fontSize="19" textAnchor="middle">
        START
      </text>
      <g transform="translate(18 57) rotate(-8 53 53)" textAnchor="middle">
        <circle r="56" cx="53" cy="53" fill="#c8c1fa" stroke="var(--ink)" strokeWidth="3" />
        <text x="53" y="58" fontSize="38">
          {String(example.count).padStart(2, '0')}
        </text>
        <text x="53" y="80" fontSize="14">
          OF {String(stations.length).padStart(2, '0')}
        </text>
      </g>
      <g key={example.file}>
        {active.map((station, index) => (
          <Train key={station.name} station={station} index={index} />
        ))}
      </g>
    </svg>
  )
}

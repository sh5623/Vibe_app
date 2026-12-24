// The same outlines, face and companion colors as Ello's desktop character.
export const colors = { yellow: '#ffb337', green: '#76d8c6', purple: '#b5a5ff' }
export type Color = keyof typeof colors
export type Mood = 'work' | 'ask' | 'done' | 'rest'

type Face = 'awake' | 'smile' | 'asleep' | 'check'
const faces = {
  awake: 'M-8 -4v8 M8 -4v8',
  smile: 'M-13 2q4 -7 8 0 M5 2q4 -7 8 0',
  asleep: 'M-13 0q4 4 8 0 M5 0q4 4 8 0',
  check: 'M-11 0l8 8 15 -17',
}

function Tile({ color, face = 'awake' }: { color: Color; face?: Face }) {
  return (
    <g stroke="#403755" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M-24 -8 Q-24 -23 -9 -23 L9 -23 Q24 -23 24 -8 L24 7 Q24 22 9 22 L-9 22 Q-24 22 -24 7 Z"
        fill={colors[color]}
        strokeWidth="5.2"
      />
      <path fill="none" stroke="#352d4a" strokeWidth={face === 'awake' ? 6 : 4.8} d={faces[face]} />
    </g>
  )
}

export function Friend({ color, happy = false }: { color: Color; happy?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="-28 -28 56 56" width="56" height="56">
      <Tile color={color} face={happy ? 'smile' : 'awake'} />
    </svg>
  )
}

export function Star() {
  return (
    <path
      d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12 Z"
      fill="#ffb337"
      stroke="#ef9420"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  )
}

const poses = {
  work: ['translate(96 88) rotate(-6)', 'translate(137 34) rotate(6)'],
  ask: ['translate(87 101) rotate(-9) scale(.97)', 'translate(125 53) rotate(9) scale(.96)'],
  done: ['translate(96 86)', 'translate(125 58) scale(1.04)'],
  rest: ['translate(86 97) scale(.88)', 'translate(112 72) scale(.88)'],
}
export function Mascot({ mood }: { mood: Mood }) {
  return (
    <svg
      className="ello-mascot"
      viewBox="0 0 200 170"
      fill="none"
      aria-hidden="true"
      stroke="#403755"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="99" cy="157" rx="36" ry="4" fill="#403755" opacity=".12" stroke="none" />
      <g className="ello-body">
        <Character mood={mood} />
      </g>
    </svg>
  )
}

function Character({ mood, companion = 'yellow' }: { mood: Mood; companion?: Color }) {
  const [body, piece] = poses[mood]
  const done = mood === 'done'
  const rest = mood === 'rest'
  return (
    <g strokeWidth="1">
      {mood === 'work' && <path d="M41 39l-9 -7 M51 34l-3 -12" strokeWidth="5" />}
      <g transform={body}>
        <path
          fill="#fff8e6"
          strokeWidth="5.2"
          d="M-54 -30 Q-54 -49 -36 -49 L-19 -49 Q-2 -49 -2 -32 L-2 -9 Q-2 -2 5 -2 L38 -2 Q55 -2 55 15 L55 30 Q55 48 37 48 L-35 48 Q-54 48 -54 29 Z"
        />
        <path
          className={rest ? undefined : 'ello-eyes'}
          d={
            rest
              ? 'M-19 0q6 5 12 0 M7 0q6 5 12 0'
              : done
                ? 'M-19 2q6 -10 12 0 M7 2q6 -10 12 0'
                : 'M-13 -6v12 M13 -6v12'
          }
          transform={mood === 'ask' ? 'translate(-17 12)' : 'translate(-17 18)'}
          stroke="#352d4a"
          strokeWidth={rest || done ? 6 : 8.7}
        />
      </g>
      <g transform={piece}>
        <g className={mood === 'work' ? 'ello-hop' : undefined}>
          <Tile
            color={done ? 'green' : companion}
            face={done ? 'check' : rest ? 'asleep' : 'awake'}
          />
        </g>
      </g>
      {done && (
        <>
          <g transform="translate(164 30)">
            <Star />
          </g>
          <g transform="translate(36 30) scale(.6)">
            <Star />
          </g>
        </>
      )}
      {rest && (
        <path
          transform="translate(147 34) rotate(-6)"
          d="M-11 0h11l-11 12H0 M6 -19H21L6 -4H21"
          stroke="#7154bd"
          strokeWidth="4.5"
        />
      )}
      {mood === 'ask' && (
        <path
          className="ello-question-mark"
          transform="translate(165 24) rotate(6) scale(1.24)"
          d="M-9 -6 C-9 -17 9 -17 9 -7 C9 0 0 -2 0 3 M0 12v.5"
          strokeWidth="5.5"
        />
      )}
    </g>
  )
}

export function Hills() {
  return (
    <svg
      aria-hidden="true"
      className="ello-hills"
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
    >
      <path fill="#d5cbff" d="M0 170Q380 310 800 200T1440 90V400H0Z" />
      <path fill="#b7a6f7" d="M0 230Q180 180 700 290T1440 210V400H0Z" />
      <path fill="#fbfaff" d="M0 345Q350 298 710 351T1440 320V400H0Z" />
    </svg>
  )
}

export function Scene({ color }: { color: Color }) {
  return (
    <svg
      aria-hidden="true"
      className="ello-scene"
      viewBox="0 0 300 190"
      stroke="#403755"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    >
      <ellipse cx="150" cy="166" rx="80" ry="7" fill="#e9e5f9" stroke="none" />
      {color === 'yellow' ? (
        <>
          <g transform="translate(161 92) rotate(9)">
            <rect x="-53" y="-62" width="105" height="125" rx="12" fill="#fff8e6" />
            <rect x="-62" y="-70" width="105" height="125" rx="12" fill="#fff" />
            <path d="M-41 -40h38" stroke="#b5a5ff" strokeWidth="10" />
            <path className="ello-write" pathLength="1" d="M-41 -17h62M-41 1h54M-41 19h37" />
          </g>
          <g transform="translate(94 122) rotate(-11) scale(1.45)">
            <g className="ello-working">
              <Tile color={color} />
            </g>
          </g>
          <path d="M56 95l-10 -4 M63 80l-7 -10 M78 76l-2 -12" />
          <g transform="translate(240 56)">
            <Star />
          </g>
        </>
      ) : color === 'purple' ? (
        <g transform="translate(44 2) scale(1.05)">
          <Character mood="ask" companion="purple" />
        </g>
      ) : (
        <>
          <g transform="translate(136 87) rotate(-9)">
            <circle r="62" fill="#fff" />
            <path
              className="ello-tick"
              pathLength="1"
              d="M-29 -2l20 20 38 -41"
              strokeWidth="15"
              stroke="#403755"
            />
            <path
              className="ello-tick"
              pathLength="1"
              d="M-29 -2l20 20 38 -41"
              strokeWidth="8"
              stroke="#76d8c6"
            />
          </g>
          <g transform="translate(190 126) rotate(12) scale(1.4)">
            <Tile color={color} face="smile" />
          </g>
          <g transform="translate(222 49) scale(1.3)">
            <Star />
          </g>
          <g transform="translate(65 134) scale(.8)">
            <Star />
          </g>
          <path d="M70 38l-9 -10 M58 56l-12 -4" />
        </>
      )}
    </svg>
  )
}

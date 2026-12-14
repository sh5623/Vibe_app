/* 기술 스택 — About 프레임 오른쪽의 레이어 패널. main 은 주력(진하게), 나머지는 흐리게 */
interface Skill {
  label: string
  main?: boolean
}

interface SkillGroup {
  category: string
  dot: string
  items: Skill[]
}

const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    dot: 'sky',
    items: [
      { label: 'React', main: true },
      { label: 'Next.js', main: true },
      { label: 'TypeScript', main: true },
      { label: 'Vue.js', main: true },
    ],
  },
  {
    category: 'Styling',
    dot: 'violet',
    items: [
      { label: 'Emotion CSS', main: true },
      { label: 'Tailwind CSS', main: true },
      { label: 'Responsive Design' },
    ],
  },
  {
    category: 'State & Data',
    dot: 'peach',
    items: [
      { label: 'Jotai', main: true },
      { label: 'Redux', main: true },
      { label: 'React Query', main: true },
      { label: 'Vuex' },
      { label: 'REST API' },
    ],
  },
  {
    category: 'Build',
    dot: 'pink',
    items: [
      { label: 'Turborepo', main: true },
      { label: 'Vite', main: true },
    ],
  },
  {
    category: 'Tools',
    dot: 'mint',
    items: [
      { label: 'Git / GitHub / GitLab' },
      { label: 'Yarn / NPM' },
      { label: 'Recharts' },
      { label: 'Jira / Confluence' },
      { label: 'Figma' },
      { label: 'Slack' },
    ],
  },
]

export default function Stack() {
  return (
    <aside id="stack" className="dv-panel" data-nav="stack" aria-labelledby="dv-stack-title">
      <h3 id="dv-stack-title" className="dv-h4">
        Layers · Tech Stack
      </h3>
      <ul className="dv-layers">
        {skills.map(({ category, dot, items }) => (
          <li key={category}>
            <span className="dv-layer-group">
              <i style={{ background: `var(--dv-${dot})` }} aria-hidden="true" />
              {category}
            </span>
            <ul>
              {items.map(({ label, main }) => (
                <li key={label} className={main ? 'is-main' : undefined}>
                  {label}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </aside>
  )
}

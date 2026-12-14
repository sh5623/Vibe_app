import type { CSSProperties } from 'react'
import { ABOUT_INTRO } from './About'
import { ROLES } from './live-edit'

/* 히어로 — 역할 줄(data-le="role")과 스티커(data-le="sticker")는 live-edit.ts 의 커서가 고친다.
 * 이 컴포넌트는 상태가 없어 다시 그려지지 않는다 — 커서가 바꾼 DOM 을 React 가 덮어쓰지 않는다. */

const STICKERS = [
  { label: 'React / Next.js', name: 'React', fill: 'sky', r: -5 },
  { label: 'Vue.js / Nuxt.js', name: 'Vue', fill: 'violet', r: 4 },
  { label: 'TypeScript', name: 'TypeScript', fill: 'peach', r: -2 },
] as const

export default function Hero() {
  return (
    <section id="hero" className="dv-frame dv-hero" data-le="hero" aria-labelledby="dv-name">
      <span className="dv-flabel" data-le="hero-label">
        hero
      </span>
      <span className="dv-chip" data-sel="badge">
        <i aria-hidden="true" />
        Available for work
      </span>
      <h1 id="dv-name" className="dv-name" data-sel="h1">
        Seungho Lee
      </h1>
      <p className="dv-role" aria-hidden="true">
        <span data-le="role">{ROLES[0]}</span>
      </p>
      <p className="dv-sr">{ROLES.join(' · ')}</p>
      <p className="dv-lead" data-sel="text">
        {ABOUT_INTRO}
      </p>
      <div className="dv-cta">
        <a className="dv-btn dv-btn--dark" href="#work" data-sel="button">
          View Projects
        </a>
        <a className="dv-btn dv-btn--line" href="#contact" data-sel="button">
          Get in Touch
        </a>
      </div>
      <div className="dv-stickers">
        {STICKERS.map(({ label, name, fill, r }) => (
          <span
            key={name}
            className="dv-stk"
            data-le="sticker"
            data-sel={`sticker · ${name}`}
            style={{ '--dv-f': `var(--dv-${fill})`, '--dv-r': `${r}deg` } as CSSProperties}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="dv-toast dv-toast--hero" aria-hidden="true">
        <span className="dv-sw">
          <i className="dv-sw-claude" />
          <i className="dv-sw-codex" />
        </span>
        <span data-le="toast-hero">
          <b>Claude</b>, <b>Codex</b> are editing hero
        </span>
      </div>
    </section>
  )
}

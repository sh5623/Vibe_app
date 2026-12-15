import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { Route } from './+types/fe-rail'
import {
  AGENTS,
  CHANGES,
  COPY,
  type Copy,
  FAQ,
  FLOWS,
  GITHUB_URL,
  HOOKS,
  INSTALL,
  type Lang,
  type Phase,
  PROFILES,
  REFERENCES,
  SKILLS,
  VERIFY_CMDS,
} from './fe-rail/content'
import { RunDemo } from './fe-rail/RunDemo'
import './fe-rail/fe-rail.css'

/* /fe-rail — fe-rail 플러그인 소개. 방향: .showpiece/fe-rail-intro/DIRECTION.md (C «두 번 누르기»).
 * 하늘색 첫 화면의 터미널(RunDemo)에서 방문자가 «풀 자동» · «예»를 직접 눌러 PR 창을 띄운다.
 * 문구 정본은 공개 레포 README(content.ts 머리말). 스타일은 fe-rail.css 의 .fr 범위. */

export function meta(_: Route.MetaArgs) {
  return [
    { title: 'fe-rail | Claude Code Plugin' },
    {
      name: 'description',
      content:
        '프론트엔드 프로젝트 전용 Claude Code 플러그인. 기능 요청 하나를 스펙 → 구현 → 리뷰 → PR까지 보내고, 사람은 "구현할까요?"와 "커밋할까요?" 두 번만 답합니다.',
    },
  ]
}

/* 서체 — 제목 Black Han Sans · 라벨/터미널 Space Mono(Google Fonts) · 본문 Wanted Sans Variable(jsDelivr). 모두 OFL-1.1 */
export function links(): Route.LinkDescriptors {
  return [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Space+Mono:wght@400;700&display=swap',
    },
    { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossOrigin: 'anonymous' },
    {
      rel: 'stylesheet',
      href: 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css',
    },
  ]
}

// ── 글자로 그린 구름(Conductor 에서 빌린 원리) — 그 자리에서 만들고 장식이라 읽지 않는다 ──
const CLOUDS = [
  { id: 'a', cols: 64, rows: 11, seed: 7 },
  { id: 'b', cols: 60, rows: 10, seed: 19 },
  { id: 'c', cols: 84, rows: 13, seed: 3 },
  { id: 'd', cols: 40, rows: 9, seed: 11 },
] as const

function cloudText(cols: number, rows: number, seed: number) {
  let s = seed
  const rnd = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  const blobs = Array.from({ length: 4 + Math.floor(rnd() * 2) }, () => ({
    x: cols * (0.18 + 0.64 * rnd()),
    y: rows * (0.5 + 0.22 * rnd()),
    r: rows * (0.3 + 0.26 * rnd()),
  }))
  const ramp = '.:-=+*'
  const out: string[] = []
  for (let y = 0; y < rows; y++) {
    let line = ''
    for (let x = 0; x < cols; x++) {
      let best = 0
      for (const b of blobs) {
        const dx = (x - b.x) * 0.5
        const dy = y - b.y
        best = Math.max(best, 1 - Math.sqrt(dx * dx + dy * dy) / b.r)
      }
      if (y > rows * 0.84) best = 0
      line +=
        best <= 0
          ? ' '
          : ramp.charAt(Math.min(ramp.length - 1, Math.floor(best * ramp.length * 1.5)))
    }
    out.push(line.trimEnd())
  }
  return out.join('\n')
}

const CLOUD_TEXT = CLOUDS.map((c) => ({ id: c.id, text: cloudText(c.cols, c.rows, c.seed) }))

// ── 설치 명령 복사: 기본 · 복사됨 · 실패(명령을 선택해 둔다) ──
type CopyState = 'idle' | 'copied' | 'failed'

function CmdBox({ lines, t }: { lines: readonly string[]; t: Copy['install'] }) {
  const [state, setState] = useState<CopyState>('idle')
  const preRef = useRef<HTMLPreElement>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const text = lines.join('\n')

  const settle = (next: CopyState) => {
    setState(next)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), next === 'copied' ? 2200 : 6000)
  }
  const selectCommand = () => {
    const pre = preRef.current
    const selection = window.getSelection()
    if (!pre || !selection) return
    const range = document.createRange()
    range.selectNodeContents(pre)
    selection.removeAllRanges()
    selection.addRange(range)
  }
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      settle('copied')
    } catch {
      selectCommand()
      settle('failed')
    }
  }

  return (
    <>
      <div className="fr-cmd">
        <pre ref={preRef}>{text}</pre>
        <button type="button" className="fr-copy" data-state={state} onClick={() => void onCopy()}>
          {state === 'copied' ? t.copied : t.copy}
        </button>
      </div>
      <p className="fr-copy-msg" role="status">
        {state === 'failed' ? t.copyFail : ''}
      </p>
    </>
  )
}

function WinBar({ children }: { children?: React.ReactNode }) {
  return (
    <div className="fr-winbar">
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      {children}
    </div>
  )
}

/** 문구 안의 `코드` 구간을 <code> 로 — 정본 README 표기를 그대로 둔다 */
function withCode(text: string) {
  return text.split('`').map((part, i) => (i % 2 === 1 ? <code key={part}>{part}</code> : part))
}

const PHASE_SKILL: Record<Phase, string> = {
  spec: 'fe-spec',
  build: 'fe-build',
  review: 'fe-review',
  pr: 'fe-start',
}
const PHASES: readonly Phase[] = ['spec', 'build', 'review', 'pr']
const skillId = (name: string) => `fr-skill-${name}`

export default function FeRail() {
  const [lang, setLang] = useState<Lang>('ko')
  const t = COPY[lang]
  const docSync = SKILLS.find((s) => s.name === 'fe-doc-sync')

  return (
    <div className="fr motion-scope" lang={lang}>
      <div className="fr-hero">
        <div className="fr-clouds" aria-hidden="true">
          {CLOUD_TEXT.map((c) => (
            <pre key={c.id} className={`fr-cloud fr-cloud--${c.id}`}>
              {c.text}
            </pre>
          ))}
        </div>

        <header className="fr-nav">
          <Link className="fr-nav-home" to="/">
            {t.nav.back}
          </Link>
          <span className="fr-mark">fe-rail</span>
          <fieldset className="fr-langs">
            <legend className="fr-sr">{t.nav.langLabel}</legend>
            {(['ko', 'en'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l === 'ko' ? '한' : 'EN'}
              </button>
            ))}
          </fieldset>
          <a className="fr-nav-gh" href={GITHUB_URL} target="_blank" rel="noreferrer">
            {t.nav.github}
          </a>
        </header>

        <section className="fr-hero-in" aria-labelledby="fr-title">
          <div className="fr-hero-copy">
            <p className="fr-kicker">{t.hero.kicker}</p>
            <h1 id="fr-title">
              <span>{t.hero.h1a}</span>
              <br />
              <span>
                {t.hero.h1b.split(' ').map((word, i) => (
                  <span key={word}>
                    {i > 0 ? ' ' : ''}
                    {word.includes('fe-rail') ? <span className="fr-nowrap">{word}</span> : word}
                  </span>
                ))}
              </span>
            </h1>
            <p className="fr-lead">{t.hero.lead}</p>
            <div className="fr-ctas">
              <a className="fr-btn fr-btn--primary" href="#fr-install">
                {t.hero.ctaInstall}
              </a>
              <a className="fr-btn" href={GITHUB_URL} target="_blank" rel="noreferrer">
                {t.hero.ctaGithub}
              </a>
            </div>
            <p className="fr-twice">{t.hero.twice}</p>
          </div>
          <RunDemo lang={lang} t={t.demo} />
        </section>
      </div>

      <main>
        <section className="fr-sec fr-crew" aria-labelledby="fr-crew-title">
          <div className="fr-inner">
            <h2 id="fr-crew-title">{t.crew.title}</h2>
            <p className="fr-desc">{t.crew.desc}</p>
            <nav className="fr-jump" aria-label={t.crew.jump}>
              <span>{t.crew.jump}</span>
              {SKILLS.map((s) => (
                <a key={s.name} href={`#${skillId(s.name)}`}>
                  {s.name}
                </a>
              ))}
            </nav>

            <div className="fr-wins">
              {PHASES.map((p) => {
                const skill = SKILLS.find((s) => s.name === PHASE_SKILL[p])
                return (
                  <article
                    key={p}
                    id={skill ? skillId(skill.name) : undefined}
                    className={`fr-win fr-crew-win fr-crew-win--${p}`}
                  >
                    <WinBar>
                      <span className={`fr-ph fr-ph--${p}`}>{t.demo.phases[p]}</span>
                      {skill ? <code className="fr-winbar-cmd">{skill.cmd}</code> : null}
                    </WinBar>
                    <ul className="fr-agents">
                      {AGENTS.filter((a) => a.phase === p).map((a) => (
                        <li key={a.name}>
                          <span className="fr-agent-name">{a.name}</span>
                          <span className="fr-model">{a.model}</span>
                          <span className="fr-agent-desc">{a.desc[lang]}</span>
                        </li>
                      ))}
                    </ul>
                    {skill ? (
                      <p className="fr-skill-line">
                        <b>{skill.name}</b> · {skill.desc[lang]}
                      </p>
                    ) : null}
                  </article>
                )
              })}
            </div>

            <div className="fr-wins fr-wins--low">
              {docSync ? (
                <article id={skillId(docSync.name)} className="fr-win fr-doc-win">
                  <WinBar>
                    <span className="fr-ph">{t.crew.docTitle}</span>
                  </WinBar>
                  <div className="fr-pad">
                    <code className="fr-doc-cmd">{docSync.cmd}</code>
                    <p>{docSync.desc[lang]}</p>
                  </div>
                </article>
              ) : null}
              <article className="fr-win fr-flows-win">
                <WinBar>
                  <span className="fr-ph">{t.crew.flowsTitle}</span>
                </WinBar>
                <ol className="fr-flows">
                  {FLOWS.map((f) => (
                    <li key={f.name.en}>
                      <b>{f.name[lang]}</b>
                      <code>{f.steps[lang]}</code>
                      <span>{f.note[lang]}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </section>

        <section className="fr-sec fr-guard" aria-labelledby="fr-guard-title">
          <div className="fr-inner">
            <h2 id="fr-guard-title">{t.guard.title}</h2>
            <p className="fr-desc">{t.guard.desc}</p>
            <article className="fr-win fr-hooks-win">
              <WinBar>
                <span>hooks</span>
              </WinBar>
              <div className="fr-hook-cols">
                {[true, false].map((stops) => (
                  <div key={String(stops)} className={`fr-hook-col${stops ? ' is-stop' : ''}`}>
                    <h3>{stops ? t.guard.stopTitle : t.guard.passTitle}</h3>
                    <ul>
                      {HOOKS.filter((h) => h.stops === stops).map((h) => (
                        <li key={h.name}>
                          <span className="fr-hook-name">{h.name}</span>
                          <span className="fr-hook-desc">{h.desc[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="fr-profiles">
                <h3>{t.guard.profileTitle}</h3>
                <dl>
                  {PROFILES.map((p) => (
                    <div key={p.name}>
                      <dt>{p.name}</dt>
                      <dd>{p.desc[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>

            <article className="fr-win fr-verify-win" aria-labelledby="fr-verify-title">
              <WinBar>
                <span>test-verify</span>
              </WinBar>
              <div className="fr-verify">
                <div className="fr-pad">
                  <h3 id="fr-verify-title">{t.verify.title}</h3>
                  <p>{t.verify.desc}</p>
                  <ul>
                    {t.verify.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
                <div className="fr-verify-cmds">
                  <p className="fr-verify-cmd-title">{t.verify.cmdTitle}</p>
                  {VERIFY_CMDS[lang].map((c) => (
                    <div key={c.cmd} className="fr-verify-cmd">
                      <span className="fr-verify-note"># {c.note}</span>
                      <code>{c.cmd}</code>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="fr-sec fr-plain" id="fr-install" aria-labelledby="fr-install-title">
          <div className="fr-inner fr-split">
            <div>
              <h2 id="fr-install-title">{t.install.title}</h2>
              <p className="fr-desc">{t.install.desc}</p>
            </div>
            <div>
              <CmdBox lines={INSTALL.main} t={t.install} />
              <p className="fr-alt">{t.install.alt}</p>
              <CmdBox lines={INSTALL.alt} t={t.install} />
              <p className="fr-prereq">{t.install.prereq}</p>
            </div>
          </div>
        </section>

        <section className="fr-sec fr-plain" aria-labelledby="fr-changes-title">
          <div className="fr-inner">
            <h2 id="fr-changes-title">{t.changes.title}</h2>
            <p className="fr-desc">{t.changes.desc}</p>
            <article className="fr-win fr-changes-win">
              <WinBar>
                <span>CHANGELOG.md</span>
              </WinBar>
              <ol className="fr-changes">
                {CHANGES.map((c) => (
                  <li key={c.version}>
                    <span className="fr-ver">{c.version}</span>
                    <p>{withCode(c.desc[lang])}</p>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </section>

        <section className="fr-sec fr-plain" aria-labelledby="fr-faq-title">
          <div className="fr-inner fr-split">
            <h2 id="fr-faq-title">{t.faq.title}</h2>
            <div className="fr-faq">
              {FAQ[lang].map((f) => (
                <details key={f.q}>
                  <summary>
                    <span>{f.q}</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="fr-foot">
        <span>{t.footer.license}</span>
        <span className="fr-foot-refs">
          {t.footer.basedOn}:{' '}
          {REFERENCES.map((r, i) => (
            <span key={r.name}>
              {i > 0 ? ' · ' : ''}
              <a href={r.href} target="_blank" rel="noreferrer">
                {r.name}
              </a>
            </span>
          ))}
        </span>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer">
          github.com/sh5623/fe-rail
        </a>
      </footer>
    </div>
  )
}

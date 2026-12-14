import { useEffect, useRef, useState } from 'react'

const SECTIONS = ['about', 'stack', 'work', 'contact'] as const
type Section = (typeof SECTIONS)[number]
const isSection = (v: string | undefined): v is Section => SECTIONS.some((s) => s === v)

/** 화면 가운데 띠(45~50%)에 걸린 구간을 현재 구간으로 본다. 둘이 함께 걸리면(넓은 화면의 About 본문과 스택 패널) 앞 순서가 이긴다. */
function useActiveSection() {
  const [active, setActive] = useState<Section | null>(null)

  useEffect(() => {
    const inBand = new Set<Section>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target instanceof HTMLElement ? entry.target.dataset.nav : undefined
          if (!isSection(id)) continue
          if (entry.isIntersecting) inBand.add(id)
          else inBand.delete(id)
        }
        setActive(SECTIONS.find((s) => inBand.has(s)) ?? null)
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    for (const el of document.querySelectorAll('[data-nav]')) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return active
}

/** 읽기 진행 막대 — 스크롤마다 React 를 다시 그리지 않고 transform 만 바꾼다 */
function useReadProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}

export default function Navigation() {
  const active = useActiveSection()
  const progress = useReadProgress()

  return (
    <header className="dv-bar">
      <a className="dv-doc" href="#hero">
        <b>SH.DEV</b>
        <span>/dev · portfolio</span>
      </a>
      <div className="dv-who">
        <div className="dv-faces" aria-hidden="true">
          <span className="dv-face dv-face--claude">C</span>
          <span className="dv-face dv-face--codex">X</span>
          <span className="dv-face dv-face--you">Y</span>
        </div>
        <nav className="dv-nav" aria-label="구간">
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
          <a
            className="dv-gh"
            href="https://github.com/sh5623"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
      <div ref={progress} className="dv-progress" aria-hidden="true" />
    </header>
  )
}

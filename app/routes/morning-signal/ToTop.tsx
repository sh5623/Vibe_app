import { useEffect, useState } from 'react'
import { reduceMotion } from './Nav'

/** 한 화면 높이만큼 내려가면 보인다 */
const showAfter = () => window.innerHeight

/**
 * 맨 위로 — 오른쪽 아래(휴대폰은 하단 탭 바 위)에 작게 뜬다. 스크롤이 한 화면 넘게 내려갔을 때만 보이고,
 * 숨은 동안은 visibility:hidden 이라 탭 순서에서도 빠진다. 「동작 줄이기」면 바로 옮긴다.
 */
export default function ToTop() {
  const [on, setOn] = useState(() => window.scrollY > showAfter())
  useEffect(() => {
    const check = () => setOn(window.scrollY > showAfter())
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])
  return (
    <button
      type="button"
      className="totop"
      data-on={on || undefined}
      aria-label="맨 위로"
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  )
}

import { describe, expect, it } from 'vitest'
import {
  accumulateCalm,
  agentFor,
  easeInOutCubic,
  lerpOffset,
  scatterOffset,
  ZERO,
} from './live-edit'

/** 매번 같은 수열을 내는 난수 — 흩어짐 범위를 여러 번 재기 위해 */
function seeded(seed: number) {
  let n = seed
  return () => {
    n = (n * 1664525 + 1013904223) % 4294967296
    return n / 4294967296
  }
}

describe('agentFor', () => {
  it('Claude 가 1·3·5번, Codex 가 2·4번 카드를 맡는다', () => {
    expect([0, 1, 2, 3, 4].map(agentFor)).toEqual(['claude', 'codex', 'claude', 'codex', 'claude'])
  })
})

describe('scatterOffset', () => {
  const wide = (cardCenter: number, rand: () => number) =>
    scatterOffset({ index: 0, cardCenter, boardCenter: 600, narrow: false, rand })

  it('넓은 화면의 왼쪽 끝 카드는 오른쪽(보드 안쪽)으로만 비킨다', () => {
    const rand = seeded(1)
    for (let i = 0; i < 200; i++) expect(wide(150, rand).x).toBeGreaterThan(0)
  })

  it('넓은 화면의 오른쪽 끝 카드는 왼쪽(보드 안쪽)으로만 비킨다', () => {
    const rand = seeded(2)
    for (let i = 0; i < 200; i++) expect(wide(1050, rand).x).toBeLessThan(0)
  })

  it('넓은 화면 흩어짐은 x 14–40px · y 10–44px · 회전 2–6° 안이다', () => {
    const rand = seeded(3)
    for (let i = 0; i < 500; i++) {
      const m = wide(600, rand)
      expect(Math.abs(m.x)).toBeGreaterThanOrEqual(14)
      expect(Math.abs(m.x)).toBeLessThanOrEqual(40)
      expect(Math.abs(m.y)).toBeGreaterThanOrEqual(10)
      expect(Math.abs(m.y)).toBeLessThanOrEqual(44)
      expect(Math.abs(m.r)).toBeGreaterThanOrEqual(2)
      expect(Math.abs(m.r)).toBeLessThanOrEqual(6)
    }
  })

  it('좁은 화면에서는 작게 기울고, 이웃한 카드는 반대로 기운다', () => {
    const rand = seeded(4)
    for (let i = 0; i < 200; i++) {
      const even = scatterOffset({ index: 0, cardCenter: 0, boardCenter: 0, narrow: true, rand })
      const odd = scatterOffset({ index: 1, cardCenter: 0, boardCenter: 0, narrow: true, rand })
      for (const m of [even, odd]) {
        expect(Math.abs(m.x)).toBeGreaterThanOrEqual(4)
        expect(Math.abs(m.x)).toBeLessThanOrEqual(9)
        expect(Math.abs(m.r)).toBeGreaterThanOrEqual(2.5)
        expect(Math.abs(m.r)).toBeLessThanOrEqual(4)
      }
      expect(Math.sign(even.r)).toBe(1)
      expect(Math.sign(odd.r)).toBe(-1)
    }
  })
})

describe('accumulateCalm', () => {
  it('조용한 동안 시간을 쌓는다', () => {
    expect(accumulateCalm(accumulateCalm(0, 200, true), 200, true)).toBe(400)
  })

  it('한 번이라도 조용하지 않으면 처음부터 다시 센다', () => {
    expect(accumulateCalm(6000, 200, false)).toBe(0)
  })
})

describe('easeInOutCubic · lerpOffset', () => {
  it('양끝과 가운데를 지난다', () => {
    expect(easeInOutCubic(0)).toBe(0)
    expect(easeInOutCubic(0.5)).toBe(0.5)
    expect(easeInOutCubic(1)).toBe(1)
  })

  it('끝 자리까지 옮기면 목표와 같다', () => {
    const to = { x: 30, y: -20, r: 4 }
    expect(lerpOffset(to, ZERO, 1)).toEqual(ZERO)
    expect(lerpOffset(ZERO, to, 1)).toEqual(to)
    expect(lerpOffset(ZERO, to, 0.5)).toEqual({ x: 15, y: -10, r: 2 })
  })
})

import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { currentMoment, describePick, firstBrief, isSelection, MOMENTS } from './live-shop'

describe('showpiece landing demo', () => {
  it('presets represent real states, including a sold-out item that cannot be purchased', () => {
    for (const state of MOMENTS) {
      expect(isSelection(state)).toBe(true)
      expect(currentMoment(state)).toBe(state.label)
    }
    expect(currentMoment({ size: '2', color: 'lake', item: '' })).toBe('In stock')
    expect(currentMoment({ size: '5', color: 'lake', item: '2 L · Clay' })).toBe('Sold out')
    expect(currentMoment({ size: '5', color: 'clay', item: '2 L · Lake' })).toBe('Added')
  })

  it('rejects missing fields and data outside this demo', () => {
    for (const patch of [
      { size: 5 },
      { color: 'rust' },
      { item: '5 L · Lake' },
      { item: undefined },
      { size: '5 L' },
    ]) {
      expect(isSelection({ ...MOMENTS[0], ...patch })).toBe(false)
    }
    for (const invalid of [null, 'anything', {}]) expect(isSelection(invalid)).toBe(false)
  })

  it('carries each independent choice into a brief that makes sense in a new chat', () => {
    const options = [0, 1] as const
    const prompts = new Set<string>()
    for (const layout of options)
      for (const type of options)
        for (const palette of options) {
          const brief = firstBrief({ layout, type, palette }, true)
          expect(brief).toContain(layout ? 'opening zipper' : 'gallery')
          expect(brief).toContain(type ? 'serif headline' : 'sans-serif type')
          expect(brief).toContain(palette ? 'graphite' : 'blue')
          expect(brief).toContain('5 L Lake sold out')
          expect(brief).toContain('Let me choose before you build')
          prompts.add(brief)
        }
    expect(prompts.size).toBe(8)
    expect(firstBrief(null)).not.toContain('Give one design')
    expect(describePick({ layout: 1, type: 0, palette: 0 })).toBe('B with A’s type and colors')
    expect(describePick({ layout: 0, type: 1, palette: 0 })).toBe('A with B’s type')
    expect(describePick({ layout: 1, type: 1, palette: 1 })).toBe('B')
  })

  it('applies the chosen direction to a new project without inventing a shop', () => {
    const brief = firstBrief({ layout: 1, type: 0, palette: 1 })
    expect(brief).toContain('hands-on preview')
    expect(brief).toContain('sans-serif')
    expect(brief).toContain('graphite')
    expect(brief).not.toMatch(/bag|zipper|sling|Lake|\$/)
  })

  it('the two shipped frame sources still provide the state and mix hooks the adapter uses', () => {
    const board = readFileSync('public/showpiece-assets/boards/shop.html', 'utf8')
    const frames = Array.from(board.matchAll(/<iframe srcdoc="([^"]+)"/g), (match) => match[1])
    expect(frames).toHaveLength(2)
    for (const frame of frames) {
      expect(frame).toMatch(/let size = .*color = .*item = /)
      for (const hook of [
        'function draw()',
        'sp-change',
        'sp-preview',
        'id=&quot;choice&quot;',
        '&lt;/body&gt;',
      ])
        expect(frame).toContain(hook)
    }
    expect(frames[0]).toContain('Full sling')
    expect(frames[1]).toContain('function openPocket')
  })
})

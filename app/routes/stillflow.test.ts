import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// The production route is a standalone HTML document copied by social-shells.
const page = readFileSync('public/stillflow-assets/index.html', 'utf8')
const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])

describe('Stillflow introduction', () => {
  it('keeps install links, local artwork, chapter scripts and accessible control targets intact', () => {
    expect(new Set(ids).size).toBe(ids.length)
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) expect(ids).toContain(id)
    for (const [, controls] of page.matchAll(/aria-(?:controls|labelledby)="([^"]+)"/g)) {
      for (const id of controls?.split(' ') ?? []) expect(ids).toContain(id)
    }
    for (const [, url] of page.matchAll(/(?:src|href|data-path)="(\/stillflow-assets\/[^"?]+)/g)) {
      expect(existsSync(`public${url}`), url).toBe(true)
    }
  })

  it('pairs each agent and each FAQ topic with the correct panel in reading order', () => {
    const collect = (pattern: RegExp) => [...page.matchAll(pattern)].map((match) => match[1])
    const agents = collect(/id="pick-([^"]+)"/g)
    expect(agents).toEqual(['claude', 'codex', 'gemini', 'grok'])
    expect(collect(/id="example-([^"]+)"/g)).toEqual(agents)
    expect(collect(/id="about-([^"]+)"/g)).toEqual(agents)
    const topics = collect(/id="topic-([^"]+)"/g)
    expect(topics).toContain('install')
    expect(collect(/<article[^>]+id="([^"]+)"/g)).toEqual(topics)
    for (const [, answer] of page.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)) {
      expect(answer).toContain('lang="ko"')
      expect(answer).toContain('lang="en"')
    }
  })

  it('keeps navigation and downloads above the interactive footer', () => {
    const [above, footer] = page.split(/<footer\b/)
    expect(above).toContain('data-guide')
    expect(above).toContain('https://github.com/sh5623/stillflow')
    expect(above).toContain('Stillflow-macOS.zip')
    expect(footer).toContain('class="play-thread"')
    expect(footer).toContain('href="#top"')
    expect(footer).not.toMatch(/data-guide|github\.com|\.zip/)
  })
})

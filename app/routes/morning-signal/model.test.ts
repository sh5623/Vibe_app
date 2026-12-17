import { describe, expect, it } from 'vitest'
import type {
  AiItem,
  DaySummary,
  Feed,
  Feeds,
  GhItem,
  WorldItem,
} from '../../../api/morning-signal'
import day1119 from '../../../e2e/fixtures/day-1119.json'
import {
  alertItems,
  calendarCells,
  fePicks,
  headlineParts,
  IMPACT_LABEL,
  impactMix,
  kstTime,
  labelKo,
  otherFirsts,
  pickInitialDate,
  safeUrl,
  storiesOf,
  TAB_LABEL,
  WD_KO,
} from './model'

function day(date: string, updatedAt = ''): DaySummary {
  return {
    date,
    weekday: '월',
    counts: { ai: 0, world: 0, gh: 0 },
    status: { ai: 'ok', world: 'ok', gh: 'ok' },
    fe: { high: 0, picks: [] },
    tops: [],
    headline: null,
    highlight: null,
    updatedAt,
  }
}

describe('WD_KO', () => {
  it('lists Korean weekdays from Sunday', () => {
    expect(WD_KO).toEqual(['일', '월', '화', '수', '목', '금', '토'])
  })
})

describe('labelKo', () => {
  it('월 일 요일', () => expect(labelKo('2026-10-19')).toBe('10월 19일 월요일'))
  it('한 자리 날짜', () => expect(labelKo('2026-11-05')).toBe('11월 5일 목요일'))
})

describe('kstTime', () => {
  it('kstTime', () => {
    expect(kstTime('2026-10-18T23:03:00Z')).toBe('08:03')
    expect(kstTime(undefined)).toBe('')
    expect(kstTime('x')).toBe('')
  })

  it('keeps midnight as 00', () => {
    expect(kstTime('2026-10-18T15:05:00Z')).toBe('00:05')
  })
})

describe('pickInitialDate', () => {
  it('pickInitialDate honours known hash, else latest', () => {
    const days = [day('2026-10-15'), day('2026-10-16'), day('2026-10-19')]
    expect(pickInitialDate(days, '2026-10-16')).toBe('2026-10-16')
    expect(pickInitialDate(days, '2026-10-18')).toBe('2026-10-19')
    expect(pickInitialDate(days, '')).toBe('2026-10-19')
    expect(pickInitialDate([], '2026-10-16')).toBeNull()
  })
})

describe('calendarCells', () => {
  it('calendarCells draws every day with a Monday-first lead', () => {
    const cells = calendarCells(2026, 10, new Set(['2026-10-19']), '2026-10-19')
    // 10월 1일 = 목 → 선행 빈칸 3, 31일 전부
    expect(cells).toHaveLength(34)
    expect(cells.slice(0, 3).every((c) => c.date === null && c.day === null)).toBe(true)
    expect(cells[3]).toEqual({ date: '2026-10-01', day: 1, has: false, on: false })
    expect(cells.find((c) => c.date === '2026-10-19')).toEqual({
      date: '2026-10-19',
      day: 19,
      has: true,
      on: true,
    })
    expect(cells.find((c) => c.date === '2026-10-17')).toEqual({
      date: '2026-10-17',
      day: 17,
      has: false,
      on: false,
    })
  })

  it('puts a Sunday start at the end of the first row', () => {
    // 2026-11-01 = 일 → (0+6)%7 = 6 → 선행 빈칸 6
    const cells = calendarCells(2026, 11, new Set(), null)
    expect(cells.slice(0, 6).every((c) => c.date === null)).toBe(true)
    expect(cells[6]).toEqual({ date: '2026-11-01', day: 1, has: false, on: false })
  })
})

// ---------- 오늘의 한 줄 · 피드 — 항목 만들기 ----------

function aiItem(impact: AiItem['impact']): AiItem {
  return { title: 't', summary: '', publishedAt: null, impact, impactNote: '', url: '', grade: 'A' }
}
function worldItem(category: WorldItem['category']): WorldItem {
  return { title: 't', summary: '', publishedAt: null, category, url: '', grade: 'A' }
}
function ghItem(repo: string, starsTodayNum: number | null, extra: Partial<GhItem> = {}): GhItem {
  return {
    rank: 1,
    repo,
    url: '',
    description: '',
    language: null,
    stars: null,
    starsToday: null,
    starsTodayNum,
    impact: 'low',
    impactNote: '',
    fePick: false,
    grade: 'A',
    ...extra,
  }
}
function feedOf<T extends 'ai' | 'world' | 'gh'>(theme: T, items: Feed<T>['items']): Feed<T> {
  return { date: '2026-10-19', theme, generatedAt: '', model: 'm', status: 'ok', items }
}

describe('headlineParts', () => {
  it('headlineParts glues trailing punctuation', () => {
    expect(headlineParts('막는 기업이 늘고, 루머가 돌아요', '기업이 늘고')).toEqual({
      before: '막는 ',
      mark: '기업이 늘고,',
      after: ' 루머가 돌아요',
    })
  })

  it('headlineParts ignores highlight not in headline', () => {
    expect(headlineParts('A B', 'Z')).toEqual({ before: 'A B', mark: '', after: '' })
    expect(headlineParts('A B', null)).toEqual({ before: 'A B', mark: '', after: '' })
  })

  it('headlineParts null headline → null', () => {
    expect(headlineParts(null, null)).toBeNull()
    expect(headlineParts('', 'x')).toBeNull()
  })
})

// ---------- 소식 한 건 ----------

describe('safeUrl', () => {
  it('passes only http(s)', () => {
    expect(safeUrl('https://a.com/x')).toBe('https://a.com/x')
    expect(safeUrl('HTTP://a.com')).toBe('HTTP://a.com')
    expect(safeUrl('javascript:alert(1)')).toBeNull()
    expect(safeUrl('')).toBeNull()
    expect(safeUrl(null)).toBeNull()
    expect(safeUrl(5)).toBeNull()
  })
})

const ai1 = (o: Partial<AiItem> = {}): AiItem => ({
  ...aiItem('high'),
  title: 'T',
  summary: 'S',
  publishedAt: '2026-10-18',
  impactNote: 'N',
  url: 'https://www.fourweekmba.com/x',
  tags: ['루머'],
  ...o,
})

describe('storiesOf', () => {
  const w: WorldItem = { ...worldItem('경제'), url: 'https://a.com', grade: 'B' }
  const g = ghItem('a/b', 2213, {
    url: 'https://github.com/a/b',
    description: 'D',
    impactNote: 'G',
    language: 'TypeScript',
    stars: '52,971',
    starsToday: '+2,213',
    impact: 'high',
  })

  it('AI → World → GitHub 순서로 순번을 잇는다', () => {
    const r = storiesOf({
      gh: feedOf('gh', [g]),
      world: feedOf('world', [w, w]),
      ai: feedOf('ai', [ai1()]),
    })
    expect(r.map((s) => [s.k, s.theme])).toEqual([
      [0, 'ai'],
      [1, 'world'],
      [2, 'world'],
      [3, 'gh'],
    ])
  })
  it('AI 는 FE 영향 · 예정 · FE 메모 · 게재일(오른쪽 M.DD)을 싣는다', () => {
    const [r] = storiesOf({ ai: feedOf('ai', [ai1({ tags: ['예정'] })]) })
    expect(r?.impact).toBe('high')
    expect(r?.facts).toEqual([
      { text: 'FE 높음', kind: 'hot' },
      { text: '예정', kind: 'tag' },
    ])
    expect(r?.side).toEqual({ text: '10.18', star: false })
    expect(r?.note).toEqual({ label: 'FE 메모', text: 'N' })
    expect(r?.detail).toBe('게재 2026-10-18 · 검증 A')
    expect(r?.link).toEqual({ href: 'https://www.fourweekmba.com/x', label: '원문 보기' })
    const [low] = storiesOf({ ai: feedOf('ai', [ai1({ impact: 'low', tags: undefined })]) })
    expect(low?.facts).toEqual([{ text: 'FE 낮음' }])
  })
  it('게재일이 `M/D` 여도 오른쪽은 M.DD, 모르면 없다', () => {
    const r = storiesOf({
      ai: feedOf('ai', [ai1({ publishedAt: '11/8' }), ai1({ publishedAt: null })]),
    })
    expect(r.map((s) => s.side)).toEqual([{ text: '11.08', star: false }, null])
  })
  it('http 가 아닌 주소는 링크로 만들지 않는다', () => {
    const r = storiesOf({
      ai: feedOf('ai', [ai1({ url: 'javascript:alert(1)' }), ai1({ url: '' })]),
    })
    expect(r.map((s) => s.link)).toEqual([null, null])
  })
  it('World 는 분야만 · FE 영향 없음, 게재일을 모르면 검증 등급만', () => {
    const [r] = storiesOf({ world: feedOf('world', [w]) })
    expect(r?.impact).toBeNull()
    expect(r?.facts).toEqual([{ text: '경제' }])
    expect(r?.note).toBeNull()
    expect(r?.detail).toBe('검증 B')
  })
  it('GitHub 는 레포 이름 · FE 영향 · 언어와 전체 별, 오른쪽은 오늘 늘어난 별', () => {
    const [r] = storiesOf({ gh: feedOf('gh', [g]) })
    expect(r?.title).toBe('a/b')
    expect(r?.facts).toEqual([
      { text: 'FE 높음', kind: 'hot' },
      { text: 'TypeScript · 전체 ★ 52,971' },
    ])
    expect(r?.side).toEqual({ text: '+2,213', star: true })
    expect(r?.note).toEqual({ label: 'FE에 쓸 곳', text: 'G' })
    expect(r?.detail).toBe('')
    expect(r?.link?.label).toBe('GitHub에서 보기')
    const [bare] = storiesOf({ gh: feedOf('gh', [ghItem('c/d', null)]) })
    expect(bare?.facts).toEqual([{ text: IMPACT_LABEL.low }])
    expect(bare?.side).toBeNull()
  })
  it('받은 피드가 없으면 빈 배열', () => {
    expect(storiesOf({})).toEqual([])
  })
})

describe('otherFirsts', () => {
  const r = storiesOf(day1119.feeds as unknown as Feeds)
  it('고른 탭이 4건 미만이면 다른 테마 첫 소식을 테마마다 2건', () => {
    expect(otherFirsts(r, 'ai').map((s) => [s.theme, s.k])).toEqual([
      ['world', 3],
      ['world', 4],
      ['gh', 8],
      ['gh', 9],
    ])
  })
  it('4건 이상이면 없다', () => {
    expect(otherFirsts(r, 'world')).toEqual([])
    expect(otherFirsts(r, 'gh')).toEqual([])
  })
})

describe('impactMix', () => {
  it('AI · GitHub 의 FE 영향만 센다', () => {
    expect(impactMix(day1119.feeds as unknown as Feeds)).toEqual({ high: 3, mid: 8, low: 7 })
    expect(impactMix({})).toEqual({ high: 0, mid: 0, low: 0 })
  })
})

// ---------- 챙길 것 · FE 추천 ----------
// fixture: 시안 data.js 의 11월 19일 데이터(AI 3 · World 5 · GitHub 15), `{ day, feeds }` 응답 모양 그대로.
const fx = day1119.feeds as unknown as Feeds
const due = (title: string, dueDate: string, dueTime: string | null = null) => ({
  title,
  dueDate,
  dueTime,
})

describe('TAB_LABEL', () => {
  it('테마 이름', () => expect(TAB_LABEL).toEqual({ ai: 'AI', world: 'World', gh: 'GitHub' }))
})

describe('alertItems', () => {
  it('World 제목의 「오늘」 → 오늘, AI 태그 「예정」 → 예정 순서', () => {
    expect(alertItems(fx).map((a) => a.kind)).toEqual(['today', 'planned'])
  })
  it('앞머리 글자와 제목, 소식이면 그 순번(k)', () => {
    const [today, planned] = alertItems(fx)
    expect(today).toMatchObject({ chip: '오늘', k: 6 })
    expect(planned).toMatchObject({ k: 2 })
    expect(today?.title).toContain('수능')
    expect(planned).toMatchObject({ chip: '예정' })
    expect(planned?.title).toContain('Anthropic')
  })
  it('마감 임박 할 일은 마감 날짜를 앞머리에 둔다', () => {
    const a = alertItems({}, [due('보험 갱신', '2026-11-21', '10:00')])
    expect(a).toEqual([{ kind: 'due', title: '보험 갱신', chip: '마감 11/21 (토) 10:00', k: null }])
  })
  it('최대 4개', () => {
    const many = [due('a', '2026-11-20'), due('b', '2026-11-21'), due('c', '2026-11-22')]
    const r = alertItems(fx, many)
    expect(r).toHaveLength(4)
    expect(r.map((a) => a.kind)).toEqual(['today', 'planned', 'due', 'due'])
  })
  it('해당 없으면 빈 배열', () => {
    expect(alertItems({})).toEqual([])
  })
})

describe('fePicks', () => {
  it('피드 없으면 빈 배열', () => {
    expect(fePicks(undefined)).toEqual([])
  })
  it('high만, 오늘 별 많은 순', () => {
    expect(fePicks(fx.gh).map((g) => g.repo)).toEqual([
      'dream-num/univer',
      'ag-ui-protocol/ag-ui',
      'sveltejs/svelte',
    ])
  })
  it('starsTodayNum null 은 뒤로', () => {
    const gh = structuredClone(fx.gh) as NonNullable<Feeds['gh']>
    const a = gh.items.find((g) => g.repo === 'dream-num/univer')
    if (a) a.starsTodayNum = null
    expect(fePicks(gh).map((g) => g.repo)).toEqual([
      'ag-ui-protocol/ag-ui',
      'sveltejs/svelte',
      'dream-num/univer',
    ])
  })
})

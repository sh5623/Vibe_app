import type {
  AiItem,
  DaySummary,
  Feed,
  Feeds,
  GhItem,
  Impact,
  Theme,
  WorldItem,
} from '../../../api/morning-signal'
import type { Todo } from '../../../api/morning-signal-todo'
import { dueText } from './todo/todo-model'

// 레퍼런스(second-brain .wiki-automation/dashboard/morning-signal.html)의 순수 함수 이식분.

export const WD_KO: readonly string[] = ['일', '월', '화', '수', '목', '금', '토']

export function dateParts(date: string): { y: number; m: number; d: number; wd: number } {
  const [y = 0, m = 1, d = 1] = date.split('-').map(Number)
  return { y, m, d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay() }
}

const pad2 = (n: number) => String(n).padStart(2, '0')

/** `10월 19일 월요일` — 하늘 띠의 날짜(2026-12-15 개편) */
export function labelKo(date: string): string {
  const p = dateParts(date)
  return `${p.m}월 ${p.d}일 ${WD_KO[p.wd] ?? ''}요일`
}

export function kstTime(iso: string | null | undefined): string {
  if (!iso) return ''
  const t = new Date(iso)
  if (Number.isNaN(t.getTime())) return ''
  try {
    return t.toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Seoul',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

export function pickInitialDate(days: DaySummary[], hash: string): string | null {
  const last = days[days.length - 1]
  if (!last) return null
  let h = hash
  try {
    h = decodeURIComponent(hash)
  } catch {
    // 깨진 퍼센트 인코딩은 그대로 비교한다(목록에 없으니 최신으로 떨어진다)
  }
  return days.some((d) => d.date === h) ? h : last.date
}

export interface CalCell {
  date: string | null
  day: number | null
  has: boolean
  on: boolean
}

/** 월~일 7열 달력. 선행 빈칸 = (첫날 요일+6)%7. 주말에도 뉴스가 쌓이므로 모든 날을 그린다. */
export function calendarCells(
  year: number,
  month: number,
  have: ReadonlySet<string>,
  cur: string | null
): CalCell[] {
  const cells: CalCell[] = []
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7
  for (let i = 0; i < lead; i++) cells.push({ date: null, day: null, has: false, on: false })
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate()
  for (let d = 1; d <= last; d++) {
    const date = `${year}-${pad2(month)}-${pad2(d)}`
    cells.push({ date, day: d, has: have.has(date), on: date === cur })
  }
  return cells
}

// ---------- 오늘의 한 줄 ----------

export interface HeadlineParts {
  before: string
  mark: string
  after: string
}

/** 레퍼런스 heroLine(481–487행): 강조 바로 뒤의 공백 아닌 글자(문장부호)는 강조에 붙여 줄바꿈으로 떨어지지 않게 한다. */
export function headlineParts(
  headline: string | null,
  highlight: string | null
): HeadlineParts | null {
  if (!headline) return null
  if (!highlight || !headline.includes(highlight)) return { before: headline, mark: '', after: '' }
  const at = headline.indexOf(highlight)
  let mark = highlight
  let after = headline.slice(at + highlight.length)
  const glued = after.match(/^\S+/)?.[0]
  if (glued) {
    mark += glued
    after = after.slice(glued.length)
  }
  return { before: headline.slice(0, at), mark, after }
}

// ---------- 소식 한 건(블록 + 줄) ----------

export const THEME_ORDER: readonly Theme[] = ['ai', 'world', 'gh']
export const TAB_LABEL: Record<Theme, string> = { ai: 'AI', world: 'World', gh: 'GitHub' }

/** 레퍼런스 safeUrl — http(s) 만 링크로 쓴다. */
export function safeUrl(u: unknown): string | null {
  return typeof u === 'string' && /^https?:\/\//i.test(u) ? u : null
}

/** 제목 아래 작은 정보 — hot 은 붉은 글자, lang·stars 는 휴대폰 GitHub 줄에서 따로 다룬다 */
export interface StoryFact {
  text: string
  kind?: 'hot' | 'lang' | 'stars'
}

export interface Story {
  /** 블록과 줄을 잇는 순번 — 그날 전체(AI → World → GitHub)에서 하나뿐이다 */
  k: number
  theme: Theme
  title: string
  /** 블록 높이(px) */
  height: number
  facts: StoryFact[]
  summary: string
  note: { label: string; text: string } | null
  /** 펼친 자리 마지막 줄 — 게재일·검증 등급 / 언어·별 */
  detail: string
  link: { href: string; label: string } | null
}

const IMPACT_LABEL: Record<Impact, string> = {
  high: 'FE 높음',
  mid: 'FE 중간',
  low: 'FE 낮음',
}
const IMPACT_WEIGHT: Record<Impact, number> = { high: 2.2, mid: 1.1, low: 0 }

/** 블록 높이 — 무거운 소식일수록 높다. FE 영향 · 검증 등급 A · 오늘 늘어난 별 · 테마의 첫 소식이 무게를 더한다. */
function blockHeight(weight: number): number {
  return Math.round(24 + Math.min(50, weight * 11))
}

const join = (parts: (string | null | undefined | false)[]) => parts.filter(Boolean).join(' · ')
const linkTo = (url: string, label: string) => {
  const href = safeUrl(url)
  return href ? { href, label } : null
}
const noteOf = (label: string, text: string) => (text ? { label, text } : null)
const gradeWeight = (x: { grade: string }) => (x.grade === 'A' ? 0.6 : 0)

type StoryBody = Omit<Story, 'k' | 'theme'>

function aiStory(x: AiItem, i: number): StoryBody {
  const facts: StoryFact[] = [
    { text: IMPACT_LABEL[x.impact], ...(x.impact === 'high' ? { kind: 'hot' as const } : {}) },
  ]
  if (x.tags?.includes('예정')) facts.push({ text: '예정', kind: 'hot' })
  return {
    title: x.title,
    height: blockHeight(1 + IMPACT_WEIGHT[x.impact] + gradeWeight(x) + (i === 0 ? 0.6 : 0)),
    facts,
    summary: x.summary,
    note: noteOf('FE', x.impactNote),
    detail: join([x.publishedAt && `게재 ${x.publishedAt}`, x.grade && `검증 ${x.grade}`]),
    link: linkTo(x.url, '원문 보기'),
  }
}

function worldStory(x: WorldItem, i: number): StoryBody {
  return {
    title: x.title,
    height: blockHeight(1 + gradeWeight(x) + (i === 0 ? 1 : 0)),
    facts: x.category ? [{ text: x.category }] : [],
    summary: x.summary,
    note: null,
    detail: join([x.publishedAt && `게재 ${x.publishedAt}`, x.grade && `검증 ${x.grade}`]),
    link: linkTo(x.url, '원문 보기'),
  }
}

function ghStory(x: GhItem): StoryBody {
  const facts: StoryFact[] = []
  if (x.impact === 'high') facts.push({ text: IMPACT_LABEL.high, kind: 'hot' })
  if (x.language) facts.push({ text: x.language, kind: 'lang' })
  if (x.starsToday) facts.push({ text: x.starsToday, kind: 'stars' })
  const stars = Math.min(1.8, Math.log10(1 + (x.starsTodayNum ?? 0)) * 0.6)
  return {
    title: x.repo,
    height: blockHeight(1 + IMPACT_WEIGHT[x.impact] + gradeWeight(x) + stars),
    facts,
    summary: x.description,
    note: noteOf('FE에 쓸 곳', x.impactNote),
    detail: join([x.language, x.stars && `★ ${x.stars}`, x.starsToday && `오늘 ${x.starsToday}`]),
    link: linkTo(x.url, 'GitHub에서 보기'),
  }
}

/** 그날 소식 전부를 AI → World → GitHub 순서로 편다 — 하늘 띠의 블록과 판의 줄이 같은 순번(k)을 쓴다. */
export function storiesOf(feeds: Feeds): Story[] {
  const bodies: (StoryBody & { theme: Theme })[] = [
    ...(feeds.ai?.items ?? []).map((x, i) => ({ theme: 'ai' as const, ...aiStory(x, i) })),
    ...(feeds.world?.items ?? []).map((x, i) => ({ theme: 'world' as const, ...worldStory(x, i) })),
    ...(feeds.gh?.items ?? []).map((x) => ({ theme: 'gh' as const, ...ghStory(x) })),
  ]
  return bodies.map((b, k) => ({ k, ...b }))
}

// ---------- 하늘 띠 ----------

/** 건수를 모를 때(불러오는 중·빈 날·PIN 화면) — 세 색을 고르게 */
export const DEFAULT_SKY = 'linear-gradient(100deg, var(--ai-p), var(--world-p), var(--gh-p))'

/**
 * 그날 구성으로 하늘을 물들인다 — 자리 너비는 건수의 제곱근(최소 0.6)이라 13 : 1 인 날에도 작은 쪽 색이 남는다.
 * 색은 제 자리의 가운데에 찍고 사이는 이어 붙인다.
 */
export function skyGradient(parts: readonly (readonly [Theme, number])[]): string {
  const widths = parts.map(([, n]) => Math.max(0.6, Math.sqrt(n)))
  const sum = widths.reduce((a, b) => a + b, 0)
  let at = 0
  const stops = parts.map(([theme], i) => {
    const from = at
    at += widths[i] ?? 0
    return `var(--${theme}-p) ${(((from + at) / 2 / sum) * 100).toFixed(1)}%`
  })
  return `linear-gradient(100deg, ${stops.join(', ')})`
}

// ---------- 챙길 것 · FE 추천 ----------

export interface AlertItem {
  kind: 'today' | 'planned' | 'due'
  title: string
  /** 제목 앞 붉은 글자 — 오늘 · 예정 · 마감 12/17 (목) */
  chip: string
}

const ALERT_MAX = 4

/** 챙길 것 — 순서 today(World 제목에 「오늘」) → planned(AI 태그 「예정」) → due(마감 임박 할 일), 최대 4개. */
export function alertItems(
  feeds: Feeds,
  dueSoon: Pick<Todo, 'title' | 'dueDate' | 'dueTime'>[] = []
): AlertItem[] {
  const today: AlertItem[] = (feeds.world?.items ?? [])
    .filter((x) => x.title.includes('오늘'))
    .map((x) => ({ kind: 'today', title: x.title, chip: '오늘' }))
  const planned: AlertItem[] = (feeds.ai?.items ?? [])
    .filter((x) => x.tags?.includes('예정'))
    .map((x) => ({ kind: 'planned', title: x.title, chip: '예정' }))
  const due: AlertItem[] = dueSoon.map((t) => ({
    kind: 'due',
    title: t.title,
    chip: `마감 ${dueText(t) ?? ''}`.trim(),
  }))
  return [...today, ...planned, ...due].slice(0, ALERT_MAX)
}

/** FE 높음 레포 — 오늘 별 증가 내림차순(null 은 뒤). */
export function fePicks(feed: Feed<'gh'> | undefined): GhItem[] {
  return (feed?.items ?? [])
    .filter((g) => g.impact === 'high')
    .sort((a, b) => (b.starsTodayNum ?? -1) - (a.starsTodayNum ?? -1))
}

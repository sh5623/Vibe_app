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

export const pad2 = (n: number) => String(n).padStart(2, '0')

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
  /** hot = FE 높음(빨강) · tag = 예정(진한 글자) */
  kind?: 'hot' | 'tag'
}

export interface Story {
  /** 눈금과 줄을 잇는 순번 — 그날 전체(AI → World → GitHub)에서 하나뿐이다. 화면 번호는 k + 1 */
  k: number
  theme: Theme
  title: string
  /** 눈금 높이 · 색(빨강 = 높음). World 는 FE 영향이 없다 */
  impact: Impact | null
  /** 제목 아래 작은 정보 — 가운뎃점으로 잇는다 */
  facts: StoryFact[]
  /** 줄 오른쪽 — 게재일(M.DD) 또는 GitHub 오늘 늘어난 별 */
  side: { text: string; star: boolean } | null
  summary: string
  note: { label: string; text: string } | null
  /** 펼친 자리 마지막 줄 — 게재일 · 검증 등급(GitHub 는 없음) */
  detail: string
  link: { href: string; label: string } | null
}

export const IMPACT_LABEL: Record<Impact, string> = {
  high: 'FE 높음',
  mid: 'FE 중간',
  low: 'FE 낮음',
}

const join = (parts: (string | null | undefined | false)[]) => parts.filter(Boolean).join(' · ')
const linkTo = (url: string, label: string) => {
  const href = safeUrl(url)
  return href ? { href, label } : null
}
const noteOf = (label: string, text: string) => (text ? { label, text } : null)
const impactFact = (x: Impact): StoryFact => ({
  text: IMPACT_LABEL[x],
  ...(x === 'high' ? { kind: 'hot' as const } : {}),
})

/** 게재일 `2026-11-18` · `11/18` → 줄 오른쪽 `11.18`(모르면 없음) */
function dateSide(publishedAt: string | null): Story['side'] {
  const m = publishedAt
    ? (/^\d{4}-(\d{2})-(\d{2})$/.exec(publishedAt) ?? /^(\d{1,2})\/(\d{1,2})$/.exec(publishedAt))
    : null
  return m ? { text: `${Number(m[1])}.${pad2(Number(m[2]))}`, star: false } : null
}

type StoryBody = Omit<Story, 'k' | 'theme'>

function aiStory(x: AiItem): StoryBody {
  const facts = [impactFact(x.impact)]
  if (x.tags?.includes('예정')) facts.push({ text: '예정', kind: 'tag' })
  return {
    title: x.title,
    impact: x.impact,
    facts,
    side: dateSide(x.publishedAt),
    summary: x.summary,
    note: noteOf('FE 메모', x.impactNote),
    detail: join([x.publishedAt && `게재 ${x.publishedAt}`, x.grade && `검증 ${x.grade}`]),
    link: linkTo(x.url, '원문 보기'),
  }
}

function worldStory(x: WorldItem): StoryBody {
  return {
    title: x.title,
    impact: null,
    facts: x.category ? [{ text: x.category }] : [],
    side: dateSide(x.publishedAt),
    summary: x.summary,
    note: null,
    detail: join([x.publishedAt && `게재 ${x.publishedAt}`, x.grade && `검증 ${x.grade}`]),
    link: linkTo(x.url, '원문 보기'),
  }
}

function ghStory(x: GhItem): StoryBody {
  const facts = [impactFact(x.impact)]
  const lang = join([x.language, x.stars && `전체 ★ ${x.stars}`])
  if (lang) facts.push({ text: lang })
  return {
    title: x.repo,
    impact: x.impact,
    facts,
    side: x.starsToday ? { text: x.starsToday, star: true } : null,
    summary: x.description,
    note: noteOf('FE에 쓸 곳', x.impactNote),
    detail: '',
    link: linkTo(x.url, 'GitHub에서 보기'),
  }
}

/** 그날 소식 전부를 AI → World → GitHub 순서로 편다 — 지표 칸의 눈금 · 표의 줄 · 챙길 것이 같은 순번(k)을 쓴다. */
export function storiesOf(feeds: Feeds): Story[] {
  const bodies: (StoryBody & { theme: Theme })[] = [
    ...(feeds.ai?.items ?? []).map((x) => ({ theme: 'ai' as const, ...aiStory(x) })),
    ...(feeds.world?.items ?? []).map((x) => ({ theme: 'world' as const, ...worldStory(x) })),
    ...(feeds.gh?.items ?? []).map((x) => ({ theme: 'gh' as const, ...ghStory(x) })),
  ]
  return bodies.map((b, k) => ({ k, ...b }))
}

/** 고른 탭에 소식이 `min`건 미만이면 다른 테마의 첫 소식(테마마다 `each`건)으로 빈자리를 채운다 */
export function otherFirsts(stories: Story[], tab: Theme, min = 4, each = 2): Story[] {
  if (stories.filter((s) => s.theme === tab).length >= min) return []
  return THEME_ORDER.filter((t) => t !== tab).flatMap((t) =>
    stories.filter((s) => s.theme === t).slice(0, each)
  )
}

/** FE 영향 — AI · GitHub 소식의 높음 · 중간 · 낮음 건수 */
export function impactMix(feeds: Feeds): Record<Impact, number> {
  const c: Record<Impact, number> = { high: 0, mid: 0, low: 0 }
  for (const x of [...(feeds.ai?.items ?? []), ...(feeds.gh?.items ?? [])])
    if (x.impact in c) c[x.impact]++
  return c
}

// ---------- 챙길 것 · FE 추천 ----------

export interface AlertItem {
  kind: 'today' | 'planned' | 'due'
  title: string
  /** 제목 앞 붉은 글자 — 오늘 · 예정 · 마감 12/17 (목) */
  chip: string
  /** 소식이면 그 순번(storiesOf 의 k) — 누르면 그 소식이 열린다. 할 일은 null */
  k: number | null
}

const ALERT_MAX = 4

/** 챙길 것 — 순서 today(World 제목에 「오늘」) → planned(AI 태그 「예정」) → due(마감 임박 할 일), 최대 4개. */
export function alertItems(
  feeds: Feeds,
  dueSoon: Pick<Todo, 'title' | 'dueDate' | 'dueTime'>[] = []
): AlertItem[] {
  // 순번은 storiesOf 와 같다 — AI 가 0부터, World 는 AI 다음부터
  const nAi = feeds.ai?.items.length ?? 0
  const today: AlertItem[] = (feeds.world?.items ?? []).flatMap((x, i) =>
    x.title.includes('오늘') ? [{ kind: 'today', title: x.title, chip: '오늘', k: nAi + i }] : []
  )
  const planned: AlertItem[] = (feeds.ai?.items ?? []).flatMap((x, i) =>
    x.tags?.includes('예정') ? [{ kind: 'planned', title: x.title, chip: '예정', k: i }] : []
  )
  const due: AlertItem[] = dueSoon.map((t) => ({
    kind: 'due',
    title: t.title,
    chip: `마감 ${dueText(t) ?? ''}`.trim(),
    k: null,
  }))
  return [...today, ...planned, ...due].slice(0, ALERT_MAX)
}

/** FE 높음 레포 — 오늘 별 증가 내림차순(null 은 뒤). */
export function fePicks(feed: Feed<'gh'> | undefined): GhItem[] {
  return (feed?.items ?? [])
    .filter((g) => g.impact === 'high')
    .sort((a, b) => (b.starsTodayNum ?? -1) - (a.starsTodayNum ?? -1))
}

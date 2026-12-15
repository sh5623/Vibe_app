import { readFileSync } from 'node:fs'
import { expect, type Page, test } from '@playwright/test'
import { mockApi } from './fixtures/mock-api'
import { makeTodo, mockTodoApi } from './fixtures/mock-todo-api'

// 화면 구조(2026-12-15 개편): 하늘 띠(.sky — 로고 · 날짜 · 오늘의 한 줄 · 챙길 것 · 소식 수 · 블록 띠)
// → 테마 판(.pan[data-panel]) 셋. 블록 한 칸과 줄 하나가 같은 번호(data-k = data-story)를 쓴다.

const dateBtn = (page: Page) => page.locator('button.dt')
const panel = (page: Page, theme: 'ai' | 'world' | 'gh') =>
  page.locator(`.pan[data-panel="${theme}"]`)
const blocks = (page: Page) => page.locator('.strip .blk')
const story = (page: Page, k: number) => page.locator(`[data-story="${k}"]`)

/** 1119 하루의 소식 수를 바꿔 끼운다 — 항목은 있는 것을 돌려 쓴다 */
async function mockCounts(page: Page, n: { ai: number; world: number; gh: number }) {
  await mockApi(page, '1119')
  const fx = JSON.parse(
    readFileSync(new URL('./fixtures/day-1119.json', import.meta.url), 'utf8')
  ) as { day: Record<string, unknown>; feeds: Record<string, { items: unknown[] }> }
  const feeds = Object.fromEntries(
    Object.entries(n).map(([t, count]) => {
      const base = fx.feeds[t]
      const items = base?.items ?? []
      return [
        t,
        { ...base, items: Array.from({ length: count }, (_, i) => items[i % items.length]) },
      ]
    })
  )
  await page.route('**/api/morning-signal?date=*', (route) =>
    route.fulfill({ json: { day: fx.day, feeds } })
  )
}

test('opens the latest date', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  await expect(dateBtn(page)).toHaveText('10월 19일 월요일')
  await expect(page.getByRole('button', { name: '다음 날짜' })).toBeDisabled()
  await expect(page).toHaveURL(/#2026-10-19$/)
})

test('honours hash and prev button updates hash', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.goto('/morning-signal#2026-10-15')
  await expect(dateBtn(page)).toHaveText('10월 15일 목요일')
  await page.getByRole('button', { name: '이전 날짜' }).click()
  await expect(dateBtn(page)).toHaveText('10월 14일 수요일')
  await expect(page).toHaveURL(/#2026-10-14$/)
})

test('falls back to latest for unknown hash', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(e.message))
  await mockApi(page, 'normal')
  await page.goto('/morning-signal#2026-10-18')
  await expect(dateBtn(page)).toHaveText('10월 19일 월요일')
  await expect(page).toHaveURL(/#2026-10-19$/)
  expect(errors).toEqual([])
})

test('rapid date clicks settle on the last date', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: '이전 날짜' }).click()
    await page.waitForTimeout(100) // 고정 대기: 연타 간격
  }
  await expect(dateBtn(page)).toHaveText('10월 14일 수요일')
})

test('calendar navigates and closes on Escape', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  const dialog = page.getByRole('dialog', { name: '날짜 선택' })
  await dateBtn(page).click()
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('2026년 10월')).toBeVisible()
  await expect(dialog.getByRole('button', { name: '10월 13일' })).toBeEnabled()
  await expect(dialog.getByRole('button', { name: '10월 20일' })).toBeDisabled()
  await dialog.getByRole('button', { name: '10월 16일' }).click()
  await expect(dateBtn(page)).toHaveText('10월 16일 금요일')
  await expect(dialog).toBeHidden()
  await expect(page).toHaveURL(/#2026-10-16$/)

  await dateBtn(page).click()
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(dateBtn(page)).toBeFocused()

  // 바깥을 눌러도 닫힌다
  await dateBtn(page).click()
  await expect(dialog).toBeVisible()
  await page.locator('.top .brand').click()
  await expect(dialog).toBeHidden()
})

test('밝은 화면 고정 — 테마 버튼이 없고 저장된 dark를 무시한다', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.addInitScript(() => localStorage.setItem('ms-theme', 'dark'))
  await page.goto('/morning-signal')
  await expect(page.locator('html')).toHaveAttribute('data-ms-theme', 'light')
  await expect(page.locator('.theme')).toHaveCount(0)

  // 앱 안에서 다른 라우트로 옮기면(문서는 그대로) 라우트가 언마운트되며 속성을 지운다
  await page.evaluate(() => {
    window.history.pushState(null, '', '/')
    window.dispatchEvent(new PopStateEvent('popstate'))
  })
  await expect(page.locator('.ms')).toHaveCount(0)
  await expect(page.locator('html')).not.toHaveAttribute('data-ms-theme')
})

test('empty state', async ({ page }) => {
  await mockApi(page, 'empty')
  await page.goto('/morning-signal')
  await expect(page.getByRole('heading', { name: '아직 저장된 뉴스가 없어요' })).toBeVisible()
  await expect(page.getByText('매일 아침 7시 전에 첫 브리핑이 들어와요.')).toBeVisible()
  await expect(page.locator('.mosaic')).toHaveCount(0)
})

test('error state after retries', async ({ page }) => {
  await mockApi(page, 'error')
  await page.goto('/morning-signal')
  await expect(page.locator('.wait')).toBeVisible()
  await expect(page.getByRole('heading', { name: '데이터를 불러오지 못했어요' })).toBeVisible({
    timeout: 15_000,
  })
  await expect(page.getByText('연결을 확인하고 새로고침해 주세요.')).toBeVisible()
})

test('shows the lattice loader while news loads', async ({ page }) => {
  await mockApi(page, 'normal', { delayMs: 1500 })
  await page.goto('/morning-signal')
  // role=status 는 내용으로 이름이 붙지 않는다 — 로딩 영역 안의 상태 요소와 문구로 확인한다
  const loader = page.locator('.wait [role="status"]')
  await expect(loader).toBeVisible()
  await expect(loader).toContainText('신호 수신 중')
  await expect(loader.locator('.lattice-loader__cell').first()).toBeVisible()
  // 격자·글이 화면 가로 가운데(휴대폰에서 왼쪽으로 치우쳤던 것 — 2026-12-16)
  for (const part of ['.lattice-loader__grid', '.lattice-loader__label']) {
    const b = await loader.locator(part).boundingBox()
    const vw = await page.evaluate(() => window.innerWidth)
    expect(Math.abs((b?.x ?? 0) + (b?.width ?? 0) / 2 - vw / 2)).toBeLessThan(2)
  }
  await expect(loader).toBeHidden({ timeout: 5000 })
  await expect(page.locator('.mosaic.news')).toBeVisible()
})

test('background refetch failure keeps the dashboard instead of the error card', async ({
  page,
}) => {
  // staleTime(60s)을 넘기려면 시계를 앞으로 돌려야 한다 — install 뒤에도 시간은 그대로 흐른다
  await page.clock.install()
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  await expect(page.locator('.mosaic.news')).toBeVisible()
  await expect(page.locator('.tot b')).toHaveText('24')

  // 이제부터 API가 500을 돌려준다. 목록·상세 둘 다 재시도(3번)까지 모두 실패해야 isError가 된다.
  let failures = 0
  page.on('response', (r) => {
    if (r.url().includes('/api/morning-signal') && r.status() === 500) failures += 1
  })
  await page.unrouteAll({ behavior: 'wait' })
  await mockApi(page, 'error')
  await page.clock.fastForward('02:00')
  await page.evaluate(() => window.dispatchEvent(new Event('visibilitychange', { bubbles: true })))

  // 목록 1+3회 · 상세 1+3회
  await expect.poll(() => failures, { timeout: 20_000 }).toBeGreaterThanOrEqual(8)
  // 마지막 실패가 상태(isError)로 반영되어 다시 그려질 틈을 준다
  await page.waitForTimeout(500) // 고정 대기: 부재 확인 — 오류 문구가 뒤늦게 뜨지 않는다
  await expect(page.getByText('데이터를 불러오지 못했어요')).toHaveCount(0)
  await expect(page.locator('.mosaic.news')).toBeVisible()
  await expect(page.locator('.tot b')).toHaveText('24')
  await expect(dateBtn(page)).toHaveText('10월 19일 월요일')
})

// ── 하늘 띠 ─────────────────────────────────────────────────────────────

test('오늘의 한 줄: 강조 구절이 날짜를 따라 바뀌고, 없는 날은 안내 문구', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(e.message))
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  await expect(page.locator('h1 mark')).toContainText('막는 기업이 늘고')
  await page.getByRole('button', { name: '이전 날짜' }).click()
  await expect(page.locator('h1 mark')).toContainText('코스피는 7.57% 급락')

  // 헤드라인·피드가 없는 날(10-15)
  await page.goto('/morning-signal#2026-10-15')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('오늘의 한 줄이 아직 없어요')
  await expect(page.locator('.tot b')).toHaveText('0')
  await expect(blocks(page)).toHaveCount(0)
  await expect(page.locator('.pan .bad')).toHaveText(['수집 실패', '수집 실패', '수집 실패'])
  expect(errors).toEqual([])
})

test('highlight가 제목에 없으면 강조 없이 그린다', async ({ page }) => {
  await mockApi(page, '1119', { day: { highlight: '없는 구절' } })
  await page.goto('/morning-signal')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'APEC 정상들은 선전에, 코스피는 다시 5,000선 위로'
  )
  await expect(page.locator('h1 mark')).toHaveCount(0)
})

test('챙길 것은 수능(오늘)과 Anthropic 상장(예정), 없는 날은 한 줄', async ({ page }) => {
  await mockApi(page, '1119')
  await page.goto('/morning-signal')
  const rows = page.locator('.stk > li')
  await expect(rows).toHaveCount(2)
  await expect(rows.first()).toContainText('수능')
  await expect(rows.locator('b')).toHaveText(['오늘', '예정'])
  await page.unrouteAll({ behavior: 'wait' })
  await mockApi(page, 'noai')
  await page.reload()
  await expect(page.getByText('오늘은 챙길 것 없음', { exact: true })).toBeVisible()
})

// ── 블록 띠 — 한 칸이 소식 한 건 ─────────────────────────────────────────

test.describe('블록 띠 (11/19 · AI 3 · World 5 · GitHub 15)', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page, '1119')
  })

  test('칸 수 = 소식 수, 순서는 AI → World → GitHub', async ({ page }) => {
    await page.goto('/morning-signal')
    await expect(page.locator('.tot')).toHaveText('23오늘 소식')
    await expect(blocks(page)).toHaveCount(23)
    await expect(blocks(page).nth(0)).toHaveAccessibleName(/^AI · Google, Gemini 4 Neon/)
    await expect(blocks(page).nth(3)).toHaveAccessibleName(/^World · /)
    await expect(blocks(page).nth(22)).toHaveAccessibleName(/^GitHub · /)
  })

  test('누르면 그 소식만 펼쳐지고 화면 안으로 온다', async ({ page }) => {
    await page.goto('/morning-signal')
    await story(page, 0).locator('summary').click()
    await expect(story(page, 0).locator('details')).toHaveAttribute('open', '')
    await blocks(page).nth(20).click()
    await expect(story(page, 20).locator('details')).toHaveAttribute('open', '')
    await expect(page.locator('.lines details[open]')).toHaveCount(1)
    await expect(story(page, 20)).toBeInViewport()
  })

  test('데스크톱: 올리면 제목 말풍선, 벗어나면 사라진다', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/morning-signal')
    await blocks(page).nth(1).hover()
    await expect(page.locator('.tip')).toContainText('AI · Microsoft, Ignite에서')
    // 오른쪽 끝 칸의 말풍선도 화면 안에 있다
    await blocks(page).nth(22).hover()
    const tip = await page.locator('.tip').boundingBox()
    expect((tip?.x ?? 0) + (tip?.width ?? 9999)).toBeLessThanOrEqual(1440)
    await page.mouse.move(5, 880)
    await expect(page.locator('.tip')).toHaveCount(0)
  })

  test('키보드: 탭으로 한 번 들어와 화살표로 옮기고 Enter 로 연다', async ({ page }) => {
    await page.goto('/morning-signal')
    await expect(page.locator('.strip .blk[tabindex="0"]')).toHaveCount(1)
    await blocks(page).first().focus()
    await page.keyboard.press('ArrowRight')
    await expect(blocks(page).nth(1)).toBeFocused()
    await page.keyboard.press('End')
    await expect(blocks(page).nth(22)).toBeFocused()
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    await expect(story(page, 1).locator('details')).toHaveAttribute('open', '')
    await expect(story(page, 1).locator('summary')).toBeFocused()
  })

  test('휴대폰: 훑으면 제목이 바뀌고 떼면 그 소식이 열린다', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/morning-signal')
    const at = async (i: number) => {
      const b = await blocks(page).nth(i).boundingBox()
      return [(b?.x ?? 0) + (b?.width ?? 0) / 2, (b?.y ?? 0) + (b?.height ?? 0) - 6] as const
    }
    await page.mouse.move(...(await at(1)))
    await page.mouse.down()
    await expect(page.locator('.read')).toContainText('Microsoft, Ignite에서')
    await expect(page.locator('.jump')).toBeHidden()
    await page.mouse.move(...(await at(0)), { steps: 4 })
    await expect(page.locator('.read')).toContainText('Google, Gemini 4 Neon')
    await page.mouse.up()
    await expect(page.locator('.read')).toHaveCount(0)
    await expect(page.locator('.lines details[open]')).toHaveCount(1)
    await expect(story(page, 0).locator('details')).toHaveAttribute('open', '')
  })
})

test('소식이 100건이어도 블록 띠가 화면 안에 머문다 (375px)', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await mockCounts(page, { ai: 100, world: 5, gh: 15 })
  await page.goto('/morning-signal')
  await expect(blocks(page)).toHaveCount(120)
  // 컨테이너가 아니라 마지막 칸의 오른쪽 끝을 잰다(칸이 넘쳐도 컨테이너 상자는 안에 있다)
  const last = await blocks(page).last().boundingBox()
  expect((last?.x ?? 0) + (last?.width ?? 999)).toBeLessThanOrEqual(375 - 16 + 0.5)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

// ── 테마 판 ─────────────────────────────────────────────────────────────

test('판 셋의 건수와 줄 정보 — FE 영향 · 분야 · 언어와 오늘 별', async ({ page }) => {
  await mockApi(page, '1119')
  await page.goto('/morning-signal')
  await expect(page.locator('.pan h2')).toHaveText(['AI', 'World', 'GitHub'])
  await expect(page.locator('.pan-h small')).toHaveText(['3건', '5건', '15건'])
  await expect(panel(page, 'ai').locator('.lines .m').first()).toHaveText('FE 중간')
  await expect(panel(page, 'world').locator('.lines .m').first()).toHaveText('시사·국제')
  await expect(panel(page, 'gh').locator('.lines .m').first()).toContainText('오늘 +')
  await expect(panel(page, 'gh').locator('.lines .hot')).toHaveText([
    'FE 높음',
    'FE 높음',
    'FE 높음',
  ])
  await expect(page.locator('.picks b')).toHaveText([
    'dream-num/univer',
    'ag-ui-protocol/ag-ui',
    'sveltejs/svelte',
  ])
})

test('줄을 펼치면 요약과 원문 링크, 날짜를 옮기면 접힌다', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  const first = panel(page, 'gh').locator('.lines > li').first()
  await first.locator('summary').click()
  await expect(first.locator('details')).toHaveAttribute('open', '')
  await expect(first.locator('.more a')).toHaveAttribute('target', '_blank')
  await page.getByRole('button', { name: '이전 날짜' }).click()
  await expect(page.locator('h1 mark')).toContainText('코스피는 7.57% 급락')
  await expect(page.locator('.lines details[open]')).toHaveCount(0)
})

test('수집 실패와 0건을 가른다', async ({ page }) => {
  await mockApi(page, 'missing')
  await page.goto('/morning-signal')
  await expect(panel(page, 'gh').locator('.pan-h .bad')).toHaveText('수집 실패')
  await expect(panel(page, 'gh').locator('.empty')).toContainText(
    'GitHub 트렌딩을 가져오지 못했어요'
  )
  await expect(panel(page, 'world').locator('.pan-h small')).toHaveText('0건')
  await expect(panel(page, 'world').locator('.empty')).toHaveText(
    '검증된 시사·경제·상식 뉴스가 없는 날이에요.'
  )
  await page.setViewportSize({ width: 375, height: 812 })
  await expect(page.locator('.jump button')).toHaveText([/^AI \d+$/, 'World 0', 'GitHub 실패'])
})

test('GitHub 집계 전이면 FE 추천 없이 빈 안내', async ({ page }) => {
  await mockApi(page, '1119-nogh')
  await page.goto('/morning-signal')
  await expect(page.locator('.picks')).toHaveCount(0)
  await expect(panel(page, 'gh').locator('.pan-h .bad')).toHaveText('수집 실패')
  await expect(blocks(page)).toHaveCount(8)
})

// ── 배치 — 휴대폰 한 칸 · 데스크톱 두 칸 ─────────────────────────────────

const boxes = (page: Page) =>
  page.locator('.pan').evaluateAll((els) =>
    Object.fromEntries(
      els.map((el) => {
        const r = el.getBoundingClientRect()
        const { left, top, bottom, width } = r
        return [(el as HTMLElement).dataset.panel ?? '', { left, top, bottom, width }]
      })
    )
  )

test('휴대폰·태블릿은 AI → World → GitHub 한 칸', async ({ page }) => {
  await mockApi(page, '1119')
  for (const width of [375, 768]) {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/morning-signal')
    await expect(page.locator('.pan')).toHaveCount(3)
    const b = await boxes(page)
    expect(b.ai?.bottom).toBeLessThan(b.world?.top ?? 0)
    expect(b.world?.bottom).toBeLessThan(b.gh?.top ?? 0)
    expect(b.ai?.width).toBe(b.gh?.width)
  }
})

test('데스크톱은 두 칸 — 왼쪽 AI · World, 오른쪽 GitHub', async ({ page }) => {
  await mockApi(page, '1119')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/morning-signal')
  await expect(page.locator('.pan')).toHaveCount(3)
  const b = await boxes(page)
  expect(b.ai?.left).toBe(b.world?.left)
  expect(b.gh?.left).toBeGreaterThan((b.ai?.left ?? 0) + (b.ai?.width ?? 0))
  expect(b.gh?.top).toBe(b.ai?.top)
})

test('AI 와 World 가 다 많은 날은 둘을 나란히, GitHub 는 아래 한 줄 전체', async ({ page }) => {
  await mockCounts(page, { ai: 6, world: 9, gh: 12 })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/morning-signal')
  await expect(page.locator('.mosaic[data-wide]')).toHaveCount(1)
  const b = await boxes(page)
  expect(b.world?.top).toBe(b.ai?.top)
  expect(b.world?.bottom).toBe(b.ai?.bottom)
  expect(b.gh?.top).toBeGreaterThan(b.ai?.bottom ?? 9999)
  expect(b.gh?.left).toBe(b.ai?.left)
  // 좁히면 한 칸으로 돌아간다
  await page.setViewportSize({ width: 768, height: 900 })
  await expect(page.locator('.mosaic[data-wide]')).toHaveCount(0)
})

test('두 칸 비율은 「모션 줄이기」에서도 같다', async ({ page }) => {
  // 전환 시간(0.01ms) 규칙이 격자에 걸리면 바뀌기 전 너비를 재 늘 첫 비율로 굳었다(2026-12-15)
  await mockApi(page, '1119')
  await page.setViewportSize({ width: 1440, height: 900 })
  const cols = () => page.locator('.mosaic').evaluate((el) => el.style.getPropertyValue('--cols'))
  await page.goto('/morning-signal')
  await expect(page.locator('.pan')).toHaveCount(3)
  const normal = await cols()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await expect(page.locator('.pan')).toHaveCount(3)
  expect(await cols()).toBe(normal)
})

test('글꼴이 늦게 와도 두 칸 비율을 다시 잰다 — 읽는 중이면 그대로 둔다', async ({ page }) => {
  await mockApi(page, '1119')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/morning-signal')
  await expect(page.locator('.pan')).toHaveCount(3)
  const board = page.locator('.mosaic')
  const cols = () => board.evaluate((el) => el.style.getPropertyValue('--cols'))
  const fontsDone = () =>
    board.evaluate((el) => {
      el.style.setProperty('--cols', '9.00fr 1.25fr')
      document.fonts.dispatchEvent(new Event('loadingdone'))
    })
  const fitted = await cols()
  await fontsDone()
  expect(await cols()).toBe(fitted)
  await story(page, 1).locator('summary').click()
  await fontsDone()
  expect(await cols()).toBe('9.00fr 1.25fr')
})

test('휴대폰: 챙길 것은 잘리지 않고 두 줄까지 접힌다', async ({ page }) => {
  await mockApi(page, '1119')
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/morning-signal')
  await expect(page.locator('.stk > li')).toHaveCount(2)
  const cut = await page
    .locator('.stk > li span')
    .evaluateAll((els) => els.filter((e) => e.scrollHeight > e.clientHeight + 1).length)
  expect(cut).toBe(0)
})

test('어느 폭에서도 가로 스크롤이 없다', async ({ page }) => {
  await mockApi(page, '1119')
  await page.goto('/morning-signal')
  await expect(page.locator('.pan')).toHaveCount(3)
  for (const width of [360, 375, 390, 768, 980, 981, 1440]) {
    await page.setViewportSize({ width, height: 812 })
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width)
  }
})

test('휴대폰: 테마 바로가기는 그 판을 화면 위로 올린다', async ({ page }) => {
  await mockApi(page, '1119')
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/morning-signal')
  await page.getByRole('button', { name: 'GitHub 15' }).click()
  await expect.poll(async () => Math.round((await boxes(page)).gh?.top ?? 999)).toBeLessThan(40)
})

test('휴대폰: 손으로 누르는 것은 44px 이상', async ({ page }) => {
  await mockApi(page, '1119')
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/morning-signal')
  await expect(page.locator('.pan')).toHaveCount(3)
  await dateBtn(page).click()
  const small = await page
    .locator(
      '.step button, button.dt, .jump button, .lines summary, .picks a, .tabbar a, .days button'
    )
    .evaluateAll((els) =>
      els
        .map((el) => ({
          n: el.textContent?.trim().slice(0, 20),
          h: el.getBoundingClientRect().height,
        }))
        .filter((x) => x.h < 43.5)
    )
  expect(small).toEqual([])
})

test('home links to morning signal', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.goto('/')
  const card = page.locator('div', { hasText: /^Morning Signal\s*뉴스 대시보드/ }).last()
  await card.getByRole('button', { name: '보러가기' }).click()
  await expect(page).toHaveURL(/\/morning-signal(#.*)?$/)
})

// ── 보기 전환 · 하단 탭 바 ───────────────────────────────────────────────

test('보기 전환 자리는 NEWS와 TO-DO에서 같다', async ({ page }) => {
  await mockApi(page, 'normal')
  for (const width of [1440, 1024]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/morning-signal')
    await expect(page.locator('.views')).toBeVisible()
    const a = await page.locator('.views').boundingBox()
    const todo = page.locator('.views').getByRole('link', { name: 'TO-DO' })
    await todo.click()
    // 메뉴는 화면마다 새로 붙는다 — 새 화면의 현재 표시가 켜진 뒤에 잰다
    await expect(todo).toHaveAttribute('aria-current', 'page')
    const b = await page.locator('.views').boundingBox()
    expect(Math.abs((a?.x ?? 0) - (b?.x ?? -1))).toBeLessThan(1)
    expect(Math.abs((a?.y ?? 0) - (b?.y ?? -1))).toBeLessThan(1)
  }
})

test('1440px: 하늘은 화면 폭 전체, 로고·날짜 버튼·판의 가장자리가 같다', async ({ page }) => {
  await mockApi(page, '1119')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/morning-signal')
  await expect(page.locator('.pan')).toHaveCount(3)
  const sky = await page.locator('.sky').boundingBox()
  expect(Math.round(sky?.width ?? 0)).toBe(1440)
  const b = await boxes(page)
  const brand = await page.locator('.brand').boundingBox()
  const step = await page.locator('.step').boundingBox()
  expect(Math.round(brand?.x ?? -1)).toBe(Math.round(b.ai?.left ?? 0))
  expect(Math.round((step?.x ?? 0) + (step?.width ?? 0))).toBe(
    Math.round((b.gh?.left ?? 0) + (b.gh?.width ?? 0))
  )
})

test('데스크톱: 로고·이름·보기 전환에 현재 화면 표시', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  await expect(page.locator('.brand')).toHaveText('Morning Signal')
  const nav = page.getByRole('navigation', { name: '보기 전환' })
  await expect(nav.getByRole('link', { name: 'NEWS' })).toHaveAttribute('aria-current', 'page')
  await nav.getByRole('link', { name: 'TO-DO' }).click()
  await expect(nav.getByRole('link', { name: 'TO-DO' })).toHaveAttribute('aria-current', 'page')
})

test('휴대폰: 하단 탭 바는 늘 화면 아래, 보고 있는 탭을 누르면 맨 위로', async ({ page }) => {
  await mockApi(page, 'normal')
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/morning-signal')
  await expect(page.locator('.tabbar')).toBeVisible()
  await expect(page.locator('.pan')).toHaveCount(3)
  await page.mouse.wheel(0, 900)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100)
  const box = await page.locator('.tabbar').boundingBox()
  expect(Math.round((box?.y ?? 0) + (box?.height ?? 0))).toBe(812)
  await page.locator('.tabbar').getByRole('link', { name: 'NEWS' }).click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await expect(page).toHaveURL(/#2026-10-19$/)
})

// ── 리뷰 지적: 보기 전환이 탭 바·본문 틀을 다시 마운트하지 않는다(레이아웃 라우트) ─────────────

test('the shell stays mounted when switching views', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __vt: number }
    w.__vt = 0
    const orig = document.startViewTransition?.bind(document)
    if (orig)
      document.startViewTransition = ((cb: () => void) => {
        w.__vt += 1
        return orig(cb)
      }) as typeof document.startViewTransition
  })
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  await expect(page.locator('.ms .ms-view')).toHaveCount(1)
  await page.evaluate(() => {
    ;(document.querySelector('.ms .ms-view') as HTMLElement & { __keep?: number }).__keep = 1
  })
  await page.locator('.views').getByRole('link', { name: 'TO-DO' }).click()
  await expect(page).toHaveURL(/\/morning-signal\/todo$/)
  expect(
    await page.evaluate(
      () => (document.querySelector('.ms .ms-view') as HTMLElement & { __keep?: number })?.__keep
    )
  ).toBe(1)
  expect(await page.evaluate(() => (window as unknown as { __vt: number }).__vt)).toBeGreaterThan(0)
})

test('reduced motion switches views without a view transition', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const w = window as unknown as { __vt: number }
    w.__vt = 0
    const orig = document.startViewTransition?.bind(document)
    if (orig)
      document.startViewTransition = ((cb: () => void) => {
        w.__vt += 1
        return orig(cb)
      }) as typeof document.startViewTransition
  })
  await mockApi(page, 'normal')
  await page.goto('/morning-signal')
  await page.locator('.views').getByRole('link', { name: 'TO-DO' }).click()
  await expect(page).toHaveURL(/\/morning-signal\/todo$/)
  expect(await page.evaluate(() => (window as unknown as { __vt: number }).__vt)).toBe(0)
})

// ── 레포를 TO-DO에 담기(Task 6) ─────────────────────────────────────────
test.describe('FE에 쓸 레포 → TO-DO', () => {
  const add = (page: Page) => page.locator('.picks .keep').first()
  const UNIVER = 'https://github.com/dream-num/univer'

  test.beforeEach(async ({ page }) => {
    await mockApi(page, '1119')
  })

  test('잠긴 상태에서 담기 → PIN → 담김', async ({ page }) => {
    const state = await mockTodoApi(page)
    await page.goto('/morning-signal')
    await expect(add(page)).toHaveAttribute('aria-pressed', 'false')
    await add(page).click()
    await expect(page.locator('#pinDlg')).toBeVisible()
    await expect(page.locator('#pinDlg')).toContainText('PIN을 입력하세요')
    await page.keyboard.type('1234')
    await expect(page.locator('#pinDlg')).toBeHidden()
    await expect(add(page)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('status')).toContainText('TO-DO에 담았어요')
    expect(state.todos[0]).toMatchObject({
      title: 'dream-num/univer',
      link: UNIVER,
      status: 'todo',
    })
    expect(state.creates).toBe(1)
  })

  test('풀려 있으면 PIN 없이 바로 담고, 다시 눌러도 더 담지 않는다', async ({ page }) => {
    const state = await mockTodoApi(page, { unlocked: true })
    await page.goto('/morning-signal')
    await add(page).click()
    await expect(add(page)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#pinDlg')).toHaveCount(0)
    await add(page).click()
    expect(state.creates).toBe(1)
  })

  test('PIN이 틀리면 창 안에 오류', async ({ page }) => {
    await mockTodoApi(page)
    await page.goto('/morning-signal')
    await add(page).click()
    await page.keyboard.type('0000')
    await expect(page.locator('#pinDlg [role="alert"]')).toContainText('PIN이 맞지 않아요')
    await expect(page.locator('#pinDlg')).toBeVisible()
  })

  test('잠금 상태(429)면 창 안에 남은 시간', async ({ page }) => {
    await mockTodoApi(page, { locked: true })
    await page.goto('/morning-signal')
    await add(page).click()
    await expect(page.locator('#pinDlg')).toContainText('남음')
    await expect(page.locator('#pinDlg input')).toBeDisabled()
  })

  test('PIN 창을 닫으면 담기가 취소된다', async ({ page }) => {
    await page.clock.install()
    const state = await mockTodoApi(page)
    await page.goto('/morning-signal')
    await add(page).click()
    await expect(page.locator('#pinDlg')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#pinDlg')).toHaveCount(0)
    // 다른 곳에서 풀린 것처럼 — 세션을 다시 읽게 한다
    state.unlocked = true
    const found = page.waitForResponse((r) => r.url().includes('op=find'))
    // 세션은 60초 동안 신선하다 — 시계를 넘기고 숨김 → 보임으로 다시 읽게 한다
    await page.clock.fastForward(61_000)
    await page.evaluate(() => {
      for (const v of ['hidden', 'visible']) {
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v })
        document.dispatchEvent(new Event('visibilitychange', { bubbles: true }))
      }
    })
    await found
    expect(state.creates).toBe(0)
    await expect(add(page)).toHaveAttribute('aria-pressed', 'false')
  })

  test('이미 담은 레포(완료 포함)는 처음부터 ✓', async ({ page }) => {
    const state = await mockTodoApi(page, {
      unlocked: true,
      seed: [makeTodo({ title: 'dream-num/univer', link: UNIVER, status: 'done' })],
    })
    await page.goto('/morning-signal')
    await expect(add(page)).toHaveAttribute('aria-pressed', 'true')
    await expect(add(page)).toHaveText('✓ 담음')
    await add(page).click()
    expect(state.creates).toBe(0)
    await expect(page.locator('.picks .keep').nth(1)).toHaveAttribute('aria-pressed', 'false')
  })

  test('잠긴 채 이미 담은 레포(완료 포함)를 누르고 PIN을 풀면 중복 생성 없이 ✓', async ({
    page,
  }) => {
    const state = await mockTodoApi(page, {
      seed: [makeTodo({ title: 'dream-num/univer', link: UNIVER, status: 'done' })],
    })
    await page.goto('/morning-signal')
    await expect(add(page)).toHaveAttribute('aria-pressed', 'false')
    await add(page).click()
    await page.keyboard.type('1234')
    await expect(page.locator('#pinDlg')).toBeHidden()
    await expect(add(page)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('status')).toContainText('이미 TO-DO에 있어요')
    expect(state.creates).toBe(0)
  })

  test('저장 실패면 토스트', async ({ page }) => {
    const state = await mockTodoApi(page, { unlocked: true })
    state.failNext = { op: 'create', status: 503, error: 'DB_DOWN' }
    await page.goto('/morning-signal')
    await add(page).click()
    await expect(page.getByRole('status')).toContainText('저장하지 못했어요. 다시 시도해 주세요.')
    await expect(add(page)).toHaveAttribute('aria-pressed', 'false')
  })

  test('풀려 있으면 마감 임박 할 일이 챙길 것에 붙는다', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-11-19T03:00:00Z'))
    await mockTodoApi(page, {
      unlocked: true,
      seed: [
        makeTodo({ title: '분기 보고서 제출', dueDate: '2026-11-20' }),
        makeTodo({ title: '먼 일', dueDate: '2026-11-30' }),
      ],
    })
    await page.goto('/morning-signal')
    const rows = page.locator('.stk > li')
    await expect(rows.filter({ hasText: '분기 보고서 제출' })).toHaveText(
      '마감 11/20 (금)분기 보고서 제출'
    )
    await expect(rows.filter({ hasText: '먼 일' })).toHaveCount(0)
  })

  test('잠겨 있으면 PIN을 묻지 않고 마감 항목도 없다', async ({ page }) => {
    await mockTodoApi(page, {
      seed: [makeTodo({ title: '분기 보고서 제출', dueDate: '2026-11-19' })],
    })
    await page.goto('/morning-signal')
    await expect(page.locator('.stk > li').first()).toBeVisible()
    await expect(page.locator('.stk')).not.toContainText('분기 보고서 제출')
    await expect(page.locator('#pinDlg')).toHaveCount(0)
  })
})

// ── 최종 검토 수정 ──────────────────────────────────────────────────────
test.describe('PIN 창 위치·닫힘', () => {
  for (const width of [375, 1440]) {
    test(`${width}px 에서 창이 화면 가운데에 온다`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await mockApi(page, '1119')
      await mockTodoApi(page)
      await page.goto('/morning-signal')
      await page.locator('.picks .keep').first().click()
      const box = await page.locator('#pinDlg').boundingBox()
      expect(box).not.toBeNull()
      const cx = (box?.x ?? 0) + (box?.width ?? 0) / 2
      const cy = (box?.y ?? 0) + (box?.height ?? 0) / 2
      expect(Math.abs(cx - width / 2)).toBeLessThanOrEqual(2)
      expect(Math.abs(cy - 450)).toBeLessThanOrEqual(2)
      // 카드 안이 아니라 .ms 루트 아래에 있다
      await expect(page.locator('.ms > #pinDlg')).toHaveCount(1)
    })
  }

  test('안쪽 여백을 눌러도 닫히지 않고, 바깥(어두운 영역)을 누르면 닫힌다', async ({ page }) => {
    await mockApi(page, '1119')
    await mockTodoApi(page)
    await page.goto('/morning-signal')
    await page.locator('.picks .keep').first().click()
    const dlg = page.locator('#pinDlg')
    const box = await dlg.boundingBox()
    await page.mouse.click((box?.x ?? 0) + 6, (box?.y ?? 0) + 6)
    await expect(dlg).toBeVisible()
    await page.mouse.click(5, 5)
    await expect(dlg).toHaveCount(0)
  })
})

test('하단 TO-DO 배지가 NEWS 에서도 남은 일 수이고, 잠기면 사라진다', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await mockApi(page, '1119')
  const state = await mockTodoApi(page, {
    unlocked: true,
    seed: [makeTodo({ id: 'a' }), makeTodo({ id: 'b' }), makeTodo({ id: 'c', status: 'done' })],
  })
  await page.goto('/morning-signal')
  await expect(page.locator('.tabbar .bdg')).toHaveText('2')
  await page.locator('.tabbar').getByRole('link', { name: 'TO-DO' }).click()
  await expect(page.getByRole('heading', { name: '남은 일', exact: true })).toBeVisible()
  // 세션 만료를 흉내: 모의 API 세션을 잠금으로 돌리고 새로 읽는다
  state.unlocked = false
  await page.reload()
  await expect(page.getByText('본인 확인')).toBeVisible()
  await page.locator('.tabbar').getByRole('link', { name: 'NEWS' }).click()
  await expect(page.locator('.tabbar .bdg')).toHaveCount(0)
})

test.describe('back to top', () => {
  for (const [name, size, reduce] of [
    ['phone', { width: 375, height: 812 }, false],
    ['desktop · reduced motion', { width: 1280, height: 720 }, true],
  ] as const) {
    test(name, async ({ page }) => {
      await page.setViewportSize(size)
      if (reduce) await page.emulateMedia({ reducedMotion: 'reduce' })
      await mockCounts(page, { ai: 12, world: 12, gh: 12 })
      await page.goto('/morning-signal')
      await expect(page.locator('.mosaic.news')).toBeVisible()
      const btn = page.getByRole('button', { name: '맨 위로' })
      // 첫 화면에서는 숨어 있다(탭 순서에서도 빠진다)
      await expect(btn).toBeHidden()
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
      await expect(btn).toBeVisible()
      // 휴대폰은 하단 탭 바 위에 떠서 겹치지 않는다
      if (size.width <= 760) {
        await expect.poll(() => btn.evaluate((e) => getComputedStyle(e).transform)).toBe('none')
        const b = await btn.boundingBox()
        const bar = await page.locator('.tabbar').boundingBox()
        expect((b?.y ?? 0) + (b?.height ?? 0)).toBeLessThanOrEqual(bar?.y ?? 0)
      }
      // 끝까지 내린 상태에서 마지막 판(소식 줄)을 가리지 않는다 — 판 아래 여백이 버튼 자리만큼 비어 있다
      await expect.poll(() => btn.evaluate((e) => getComputedStyle(e).transform)).toBe('none')
      const top = (await btn.boundingBox())?.y ?? 0
      const panBottom = await page
        .locator('.mosaic .pan')
        .evaluateAll((els) => Math.max(...els.map((e) => e.getBoundingClientRect().bottom)))
      expect(panBottom).toBeLessThanOrEqual(top)
      await btn.click()
      if (reduce) {
        // 동작 줄이기면 부드러운 스크롤 없이 바로 맨 위
        expect(await page.evaluate(() => window.scrollY)).toBe(0)
      }
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
      await expect(btn).toBeHidden()
    })
  }
})

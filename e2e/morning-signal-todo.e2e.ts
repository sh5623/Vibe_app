import { expect, type Page, test } from '@playwright/test'
import { mockApi } from './fixtures/mock-api'
import { makeTodo, mockTodoApi } from './fixtures/mock-todo-api'

// 휴대폰 폭에서 본다. 날짜는 2026-10-23(금) KST 정오로 고정한다(「오늘·어제」·마감 계산).
test.use({ viewport: { width: 375, height: 812 } })

const NOW = '2026-10-23T03:00:00Z'

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(NOW))
  await mockApi(page, 'normal')
})

/** 목업 TO-DO API — 시계를 페이지와 같은 시각에서 흐르게 한다(완료 시각 · 최근 7일 · 만든 날짜) */
const api = (page: Page, opts: Parameters<typeof mockTodoApi>[1] = {}) =>
  mockTodoApi(page, { now: NOW, ...opts })

async function noHorizontalScroll(page: Page) {
  const w = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(w).toBeLessThanOrEqual(375)
}

test('tab bar switches routes and the top views nav is hidden', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal')
  await expect(page.locator('.views')).toBeHidden()
  const bar = page.locator('.tabbar')
  await expect(bar.getByRole('link', { name: 'NEWS' })).toHaveAttribute('aria-current', 'page')
  const tab = await bar.getByRole('link', { name: 'NEWS' }).boundingBox()
  expect(tab?.height ?? 0).toBeGreaterThanOrEqual(44)
  await bar.getByRole('link', { name: 'TO-DO' }).click()
  await expect(page).toHaveURL(/\/morning-signal\/todo$/)
  await expect(page.getByText('본인 확인')).toBeVisible()
  await expect(bar.getByRole('link', { name: 'TO-DO' })).toHaveAttribute('aria-current', 'page')
})

test('PIN 화면은 머리줄(로고 · 보기 전환)만 두고 요약 판 · 날짜 · 잠그기 버튼이 없다', async ({
  page,
}) => {
  await api(page)
  await page.goto('/morning-signal/todo')
  await expect(page.getByText('본인 확인')).toBeVisible()
  await expect(page.locator('.td-stage .pin')).toHaveCount(1)
  await expect(page.locator('.sum')).toHaveCount(0)
  await expect(page.locator('.aurora')).toHaveCount(0)
  // 시안(chosen/pin.html)처럼 판 제목이 이 화면의 h1 — 로고는 제목이 아니다
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('본인 확인')
  await expect(page.locator('.top .brand')).toHaveText('Morning Signal')
  await expect(page.locator('html')).toHaveAttribute('data-ms-theme', 'light')
  await expect(page.locator('.datenav')).toHaveCount(0)
  await expect(page.getByRole('button', { name: '다시 잠그기' })).toHaveCount(0)
})

test('PIN 판 — 흰 카드 · 하늘 계기판 글꼴 · 데스크톱 가운데 360 · 휴대폰 양옆 여백 16', async ({
  page,
}) => {
  // 2026-12-17 개편: 동작은 그대로 두고 색 · 글꼴만 새 방향으로(BRIEF)
  await api(page)
  for (const [width, want] of [
    [390, { x: 16, w: 358 }],
    [1440, { x: 540, w: 360 }],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/morning-signal/todo')
    await expect(page.getByText('본인 확인')).toBeVisible()
    const b = await page.locator('.pin').boundingBox()
    expect({ x: b?.x, w: b?.width }).toEqual(want)
    // 머리줄 아래에 온다
    const top = await page.locator('.top').boundingBox()
    expect(b?.y ?? 0).toBeGreaterThan((top?.y ?? 0) + (top?.height ?? 0))
  }
  const pin = page.locator('.pin')
  await expect(pin).toHaveCSS('background-color', 'oklch(1 0 0)')
  expect(await pin.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/Pretendard/)
  // 칸 넷 — 손가락 칸 44px 이상
  const slots = await pin
    .locator('.slot')
    .evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))
  expect(slots).toHaveLength(4)
  for (const h of slots) expect(h).toBeGreaterThanOrEqual(44)
})

test('좁은 휴대폰부터 데스크톱까지 가로 스크롤이 없다', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  await expect(page.locator('.todo-board .pan')).toHaveCount(3)
  for (const width of [360, 375, 390, 768, 980, 981, 1440]) {
    await page.setViewportSize({ width, height: 812 })
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width)
  }
})

test('content is not hidden behind the tab bar', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal')
  await expect(page.locator('.lines > li').first()).toBeVisible()
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  // 스크롤이 끝날 때까지 상태로 기다린다 — 마지막 칸 아래 끝이 탭 바 위에 와야 한다
  await expect
    .poll(async () => {
      const last = await page.locator('.main.news > .rail').boundingBox()
      const bar = await page.locator('.tabbar').boundingBox()
      return (last?.y ?? 0) + (last?.height ?? 0) - ((bar?.y ?? 0) + 1)
    })
    .toBeLessThanOrEqual(0)
})

test('열린 TO-DO 에 다시 잠그기 버튼이 없고, 세션이 잠기면 PIN 화면', async ({ page }) => {
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    const state = await api(page, { unlocked: true })
    await page.goto('/morning-signal/todo')
    await expect(page.getByRole('heading', { name: '남은 일', exact: true })).toBeVisible()
    await expect(page.getByRole('button', { name: '다시 잠그기' })).toHaveCount(0)
    await expect(page.locator('.top').getByRole('button')).toHaveCount(0)
    // 세션 만료를 흉내: 모의 API 세션을 잠금으로 돌리고 새로 읽는다
    state.unlocked = false
    await page.reload()
    await expect(page.getByText('본인 확인')).toBeVisible()
  }
})

// ── PIN 화면(시안 D) ───────────────────────────────────────────────────

const pinInput = (page: Page) => page.getByLabel('PIN 4자리')

test('wrong PIN shows error then clears', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal/todo')
  await pinInput(page).pressSequentially('0000')
  await expect(page.getByText('PIN이 맞지 않아요. 다시 입력해 주세요.')).toBeVisible()
  await expect(page.locator('.pin .slot.filled')).toHaveCount(0, { timeout: 2500 })
  await expect(page.locator('.pin .slot.active')).toHaveCount(1)
  await expect(page.locator('.pin .slot').first()).toHaveClass(/active/)
})

test('right PIN unlocks to list', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal/todo')
  await expect(page.getByText('본인 확인')).toBeVisible()
  await pinInput(page).pressSequentially('1234')
  await expect(page.getByText('확인됐어요')).toBeVisible()
  await expect(page.getByRole('heading', { name: '남은 일', exact: true })).toBeVisible({
    timeout: 4000,
  })
  await expect(page.getByRole('button', { name: '다시 잠그기' })).toHaveCount(0)
})

test('backspace removes the last digit', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal/todo')
  await pinInput(page).pressSequentially('12')
  await expect(page.locator('.pin .slot.filled')).toHaveCount(2)
  await pinInput(page).press('Backspace')
  await expect(page.locator('.pin .slot.filled')).toHaveCount(1)
  await pinInput(page).pressSequentially('234')
  await expect(page.getByRole('heading', { name: '남은 일', exact: true })).toBeVisible({
    timeout: 4000,
  })
})

test('paste uses first four digits', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal/todo')
  await pinInput(page).fill('123456')
  await expect(page.getByRole('heading', { name: '남은 일', exact: true })).toBeVisible({
    timeout: 4000,
  })
})

test('locked shows countdown', async ({ page }) => {
  await api(page, { locked: true })
  await page.goto('/morning-signal/todo')
  await expect(page.getByText('잠시 뒤에 다시 시도해 주세요')).toBeVisible()
  await expect(page.getByText(/\d+:\d{2} 남음/)).toBeVisible()
  await expect(pinInput(page)).toBeDisabled()
})

test('fifth wrong PIN locks', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal/todo')
  for (let i = 0; i < 5; i++) {
    await expect(pinInput(page)).toBeEnabled()
    await expect(page.locator('.pin .slot.filled')).toHaveCount(0, { timeout: 2500 })
    await pinInput(page).pressSequentially('0000')
    if (i < 4) await expect(page.getByText('PIN이 맞지 않아요. 다시 입력해 주세요.')).toBeVisible()
  }
  await expect(page.getByText('잠시 뒤에 다시 시도해 주세요')).toBeVisible({ timeout: 4000 })
  await expect(pinInput(page)).toBeDisabled()
})

test('not configured message', async ({ page }) => {
  await api(page, { notConfigured: true })
  await page.goto('/morning-signal/todo')
  await expect(page.getByText('PIN이 아직 설정되지 않았어요')).toBeVisible()
  await expect(pinInput(page)).toBeDisabled()
})

test('reduced motion still unlocks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await api(page)
  await page.goto('/morning-signal/todo')
  await pinInput(page).pressSequentially('1234')
  await expect(page.getByRole('heading', { name: '남은 일', exact: true })).toBeVisible({
    timeout: 4000,
  })
})

test('digits are masked after a moment and eye reveals them', async ({ page }) => {
  await api(page)
  await page.goto('/morning-signal/todo')
  await pinInput(page).pressSequentially('12')
  await expect(page.locator('.pin .slot .m')).toHaveCount(2, { timeout: 2000 })
  await page.getByRole('button', { name: '숫자 보기' }).click()
  await expect(page.locator('.pin .slot').nth(1)).toContainText('2')
})

// ── 보드 — 요약 판(메타 · 한 줄 · 거르기 칸 셋 · 마감 임박)과 판 셋(남은 일 | 중요 · 완료 기록) ─────────

function seedDay() {
  return [
    makeTodo({
      title: '자동차 보험 갱신 비교',
      status: 'in_progress',
      createdDate: '2026-10-20',
      createdAt: '2026-10-20T01:00:00.000Z',
      dueDate: '2026-10-25',
      body: '두 군데 견적',
    }),
    makeTodo({
      title: '주말 장보기',
      status: 'in_progress',
      createdDate: '2026-10-23',
      createdAt: '2026-10-23T01:10:00.000Z',
    }),
    makeTodo({
      title: '문화센터 겨울학기 예약',
      createdDate: '2026-10-23',
      createdAt: '2026-10-23T01:20:00.000Z',
      dueDate: '2026-10-27',
      dueTime: '10:00',
      link: 'https://culture.example.com/',
    }),
    makeTodo({
      title: '민수 결혼식 참석',
      createdDate: '2026-10-22',
      createdAt: '2026-10-22T01:00:00.000Z',
      dueDate: '2026-11-07',
    }),
    makeTodo({
      title: '겨울 이불 세탁 맡기기',
      createdDate: '2026-10-20',
      createdAt: '2026-10-20T02:00:00.000Z',
    }),
    makeTodo({
      title: '민수 축의금 보내기',
      status: 'done',
      createdDate: '2026-10-23',
      createdAt: '2026-10-23T01:30:00.000Z',
      doneAt: '2026-10-23T02:00:00.000Z',
    }),
    makeTodo({
      title: '어린이집 서류 제출',
      status: 'done',
      createdDate: '2026-10-22',
      createdAt: '2026-10-22T02:00:00.000Z',
      doneAt: '2026-10-22T05:00:00.000Z',
    }),
  ]
}

const pendingRows = (page: Page) => page.locator('.todo-pending .trow')
/** 자리 이름 — list · imp · done 은 판, due 는 요약 판의 마감 임박 칸 */
const card = (page: Page, area: string) => page.locator(`[data-area="${area}"]`)
/** 요약 판의 거르기 칸(전체 · 진행 중 · 할 일) */
const flt = (page: Page, f: 'all' | 'progress' | 'todo') =>
  page.locator(`.td-sum .kpi[data-f="${f}"] .k-btn`)

test('요약 판은 상태별 수와 눈금, 아래에 판 셋', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await expect(page.locator('.todo-board .pan h2')).toHaveText(['남은 일', '중요', '완료 기록'])
  // 진행 중 2 · 할 일 3 · 오늘 완료 1(어제 완료 「어린이집 서류 제출」은 세지 않는다)
  await expect(page.locator('.td-sum .meta span')).toHaveText([
    '10월 23일 금요일',
    '오늘 완료 1',
    '3일 안 마감 1',
  ])
  await expect(page.locator('.td-sum .headline')).toHaveText('남은 일 5개 — 진행 중 2 · 할 일 3')
  await expect(page.locator('.td-sum .tot')).toHaveText('5남은 일')
  await expect(page.locator('.td-sum .kpi[data-f] .k-l')).toHaveText(['전체', '진행 중', '할 일'])
  await expect(page.locator('.td-sum .kpi[data-f] .k-n')).toHaveText(['5', '2', '3'])
  // 눈금 한 개 = 남은 일 한 건 — 진행 중이 앞, 마감 임박은 빨강(.soon)
  const all = page.locator('.td-sum .kpi[data-f="all"] .tk')
  await expect(all).toHaveCount(5)
  await expect(all.nth(0)).toHaveClass(/\bip\b/)
  await expect(all.nth(1)).toHaveClass(/\bip\b/)
  await expect(all.nth(2)).toHaveClass(/\btd\b/)
  await expect(all.and(page.locator('.soon'))).toHaveCount(1)
  await expect(page.locator('.td-sum .tk')).toHaveCount(10)
})

test('중요 · 마감 임박 판과 빈 상태', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  const imp = card(page, 'imp')
  await expect(imp.locator('.tasks > li')).toHaveCount(2)
  await expect(imp.locator('.tasks > li').first()).toContainText('주말 장보기')
  await expect(imp.locator('.tasks > li').first().locator('.pill')).toHaveText('진행 중')
  await expect(imp.locator('.tasks > li').first()).toContainText('마감 없음')
  await expect(imp.locator('.tasks > li').nth(1)).toContainText('마감 11/7 (토) · 15일 남음')
  // 마감 임박 = 3일 안(지난 것 포함) — 10/25 「자동차」만. 10/27 은 4일 뒤
  const due = card(page, 'due')
  await expect(due.locator('.k-l')).toContainText('3일 안')
  await expect(due.locator('.k-l .cnt')).toHaveText('1')
  await expect(due.locator('.due-rows > li')).toHaveCount(1)
  await expect(due.locator('.due-rows > li')).toContainText('자동차 보험 갱신 비교')
  await expect(due.locator('.left')).toHaveText('2일 남음')
  await expect(due.locator('.when')).toHaveText('10/25 (일)')
  // 줄을 누르면 상세가 열린다
  await due.getByRole('button', { name: '자동차 보험 갱신 비교' }).click()
  await expect(page.getByRole('dialog', { name: '할 일 상세' })).toBeVisible()
})

test('중요·마감 임박·완료 기록이 비면 안내 문구', async ({ page }) => {
  await api(page, { unlocked: true, seed: [makeTodo({ title: '그냥 할 일' })] })
  await page.goto('/morning-signal/todo')
  await expect(card(page, 'imp')).toContainText('중요 표시한 일이 없어요')
  await expect(card(page, 'due')).toContainText('3일 안에 마감인 일이 없어요')
  await expect(card(page, 'done')).toContainText('최근 7일 완료한 일이 없어요')
  // 7일 모두 0건이면 막대와 건수를 숨긴다
  await expect(card(page, 'done').locator('.dbar')).toHaveCount(0)
  await expect(card(page, 'done').locator('.pan-h small')).toHaveCount(0)
})

test('남은 일은 접지 않고 진행 중 → 할 일, 줄마다 상태 알약', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await expect(pendingRows(page)).toHaveCount(5)
  await expect(page.getByRole('button', { name: /더 보기/ })).toHaveCount(0)
  await expect(pendingRows(page).first()).toContainText('자동차 보험 갱신 비교')
  await expect(pendingRows(page).locator('.pill')).toHaveText([
    '진행 중',
    '진행 중',
    '할 일',
    '할 일',
    '할 일',
  ])
  // 만든 날짜별 기록은 없어졌다
  await expect(page.locator('.todo-day')).toHaveCount(0)
})

test('Add를 누르면 만들기 시트가 열린다', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  const add = card(page, 'list').locator('.add')
  await expect(add).toHaveText('Add')
  // 보이는 글자가 이름 안에 있다
  await expect(add).toHaveAccessibleName('Add — 새 할 일')
  await add.click()
  await expect(page.getByRole('dialog', { name: '할 일 만들기' })).toBeVisible()
  await expect(page.locator('.todo-fab')).toHaveCount(0)
})

test('거르기 진행 중이면 진행 중만', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  await expect(flt(page, 'all')).toHaveAttribute('aria-pressed', 'true')
  await expect(card(page, 'list').locator('.pan-h small')).toHaveText('5건')
  await flt(page, 'progress').click()
  await expect(flt(page, 'progress')).toHaveAttribute('aria-pressed', 'true')
  await expect(flt(page, 'all')).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('.td-sum .kpi[data-f="progress"]')).toHaveClass(/\bon\b/)
  // 중요(진행 중) 「주말 장보기」 + 「자동차」 — 할 일은 빠진다
  await expect(pendingRows(page)).toHaveCount(2)
  await expect(pendingRows(page).locator('.pill')).toHaveText(['진행 중', '진행 중'])
  await expect(card(page, 'list').locator('.pan-h small')).toHaveText('2건')
  await flt(page, 'todo').click()
  await expect(pendingRows(page)).toHaveCount(3)
  await expect(pendingRows(page).locator('.pill')).toHaveText(['할 일', '할 일', '할 일'])
  // 거르기는 배지·상태 수에 영향이 없다
  await expect(page.locator('.tabbar .bdg')).toHaveText('5')
})

test('거르기에 맞는 일이 없으면 안내', async ({ page }) => {
  await api(page, { unlocked: true, seed: [makeTodo({ title: '할 일 하나' })] })
  await page.goto('/morning-signal/todo')
  await flt(page, 'progress').click()
  await expect(card(page, 'list')).toContainText('이 상태의 할 일이 없어요')
})

test('완료 기록은 막대 7칸(10/17~10/23)만, 날짜 라벨', async ({ page }) => {
  await api(page, {
    unlocked: true,
    seed: [
      ...seedDay(),
      makeTodo({ title: '일주일 전', status: 'done', doneAt: '2026-10-16T05:00:00.000Z' }),
      makeTodo({ title: '너무 오래 전', status: 'done', doneAt: '2026-10-15T05:00:00.000Z' }),
    ],
  })
  await page.goto('/morning-signal/todo')
  const done = card(page, 'done')
  await expect(done.locator('.dgrp-h')).toHaveText(['오늘 1', '어제 1'])
  await expect(done.locator('.dgrp').first().locator('.dn-tt')).toHaveText('민수 축의금 보내기')
  // 조회 범위(지금−7일)에는 걸리지만 막대 7칸 밖인 날(10/16)은 보이지 않는다
  await expect(done).not.toContainText('일주일 전')
  await expect(done).not.toContainText('너무 오래 전')
})

test('완료 기록 막대 — 날짜 M/D · 0건 막힘 · 오늘 표시 · 헤더 7일 N건 · 줄마다 시각과 처리 기간', async ({
  page,
}) => {
  await api(page, {
    unlocked: true,
    seed: [
      ...seedDay(),
      makeTodo({
        title: '건강검진 예약',
        status: 'done',
        createdDate: '2026-10-15',
        createdAt: '2026-10-15T02:00:00.000Z',
        doneAt: '2026-10-19T01:00:00.000Z',
      }),
    ],
  })
  await page.goto('/morning-signal/todo')
  const done = card(page, 'done')
  await expect(done.locator('.pan-h small')).toHaveText('7일 3건')
  await expect(done.locator('.dbar .dbar-d')).toHaveText([
    '10/17',
    '10/18',
    '10/19',
    '10/20',
    '10/21',
    '10/22',
    '10/23',
  ])
  await expect(done.locator('.dbar:disabled')).toHaveCount(4)
  await expect(done.locator('.dbar[aria-pressed="true"]')).toHaveCount(0)
  await expect(done.locator('.dbar.is-today .dbar-d')).toHaveText('10/23')
  await expect(done.getByRole('button', { name: '10월 19일 완료 1건' })).toBeEnabled()
  await expect(done.locator('.dgrp-h')).toHaveText(['오늘 1', '어제 1', '10월 19일 1'])
  await expect(done.locator('.dn time')).toHaveText(['11:00', '14:00', '10:00'])
  await expect(done.locator('.dn-s')).toHaveText(['당일 처리', '당일 처리', '등록 후 4일'])
  // 날짜를 누르면 그날만 · 다시 누르면 전체
  const d19 = done.getByRole('button', { name: '10월 19일 완료 1건' })
  await d19.click()
  await expect(d19).toHaveAttribute('aria-pressed', 'true')
  await expect(done.locator('.dgrp-h')).toHaveText(['10월 19일 1'])
  await expect(done.locator('.pan-h small')).toHaveText('7일 3건')
  await d19.click()
  await expect(d19).toHaveAttribute('aria-pressed', 'false')
  await expect(done.locator('.dgrp-h')).toHaveText(['오늘 1', '어제 1', '10월 19일 1'])
  // 고른 날의 유일한 완료를 되돌리면 그날이 0건 → 선택이 풀리고 전체로 돌아온다
  await d19.click()
  await done.getByRole('button', { name: '건강검진 예약' }).click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await detail.getByRole('radio', { name: '할 일' }).click()
  await page.keyboard.press('Escape')
  await expect(detail).toBeHidden()
  await expect(pendingRows(page).filter({ hasText: '건강검진 예약' })).toHaveCount(1)
  await expect(done.locator('.dbar[aria-pressed="true"]')).toHaveCount(0)
  await expect(done.locator('.dbar[data-day="2026-10-19"]')).toBeDisabled()
  await expect(done.locator('.dgrp-h')).toHaveText(['오늘 1', '어제 1'])
  await expect(done.locator('.pan-h small')).toHaveText('7일 2건')
})

test('날짜를 고른 채 완료 → 선택 유지 · 오늘 칸과 헤더 +1', async ({ page }) => {
  await api(page, {
    unlocked: true,
    seed: [
      ...seedDay(),
      makeTodo({
        title: '건강검진 예약',
        status: 'done',
        createdDate: '2026-10-15',
        createdAt: '2026-10-15T02:00:00.000Z',
        doneAt: '2026-10-19T01:00:00.000Z',
      }),
    ],
  })
  await page.goto('/morning-signal/todo')
  const done = card(page, 'done')
  const d19 = done.getByRole('button', { name: '10월 19일 완료 1건' })
  await d19.click()
  await pendingRows(page).first().getByRole('button', { name: '상태 바꾸기' }).click()
  await page
    .getByRole('dialog', { name: '상태 바꾸기' })
    .getByRole('button', { name: /^완료/ })
    .click()
  await expect(done.locator('.pan-h small')).toHaveText('7일 4건')
  await expect(done.getByRole('button', { name: '10월 23일 완료 2건' })).toBeVisible()
  await expect(d19).toHaveAttribute('aria-pressed', 'true')
  await expect(done.locator('.dgrp-h')).toHaveText(['10월 19일 1'])
})

test('휴대폰 폭(375): 완료 기록 막대가 넘치지 않는다', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await expect(card(page, 'done').locator('.dbar')).toHaveCount(7)
  await noHorizontalScroll(page)
  const box = await card(page, 'done').locator('.dbars').boundingBox()
  const cardBox = await card(page, 'done').boundingBox()
  expect(box && cardBox && box.x + box.width <= cardBox.x + cardBox.width).toBe(true)
})

test('휴대폰: 손으로 누르는 것은 44px 이상', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  await expect(page.locator('.todo-board .pan')).toHaveCount(3)
  const small = await page
    .locator('.todo-board button, .td-sum .kpi[data-f], .td-sum .due-rows button')
    .evaluateAll((els) =>
      els
        .map((el) => {
          const r = el.getBoundingClientRect()
          return { n: el.getAttribute('aria-label') ?? el.textContent, w: r.width, h: r.height }
        })
        .filter((x) => x.w < 44 || x.h < 44)
    )
  expect(small).toEqual([])
})

test('완료 기록에서 열어 할 일로 되돌리면 남은 일로 돌아온다', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await card(page, 'done').getByRole('button', { name: '민수 축의금 보내기' }).click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await detail.getByRole('radio', { name: '할 일' }).click()
  await page.keyboard.press('Escape')
  await expect(detail).toBeHidden()
  await expect(pendingRows(page).filter({ hasText: '민수 축의금 보내기' })).toHaveCount(1)
  await expect(card(page, 'done')).not.toContainText('민수 축의금 보내기')
  await expect(page.locator('.trow[data-spring]')).toHaveCount(0)
})

test('하단 탭 TO-DO 배지 = 남은 일 수', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await expect(page.locator('.tabbar .bdg')).toHaveText('5')
})

test('휴대폰: Add가 남은 일 제목 오른쪽', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  const list = card(page, 'list')
  const h = await list.locator('h2').boundingBox()
  const add = await list.locator('.add').boundingBox()
  const box = await list.boundingBox()
  if (!h || !add || !box) throw new Error('상자를 못 찾음')
  // 같은 줄: Add 가 제목 오른쪽, 세로 가운데가 맞는다
  expect(add.x).toBeGreaterThan(h.x + h.width)
  expect(Math.abs(add.y + add.height / 2 - (h.y + h.height / 2))).toBeLessThanOrEqual(4)
  expect(add.height).toBeGreaterThanOrEqual(44)
  // 판 오른쪽 안쪽 여백에 붙는다
  expect(Math.round(box.x + box.width - (add.x + add.width))).toBeLessThanOrEqual(18)
  await noHorizontalScroll(page)
})

const areas = (page: Page) =>
  page.locator('.todo-board .pan').evaluateAll((els) =>
    Object.fromEntries(
      els.map((el) => {
        const { left, top, bottom, width } = el.getBoundingClientRect()
        return [(el as HTMLElement).dataset.area ?? '', { left, top, bottom, width }]
      })
    )
  )

test('휴대폰 판 순서 — 요약 → 남은 일 → 중요 → 완료 기록', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await expect(page.locator('.todo-board .pan')).toHaveCount(3)
  const a = await areas(page)
  const order = Object.entries(a)
    .sort(([, x], [, y]) => x.top - y.top)
    .map(([k]) => k)
  expect(order).toEqual(['list', 'imp', 'done'])
  const sum = await page.locator('.td-sum').boundingBox()
  expect((sum?.y ?? 0) + (sum?.height ?? 0)).toBeLessThan(a.list?.top ?? 0)
})

test('데스크톱: 왼쪽 넓은 남은 일 · 오른쪽 곁단(중요 위 · 완료 기록 아래)', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedImportant() })
  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/morning-signal/todo')
    await expect(pendingRows(page).first()).toBeVisible()
    const a = await areas(page)
    const near = (x?: number, y?: number) =>
      expect(Math.abs((x ?? 0) - (y ?? 999))).toBeLessThanOrEqual(1)
    near(a.list?.top, a.imp?.top)
    near(a.imp?.left, a.done?.left)
    expect(a.imp?.left).toBeGreaterThan((a.list?.left ?? 0) + (a.list?.width ?? 9999))
    expect(a.done?.top).toBeGreaterThan(a.imp?.bottom ?? 9999)
    expect((a.list?.width ?? 0) / (a.imp?.width ?? 1)).toBeGreaterThan(1.8)
  }
})

test('시트가 열리면 보기 전환과 하단 탭 바를 덮는다', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await openCreate(page)
  // 휴대폰: 하단 탭 바의 NEWS 자리를 누르면 시트 배경이 받는다(이동하지 않는다)
  const tab = await page.locator('.tabbar').getByRole('link', { name: 'NEWS' }).boundingBox()
  if (!tab) throw new Error('탭 바 없음')
  const hit = await page.evaluate(
    ([x, y]) => !!document.elementFromPoint(x, y)?.closest('.todo-sheet'),
    [tab.x + tab.width / 2, tab.y + tab.height / 2] as const
  )
  expect(hit).toBe(true)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: '할 일 만들기' })).toBeHidden()
  // 데스크톱: 보기 전환 NEWS 링크 자리
  await page.setViewportSize({ width: 1440, height: 900 })
  await openCreate(page)
  const link = await page.locator('.views').getByRole('link', { name: 'NEWS' }).boundingBox()
  if (!link) throw new Error('상단 탭 없음')
  const x = link.x + link.width / 2
  const y = link.y + link.height / 2
  expect(
    await page.evaluate(([px, py]) => !!document.elementFromPoint(px, py)?.closest('.todo-sheet'), [
      x,
      y,
    ] as const)
  ).toBe(true)
  await page.mouse.click(x, y)
  await expect(page.getByRole('dialog', { name: '할 일 만들기' })).toBeHidden()
  await expect(page).toHaveURL(/\/morning-signal\/todo$/)
})

// ── 중요 표시(IMPORTANT) ──────────────────────────────────────────────

/** seedDay 에서 「주말 장보기」(진행 중)·「민수 결혼식 참석」(할 일)을 중요로 */
function seedImportant() {
  return seedDay().map((t) =>
    t.title === '주말 장보기' || t.title === '민수 결혼식 참석' ? { ...t, important: true } : t
  )
}

test('중요한 일은 남은 일에서도 제자리 — 별만 붙는다', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  await expect(pendingRows(page)).toHaveCount(5)
  await expect(page.locator('.todo-pending .star')).toHaveCount(2)
  for (const title of ['주말 장보기', '민수 결혼식 참석'])
    await expect(pendingRows(page).filter({ hasText: title }).locator('.star')).toHaveCount(1)
})

test('중요 판에서도 상태를 바꾼다', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  const row = card(page, 'imp').locator('.tasks > li').filter({ hasText: '민수 결혼식 참석' })
  await row.getByRole('button', { name: '상태 바꾸기' }).click()
  await page
    .getByRole('dialog', { name: '상태 바꾸기' })
    .getByRole('button', { name: /진행 중/ })
    .click()
  await expect(row.locator('.pill')).toHaveText('진행 중')
  await expect(
    pendingRows(page).filter({ hasText: '민수 결혼식 참석' }).locator('.pill')
  ).toHaveText('진행 중')
})

test('create with ★ 중요 sends important and lands in the 중요 card', async ({ page }) => {
  const state = await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  let sheet = await openCreate(page)
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('우유 사기')
  await sheet.getByRole('button', { name: '추가' }).click()
  await expect(sheet).toBeHidden()
  expect(state.lastCreate).not.toHaveProperty('important')
  sheet = await openCreate(page)
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('보고서 제출')
  const toggle = sheet.getByRole('button', { name: '★ 중요' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await sheet.getByRole('button', { name: '추가' }).click()
  await expect(sheet).toBeHidden()
  expect(state.lastCreate).toMatchObject({ important: true })
  await expect(card(page, 'imp').locator('.tasks > li')).toHaveCount(1)
  await expect(card(page, 'imp').locator('.tasks > li')).toContainText('보고서 제출')
  await expect(pendingRows(page).filter({ hasText: '보고서 제출' }).locator('.star')).toHaveCount(1)
})

test('edit turns important off and it leaves the 중요 card', async ({ page }) => {
  const state = await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  await page.locator('.todo-pending .trow-tx').filter({ hasText: '민수 결혼식 참석' }).click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await expect(detail.locator('.todo-dt-imp')).toHaveText('★ 중요')
  await detail.getByRole('button', { name: '수정' }).click()
  await detail.getByLabel('제목').fill('민수 결혼식 참석!')
  const toggle = detail.getByRole('button', { name: '★ 중요' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await toggle.click()
  await detail.getByRole('button', { name: '저장' }).click()
  await expect(detail.getByRole('heading', { name: '민수 결혼식 참석!' })).toBeVisible()
  expect(state.lastUpdate).toMatchObject({ important: false })
  await page.keyboard.press('Escape')
  await expect(card(page, 'imp').locator('.tasks > li')).toHaveCount(1)
  await expect(card(page, 'imp')).not.toContainText('민수 결혼식 참석')
  await expect(
    pendingRows(page).filter({ hasText: '민수 결혼식 참석!' }).locator('.star')
  ).toHaveCount(0)
})

test('edit without touching ★ 중요 does not send it', async ({ page }) => {
  const state = await api(page, { unlocked: true, seed: seedImportant() })
  await page.goto('/morning-signal/todo')
  await page.locator('.todo-pending .trow-tx').filter({ hasText: '겨울 이불 세탁 맡기기' }).click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await detail.getByRole('button', { name: '수정' }).click()
  await detail.getByLabel('제목').fill('겨울 이불 세탁')
  await detail.getByRole('button', { name: '저장' }).click()
  await expect(detail.getByRole('heading', { name: '겨울 이불 세탁' })).toBeVisible()
  expect(state.lastUpdate).not.toHaveProperty('important')
})

test('status to DONE leaves pending and lands in today done history', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await pendingRows(page).first().getByRole('button', { name: '상태 바꾸기' }).click()
  const sheet = page.getByRole('dialog', { name: '상태 바꾸기' })
  await expect(sheet).toBeVisible()
  await expect(sheet.getByRole('button', { name: /진행 중/ })).toContainText('현재')
  await sheet.getByRole('button', { name: /^완료/ }).click()
  // DONE이 되는 순간 스프링 모션(react-bits SpringCheck) — 줄에 data-spring 이 붙고 원이 스프링 값으로 채워진다
  await expect(
    pendingRows(page)
      .filter({ hasText: '자동차 보험 갱신 비교' })
      .and(page.locator('[data-spring]'))
  ).toHaveCount(1, { timeout: 300 })
  await expect(page.locator('.tabbar .bdg')).toHaveText('4')
  await expect(pendingRows(page).filter({ hasText: '자동차 보험 갱신 비교' })).toHaveCount(0, {
    timeout: 3000,
  })
  const done = card(page, 'done')
  await expect(done.locator('.dgrp-h').first()).toHaveText('오늘 2')
  await expect(done.locator('.dgrp').first()).toContainText('자동차 보험 갱신 비교')
  // 막대 오늘 칸 +1 · 헤더 +1
  await expect(done.getByRole('button', { name: '10월 23일 완료 2건' })).toBeVisible()
  await expect(done.locator('.pan-h small')).toHaveText('7일 3건')
})

/** 줄 아이콘·시트 옵션 아이콘의 비교용 계산 스타일 */
async function iconStyle(icon: import('@playwright/test').Locator) {
  return icon.evaluate((svg) => {
    const g = (sel: string, props: string[]) => {
      const el = svg.querySelector(sel)
      if (!el) return null
      const cs = getComputedStyle(el)
      return Object.fromEntries(props.map((p) => [p, cs.getPropertyValue(p)]))
    }
    return {
      ring: g('.si-ring', ['stroke', 'fill']),
      pie: g('.si-pie', ['fill', 'opacity']),
      disc: g('.si-disc', ['fill', 'transform']),
      chk: g('.si-chk', ['stroke', 'stroke-dashoffset']),
    }
  })
}

test('상태 색·글자는 한 벌 — 줄 아이콘 = 시트 아이콘 = 알약 글자', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  const prog = pendingRows(page)
    .filter({ has: page.locator('.pill.s-progress') })
    .first()
  const todo = pendingRows(page)
    .filter({ has: page.locator('.pill.s-todo') })
    .first()
  // 할 일 — 반 찬 원·체크 원은 숨고 선 원만
  const todoIcon = await iconStyle(todo.locator('.si'))
  expect(todoIcon.pie?.opacity).toBe('0')
  // 흰 바탕 대비 3:1 이상(컨트롤 테두리)
  const ringContrast = await todo.locator('.si-ring').evaluate((el) => {
    // 색 표기(oklch 등)와 무관하게 실제로 칠해지는 값을 읽는다
    const ctx = document.createElement('canvas').getContext('2d')
    if (!ctx) return 0
    ctx.fillStyle = getComputedStyle(el).stroke
    ctx.fillRect(0, 0, 1, 1)
    const v = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3)
    const [r = 0, g = 0, b = 0] = v.map((x) => {
      const y = x / 255
      return y <= 0.03928 ? y / 12.92 : ((y + 0.055) / 1.055) ** 2.4
    })
    return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05)
  })
  expect(ringContrast).toBeGreaterThanOrEqual(3)
  expect(todoIcon.disc?.transform).not.toBe('none')
  expect(todoIcon.chk?.['stroke-dashoffset']).toBe('13px')
  // 진행 중 — 시트의 진행 중 옵션과 같은 색·모양
  const progIcon = await iconStyle(prog.locator('.si'))
  const pillColor = await prog.locator('.pill').evaluate((el) => getComputedStyle(el).color)
  await todo.getByRole('button', { name: '상태 바꾸기' }).click()
  const sheet = page.getByRole('dialog', { name: '상태 바꾸기' })
  await expect(sheet.locator('.todo-opt span')).toHaveText(['할 일', '진행 중', '완료'])
  const sheetFont = await sheet
    .locator('.todo-opt')
    .first()
    .evaluate((el) => getComputedStyle(el).fontFamily)
  expect(sheetFont).not.toMatch(/JetBrains/)
  const sheetTodo = await iconStyle(sheet.locator('.todo-opt.s-todo .si'))
  const sheetProg = await iconStyle(sheet.locator('.todo-opt.s-progress .si'))
  const sheetDone = await iconStyle(sheet.locator('.todo-opt.s-done .si'))
  expect(progIcon).toEqual(sheetProg)
  expect(progIcon.pie?.opacity).toBe('1')
  expect(todoIcon).toEqual(sheetTodo)
  expect(sheetProg.pie?.fill).toBe(pillColor)
  // 완료 — 줄이 접히기 전(leaving 동안)의 아이콘이 시트의 DONE 옵션과 같다
  await sheet.getByRole('button', { name: /^완료/ }).click()
  const doneRow = page.locator('.todo-pending .trow.s-done').first()
  await expect(doneRow.locator('.si-disc')).toHaveCSS('fill', sheetDone.disc?.fill ?? '')
  await expect(doneRow.locator('.si-ring')).toHaveCSS('stroke', sheetDone.ring?.stroke ?? '')
  await expect(doneRow.locator('.si-chk')).toHaveCSS('stroke', sheetDone.chk?.stroke ?? '')
})

test('status to IN PROGRESS moves the row into that group', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  const row = pendingRows(page).filter({ hasText: '겨울 이불 세탁 맡기기' })
  await row.getByRole('button', { name: '상태 바꾸기' }).click()
  await page
    .getByRole('dialog', { name: '상태 바꾸기' })
    .getByRole('button', { name: /진행 중/ })
    .click()
  // 진행 중 안 정렬: 마감 있는 「자동차」 → 먼저 추가한(10-20) 「겨울 이불」 → 「주말 장보기」(10-23)
  await expect(pendingRows(page).nth(1)).toContainText('겨울 이불 세탁 맡기기')
  await expect(pendingRows(page).nth(1)).toHaveClass(/s-progress/)
  await expect(pendingRows(page).nth(1).locator('.pill')).toHaveText('진행 중')
})

test('due soon is red text only', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await expect(pendingRows(page).first().locator('.trow-mt .soon')).toHaveText('마감 10/25 (일)')
  const later = pendingRows(page).filter({ hasText: '문화센터 겨울학기 예약' })
  await expect(later.locator('.trow-mt')).toContainText('마감 10/27 (화) 10:00')
  await expect(later.locator('.trow-mt .soon')).toHaveCount(0)
})

test('expired session returns to PIN', async ({ page }) => {
  const state = await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  state.failNext = { op: 'update', status: 401, error: 'LOCKED_SESSION' }
  await pendingRows(page).first().getByRole('button', { name: '상태 바꾸기' }).click()
  await page
    .getByRole('dialog', { name: '상태 바꾸기' })
    .getByRole('button', { name: /^완료/ })
    .click()
  await expect(page.getByText('본인 확인')).toBeVisible()
})

test('long title wraps without horizontal scroll', async ({ page }) => {
  await api(page, {
    unlocked: true,
    seed: [
      makeTodo({ title: '가'.repeat(120), important: true, dueDate: '2026-10-24' }),
      makeTodo({ title: 'x'.repeat(120), status: 'done', doneAt: '2026-10-23T01:00:00.000Z' }),
    ],
  })
  await page.goto('/morning-signal/todo')
  await expect(pendingRows(page)).toHaveCount(1)
  await expect(card(page, 'done').locator('.dn')).toHaveCount(1)
  await noHorizontalScroll(page)
})

test('empty state', async ({ page }) => {
  await api(page, { unlocked: true })
  await page.goto('/morning-signal/todo')
  await expect(page.getByText('남은 일이 없어요. Add로 첫 할 일을 넣어 보세요.')).toBeVisible()
  await expect(page.locator('.td-sum .headline')).toHaveText('아직 할 일이 없어요')
  await expect(page.locator('.td-sum .tk')).toHaveCount(0)
  await expect(page.locator('.td-sum .k-zero').first()).toHaveText('없음')
  await expect(page.locator('.tabbar .bdg')).toHaveCount(0)
})

// ── 만들기·상세·수정·삭제·첨부 ─────────────────────────────────────────

const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64'
)

async function openCreate(page: Page) {
  await page.getByRole('button', { name: '새 할 일' }).click()
  const sheet = page.getByRole('dialog', { name: '할 일 만들기' })
  await expect(sheet).toBeVisible()
  return sheet
}

test('시트 머리에 이름과 닫기, 옵션 칩은 선 아이콘(컬러 이모지 없음)', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await expect(sheet.locator('.todo-sheet-h h2')).toHaveText('할 일 만들기')
  // 열리면 닫기가 아니라 제목 칸에 포커스
  await expect(sheet.getByPlaceholder('할 일을 입력하세요')).toBeFocused()
  await expect(sheet.locator('.todo-pills')).not.toContainText(/[\u{1F300}-\u{1FAFF}]/u)
  await expect(sheet.locator('.todo-pills svg')).toHaveCount(3)
  await sheet.getByRole('button', { name: '닫기' }).click()
  await expect(sheet).toBeHidden()
})

test('create with title only appears in pending', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await expect(sheet.getByRole('button', { name: '추가' })).toBeDisabled()
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('우유 사기')
  await sheet.getByRole('button', { name: '추가' }).click()
  await expect(sheet).toBeHidden()
  await expect(page.locator('.tabbar .bdg')).toHaveText('6')
  await expect(pendingRows(page).filter({ hasText: '우유 사기' })).toHaveCount(1)
})

test('create with date time link', async ({ page }) => {
  await api(page, { unlocked: true })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('문화센터 예약')
  await sheet.getByRole('button', { name: '날짜', exact: true }).click()
  await sheet.getByLabel('날짜', { exact: true }).fill('2026-10-27')
  await sheet.getByLabel('시간', { exact: true }).fill('10:00')
  await sheet.getByRole('button', { name: '링크', exact: true }).click()
  await sheet.getByLabel('링크', { exact: true }).fill('culture.example.com')
  await sheet.getByRole('button', { name: '추가' }).click()
  const row = page.locator('.todo-pending .trow').filter({ hasText: '문화센터 예약' })
  await expect(row.locator('.trow-mt')).toContainText('마감 10/27 (화) 10:00')
  await row.locator('.trow-tx').click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await expect(detail.getByRole('link', { name: 'https://culture.example.com/' })).toBeVisible()
})

test('memo continues list on Enter, previews and renders markdown', async ({ page }) => {
  await api(page, { unlocked: true })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('마크다운 메모')
  const memo = sheet.getByLabel('메모')
  await expect(memo).toHaveAttribute('placeholder', '메모 (선택 · 마크다운 지원)')
  await expect(sheet.locator('.todo-md-preview')).toHaveCount(0)
  await memo.click()
  await page.keyboard.type('- **우유**')
  await page.keyboard.press('Enter')
  await page.keyboard.type('빵')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter') // 빈 글머리 줄에서 Enter — 목록을 끝낸다
  await page.keyboard.type('메모 `a` 끝\n> 인용 **b** 뒤')
  await expect(memo).toHaveValue('- **우유**\n- 빵\n메모 `a` 끝\n> 인용 **b** 뒤')
  await expect(sheet.locator('.todo-md-preview li')).toHaveCount(2)
  await sheet.getByRole('button', { name: '추가' }).click()
  await page.locator('.todo-pending .trow-tx').filter({ hasText: '마크다운 메모' }).click()
  const note = page.getByRole('dialog', { name: '할 일 상세' }).locator('.todo-md')
  await expect(note.locator('li strong')).toHaveText('우유')
  await expect(note.locator('p').first()).toHaveText('메모 a 끝')
  await expect(note.locator('blockquote')).toHaveText('인용 b 뒤')
})

test('memo field is tall, wraps long URLs and grows with content', async ({ page }) => {
  await api(page, { unlocked: true })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  const memo = sheet.getByLabel('메모')
  const box = () =>
    memo.evaluate((el) => ({
      h: el.getBoundingClientRect().height,
      sw: el.scrollWidth,
      cw: el.clientWidth,
      wrap: getComputedStyle(el).overflowWrap,
    }))
  const empty = await box()
  expect(empty.h).toBeGreaterThanOrEqual(140) // 빈 칸도 6줄
  expect(empty.wrap).toBe('anywhere')
  await memo.fill(
    '[BFM-2137](https://serveone-wan8818.slack.com/archives/C0BS72UPPKK/p1793597787432000?thread_ts=1793597787.432000&cid=C0BS72UPPKK)'
  )
  const url = await box()
  expect(url.sw).toBeLessThanOrEqual(url.cw + 1) // 긴 URL 도 줄을 바꿔 가로 스크롤이 없다
  await memo.fill(Array.from({ length: 12 }, (_, i) => `- 줄 ${i}`).join('\n'))
  expect((await box()).h).toBeGreaterThan(250) // 내용만큼 늘어난다
})

test('memo list Enter waits for the line-break input (iOS Korean IME)', async ({ page }) => {
  await api(page, { unlocked: true })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  const memo = sheet.getByLabel('메모')
  await memo.fill('- 리스트')
  // iOS 한글 키보드는 조합 중인 글자를 안은 채 Enter keydown(keyCode 13 · isComposing false)을 보낸다.
  // keydown 에서 막고 값을 바꾸면 그 조합 글자가 새 줄로 따라온다 — keydown 은 건드리지 않아야 한다
  const r = await memo.evaluate((el: HTMLTextAreaElement) => {
    el.focus()
    el.setSelectionRange(el.value.length, el.value.length)
    const ev = new KeyboardEvent('keydown', {
      key: 'Enter',
      keyCode: 13,
      bubbles: true,
      cancelable: true,
    })
    el.dispatchEvent(ev)
    return { prevented: ev.defaultPrevented, value: el.value }
  })
  expect(r).toEqual({ prevented: false, value: '- 리스트' })
  // 실제 Enter(줄바꿈 입력)는 글머리를 잇고 Shift+Enter 는 그냥 줄을 바꾼다
  await page.keyboard.press('Enter')
  await page.keyboard.type('둘')
  await page.keyboard.press('Shift+Enter')
  await page.keyboard.type('셋')
  await expect(memo).toHaveValue('- 리스트\n- 둘\n셋')
  // 글머리는 브라우저 편집 기록을 거쳐 들어간다 — 되돌리기 한 번에 글머리만 사라진다
  await memo.fill('- 가')
  await memo.press('End')
  await page.keyboard.press('Enter')
  await expect(memo).toHaveValue('- 가\n- ')
  await page.keyboard.press('ControlOrMeta+z')
  await expect(memo).toHaveValue('- 가')
})

test('create with attachment uploads via signed URL', async ({ page }) => {
  const state = await api(page, { unlocked: true })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('영수증 정리')
  await sheet
    .locator('input[type=file]')
    .setInputFiles({ name: '영수증.png', mimeType: 'image/png', buffer: PNG })
  await expect(sheet.locator('.todo-file.done')).toHaveCount(1)
  expect(state.uploads).toBe(1)
  await sheet.getByRole('button', { name: '추가' }).click()
  await page.locator('.todo-pending .trow-tx').filter({ hasText: '영수증 정리' }).click()
  await expect(
    page.getByRole('dialog', { name: '할 일 상세' }).locator('.todo-thumbs img')
  ).toHaveCount(1)
})

test('upload failure keeps sheet open', async ({ page }) => {
  const state = await api(page, { unlocked: true })
  state.uploadFail = true
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('영수증 정리')
  await sheet
    .locator('input[type=file]')
    .setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: PNG })
  await expect(page.getByText('저장하지 못했어요. 다시 시도해 주세요.')).toBeVisible()
  await expect(sheet).toBeVisible()
  await expect(sheet.getByPlaceholder('할 일을 입력하세요')).toHaveValue('영수증 정리')
  await expect(sheet.locator('.todo-file')).toHaveCount(0)
  expect(state.creates).toBe(0)
})

test('double tap creates one todo', async ({ page }) => {
  const state = await api(page, { unlocked: true })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await sheet.getByPlaceholder('할 일을 입력하세요').fill('한 번만')
  await sheet.getByRole('button', { name: '추가' }).click({ clickCount: 2 })
  await expect(sheet).toBeHidden()
  await expect(pendingRows(page)).toHaveCount(1)
  expect(state.creates).toBe(1)
})

test('detail shows fields and changes status', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await page.locator('.todo-pending .trow-tx').filter({ hasText: '문화센터 겨울학기 예약' }).click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await expect(detail.getByRole('heading', { name: '문화센터 겨울학기 예약' })).toBeVisible()
  // 목록과 같은 말 — 마감 · 등록
  for (const k of ['마감', '링크', '등록'])
    await expect(detail.getByText(k, { exact: true })).toBeVisible()
  await expect(detail.getByText('10/27 (화) 10:00')).toBeVisible()
  await detail.getByRole('radio', { name: '진행 중' }).click()
  await expect(detail.getByRole('radio', { name: '진행 중' })).toBeChecked()
  // 상세 상태 버튼 — 글자 한국어 · 고른 칸은 시안 seg2 처럼 옅은 하늘 바탕 위 흰 칩
  await expect(detail.locator('.todo-segs label')).toHaveText(['할 일', '진행 중', '완료'])
  await expect(detail.locator('.todo-segs label.on')).toHaveCSS('background-color', 'oklch(1 0 0)')
  // 시트 머리 — 이름과 닫기
  await expect(detail.locator('.todo-sheet-h h2')).toHaveText('할 일 상세')
  await page.keyboard.press('Escape')
  await expect(detail).toBeHidden()
  await expect(
    page.locator('.todo-pending .trow').filter({ hasText: '문화센터 겨울학기 예약' })
  ).toHaveClass(/s-progress/)
})

test('edit title', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await page.locator('.todo-pending .trow-tx').filter({ hasText: '민수 결혼식 참석' }).click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await detail.getByRole('button', { name: '수정' }).click()
  await detail.getByLabel('제목').fill('민수 결혼식 참석 (축의금 챙기기)')
  await detail.getByRole('button', { name: '저장' }).click()
  await expect(
    detail.getByRole('heading', { name: '민수 결혼식 참석 (축의금 챙기기)' })
  ).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(
    page.locator('.todo-pending .trow').filter({ hasText: '축의금 챙기기' })
  ).toHaveCount(1)
})

test('delete asks inside sheet', async ({ page }) => {
  let dialogs = 0
  page.on('dialog', () => {
    dialogs += 1
  })
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  await page.locator('.todo-pending .trow-tx').filter({ hasText: '겨울 이불 세탁 맡기기' }).click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await detail.getByRole('button', { name: '삭제' }).click()
  await expect(detail.getByText('이 할 일을 지울까요?')).toBeVisible()
  await detail.getByRole('button', { name: '지우기' }).click()
  await expect(detail).toBeHidden()
  await expect(page.locator('.trow').filter({ hasText: '겨울 이불 세탁 맡기기' })).toHaveCount(0)
  expect(dialogs).toBe(0)
})

// ── 최종 리뷰 수정 ─────────────────────────────────────────────────────

test('reduced motion skips scripted motion on wrong PIN', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const w = window as unknown as { __animate: number }
    w.__animate = 0
    const orig = Element.prototype.animate
    Element.prototype.animate = function (...args: Parameters<Element['animate']>) {
      w.__animate += 1
      return orig.apply(this, args)
    }
  })
  await api(page)
  await page.goto('/morning-signal/todo')
  await page.getByLabel('PIN 4자리').pressSequentially('0000')
  await expect(page.getByText('PIN이 맞지 않아요. 다시 입력해 주세요.')).toBeVisible()
  await expect(page.locator('.pin .slot.filled')).toHaveCount(0, { timeout: 2500 })
  expect(await page.evaluate(() => (window as unknown as { __animate: number }).__animate)).toBe(0)
})

test('sheet inputs are at least 16px so iOS Safari does not zoom', async ({ page }) => {
  await api(page, { unlocked: true, seed: seedDay() })
  await page.goto('/morning-signal/todo')
  const sheet = await openCreate(page)
  await sheet.getByRole('button', { name: '날짜', exact: true }).click()
  await sheet.getByRole('button', { name: '링크', exact: true }).click()
  const sizes = await sheet
    .locator('input:not([type=file]), textarea')
    .evaluateAll((els) => els.map((e) => Number.parseFloat(getComputedStyle(e).fontSize)))
  expect(sizes.length).toBeGreaterThanOrEqual(5)
  for (const s of sizes) expect(s).toBeGreaterThanOrEqual(16)
  await page.keyboard.press('Escape')
  await page.locator('.todo-pending .trow-tx').first().click()
  const detail = page.getByRole('dialog', { name: '할 일 상세' })
  await detail.getByRole('button', { name: '수정' }).click()
  const editSizes = await detail
    .locator('input:not([type=file]), textarea')
    .evaluateAll((els) => els.map((e) => Number.parseFloat(getComputedStyle(e).fontSize)))
  for (const s of editSizes) expect(s).toBeGreaterThanOrEqual(16)
})

test('todo list loader uses the lattice', async ({ page }) => {
  await api(page, { unlocked: true })
  // 목록 응답만 늦춘다(뒤에 건 라우트가 먼저 돈다 — 기다렸다가 원래 목업으로 넘긴다)
  await page.route('**/api/morning-signal-todo?**', async (route) => {
    if (route.request().method() === 'GET') await new Promise((r) => setTimeout(r, 1500))
    await route.fallback()
  })
  await page.goto('/morning-signal/todo')
  await expect(page.locator('.wait .lattice-loader__cell').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: '남은 일', exact: true })).toBeVisible({
    timeout: 6000,
  })
})

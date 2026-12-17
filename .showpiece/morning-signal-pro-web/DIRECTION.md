# Direction

## User's choice
> A로가자. 근데 github에는 색깔로 채워지는거는 뺴도 될거 같아

> 로고 1로해서 진행하자

> 아티팩트판은 모바일 버전 없고 vibe판은 모바일버전 있고 dev탭 없어. 아티팩트는 계정 다르니 게시전까지만 해주면 되고 vibe는 main에 머지푸시까지

- 방향 · 색 · 글꼴 · 움직임의 정본은 아티팩트판 작업(morning-signal 저장소 `.showpiece/morning-signal-pro/DIRECTION.md`)이다. 아래는 그 사본에 웹판에서 정한 것을 더한 것이다.

## Chosen concept
A 「하늘 계기판」 — 옅은 하늘색 한 겹 위에 흰 판을 얹은 계기판. 테마 탭이 곧 「AI 3 · World 5 · GitHub 15」 지표 칸이다. GitHub 행 뒤 색 막대는 뺐다. 사본: `chosen/index.html`(NEWS) · `chosen/todo.html`(TO-DO, `#sheet` = 할 일 시트) · `chosen/pin.html`(PIN).

Accepted cost: 흰 판 3개(요약 · 소식 · 곁단)가 「상자 모음」 대시보드로 보일 수 있다. GitHub 목록은 막대가 없어 ★ 증가 크기를 오른쪽 숫자로만 비교한다. 휴대폰에서는 요약 판(한 줄 · 총수 · 탭 칸 · 챙길 것)이 첫 화면 위쪽 절반쯤을 쓴다.

## Signature move
NEWS 지표 탭 칸마다 그 테마 소식이 눈금 하나씩(높이 = FE 영향, 빨강 = FE 높음) 서 있고, 데스크톱에서 눈금에 올리면 제목이 뜨며 누르면 그 탭으로 바뀌어 그 소식이 표에서 열린다. 휴대폰에서는 눈금이 너무 작아 칸 전체가 탭 버튼이다.

## Type
- 숫자 · 라틴 · 로고: **Manrope** 600~700(`tabular-nums`). Google Fonts, OFL-1.1.
- 한글: **Pretendard Variable** 400~700. jsDelivr `pretendard@1.3.9` dynamic-subset, OFL-1.1.
- 크기: h1 34px/1.3 700(휴대폰 22px) · 총수 76px/.9(휴대폰 44px) · 지표 수 34px(휴대폰 26px) · 목록 제목 16px/1.45 600(휴대폰 15px) · 본문 14.5px/1.7.
- Measured heading ratio: 2.34(1440) — 휴대폰은 h1 22px / 본문 14.5px = 1.52. 휴대폰 첫 화면에 소식 첫 줄이 보여야 해서 h1 을 줄였다(실패 조건 1).
- 제목 줄높이 1.3: 한글 한 줄 요약이 휴대폰에서 2~3줄로 접힌다.

## Color roles
| 역할 | OKLCH | 쓰는 곳 |
|---|---|---|
| base `--bg` | oklch(0.972 0.014 235) | 페이지 바탕 |
| surface | oklch(1 0 0) | 판 · 표 · 시트 · PIN 판 |
| line | oklch(0.905 0.02 235) | 판 테두리 · 행 구분선 |
| ink | oklch(0.25 0.035 250) | 본문 · 제목 · 주 버튼 바탕 |
| sub | oklch(0.5 0.03 245) | 보조 글자 |
| sky | oklch(0.74 0.09 232) | 눈금(FE 낮음 · 할 일) · 막대 |
| accent `--sky-deep` | oklch(0.47 0.12 242) | 강조 밑줄 · 고른 탭 윗선 · 눈금(FE 중간 · 진행 중) · 로고 「Signal」 · 링크 · 포커스 |
| sky-soft | oklch(0.935 0.03 232) | 고른 지표 칸 · 열린 행 · 고른 버튼 |
| alert | oklch(0.55 0.2 27) | FE 높음 · 오늘 · 마감 임박 · 오류 · 배지 |

## Scale and spacing
판 반경 16px(휴대폰 14px), 판 사이 20px(휴대폰 12px), 판 안 여백 24px(휴대폰 16px). 행 높이 최소 44px. 본문 폭 최대 1200px, 아래 두 단 = 목록 1fr · 곁단 392px.

## Motion budget
M1 — 상태가 바뀔 때만. opacity / background-color 160ms, 스크롤은 no-preference 일 때만 smooth. 보기 전환(View Transition)은 그대로 두되 페이드 160ms.

## Layout principles
1. 화면 = 머리줄(로고 · 화면 전환 · 날짜 ‹ ›) + 요약 판(메타 줄 · 한 줄 · 총수 + 지표 칸 줄) + 아래 두 단(넓은 목록 판 · 좁은 곁단). PIN 은 가운데 흰 판 하나.
2. 지표 칸은 곧 탭(NEWS) 또는 거르기(TO-DO), 칸 안 눈금 1개 = 항목 1건. 고른 칸은 sky-soft 바탕 + 윗선 sky-deep.
3. 목록은 상자 없는 행 + 구분선. 왼쪽 번호 열, 오른쪽 날짜/수치 열(고정폭 숫자).
4. 색은 값의 뜻에만. 장식 채움 없음.
5. 휴대폰(≤760px): 화면 전환은 아래 탭 바(NEWS / TO-DO · 배지), 머리줄은 로고 + 날짜 ‹ ›. 총수는 한 줄 오른쪽 작은 숫자, 지표 칸은 3칸 한 줄 + 챙길 것(TO-DO 는 마감 임박) 아래 한 줄. 아래 두 단은 한 단으로(목록 → 곁단). 시트는 아래에서 올라온다.
6. 테마 탭에 소식이 4건 미만이면 목록 아래 「다른 테마 첫 소식」.

## Accepted patterns
None

## Not doing
- 신문 느낌, 하늘/보라 그라데이션 · 파스텔 여러 색 · Do Hyeon · 오로라 배경.
- 테마별 색 채움, GitHub 행 뒤 ★ 비례 막대, 휴대폰 블록 훑기(C 방향 기능 — 눈금이 칸 안으로 들어가 너무 작다).
- DEV 화면(웹판에는 없다), 다크 테마, 상시 움직임, 설명 캡션.

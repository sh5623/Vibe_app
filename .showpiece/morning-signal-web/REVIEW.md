# Review

## Summary
- 여는 법: `pnpm build` 뒤 정적 서버, 또는 `pnpm dev` → `/morning-signal`(NEWS) 먼저, 다음 `/morning-signal/todo`(TO-DO).
- 시그니처: 하늘 띠 색이 그날 AI·World·GitHub 건수로 섞이고, 아래 블록 하나가 소식 하나다. 데스크톱은 블록을 누르고, 휴대폰은 띠를 손가락으로 훑다가 떼면 그 소식이 열린다.
- Pass check: NEWS 12개 중 11 Yes(1 No — 로딩 격자의 움직임), TO-DO 답한 7개 모두 Yes(2 N/A), PIN 공통 부분 3개 모두 Yes(6 N/A).
- 사용자 결정(2026-12-15, 「main에 머지푸시까지하자 추천대로 두고」): ① 소식 많은 날 데스크톱은 지금 배치(AI | World 나란히, GitHub 아래)를 둔다 ② 로딩 격자의 움직임을 둔다. 나머지 열린 항목은 Critique 에 적었다.

## Measurements
보고서: `captures/review-2/{news,news-alerts,news-heavy,todo,pin}/measure.json`, `captures/review-3/{news-empty,todo,todo-empty}/measure.json`. 폭 1440 · 390.

| 화면 | 결과 | pass 가 아닌 항목 |
|---|---|---|
| news | 9 pass | tap-target 16x60 (기준 44x44) |
| news-alerts | 9 pass | tap-target 42.1x60 |
| news-heavy | 9 pass | tap-target 12.4x60 |
| news-empty | 9 pass | contrast-large n/a (잴 큰 글자가 모두 그러데이션 위) |
| todo · todo-empty | 10 pass | 없음 |
| pin | 7 pass | contrast-body 1.16 (4.5) · heading-ratio 1 (2) · tap-target 32x32 |

- NEWS tap-target: 블록 띠의 칸 폭이다. 시안(`chosen/index.html` 390)이 같은 크기이고, DIRECTION 「웹판에만 있는 것: 휴대폰 블록 띠 훑기(제목 표시 → 떼면 열림)」대로 띠 전체를 한 번에 훑는다. 같은 소식을 아래 판의 큰 줄에서도 연다. 「TO-DO 담기」는 보이는 알약 36px, 누르는 칸 46px 이다(따로 잼).
- PIN 세 항목: 사용자 말 「PIN은 기존 화면 유지하자」로 남긴 옛 화면의 값이다. 1.16 은 네 자리를 넣기 전 꺼진 「확인」 버튼이다.
- 하늘 띠 위 글자는 바탕이 그러데이션이라 대비 측정에서 빠졌다(todo 19개, news-empty 4개 등). 검수자가 캡처로 모두 읽힌다고 봤을 뿐 숫자로 재지 않았다.
- 오류 화면은 재시도 중(로딩)에 측정이 끝나 오류 카드 자체의 측정값은 없다.

## Pattern scan
`slop-scan.mjs app/routes/morning-signal app/routes/morning-signal.tsx app/routes/morning-signal-layout.tsx app/routes/morning-signal-todo.tsx` — `--accepted` 없음(목록이 비어 있다). 찾은 것 0건, exit 0(마지막 수정 뒤 다시 실행).

## Pass check
만든 사람과 다른 검수자가 캡처 · BRIEF · DIRECTION · 시안만 보고 답했다. 캡처는 `captures/review-1/` 기준이고, 2차에서 바뀐 답은 없다.

| 질문 | NEWS | TO-DO | PIN(공통 부분만) |
|---|---|---|---|
| Q1 | Yes — `news/1440/full.png` 띠와 세 판이 실제 내용으로 보인다 | 첫 화면 전용 | 첫 화면 전용 |
| Q2 | Yes — 「오늘 소식이 주제 색 블록으로 선다」 | 첫 화면 전용 | 첫 화면 전용 |
| Q3 | Yes — `news-alerts/1440/full.png` 8건 = 8블록 | 첫 화면 전용 | 첫 화면 전용 |
| Q4 | Yes — Do Hyeon / Pretendard 역할 구분 | Yes | Yes |
| Q5 | Yes — 2.67 | Yes — 2.72 | N/A (기존 화면 유지) |
| Q6 | Yes — 강조색은 빨강 하나 | Yes | Yes |
| Q7 | Yes — 띠 → 줄 목록 → 2열 격자 | Yes | N/A |
| Q8 | Yes — 실제 기사 제목 · 레포 이름 | Yes | N/A |
| Q9 | **No** — `news-loading/390` 로딩 격자가 움직인다(동작 줄이기에서도 애니메이션 16개). DIRECTION Motion budget 은 계속 도는 효과를 두지 않는다 | N/A (캡처로 볼 수 없음) | N/A |
| Q9 추가(나갈 때가 들어올 때보다 짧은가) | N/A (캡처로 볼 수 없음) | N/A | N/A |
| Q10 | Yes — `news/390/full.png` | Yes — `todo/390/full.png` | Yes |
| Q11 | Yes — 빈 날 · 오류 · 수집 실패가 이유와 다음 행동을 적는다 | N/A (PIN 오류 · 잠금 캡처 없음) | N/A |
| Q12 | Yes — 소식 줄 전체가 누르는 곳 | Yes — ＋Add 77x44 | N/A |
| 합계 | 11 Yes of 12 | 7 Yes of 7, 2 N/A | 3 Yes of 3, 6 N/A |

Q9: 로딩 격자는 개편 전부터 쓰던 부품이고 화면을 불러오는 동안에만 보인다. 시안의 격자는 멈춰 있다. 적힌 근거가 없어 물었고, 사용자가 그대로 두기로 했다(「추천대로 두고」).

## Critique
| 질문 | 답 | 근거 | 처리 |
|---|---|---|---|
| NEWS C2 | minor | `news-heavy/1440` AI 판 아래 약 100px, World 줄 오른쪽이 빈다 | 유지 — 사용자 결정 「추천대로 두고」 |
| NEWS C2 | minor | 같은 날인데 단 폭이 달랐다 | 고침 — 글꼴이 다 온 뒤 다시 잰다(2차에서 픽셀까지 같음) |
| NEWS C3 | major → minor | 휴대폰에서 챙길 것 두 줄이 잘렸다 | 고침 — 두 줄까지 접는다. 남은 minor 는 `news-heavy/390` 레포 이름 하나(시안도 같음) — 열림 |
| NEWS C4 | minor | 달력의 달 이동 화살표가 머리글과 달랐다 | 고침 — 같은 선 아이콘(`review-3/cal-1440.png`, `review-2/news/cal-390.png`) |
| NEWS C5 | minor → pass | 동작 줄이기에서 로딩 격자가 거의 안 보였다 | 고침 |
| NEWS C8 | minor → pass | 달력의 설명 캡션 | 고침 — 지움 |
| NEWS C9 | accepted | 색 판이 상자 모음처럼 보일 수 있다 | DIRECTION 「Accepted cost: 색 판이 다시 「상자 모음」처럼 보일 수 있고」 |
| NEWS C10 | minor | 날짜가 누를 수 있어 보이지 않는다 · 오류 화면에 다시 시도 버튼이 없다(둘 다 시안도 같음) | 열림 |
| TO-DO C2 · C3 | minor → pass | 수정 시트의 제목 선 간격, 날짜 아이콘 위치 | 고침 |
| TO-DO C4 | minor | 중요/IMPORTANT · 등록/추가 문구, 추가 시트와 수정 시트의 버튼 순서가 다르다 | 열림 — 개편 전부터 |
| TO-DO C5 | minor | 시트에 이모지와 선 아이콘이 섞인다 | 열림 — 개편 전부터 |
| TO-DO C8 | minor | 남은 수가 헤드라인 · 범례 · 큰 숫자 · 배지에서 되풀이된다 | 열림 — 시안도 같음 |
| TO-DO C9 | accepted | NEWS C9 와 같다 | 위와 같은 DIRECTION 문장 |
| TO-DO C10 | minor | 링크 칸 이름 없음 · 시간 칸이 이유 없이 흐림 | 고침 — 「링크 주소」, 「시간 · 날짜 먼저」(`review-3/edit-360.png`) |
| TO-DO C10 | minor | 고른 필터와 ＋Add 가 같은 검은 알약이다 | 열림 — 시안도 같음 |
| PIN C4 | minor | 현재 메뉴가 그러데이션 알약이다(다른 화면은 흰 알약) | 열림 — PIN 의 옅은 바탕에서는 흰 알약이 안 보여 바꿨다. 시안에 없던 판단이라 사용자가 확인할 것 |

## Fidelity to chosen concept
- Signature move: 유지(NEWS · TO-DO). 블록 위치 · 높이 · 색과 훑기가 시안과 같다. 블록을 눌러 그 소식으로 내려가는 동작은 e2e 로 확인했다.
- Type: 유지. heading ratio NEWS 2.67(기록 2.67), TO-DO 2.72. FE 추천 레포 이름 굵기와 완료 시각 숫자 폭이 달라 시안 값으로 되돌렸다.
- Color: 유지.
- Layout: 유지. 예외 하나 — AI 와 World 가 모두 많은 날(12-11) 1440 에서 AI | World 를 나란히, GitHub 를 아래 전체 폭에 둔다. 시안(`?view=news&state=many`)은 GitHub 가 오른쪽 단이다.
  - 나은 점: GitHub 아래 약 540px 빈 공간과 잘린 레포 이름 두 개가 없어진다.
  - 어긋난 점: DIRECTION 「세 판이 동시에 보인다」가 깨진다. GitHub 판이 y 1048 에서 시작해 첫 화면 밖이다.
  - 적힌 근거가 없어 물었고, 사용자가 지금 배치로 정했다(「추천대로 두고」).
- PIN: 사용자 말 「PIN은 기존 화면 유지하자」에 따라 시안의 PIN 을 쓰지 않았다. 개편 전과 6개 상태 × 3개 폭에서 상자 위치 · 크기가 같다.

## Licenses
2026-12-15 에 각 저장소의 라이선스 파일로 확인했다.
- Do Hyeon — SIL OFL 1.1 (Google Fonts)
- Pretendard Variable 1.3.9 — SIL OFL 1.1, 예약 글꼴 이름 Pretendard (jsDelivr)
- Gothic A1 · JetBrains Mono — SIL OFL 1.1 (Google Fonts). PIN 화면만 쓴다. 개편 전부터 있었다
- react-bits `LatticeLoader` · `SpringCheck` — MIT + Commons Clause. 앱의 일부로 쓰는 것은 되고 부품 자체를 팔거나 다시 배포하는 것은 안 된다. 개편 전부터 있었다. **조건 미충족: 저작권 · 허가 문구를 사본에 함께 두어야 하는데 레포에 없다**
- 아이콘과 로고 — 직접 그린 SVG
- 새 npm 의존성 없음. react-bits `StarBorder` 는 더 쓰지 않아 지웠다

## Not verified
- 실제 iPhone: 안전 영역, 주소창이 접힐 때의 하단 탭 바, 저전력 모드. 훑기는 Chromium 의 실제 터치 이벤트로만 확인했다.
- Safari · Firefox: e2e 와 캡처 모두 Chromium 이다.
- 실제 Supabase 데이터: 표본 응답으로만 확인했다.
- 하늘 띠 위 글자의 대비 숫자, 오류 카드의 측정값(위 Measurements).
- Q9 N/A: 마우스를 올렸을 때의 움직임과 시트가 열리고 닫히는 시간은 캡처로 볼 수 없다. Q9 추가 질문도 같다.
- Q11 N/A: PIN 오류 · 잠금은 검수자가 캡처로 보지 못했다. 동작은 e2e 가, 모습은 개편 전과의 비교가 다룬다.
- 3차에서 고친 두 곳(시간 칸 문구, 안내 글자 색)은 따로 검수자를 거치지 않고 만든 사람이 캡처로 확인했다.

## Rounds
- 1차: 결함 18개(major 1). 고침 — 챙길 것 잘림, 단 폭 흔들림, 달력(화살표 · 캡션 · 폭), 수정 시트 간격 · 아이콘 · 칸 이름, 로딩 격자 밝기, 레포 이름 굵기, 시각 숫자.
- 2차: 8개 중 6개 해결 확인, 2개 일부 남음. 데스크톱 달력 화살표가 검은 삼각형으로 보인 것은 고치기 전에 찍은 낱장이었다 — 다시 찍어 확인. 시간 칸에 이름이 없어진 것과 링크 안내 글자가 흐린 것은 고침.
- 3차: 고친 곳과 360 · 768 폭 확인, 측정 · 패턴 검사 다시 실행. 전체 e2e 112개, 단위 시험 209개, `pnpm check` · `typecheck` · `build` 통과.

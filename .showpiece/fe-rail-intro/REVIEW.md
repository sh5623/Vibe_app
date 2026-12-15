# Review

## Summary
- 여는 법: `pnpm dev` 후 http://localhost:5173/fe-rail (지금 dev 서버가 떠 있다). 홈(`/`)의 fe-rail 카드와 `/dev` Selected Work 카드도 이 주소로 온다.
- 시그니처: 첫 화면 터미널에서 주황 선택지 «풀 자동 (추천)» · «예»를 직접 두 번 누르면 단계 띠가 칠해지고 승인 0 / 2 → 2 / 2, 드래프트 PR #42 창이 뜬다. «구현만» · «아니요»는 실제 fe-rail처럼 멈추고 «다시 고르기», «스펙 수정»은 같은 질문을 다시 묻는다. 모션 줄이기면 끝난 상태로 시작하고 «처음부터 다시»로 즉시 눌러 볼 수 있다.
- 패스 체크(2회차, 새 컨텍스트 리뷰어): 10 Yes of 10 answered, 2 N/A. 고른 시안 대비 시그니처 · 서체 · 색 · 배치 모두 Kept.
- 남은 것: 영어 h1이 1440에서 네 줄 → 한/EN 전환 때 왼쪽 단이 약 128px 밀린다(BRIEF «레이아웃이 튀지 않고»와 부분 충돌). 사용자 결정(2026-12-15): «그대로 두자» — 문구 · 크기를 바꾸지 않는다. 측정 `contrast-body` 1건은 장식 구름이라 이유를 적고 둔다.

## Measurements
3회차 `captures/review-3/fe-rail/measure.json`(1440 · 768 · 390): 9 pass, 1 needs-reason, 0 n/a. 1 · 2회차 보고는 `captures/review-1/fe-rail/measure.json` · `captures/review-2/fe-rail/measure.json`.
- `contrast-body` 1.45 (기준 4.5) — needs-reason, 둔다: 대상은 하늘의 글자 구름 `pre`(`aria-hidden`, 선택 · 포인터 불가)로 읽는 글이 아니라 장식이다(WCAG 1.4.3 장식 예외). 진단: 측정 스크립트 사본에서 `aria-hidden` 요소만 빼고 다시 재면 최저 본문 대비 4.84(스펙 칩, 잉크 on 파랑)로 10 pass — 이 진단은 scratchpad 사본으로 잰 것이고 공식 결과가 아니다. 1회차 진단에서 스펙 칩 흰 글자 3.52를 찾아 잉크로 고쳤다.
- `heading-ratio` pass 5.63 — 주의: 스크립트가 본문을 글자 수가 가장 많은 크기(구름 11px)로 잡았다. 구름을 빼면 14px 기준 4.42, 실제 문단 본문 17px 기준 1440에서 3.64(1600 이상 4.05). DIRECTION 의 h1 크기 그대로이며 이유는 `DIRECTION.md` Type 에 적었다.
- 측정이 보지 않는 «누른 뒤» 상태(선택지 · 멈춤 안내 · PR 창 · 복사 실패 문구 · 회귀 테스트 판)의 색 조합 20쌍을 따로 계산: 최저 5.59(보조 글자 on 하늘).

## Pattern scan
`node <skill dir>/scripts/slop-scan.mjs app/routes/fe-rail.tsx app/routes/fe-rail` — `direction.json` 의 `acceptedPatterns` 가 비어 있어 `--accepted` 없이 실행. 1 · 2 · 3회차 모두 0건(exit 0).

## Pass check
2회차 답(새 컨텍스트 리뷰어, `captures/review-2/` — `fe-rail/` + 누른 뒤 상태 `fe-rail-states/`):
- Q1 Yes — 첫 화면 오른쪽 터미널이 README 실행 기록을 흘리고 주황 «풀 자동»을 바로 누를 수 있다(`fe-rail-states/1440-ask1.png`).
- Q2 Yes — 시그니처 하나: 두 번 누르면 PR #42 창 + 승인 2 / 2(`1440-done.png`).
- Q3 Yes — «사람은 두 번만 답한다»를 그대로 연기하고, 다른 선택지는 실제처럼 멈춘다(`1440-stop.png`).
- Q4 Yes — Black Han Sans 제목 · Wanted Sans 본문 · Space Mono 터미널(`font-family-count` 3).
- Q5 Yes(DIRECTION 비율로 판단) — h1 61.92px · line-height 1.04. 17px 본문 대비 3.6배임을 리뷰어도 적음.
- Q6 Yes — 강조색은 귤색 하나(PR 선택지 · 승인 매듭 · 카운터 · 복사 버튼), 구간 색은 칩에만(1회차 예외였던 회귀 테스트 판 해소).
- Q7 Yes — 첫 화면 5:7 → 칩 줄 + 2 × 2 기운 창 → 전폭 훅 창 → 설치 5:7 → 전폭 CHANGELOG 창 → FAQ 5:7(1회차 No 해소).
- Q8 Yes — 에이전트 15개 · 실제 모델명 · 실제 훅 이름 · 실제 설치 명령, 버전은 «최근 변경»에만.
- Q9 Yes — 대화형 요소 최장 150ms, 모션 줄이기 때 도는 애니메이션 0, 줄이기 캡처는 끝난 상태.
- Q9 extra(나갈 때가 들어올 때보다 짧은가) N/A — 정지 캡처로는 잴 수 없음. 코드상 PR 창 사라짐 200ms < 나타남 360ms(`Not verified` 참고).
- Q10 Yes — 390 가로 넘침 없음, 에이전트 창 · 훅 한 단, 시그니처 유지(터미널 아래 PR 창).
- Q11 N/A · Q12 N/A — 한두 번 보고 설치를 정하는 소개 페이지(BRIEF Users and frequency).
- Count: 10 Yes of 10 answered, 2 N/A.
- 3회차는 바닥글 링크 여백과 선택자 표기(`:where()`)만 바뀌어 패스 체크를 다시 돌리지 않았다 — 바닥글은 `captures/review-3/fe-rail/390/step-08.png` 에서 직접 확인.

## Fidelity to chosen concept
- Signature move: Kept — README 줄, 첫 선택지만 주황, 구현만 → 멈춤 + 다시 고르기, 스펙 수정 → 다시 묻기, 매듭 · 승인 0 / 2 → 2 / 2, 기울어진 PR #42 창. «풀 자동» 맥박은 DIRECTION 대로 정지 테두리.
- Type: Kept — 같은 세 서체 · 크기 · 굵기 · 줄 간격. 바꾼 것: 본문 `keep-all`(1회차 리뷰), 줄바꿈 금지를 «fe-rail» 낱말에만(영어 넘침 방지). 남음: 영어 h1 네 줄.
- Color: Kept — 하늘 · 옅은 하늘 · 눈 · 흰 창 · 귤색 위치가 같다. 바꾼 것: 스펙 칩 글자 흰색 → 잉크(대비), 회귀 테스트 판을 짙은 판에서 옅은 하늘 판으로(1회차 Drifted → 2회차 Kept).
- Layout: Kept — 첫 화면 5:7, 960 이하 한 단, 창이 그릇. 바꾼 것(모두 `DIRECTION.md` Layout principles 에 기록): «최근 변경» 전폭 창, 안내 문구를 PR 창 왼쪽에 두 줄, ← Home 모바일 유지, 960 이하 PR 창 겹침 없음 · 620 이하 기울기 없음, 언어 버튼 44px.

## Licenses
- Black Han Sans — SIL OFL-1.1 — Google Fonts(`fonts.googleapis.com/css2?family=Black+Han+Sans`), `app/routes/fe-rail.tsx` 의 `links()` 에서 불러옴. 제목(h1 · h2).
- Space Mono 400 · 700 — SIL OFL-1.1 — Google Fonts(같은 요청), 터미널 · 라벨 · 명령어.
- Wanted Sans Variable v1.0.3 — SIL OFL-1.1 — jsDelivr(`cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3`), 본문. /dev 와 같은 주소.
- 새 npm 의존성: 없음(0개). 이 페이지는 더 이상 framer-motion 을 쓰지 않는다(프로젝트 의존성은 그대로).
- 아이콘 · 이미지 파일: 없음. 하늘의 글자 구름은 페이지 코드가 그 자리에서 만든다(Conductor 에서 «글자로 그린 구름» 이라는 생각만 빌림, 코드 · 그림은 가져오지 않음).
- 문구 · 데이터: 공개 레포 sh5623/fe-rail v1.23.1 README(MIT, 사용자 본인 프로젝트).
- 리뷰 확인(2026-12-15): `app/routes/fe-rail.tsx` `links()` 가 불러오는 것은 위 세 서체(Google Fonts 1요청 + jsDelivr 1요청)뿐이고, `package.json` 의존성은 바뀌지 않았다. 모두 OFL-1.1 · MIT 로 이 프로젝트가 따로 지킬 조건 없음.

## Not verified
- Q9 extra(나갈 때가 들어올 때보다 짧은가): 캡처로는 보이지 않음. 코드 기준 PR 창 사라짐 200ms < 나타남 360ms, 선택지 · 멈춤 안내 · 터미널 줄은 즉시 사라진다 — 화면으로 잰 값은 아니다.
- 실제 기기에서만 보이는 것: iOS Safari 주소창이 접히고 펴질 때 첫 화면 높이, 저전력 모드에서 터미널 줄 타이밍, 실제 휴대폰에서 주황 선택지 누르기 감.
- 클립보드: 허용(복사됨 + 실제 클립보드 내용) · 거부(실패 문구 + 명령 선택)를 Playwright 로 확인했지만, 거부는 `navigator.clipboard` 를 가짜로 바꿔 재현한 것이다 — 실제 브라우저의 권한 거부 화면은 보지 않았다.
- 키보드만으로 끝까지 가기: 선택지 · 다시 고르기에 초점이 옮겨 가는 것은 클릭 뒤에만 확인했고, Tab 키 순회 전체는 돌려 보지 않았다.
- 폰트 CDN(Google Fonts · jsDelivr)이 막힌 네트워크에서의 대체 서체 화면.

## Rounds
- 빌드 확인(리뷰 전): 주 버튼 글자 안 보임 · 여백 0(범위 CSS 초기화 우선순위), 1440 PR 창이 안내 문구를 가림, 영어 h1 넘침, «최근 변경» 백틱 노출, 에이전트 창 늘어남, 구역 여백 겹침, 768 훅 칸 좁음, 언어 전환 뒤 초점 튐 — 모두 고침.
- 1회차: 측정 9 pass / 1 needs-reason(구름). 진단으로 스펙 칩 3.52 발견 → 잉크로. 리뷰어 9 Yes of 10 — Q7 No(같은 5:7 세 번), 회귀 테스트 판 색 이탈, 한국어 낱말 중간 끊김, 390 PR 창 겹침 · 기울기, 영어 h1. → 영어 h1 빼고 모두 고침.
- 2회차: 리뷰어 10 Yes of 10, 네 항목 Kept. 남은 지적: 영어 h1 / 언어 전환 밀림, 390 바닥글 줄 간격 → 바닥글 고침.
- 3회차: 바닥글 · 선택자 `:where()` 정리 뒤 캡처 · 측정 · 스캔 재실행 — 9 pass / 1 needs-reason(구름, 이유 기록), 스캔 0. 복사 세 상태 · FAQ · 스킬 바로 가기 동작 확인. 열린 것: 영어 h1 네 줄 — 사용자 «그대로 두자»(2026-12-15)로 닫음.

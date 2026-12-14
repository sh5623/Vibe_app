# Direction

## User's choice
> A안이 괜찮은데 C안의 부드러운 컬러톤이나 landing 타임라인처럼 표출해서 스크롤시 자연스럽게 화면이 노출되는게 마음에 들어
> 추가로 지금 A안 C안 자체도 소개로 쓰는것도 괜찮은거 같아. /Users/seungho/Documents/showpiece/.showpiece/landing/concepts/a/index.html 이거는 코덱스 통해서 진행해본건데 이것도 괜찮아서 샘플등 소개로 쓰기에 좋은거 같아
> /Users/seungho/Documents/showpiece/index.html
> 잘만들어졌다. 추가로 You Pick 부분에서 시안 B로 선택하고 하단에 B시안이 나오게 하자 애니메이션 동작도 나오게 하단 screen out에도 a,b,c선택해서 볼 수 있게도 했으면 좋겠어.열어 보기도 2번 방법으로 진행하자

## Chosen concept
a + c 혼합 «Sticker board × Timeline» — a의 스티커 보드 스토리를 c의 파스텔 빛과 검은 타임라인 패널 위에서 펼친다. You pick 단계에서 데모 시안 b(Cone pack)를 고르고, Build·Check 단계에서 b가 실제로 돌아간다. 끝 구간에서 a·b·c를 바꿔 3폭으로 보고, 샘플 구간에서 시안 a·c와 Codex 구현 페이지를 연다. 사본: `chosen/index.html`, 설명: `chosen/concept.json`.

## Signature move
스크롤하면 고정된 보드에 에이전트의 진행이 카드·배지·스티커로 붙고(요청 → 질문 → 레퍼런스 → 시안 셋 → «PICK!» b → 실제로 돌아가는 b → 실측 스티커), 바닥 검은 타임라인의 재생 헤드가 함께 움직이며(끌어서 이동 가능), 보드 뒤 파스텔 빛이 단계마다 바뀐다.

## Type
- Work Sans (Google Fonts, OFL 1.1) — 제목·본문. 히어로 h1 500 · clamp(60px, 9vw, 150px) · line-height 0.86 · letter-spacing −0.05em. 단계 제목 500 · clamp(46px, 6.2vw, 100px) · 0.88 · −0.045em. 구간 제목 500 · clamp(48px, 7.4vw, 124px) · 0.88 · −0.05em. 본문·리드 400 · clamp(17px, 1.45vw, 21px) · 1.45, 캡션 18px · 1.4. 버튼 600 · 15–17px.
- Boldonse (Google Fonts, OFL 1.1) — 스티커 단어·단계 번호·«why» 카드 제목·푸터 워드마크에만, 짧은 단어로. 제목 속 스티커 0.36–0.38em, 카드 제목 clamp(22px, 2vw, 30px) · 1.15, 워드마크 clamp(40px, 10.4vw, 170px) · 1.25. letter-spacing 0.
- Space Mono (Google Fonts, OFL 1.1) — 타임라인·라벨·설치 명령. 10–13px, 코드 15px · 1.6.
- 로딩: 라우트 `links` 에서 Google Fonts CSS2 한 줄(preconnect 포함), `display=swap`.

## Color roles
- base `oklch(0.975 0.006 85)` — 페이지 바탕(따뜻한 종이).
- board `oklch(0.955 0.01 85)` — 스토리 보드·카드 안 바탕.
- paper `oklch(0.995 0.003 85)` — 카드·창·내비 알약.
- ink `oklch(0.22 0.01 270)` — 글자, 주 버튼(GitHub), 판정 스티커.
- mute `oklch(0.48 0.01 270)` — 보조 글자.
- panel `oklch(0.2 0.008 270)` — 타임라인·설치 코드·푸터.
- 파스텔 강조 6색 — sky `oklch(0.8 0.11 235)`, violet `oklch(0.78 0.12 295)`, peach `oklch(0.85 0.1 50)`, pink `oklch(0.82 0.12 352)`, lime `oklch(0.9 0.16 125)`, mint `oklch(0.87 0.11 168)`: 스티커·배지·타임라인 클립·파스텔 메시 빛. 파스텔 위 글자는 언제나 ink.
- 시안 화면(데모 a·b·c, 샘플)은 자기 색을 그대로 둔다.

## Scale and spacing
- 바깥 여백 `--pad: clamp(20px, 4vw, 56px)`.
- 간격 단계: 6 · 8 · 10 · 12 · 16 · 22 · 28 · 36px. 구간 위아래 clamp(90px, 13vh, 150px).
- 모서리: 6(태그) · 10(버튼) · 12–14(창·카드) · 16–20(타임라인·코드·why 카드) · 26(결과 카드).
- 보드 장면 안 요소는 컨테이너 단위 `--u: min(1cqw, 1.25cqh)` 로 크기를 정한다.

## Motion budget
- 수준 M3(스크롤 연동 스토리 한 개).
- 스크롤 연동: 보드 요소가 들어올 때 불투명도 0.55s, 위치·회전 0.8s 스프링; 파스텔 빛 색 전환 1.2s; 재생 헤드·샘플 창 안 화면 흐름·결과 카드 기울기는 스크롤에 직접 묶음(전환 시간 없음).
- 반응(호버·클릭·탭 전환)은 0.4s 이하: 버튼 0.3s, 카드 0.4s.
- 상시: 히어로 알림 카드가 5–7.5s 주기로 살짝 떠다님, 마우스를 따라 0.6s 기울기(마우스일 때만).
- Build 단계에 들어설 때마다 데모 b를 다시 불러 그 페이지 자신의 2.4s 가열 애니메이션이 다시 나온다.
- `prefers-reduced-motion`: 모든 transition·animation 끔. 스토리는 일곱 장면을 정지 보드로 차례로 쌓고(보이지 않는 장면의 iframe은 제거), 결과 카드 기울기 0, 샘플 창은 첫 화면에 고정. 데모 b는 자체 규칙대로 1,222°C 정지 상태로 뜬다.

## Layout principles
- 전체 폭 구간 + 바깥 여백 `--pad`. 내비는 위에 떠 있는 알약 세 개(로고 · 링크 · GitHub).
- 스토리는 페이지에 하나뿐: 100svh 고정 보드, 캡션 왼쪽 아래, 장면 오른쪽(왼쪽 35%부터), 타임라인은 보드 아래쪽 전체 폭. 760px 이하에서는 장면이 위, 캡션이 그 아래, 타임라인이 맨 아래.
- 카드·스티커는 −2°…+2°(배지·스티커는 최대 ±14°) 기울기, 호버하면 0°로 펴진다.
- 시안 화면은 언제나 브라우저 창 틀(점 세 개 + 주소) 안에 넣는다. 3폭은 1440 · 768 · 390 순서, 높이를 맞춘다.
- 주 버튼은 GitHub 하나(검정). 보조 버튼은 테두리만.

## Accepted patterns
- `purple-blue-gradient` — 보드·히어로·결과 카드 뒤의 파스텔 메시 빛. 사용자가 고른 «C안의 부드러운 컬러톤» 자체이고, 단계마다 색이 바뀌는 스토리 장치라서 유지한다.

## Not doing
- 사진·영상·3D 라이브러리 없음(레포 그림·데모 시안·캡처만).
- 시안 b «Infinite canvas»(어두운 캔버스·카메라)와 c의 도트 워드마크(`gradient-text`)는 쓰지 않는다.
- 다크 모드, 한국어 문구 없음(페이지 문구는 영어, 짧게).
- 새 의존성 없음 — framer-motion 대신 CSS + 스크롤 핸들러로 클래스만 바꾼다.
- 기존 소개 페이지들과 톤을 맞추지 않는다(사용자 말).

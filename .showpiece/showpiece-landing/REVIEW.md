# Review

## Summary
- 여는 법: `pnpm dev` 후 `/showpiece`(이번 검수는 포트 5180). 배포 후 https://vibe-app-omega.vercel.app/showpiece — 아직 커밋·배포 전.
- 한 방: 스크롤하면 스티커 보드에 질문 → 레퍼런스 → 시안 셋 → 고르기(b) → 실행 중인 b → 실측 스티커가 차례로 붙고, 아래 검은 타임라인의 재생 헤드가 함께 움직인다. 타임라인은 끌거나 ←/→·Home·End 로 옮길 수 있다.
- 패스 체크(1라운드, 새 눈 리뷰어): 답한 10개 중 Yes 9, N/A 2. 유일한 No(Q9 — 모션 줄이기에서 결과 카드 기울기 남음)는 2라운드에서 고쳤다.
- 실측 2라운드: 10 pass(폭 순서 1440 먼저·390 먼저 둘 다). 패턴 스캔 0건.
- 남은 것: 실기기 확인.

## Measurements
- 2라운드 `captures/review-2/measure-1440-first.json`·`measure-390-first.json`: 10 pass, 0 needs-reason, 0 n/a. 1라운드 `captures/review-1/showpiece/measure.json` 도 10 pass.
- 경계값: motion-duration 400ms = 한도 400ms(스티커 반응). DIRECTION 의 «반응 ≤0.4s» 그대로.
- measure.mjs 의 한계를 보충한 직접 측정(`scratchpad/cxv/ovf.mjs` 방식): 가로 넘침 1440·768·390 모두 0. 44px 미만 터치 영역 — 1라운드에서 1440·768 내비 링크 3개가 41px(measure 는 390 에서만 재서 못 잡음) → `min-height: 44px` 로 고쳐 2라운드 0개.
- 모션 줄이기: 첫 폭에서만 재는 한계 때문에 390 을 먼저 두고 다시 잼 — 정상 4개 → 줄이기 0개.

## Pattern scan
- `node slop-scan.mjs app/routes/showpiece.tsx app/routes/showpiece --accepted purple-blue-gradient` → exit 0, 발견 0건(1·2라운드).
- purple-blue-gradient 는 사용자가 고른 파스텔 메시(시안 c 에서 섞어 온 것)라 accepted.

## Pass check
1라운드 — 코드·대화를 보지 않은 리뷰어 에이전트가 `captures/review-1/`·BRIEF·DIRECTION·chosen 만 보고 답함.
- Q1 Yes — 첫 화면에 실행 중인 b 창과 Ask/Scout/Check 알림 카드(`1440/full.png`).
- Q2 Yes — 한 방은 스크롤 스티커 보드 + 타임라인 하나(`1440/step-01~05`).
- Q3 Yes — «고르다»를 그대로 연기(`1440/step-04` PICK! b, a·c 회색).
- Q4 Yes — Work Sans·Boldonse·Space Mono 역할 분리, font-family-count 3.
- Q5 Yes — heading-ratio 7.62, line-height 0.86.
- Q6 Yes — 파스텔은 스티커·배지·클립·메시, 버튼·탭은 ink/paper.
- Q7 Yes — 구간마다 배치가 다름, 아이콘 3카드 줄 없음.
- Q8 Yes — 실제 수치·설치 명령·레퍼런스 이름.
- Q9 No → 2라운드에서 고침 — 모션 줄이기에서 결과 카드 기울기가 남아 있었다. `@media (prefers-reduced-motion: reduce)` 에서 `.final-shot { transform: none }`. 확인: `captures/review-2/showpiece/1440-reduced/step-06.png` 평평함.
- Q9 extra(나가기가 들어오기보다 짧은가) N/A — 정지 캡처로는 시간을 볼 수 없음.
- Q10 Yes — 390 에서 넘침 없음, 한 방 유지. 리뷰어가 짚은 흠 2개(390 Scout 배지가 요청 카드를 가림, 390 설치 명령이 단어 중간에서 끊김)는 2라운드에서 고침.
- Q11·Q12 N/A — 한두 번 보는 소개 페이지(BRIEF «Users and frequency»).
- 합계: 답한 10개 중 Yes 9(2라운드 수정 후 10), N/A 2.
- 2라운드 확인은 같은 리뷰어를 다시 돌리지 않고, 고친 항목만 내가 캡처로 대조했다.

## Fidelity to chosen concept
- 한 방·서체·색·배치: 리뷰어 판정 모두 Kept(`1440/step-01~08` 대 `captures/chosen-ref/` 같은 위치, 페이지 높이 11297 대 11384px).
- 의도한 차이: 타임라인 안내 «drag to scrub» → «drag or use ← →»(키보드 조작 추가), 시안 전용 «Concept preview: show the failed-copy state» 링크 제거.
- 고른 뒤 사용자가 바꾼 것(드리프트 아님): «You Pick 부분에서 시안 B로 선택하고 하단에 B시안이 나오게 하자 애니메이션 동작도 나오게 하단 screen out에도 a,b,c선택해서 볼 수 있게도 했으면 좋겠어» — 고르기 b·실행 중인 b·결과 a/b/c 전환. «/Users/seungho/Documents/showpiece/index.html» — 세 번째 샘플을 Codex 구현 페이지로.
- 시안에서 넘어온 흠 2개(768 판정 스티커 잘림, 내비 «View on GitHub» 단어 간격)도 고침.
- 검수 뒤 사용자가 바꾼 것: «you pick에서 마우스 커서랑 you 글자가 눈에 잘 안들어온다 thr proof deck codex의 마우스 커서 형태로 변경하자» — 고르기 커서를 라임 화살표 + «You» 꼬리표(Codex proof deck 의 커서 모양)로. «코덱스 버전도 …/concepts/a/index.html 여기 html파일이 있는데 이거 옮겨서 클로드처럼 단순하게 표출해주면 안돼?» — 세 번째 샘플을 GitHub Pages 대신 Codex 시안 a 사본으로(같은 사이트에서 열림).
- 그 뒤 사용자가 더한 것: «screen out 영역 C long night에 스크롤시 온도 변하면서 뒷 배경 색 변하는것도 B안처럼 보여주게할 수 있어?» — 결과에서 c 를 고르면 액자 안 시안 c 문서를 6초 동안 스스로 스크롤해, 콘 6 이 눕는 장면(1,222°)까지 한 번 진행하고 멈춘다. 시안 b 의 «도착하면 콘 6 까지 한 번» 과 같은 몫. 동작 줄이기 설정이면 재생하지 않는다(시안 c 도 그때는 장면 목록으로 바뀜).

## Licenses
<!-- Recorded during build: one line per font, icon set, component and library, with its license. The review step checks each line against what the code loads and completes it. -->
- Work Sans — 제목·본문 — 라우트 `links` 의 Google Fonts CSS2 — SIL OFL 1.1 — 등급표(resources.md)에 따로 없음 — https://fonts.google.com/specimen/Work+Sans/license
- Boldonse — 스티커 단어·단계 번호·워드마크 — 같은 Google Fonts 요청 — SIL OFL 1.1 — https://fonts.google.com/specimen/Boldonse/license
- Space Mono — 타임라인·라벨·설치 명령 — 같은 Google Fonts 요청 — SIL OFL 1.1 — https://fonts.google.com/specimen/Space+Mono/license
- Lucide React (`ArrowRight`, `ArrowUpRight`) — 버튼 화살표 — 프로젝트에 이미 있는 의존성(새로 설치 안 함) — ISC — https://lucide.dev/license
- 데모 시안 a·b·c (`public/showpiece-assets/demo/*.html`) — 스토리·결과 구간의 라이브 화면 — showpiece 레포 `examples/demo-job/concepts/*/index.html` 를 그대로 복사 — MIT(showpiece 레포, 사용자 본인 저작) — https://github.com/sh5623/showpiece/blob/main/LICENSE. 이 페이지들이 스스로 불러오는 서체: IBM Plex Sans·Martian Mono(a), Anton·Work Sans(b), Gloock·Newsreader(c) — 모두 Google Fonts, SIL OFL 1.1.
- 샘플 페이지 3개 (`public/showpiece-assets/samples/*.html`) — 이 일의 시안 a·c 사본(자산 경로만 `../` 로 고침)과 Codex 시안 a 사본(showpiece 레포 `.showpiece/landing/concepts/a/index.html`, 데모 경로만 `../demo/` 로 고침) — 서체 Boldonse·Work Sans(a), Syne·Karla·Space Mono(c), Archivo·Public Sans(Codex a), 모두 Google Fonts, SIL OFL 1.1.
- 그림: `concept-board.png`·`review-captures.png` — showpiece 레포 그림(MIT). `demo-b-1440.png`·`samples/*.jpg` — 데모 시안 b, 이 일의 시안 a·c, Codex 구현 페이지(showpiece 레포 `index.html`)를 Playwright 로 캡처한 것. 남의 사이트 캡처는 쓰지 않았다.
- 새 pnpm 의존성: 없음.

## Not verified
- 실기기: iOS 주소창이 접히고 펴질 때 800svh 스토리·고정 보드, 저전력 모드, 실제 손가락 끌기. Chromium 만 썼고 Safari·Firefox 는 보지 않았다.
- 상호작용은 캡처가 아니라 스크립트로 확인(`scratchpad/ix.mjs`, 390·1440): 복사 성공·실패(명령 선택됨)·탭 전환 시 초기화, 타임라인 키보드 0→1→6·끌기 → 4단계, 결과 a/b/c 전환 시 세 iframe 모두 바뀜, 콘솔 오류 0. 호버 반응은 확인하지 않았다.
- capture.mjs 밀집 캡처가 한 번에 30장으로 잘려(1라운드 900→3800px 에서 멈춤) 2라운드는 두 번(900–3800, 3900–6800)으로 나눠 찍었다.
- measure.mjs 는 글자 opacity 를 대비에 넣지 않는다. 이 페이지 본문엔 opacity 를 낮춘 글자가 없어 영향 없다고 봤지만 자동 확인은 아님.
- 배포본(Vercel)에서는 아직 보지 않았다.

## Rounds
- 1라운드: 실측 10 pass, 스캔 0, 리뷰어 Yes 9/10(Q9 No) + 흠 4개(390 배지 겹침, 390 명령 끊김, 768 판정 스티커 잘림, 내비 단어 간격) + 직접 측정으로 1440·768 내비 링크 41px 발견.
- 2라운드: 6건 모두 고침 → 실측 10 pass(두 폭 순서), 스캔 0, 넘침·작은 터치 영역 세 폭 모두 0, 고친 항목 캡처 대조, 상호작용 스크립트 통과.
- 3라운드(사용자 요청 2건 반영 뒤): 실측 10 pass(390 먼저, `captures/review-3-measure.json`), 스캔 0, 넘침·작은 터치 영역 세 폭 0, 고르기 장면 1440·390 캡처 확인, proof-deck 사본 1440·390 에서 오류 0·실패 요청 0·데모 iframe 3개 로드, `pnpm check`·`typecheck`·`test`(223)·`build` 통과. 새 눈 리뷰어는 다시 돌리지 않았다.

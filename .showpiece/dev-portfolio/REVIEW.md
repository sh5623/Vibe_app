# Review

## Summary
/dev 를 고른 시안 «Live edit · soft»대로 다시 만들었다. 이름표 단 Claude·Codex 커서가 역할 줄과 스티커, Selected Work 의 색 카드를 직접 골라 고친다. 2회차에서 측정 10개 모두 pass, 패턴 스캔 0건, 패스 체크 10 Yes / 10(N/A 2), 시안 대조 4개 모두 Kept.
- 1회차의 큰 문제: 1440 캡처에 Claude 가 보이지 않았다(한 방 Drifted). 원인은 두 가지였다. ① 전체 페이지 캡처가 보내는 `(max-width: 899px)` change 이벤트에 값이 그대로인데도 엔진을 다시 걸었다. ② 히어로를 벗어난 뒤에도 Claude 가 역할 문구를 끝까지 치느라 Work 정리에 늦게 왔다. 둘 다 고쳤다.
- 사용자 추가 요청(모바일 역할 줄이 두 줄로 바뀌며 화면이 늘어남)은 역할 줄 글자 크기에 상한을 두고 줄바꿈을 없애 해결했다. 320–1440 에서 세 문구 모두 한 줄이다.

## Measurements
`measure.mjs`, widths 1440·768·390, `direction.json` 기준.
- 1회차(`captures/review-1/dev/measure.json`): 9 pass, 1 needs-reason. `contrast-body` 4.34 < 4.5 — 라임 Contact 위 파랑 프레임 이름 «contact»(#3263c3 on #c6f073).
  → 파랑을 `oklch(0.52 0.16 262)` 에서 `oklch(0.47 0.16 262)` 로 진하게 했다. DIRECTION.md Color roles 와 direction.json accentColors 도 갱신.
- 2회차(`captures/review-2/dev/measure.json`): **10 pass, 0 needs-reason, 0 n/a.** contrast-body 5.38 · contrast-large 6.47 · heading-ratio 10.33 · heading-line-height 0.9 · font-family-count 2(Wanted Sans Variable, JetBrains Mono) · accent-area 0 · motion-duration 250ms · tap-target ≥ 44×44 · overflow-x 0 · reduced-motion 0.
- 별도 측정(직접 쓴 Playwright 스크립트, 2026-12-14):
  - 역할 줄 높이 — 320/360/390/430/600/768/1024/1440 에서 세 역할 모두 한 줄(390: 26.7px 글자, 300px 폭 / 안쪽 310px). 390 에서 움직이는 동안 9초 동안 역할 줄 높이 29px 하나, 문서 높이 하나(바뀌지 않음).
  - 캡처 순서 재현 — 1440: 첫 화면에 Claude(역할 줄 끝)·Codex(스티커 옆). Work 에서 둘이 동시에 끌고 약 8.9초에 정리 끝. 엔진 재시작 0회. 390: 카드가 들어오면 번갈아 세우고, 2.5초 화면 밖에 있던 카드는 다시 기운다.
  - 터치(390, hasTouch·isMobile): 탭해도 «You» 커서가 뜨지 않는다.

## Pattern scan
`slop-scan.mjs app/routes/dev app/routes/dev.tsx --accepted cream-terracotta` — 1·2회차 모두 exit 0, 발견 0건. 받아들인 패턴은 `cream-terracotta`(DIRECTION.md Accepted patterns — 사용자가 고른 showpiece 크림 바탕).

## Pass check
리뷰어는 별도 에이전트(새 컨텍스트)다. 캡처·BRIEF·DIRECTION·chosen 만 읽었다.
- 1회차: 10 Yes / 10 answered, N/A 2(Q11·Q12 — 한두 번 보는 포트폴리오). 판정 밖 결함 4건을 적었다.
  1. 커서 층·선택 박스가 위 바를 덮는다 → 바 z 55 > 커서 층 50 으로 고쳤다.
  2. 화면에 붙어 다니는 Work 토스트가 카드 글을 가린다 → 보드 위 흐름 안 상태 줄로 옮기고 클릭이 통과하게 했다.
  3. 라임 Contact 위에서 «You» 이름표가 묻힌다 → ink 테두리를 넣었다.
  4. 390 에서 토스트 문장과 실제 동작이 어긋난다 → Claude 지연을 고치면서 해소됐다.
- 2회차: **10 Yes / 10 answered, N/A 2.** Q1 첫 화면 커서 두 개(`1440/full.png`), Q2 Claude·Codex 동시 정리(`1440/step-06.png`), Q10 390 에서 작은 형태로 유지(`390/step-04.png`·`step-05.png`).
- Q9 extra(나가는 모션이 들어오는 모션보다 짧은지): 리뷰어는 N/A(정지 캡처). 코드 기준으로는 Yes다. 선택 해제는 즉시(0ms), 물러나기 480–600ms, 들어오기 560–760ms 다. 카드 이름 숨김/보임은 둘 다 0.2s 다.

## Fidelity to chosen concept
2회차 리뷰어 판정과 내 확인이 같다.
- **Signature move: Kept** — 역할 고쳐 치기, 스티커 돌리기·칠하기, 넓은 화면의 동시 정리 → 6.5초 조용하면 다시 흐트러뜨리고 다시 정리, 좁은 화면의 카드별 정리와 다시 기울이기.
- **Type: Kept** — h1 clamp(70px, 10.4vw, 176px) · 0.9, 서체 둘. 바뀐 것: 역할 줄이 모든 폭에서 한 줄. 사용자 요청: «추가로 모바일에서 React/ Next.js Developer랑 vue 관련일때 글자가 완성될때 갑자기 2줄로바뀌면서 화면이 늘어나 2줄로 안바뀌게 하자».
- **Color: Kept** — 바뀐 것: 파랑 0.52 → 0.47(대비 4.5:1), 내비 현재 구간에 라임(BRIEF 요구 기능).
- **Layout: Kept** — 바뀐 것은 셋이다.
  - 내비에 Stack 링크(BRIEF 요구).
  - Work 상태 줄이 시안의 보드 아래 sticky 에서 보드 위 흐름 안으로 옮겨졌다(1회차 결함 — 카드 글을 가림).
  - 커서 층이 위 바 아래로 지나간다.

  모두 DIRECTION.md 에 이유와 함께 적었다.

## Licenses
- **Wanted Sans Variable** — 제목·본문·버튼·한글 전부(`--dv-font-sans`). 설치: `app/routes/dev.tsx` 의 `links` 로 jsDelivr 웹폰트 CSS(`wanteddev/wanted-sans@v1.0.3 …/variable/split/WantedSansVariable.min.css`). 라이선스 **OFL-1.1**(GitHub 레포 라이선스 판정 `OFL-1.1` + 루트 `OFL.txt`, 2026-12-14 확인). 등급: resources.md 목록에 없음. 링크: https://github.com/wanteddev/wanted-sans/blob/main/OFL.txt — 조건: 글꼴 파일을 따로 팔거나 원래 이름으로 고쳐 재배포하지 않는다. 이 프로젝트는 CDN 에서 불러 쓰기만 하므로 충족.
- **JetBrains Mono 400/500** — 프레임 이름·크기 배지·칩·레이어 목록(`--dv-font-mono`). 설치: 같은 `links` 로 Google Fonts CSS. 라이선스 **OFL-1.1**. 등급: resources.md 목록에 없음. 링크: https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt — 조건은 위와 같고 충족.
- **lucide-react** (`ArrowUpRight` — 카드 «Open» 화살표) — 기존 의존성(새로 넣지 않음). 라이선스 **ISC**. 링크: https://github.com/lucide-icons/lucide/blob/main/LICENSE
- 새 pnpm 의존성: 없음. 연출(커서·카드 끌기)은 직접 쓴 TypeScript(`app/routes/dev/live-edit.ts`)로, 외부 라이브러리를 쓰지 않는다.

## Not verified
- Codex 가 스티커를 돌리거나 칠을 바꾸는 순간은 review 캡처에 잡히지 않았다. build 중 직접 찍은 390 캡처에서 «rotate 6°» 배지와 기울어진 React 스티커로 한 번 봤다.
- 나가는 모션 길이는 코드 값으로만 비교했다(위 Pass check). 녹화로 재지는 않았다.
- 실제 휴대폰(iOS Safari·Android Chrome)에서는 보지 않았다. Playwright Chromium 의 390 화면과 터치 에뮬레이션만 확인했다.
- 배포(Vercel) 빌드는 `pnpm build` 성공까지만 확인했다. 배포된 주소는 열어 보지 않았다.

## Rounds
- **1회차** — 측정 9 pass / 1 needs-reason(파랑 대비). 스캔 0. 패스 체크 10/10. 시안 대조에서 한 방 Drifted(1440 에 Claude 없음, 히어로 역할·스티커 변화 안 보임, 390 토스트 어긋남). 판정 밖 결함 4건.
  - 고친 것: 파랑 대비, 엔진 재시작 조건(값이 실제로 바뀔 때만), 첫 화면부터 커서 배치, 히어로를 벗어나면 고쳐 치기를 바로 끝내고 Work 로, 보드를 떠나면 다음 카드는 돌아올 때까지 대기, 바 z 순서, Work 상태 줄 위치, «You» 이름표 테두리, 오른쪽 끝 이름표 뒤집기.
  - 사용자 추가 요청: 역할 줄 한 줄 고정.
- **2회차** — 측정 10 pass. 스캔 0. 패스 체크 10/10. 시안 대조 4개 Kept. 남은 항목 없음(Not verified 만).

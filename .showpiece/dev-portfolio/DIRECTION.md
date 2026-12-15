# Direction

## User's choice
> B안이 좋다 근데 색감이 너무 없어 부드러운톤의 색감이 있으면 좋겠어 우리 showpiece처럼 vue.js frontend developer이부분도 조금 더 빠르게 전환되면 좋겠어. 그리고 about내용도 방금 업데이트해서 최신 문구 버전들 push해뒀으니 적용해주고 selected work에 fe-rail, e2e-rail 카드 양끝 조금씩 짤리고 있고 해당 카드들도 색감이 너무 부족해서 C안처럼 컬러가 들어갔으면 좋겠어. codex 커서로만 정리하지말고 claude 커서랑 동시에 정렬하게 하자 동작

> 좋다 근데 모바일일때는 selected work에 애니메이션 줄 방법 없을까? 추가로 웹에서도 selected work는 최초한번 정렬하고 끝나면 놓칠 수 있으니 정렬 후 일정시간 지나면 커서들이 나타나서 다시 흐틀게 만들고 다시 정렬하게하자

(2026-12-14. 첫 말은 시안 a·b·c 보드를 본 뒤, 둘째 말은 섞은 안 `chosen/index.html` 을 본 뒤. 섞은 안을 보여 줄 때 `cream-terracotta` 패턴과 railhead 카드 여부를 함께 물었고, 사용자는 «좋다»로 확정했다 — railhead 카드는 답이 없어 Work.tsx 의 다섯 장 그대로 둔다.)
- build 중 추가 요청(2026-12-14): «추가로 모바일에서 React/ Next.js Developer랑 vue 관련일때 글자가 완성될때 갑자기 2줄로바뀌면서 화면이 늘어나 2줄로 안바뀌게 하자» → 역할 줄은 모든 폭에서 한 줄이다(아래 Type).

## Chosen concept
b «Live edit» 에 showpiece 의 크림 바탕·파스텔 여섯 색과 시안 c 의 «카드 한 장 = 색 하나»를 섞은 **«Live edit · soft»**.
한 줄: 포트폴리오가 크림빛 디자인 캔버스가 되고, Claude·Codex 커서가 그 위에서 이 페이지를 직접 고친다.
사본: `chosen/index.html` · `chosen/concept.json`.

## Signature move
이름표 달린 Claude·Codex 커서가 페이지 요소를 직접 골라 고친다 — Claude 는 역할 문구를 골라 다음 역할로 고쳐 치고, Codex 는 스티커를 돌리거나 칠하며, Selected Work 의 색 카드는 둘이 동시에 끌어 정리한다.

## Type
- **Wanted Sans Variable** — 제목·본문·버튼·한글 전부. 변수 `--dv-font-sans`. 설치: 라우트 `links` 로 jsDelivr 웹폰트 CSS(`wanteddev/wanted-sans@v1.0.3 …/variable/split/WantedSansVariable.min.css`). 라이선스 OFL-1.1(build 에서 레포 LICENSE 로 확인해 REVIEW.md 에 기록).
  - 이름 h1: 800 · clamp(70px, 10.4vw, 176px) · lh 0.9 · 자간 -0.05em
  - 역할 줄: 700 · `min(clamp(34px, 5.6vw, 92px), 히어로 안쪽 폭 / 11.6)` · lh 1.04 · 자간 -0.045em · mute · 줄바꿈 없음. 가장 긴 «Vue.js / Nuxt.js Developer» ≈ 11em 이 한 줄에 들어가는 크기가 상한이라 390 에서 26.7px, 768 에서 43px, 1440 에서 80.6px(사용자 요청 — 고쳐 치는 동안 두 줄로 바뀌며 화면이 늘어나지 않게).
  - 구간 제목 h2: 800 · clamp(40px, 5.6vw, 84px) · lh 0.95 (Contact 는 clamp(52px, 8vw, 132px))
  - 카드 이름 h3: 800 · clamp(26px, 2.4vw, 36px) · 자간 -0.035em
  - 리드 clamp(17px, 1.4vw, 20px) lh 1.62 · 본문 17px lh 1.75 · 카드 설명 14.5px lh 1.7 · 스티커 800 clamp(18px, 1.7vw, 26px)
- **JetBrains Mono 400/500** — 프레임 이름·크기 배지·칩·레이어 목록, 11.5–12.5px, 소문자 그대로. 변수 `--dv-font-mono`. 설치: 라우트 `links` 로 Google Fonts. 라이선스 OFL-1.1.
- 두 서체 모두 `.dv` 범위 CSS 변수로 정의하고, 리뷰에서 계산된 `font-family` 와 `document.fonts` 로 실제 로드를 확인한다(사용자 요청).

## Color roles
- **base** canvas `oklch(0.955 0.01 85)` — 페이지 바탕(프레임 사이).
- **support** paper `oklch(0.995 0.003 85)` — 프레임 바탕. ink `oklch(0.22 0.01 270)` 글자·검정 버튼, ink-2 `oklch(0.32 0.01 270)` 색 카드 위 설명, mute `oklch(0.48 0.01 270)` 보조 글자·역할 줄, line `oklch(0.22 0.01 270 / 0.1)`.
- **파스텔(showpiece 값)** — sky `oklch(0.8 0.11 235)` · violet `oklch(0.78 0.12 295)` · peach `oklch(0.85 0.1 50)` · pink `oklch(0.82 0.12 352)` · mint `oklch(0.87 0.11 168)` · lime `oklch(0.9 0.16 125)`. 카드 다섯 장(sky·violet·peach·pink·mint 순), 숫자 타일, 스티커, 레이어 점, 배지(mint), 핵심 문장 형광펜·Contact 프레임·You 이름표(lime), 역할 선택 하이라이트(peach 60%).
- **accent** — 커서 색. Claude 선·화살표 `oklch(0.63 0.15 42)`(이름표 `oklch(0.76 0.12 45)`), Codex 선 `oklch(0.5 0.14 268)`(이름표 `oklch(0.79 0.09 268)`), 방문자 선택·프레임 이름·포커스 링·읽기 진행 막대 blue `oklch(0.47 0.16 262)`(시안의 0.52 에서 review 1회차에 대비 4.5:1 을 위해 조금 진하게). 이름표 위 글자는 ink.
- 라임은 내비의 현재 구간 표시에도 쓴다(BRIEF 의 «현재 구간 표시» 요구 — 시안에는 없던 기능).

## Scale and spacing
- 간격 단계: 4 · 6 · 8 · 10 · 12 · 16 · 24 · 28 · 32 · 44 · 56 px.
- 바깥 여백 `--dv-pad` clamp(12px, 2.4vw, 32px). 프레임 사이 34px(프레임 이름 자리 22px 포함).
- 프레임 안 여백: hero clamp(28px, 5vw, 72px) · about·work clamp(28px, 4vw, 56px) · contact clamp(48px, 8vw, 120px) × clamp(28px, 5vw, 72px).
- 모서리: 프레임·카드 18px · 타일·버튼 12px · 칩 6px · 배지·스티커·Open 알약 999px.
- 보드: 6열 격자, 카드는 2열 폭, 둘째 줄 두 장은 가운데(2–3열·4–5열). gap 44px × 20px. 900px 아래 2열, 560px 아래 1열.
- 터치 영역 최소 44px(내비 링크·버튼).

## Motion budget
M2.
- **반응(방문자 입력)** — 400ms 이내: 버튼·카드 호버 250ms(2–3px 떠오름, 카드 테두리), 방문자가 누른 요소의 선택 박스는 즉시, 포커스 링 즉시.
- **연출(미리 짠 장면, JS requestAnimationFrame)** — 방문자 입력에 대한 반응이 아니므로 400ms 규칙 밖: 커서 이동 480–820ms, 카드 끌기 600ms(카드가 커서를 따라 JS 로 움직인다 — CSS transition 을 쓰지 않는다), 역할 고쳐 치기 글자당 32ms·한 바퀴 약 3초, 스티커 회전·칠 전환 400ms(CSS).
- **Selected Work**: 넓은 화면(≥900px) — 보드가 30% 이상 보이면 Claude(1·3·5번)와 Codex(2·4번)가 동시에 정리 → 6.5초 동안 조용하면(보드가 보이고, 마우스가 보드 위에 없고, 카드에 포커스 없음) 다시 흐트러뜨렸다가 곧바로 다시 정리, 반복. 좁은 화면(<900px) — 카드가 45% 이상 들어올 때마다 번갈아 와서 바로 세우고, 화면 밖에 2.5초 있었던 카드는 다시 기울여 둔다. 흩어짐은 x 14–40px(안쪽으로만)·y 10–44px·회전 2–6°(좁은 화면 x 4–9px·회전 2.5–4°).
- 방문자가 요소를 누르면 두 커서가 3.2초 기다린다. 커서 하나는 한 번에 한 가지 일만 한다.
- 움직이지 않는 것: 본문 글자, 내비, 구간 위치. 카드는 흐트러진 동안에도 눌린다.
- **prefers-reduced-motion**: 커서·선택 박스·연출 없음, 카드는 정리된 상태, 역할 줄은 첫 역할로 고정(세 역할은 화면 읽기용 문장으로 모두 제공), 토스트는 정적 문장. 모든 내용이 그대로 보인다.
- 모션 줄이기에서는 Work 상태 줄도 숨긴다(시안과 같게). 히어로 토스트만 정적 문장으로 남는다.
- 두 커서는 첫 화면부터 히어로 위에 있다(Claude 는 역할 줄 끝, Codex 는 첫 스티커 옆). 히어로가 화면을 벗어나거나 보드 일이 생기면 고쳐 치던 역할은 남은 글자를 한 번에 채우고 바로 Work 로 간다.

## Layout principles
- 페이지는 크림 캔버스 위의 종이 프레임들(hero · about · selected work · contact). 각 프레임 왼쪽 위 바깥에 소문자 모노 이름(hero 는 «hero — 현재 폭»).
- 위에 붙는 바: 워드마크 `SH.DEV` + 문서 이름 «/dev · portfolio» · 함께 편집 중인 얼굴 셋(C·X·Y) · 구간 링크(현재 구간 표시) · GitHub. 바 아래 가장자리에 읽기 진행 막대.
- 히어로는 왼쪽 정렬. 스티커 무리는 1180px 이상에서 프레임 오른쪽 아래, 그 아래 폭에서는 버튼 아래 한 줄.
- About 프레임: 왼쪽 본문(About 2·3문단) + 숫자 타일 네 개, 오른쪽 레이어 패널(기술 스택, 2열, 주력 표시 유지). 900px 아래 위아래. About 1문단은 히어로 리드, 4문단은 Work 소개.
- Work 프레임: 제목 + 소개 문단, 아래 색 카드 보드. 카드 전체가 하나의 링크(앱 안 이동). 흩어진 카드는 보드 안쪽으로만 비켜서 프레임 밖으로 잘리지 않는다.
- 커서 레이어는 페이지 위에 겹치되 포인터를 막지 않고(pointer-events: none) 가로 넘침을 만들지 않는다(overflow hidden).
- 한 방은 이 화면에만 있다.
- 커서 층은 위 바 아래로 지나간다(바 z 55 > 커서 층 50). 방문자 «You» 커서만 바 위(60).
- Work 상태 줄(토스트)은 보드 바로 위 흐름 안에 둔다. 시안의 화면 아래에 붙어 다니는 토스트는 카드 글과 Open 버튼을 가려서 review 1회차에 바꿨다.
- 커서가 오른쪽 가장자리(84px 안)에 오면 이름표를 커서 왼쪽으로 뒤집어 잘리지 않게 한다.

## Accepted patterns
- `cream-terracotta` — 사용자가 «우리 showpiece처럼» 부드러운 톤을 요청해 showpiece 의 크림 바탕(`oklch(0.955 0.01 85)`)을 그대로 가져왔다. 섞은 안을 이 패턴 이름과 함께 보여 줬고 사용자가 «좋다»로 확정했다(2026-12-14). 테라코타 한 색 대신 파스텔 여섯 색과 커서 색이 함께 쓰인다.

## Not doing
- 인디고→시안 그라디언트, 그라디언트 글자, `[ 01 ]` 번호 머리표(카드 위 이름표는 경로만), 넓은 자간 대문자 모노 라벨, 모든 요소의 똑같은 fade-up, 유리 블러 내비, `transition-all`, 숫자 카운트업.
- 기존 화면 키보드와 «try typing» — 커서 연출이 한 방을 대신한다.
- 흐르는 띠(Marquee) — 같은 기술 목록이 About 의 레이어 패널에 있다.
- 히어로의 «Portfolio» 라벨 — 바의 문서 이름 «/dev · portfolio» 가 대신한다.
- 카드 썸네일 캡처 — 색 카드가 대신한다. railhead 카드 — 사용자 답이 없어 넣지 않는다.
- 실제 에이전트 연결 — 커서는 미리 짠 장면이다. 푸터에 그렇다고 적던 문구는 사용자 요청으로 뺐다(2026-12-15: «built with 이부분이랑 커서 연출은 미리짠 이 두부분은 문구 아예 없에자»).

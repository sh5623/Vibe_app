# Review

## Summary
- 대상: Vibe_app `/morning-signal` · `/morning-signal/todo`(NEWS · TO-DO, 데스크톱 1440 + 휴대폰 390, DEV 없음). 시안 A 「하늘 계기판」(GitHub 줄 색 채움 막대 뺌) · 로고 ① 글자만.
- 리뷰 3회. 3회차 기준 Part 1(통과 질문) No 없음. Part 2 서명 동작 · 글자 · 색 Kept, 배치 Drifted — 남은 차이는 BRIEF 「그 밖의 기능은 지금 웹판 그대로」로 남긴 것이거나 사용자 결정으로 열어 둔 것(아래 Critique 표).
- 품질 게이트(3회차 수정 뒤): `pnpm check` · `pnpm typecheck` · `pnpm test`(210) · `pnpm test:e2e`(115) · `pnpm build` 모두 통과. 새 의존성 없음.

## Measurements
`scripts/measure.mjs`, 1440 · 390. 리뷰 서버는 `build/client` + day-1119 픽스처(4401 잠김 · 4402 풀림).

| 화면 | 1회차 | 2회차 | 3회차 |
| --- | --- | --- | --- |
| news | 9 pass · tap-target(390) needs-reason | 같음 | 같음 (heading 2.34 · 대비 4.9/6.71 · 강조 면적 0.005 · 전이 160ms · 가로 넘침 없음) |
| todo-pin | heading-ratio needs-reason(1 — 로고가 h1) | heading-ratio 1.22(h1 「본인 확인」 22px) | 같음 — **유지(기록)** |
| todo-board | 10 pass | 10 pass | 10 pass (heading 2.62 · 누르는 곳 30개 모두 44px 이상) |

- news tap-target(390): 23개 눈금 버튼이 8×13. **유지(기록)** — DIRECTION 서명 동작 「휴대폰에서는 눈금이 너무 작아 칸 전체가 탭 버튼이다」. 칸 전체 탭은 e2e 로 확인한다.
- todo-pin heading-ratio 1.22: 판 하나짜리 화면의 카드 제목 22px 가 `chosen/pin.html` 의 같은 자리와 같은 크기(시안에 같은 값). 1회차에는 로고가 h1 이었고, PIN 화면 제목을 h1(창 안은 h2)로 고쳐 1.22 가 됐다.

## Pattern scan
`scripts/slop-scan.mjs app/routes/morning-signal` — 1 · 2 · 3회차 모두 걸린 패턴 없음(accepted 없음).

## Pass check
독립 리뷰어(캡처 · BRIEF · DIRECTION · chosen 만 읽음).

| 화면 | 1회차 | 2회차 | 3회차 |
| --- | --- | --- | --- |
| news | 11/11 Yes | 11/11 Yes | 11/11 Yes · 1 N/A |
| todo-pin | 8/8 Yes | 7/8 (Q5 = 위 heading-ratio) | 7/7 Yes · 2 N/A |
| todo-board | 8/8 Yes | 8/8 Yes | 8/8 Yes · 1 N/A |
| states | Q6 No(시트 컬러 이모지) | Q4 No(캡처 하네스가 글꼴 CDN 을 막아 대체 글꼴로 찍힘) | 7/7 Yes · 2 N/A |

- 2회차 states Q4 는 제품 결함이 아니라 캡처 조건이었다(E2E 목이 Google Fonts · jsDelivr 를 빈 응답으로 막음). 3회차 캡처는 글꼴 CDN 을 다시 열고 `document.fonts.ready` 뒤에 찍었다.

## Critique
3회차 리뷰어 판정 기준. 상태: 고침 · 유지(기록) · 열어 둠(사용자 결정).

| 항목 | 상태 | 근거 |
| --- | --- | --- |
| 시트 칩 컬러 이모지(📅🔗📎📄) | 고침(2회차) | 선 아이콘(색은 값의 뜻에만 · DIRECTION 배치 원칙 4). 버튼 이름 「날짜 · 링크 · 첨부」 |
| 시트 머리 · 닫기 없음 | 고침(2회차) | 시안 todo.html#sheet. `h2` + 닫기(36px, 휴대폰 44px). 열 때 포커스는 닫기가 아니라 첫 입력칸 |
| 「IMPORTANT」 · 상세 「날짜 · 추가」 | 고침(2회차) | 「★ 중요」, 목록과 같은 「마감 · 등록」 |
| 상세 상태 고른 칸이 채운 색 | 고침(2회차) | 시안 seg2 흰 칩 |
| 시트 · 칩 포커스 고리가 잉크 · 마우스로 눌러도 고리 | 고침(2회차) | sky-deep 하나로. 칩은 `:focus-within` 대신 `:has(:focus-visible)` |
| 「최신」 칩 | 고침(2회차) | 시안에 없음. 흐린 › 가 최신을 말함 |
| 완료 기록 막대와 「오늘 1」 간격 | 고침(2회차) | 18px |
| PIN 창에 담을 레포 없음 · 눈 아이콘만 | 고침(2회차) | 「<레포> — 입력하면 바로 TO-DO에 담아요」, 「숫자 보기 / 숫자 가리기」 |
| 펼친 FE 높음 GitHub 줄에 「TO-DO 담기」 없음 | 고침(2회차) | 시안 index.html `gh && pick → btn fill`. 곁단과 담긴 상태 공유(e2e 추가) |
| 중요 판 줄 선이 판 끝까지(완료 기록은 안쪽) | 고침(3회차) | 데스크톱 22px · 휴대폰 16px 안쪽, 제목과 같은 왼쪽 끝 |
| 눈금이 많은 날 줄마다 눈금 폭이 다름 | 고침(3회차) | 칸 폭(`100cqi`) ÷ 개수로 한 칸 안 모든 눈금 같은 폭(3~8px) |
| 흰 판 3개 · 휴대폰 요약 판이 첫 화면 절반 | 유지(기록) | DIRECTION Accepted cost |
| 휴대폰 눈금 8×13 | 유지(기록) | DIRECTION 「휴대폰에서는 … 칸 전체가 탭 버튼이다」 |
| PIN 키패드 없음 | 유지(기록) | BRIEF Assumptions 「PinGate 동작 · 마크업 그대로」 |
| 행 ☆ 토글 없음 · 완료 기록 날짜 묶음 · 중요 판 상태 표시 · 등록 시트(제목 + 칩 + 추가) | 유지(기록) | BRIEF 「그 밖의 기능은 지금 웹판 그대로」 |
| NEWS PIN 이 가운데 모달(시안은 그 자리 판) · PIN 두 모양 | 열어 둠 | 모달은 기존 동작. 바꿀지 사용자 결정 |
| 로딩이 격자 로더(시안은 판 모양 뼈대) | 열어 둠 | 기존 LatticeLoader(e2e 가 격자 로더를 확인). 뼈대로 바꿀지 사용자 결정 |
| 휴대폰 탭 바 아이콘 · 반투명 블러 | 열어 둠 | 기존 탭 바. 시안 390 에는 아이콘 없음 |
| PIN 칸 아래 오류 문구 자리(약 60px) | 열어 둠 | 오류가 뜰 때 판이 출렁이지 않게 비워 둔 자리 |
| 등록 시트 칸 이름 없음 · 「추가」가 꺼진 이유 · 칩 두 종류(칸 열기 / 값 켜기)가 같은 모양 | 열어 둠 | 기존 등록 흐름. 라벨을 더할지 사용자 결정 |
| 오류 화면에 다시 시도 버튼 없음 | 열어 둠 | 기존 문구 「연결을 확인하고 새로고침해 주세요」 |
| 시트 제목 글자(테두리 없음)와 메모 칸 안 글자 13px 차이 | 열어 둠 | 테두리 끝은 머리와 맞음. 제목 칸에도 테두리를 둘지 사용자 결정 |
| 눈금으로 연 줄의 2px 테두리(1.2초 깜빡임) 모서리가 각짐 | 열어 둠 | 잠깐 보이는 표시 |

리뷰어가 적었지만 결함이 아닌 것: 많은 날 픽스처의 「챙길 것」 반복(픽스처가 항목을 되풀이함), 지우기 확인 「취소」의 휴대폰 채움색(캡처 때 포인터가 그 자리에 있어 hover), 전체 페이지 캡처 중간에 걸린 탭 바(캡처 방식).

## Fidelity to chosen concept
3회차: 서명 동작 Kept, 글자 Kept, 색 Kept(빌드가 더한 것: 휴대폰 탭 바 반투명, 지우기 확인 분홍 판 = alert 뜻), 배치 Drifted — 등록 시트 · 로딩 · NEWS PIN 세 곳. 모두 위 표의 「유지(기록)」 또는 「열어 둠」.

## Licenses
| 무엇 | 라이선스 | 확인 |
| --- | --- | --- |
| Manrope | OFL-1.1 | Google Fonts 링크(DIRECTION) |
| Pretendard Variable | OFL-1.1 | jsDelivr `pretendard@1.3.9` dynamic-subset |
| react-bits LatticeLoader · SpringCheck(`app/components/react-bits/`) | MIT + Commons Clause | **조건 미충족: 레포 안에 출처 · 라이선스 표기가 없다**(이번 작업 전부터. 컴포넌트는 이번에 바꾸지 않음). 사용자에게 알림 |
| 아이콘(시트 선 아이콘 · 닫기 · 탭) · 로고 | 직접 그린 SVG | 외부 아이콘 세트 없음 |
| 새 npm 의존성 | 없음 | `package.json` 변경 없음 |

## Not verified
- 실제 iPhone(Safari) · Firefox — Chromium(Playwright)으로만 봤다.
- 실제 Supabase 데이터 — 픽스처 `day-1119` · `normal` · TO-DO 시드로만.
- 캡처에 없는 상태(PIN 오류 · 5회 잠금 · 미설정, 빈 목록, 거르기 결과 없음, 테마 수집 실패 등)는 화면으로 리뷰하지 않았다 — e2e 동작 검사만 통과.
- 움직임은 측정값(최대 160ms)만. 들어옴/나감 길이 비교 못 함.

## Rounds
1. **1회차** — 측정 · 패턴 · 리뷰어. states Q6 No(컬러 이모지) + 잔결함 다수 → 2회차에서 고칠 목록으로.
2. **2회차** — 이모지 → 선 아이콘, 시트 머리 · 닫기, 문구, 상태 칩, 포커스 색, 「최신」 칩, 간격, PIN 창 레포 · 보기 글자, 펼친 GitHub 줄 담기. 리뷰어: states Q4(캡처 글꼴), PIN Q5(기록 있음), 중요 판 선 · 눈금 폭.
3. **3회차** — 중요 판 선 · 눈금 폭 고침, 캡처는 실제 글꼴로. 리뷰어: Part 1 No 없음. 여기서 멈춤(최대 3회).

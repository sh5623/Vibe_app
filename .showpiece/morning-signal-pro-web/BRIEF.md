# Brief

앞선 작업(아티팩트판 개편, morning-signal 저장소 `.showpiece/morning-signal-pro/`)에서 사용자가 고른 방향 A 「하늘 계기판」을 Vibe_app 웹판(`/morning-signal` · `/morning-signal/todo`)에 옮긴다. 앞선 브리프가 정본이고, 여기에는 웹판에서 달라지는 점만 적는다.

## Product verb
그대로 — 아침에 **훑는다**.

## Users and frequency
사용자 본인 한 명, 매일. 데스크톱과 **휴대폰**(375~390px, iPhone Safari — 출근길 엄지로 훑기, 이동 중 할 일 추가).

## Screen purpose
주 화면 = NEWS. 첫 10초 안에 「오늘 무슨 일이 있었고, 내가 챙길 게 있나」를 안다. 휴대폰 첫 화면: 날짜 + 오늘의 한 줄 + 총수 + 탭 칸(AI · World · GitHub) + 챙길 것 → 그 아래 고른 탭의 첫 소식.

## Functions and content
**DEV는 없다**(사용자, 2026-12-17 「vibe판은 모바일버전 있고 dev탭 없어」). 화면은 NEWS · TO-DO 둘. 그 밖의 기능은 지금 웹판 그대로:
- 공통: 화면 전환(데스크톱 머리줄, 휴대폰 아래 탭 바 · TO-DO 배지), 날짜 ‹ › + 달력, 해시 `#YYYY-MM-DD`, 맨 위로 버튼.
- NEWS: 오늘의 한 줄(강조 구절) · 챙길 것(최대 4, 마감 하루 안 할 일 포함) · 총수 · 테마 탭(AI · World · GitHub) · 줄 펼침(요약 · FE 메모 · 원문) · FE에 쓸 레포 + TO-DO 담기(잠겨 있으면 그 자리 PIN 창) · FE 영향.
- TO-DO: PIN 잠금(오류 · 5회 잠금 · 미설정) · 거르기(전체 · 진행 중 · 할 일) · 마감 임박 · 남은 일(＋ Add · 상태 바꾸기) · 중요 · 완료 기록(7일 막대 + 날짜별) · 만들기/수정/상세/상태 시트 · 메모 마크다운 · 첨부.

## Screens
1. NEWS (signature move — 탭 칸 눈금)
2. TO-DO
3. PIN 잠금 (+ NEWS 의 PIN 창)
각각 1440 과 390.

## Mood words
그대로 — 정본: 아티팩트판 작업의 `BRIEF.md`.

## Dislikes
그대로 — 정본: 아티팩트판 작업의 `BRIEF.md`. 웹판에서 더: 휴대폰에서 첫 화면을 요약만으로 채우기.

## Loved references
그대로 — 아티팩트판에서 고른 시안 A(`chosen/` 사본)와 사용자가 준 CC Timeline · Neue Montreal.

## Assets
로고 ①(글자만 「Morning Signal」) · 글꼴(Manrope, Pretendard Variable) — 아티팩트판에서 정한 것. 사진 · 영상 · 유료 글꼴: None.

## Languages
그대로 — 한국어 위주(`word-break: keep-all`) + 영어 고유명사 · 레포 경로.

## Required states
- NEWS: 보통 날, 챙길 것 있음/없음, 소식 많은 날, 테마 수집 실패, 테마 0건, 저장된 뉴스 없음, 불러오기 실패, 로딩.
- TO-DO: 목록 있음, 전부 빔, 거르기 결과 없음, PIN 대기 · 오류 · 잠김(남은 시간) · 미설정.
- 긴 제목 · 긴 레포 이름, 375px 가로 스크롤 없음, 홈 표시줄 여백, 동작 줄이기.

## Stack and constraints
React Router 7(SPA) · React 19 · TypeScript strict · Tailwind 4 · Biome. 새 의존성 0. 라우트 주소 · API 응답 모양 · DB · PIN 서버 규칙은 건드리지 않는다. 시트 입력칸 16px 이상, 누르는 곳 44px 이상.

## Failure conditions
- 휴대폰에서 요약 판이 첫 화면을 다 써서 소식이 안 보인다.
- 375px 가로 넘침, 아래 탭 바가 내용을 가림.
- 기존 기능 하나라도 사라지거나 `#YYYY-MM-DD` 링크가 깨진다.
- 데스크톱이 아티팩트판과 다른 물건처럼 보인다.

## Assumptions
- 시안 확인 단계는 건너뛴다 — 사용자가 「vibe는 main에 머지푸시까지」로 끝까지 진행하라고 했다(2026-12-17). 방향 · 시안은 아티팩트판에서 고른 A 그대로이고, 휴대폰 배치는 그 시안의 Layout principle 5를 따른다.
- PIN 화면 — 앞선 웹판 작업의 「PIN은 기존 화면 유지」(2026-12-15)는 C 톤 개편 때의 결정이다. 이번에는 톤 자체를 바꾸는 요청이라, PinGate 의 동작 · 마크업은 그대로 두고 색 · 글꼴만 새 방향(흰 판 · 선 테두리 · Manrope 숫자)으로 바꾼다.

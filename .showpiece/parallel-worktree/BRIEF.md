# Brief

## Product verb
parallel-worktree는 별도 Git 워크트리에서 동시에 진행한 작업을 완료 순서대로 하나씩 합친다.

## Users and frequency
Assumption: Claude Code로 여러 작업을 맡기는 개발자가 도입을 검토하거나 설치 방법을 다시 찾을 때 방문한다.

## Screen purpose
Assumption: 첫 화면에서 병렬 실행과 순차 통합을 이해하고 설치 명령으로 이동한다.

## Functions and content
사용자 요청 “gh이용해서 vibeapp paraller-worktree 개편해보자 기존 작업들의 색감과 느낌이 비슷하니 이번엔 좀 다르게”. gh로 [기존 화면](https://github.com/sh5623/Vibe_app/blob/9a302fd/app/routes/parallel-worktree.tsx)과 [제품 README](https://github.com/sh5623/parallel-worktree/blob/8be1dd7/README.md)를 대조했다.
- /dev 복귀, GitHub 원본 링크, 설치 구간 이동. Claude Code 스킬. 에이전트별 워크트리와 인덱스 분리, 투입 후 불필요한 확인이나 잡일을 줄이고 완료한 트랙을 하나씩 검증해 반영한다.
- 같은 체크아웃에서 여러 세션을 여는 경우와의 차이, 비용 곡선 c₀·n + g·n²/2, 319턴 68.0M은 한 세션 실측, 30턴 2.3M은 같은 모델 추정. 제곱항 71%, 과금 중 캐시 읽기 64%. 단계 1~8 및 3a 점검, 검사 통과 중 겪은 실패 6개, 도입 조건 4개, v0.4.0 수정 사항, FAQ 5개를 유지한다.
- 기존 직접 설치 순서 /plugin marketplace add sh5623/parallel-worktree → /plugin install parallel-worktree@parallel-worktree → /reload-plugins 와 첫 설정 요청. 공동 마켓 sh5623/guardrail도 안내한다.

## Screens
Vibe_app의 /parallel-worktree 단일 한국어 소개 페이지. 다른 라우트와 스킬 저장소는 변경하지 않는다.

## Mood words
Assumption: 선명한, 절제된, 독립적인.

## Dislikes
“기존 작업들의 색감과 느낌이 비슷하니 이번엔 좀 다르게”. fe-rail, e2e-rail, self-improvement의 하늘색·라벤더 바탕과 둥근 버튼, 좌측 굵은 제목과 우측 장난감 같은 데모 구도를 반복하지 않는다. 현행 검정·민트 간트 차트도 다시 그린다.

## Loved references
None

## Assets
사용자 선택 “지정 자료 없이 새로 탐색 (추천)”. 제품 README의 수치와 설명, 기존 원고가 있다. 별도 로고·사진·영상·지정 서체 없음. 직접 제작한 그래픽과 사용 가능한 서체로 시안을 그린다.

## Required states
1440·768·390px, 좁은 화면의 긴 명령과 경로, 링크와 설치 이동, 단계 및 도표의 정지 상태, FAQ 열림·닫힘, 키보드 포커스, 모션 감소.

## Languages
한국어 본문, 영문 제품명·Git 용어·명령. 좌에서 우로 읽는다.

## Stack and constraints
pnpm, React 19, React Router 7 SPA, TypeScript, Vite 8, Tailwind 4와 라우트 CSS, Framer Motion 12, Lucide. Chromium에서 현행 화면 세 폭을 captures/brief/parallel-worktree에 기록. 공통 스타일과 다른 라우트를 보존한다.

## Failure conditions
다른 소개 페이지와 비슷한 첫인상, 독립 작업과 순차 반영을 구분할 수 없는 그림, 추정치를 실측처럼 보이게 하는 설명, 설치 명령 오류, 모바일 잘림, 키보드·모션 감소 환경에서 읽지 못하는 정보.

## Assumptions
- Users and frequency, Screen purpose — /dev 연결과 기존 설치 버튼을 근거로 처음 도입하는 개발자에게 설치까지 안내한다.
- Mood words — 원색 또는 명도 차이, 여백과 활자로 제품의 구별점을 빠르게 전달한다.

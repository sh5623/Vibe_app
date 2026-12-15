# Brief

## Product verb
self-improvement는 작업 중 발견한 문제의 재발 근거를 확인해 프로젝트 규칙을 고친다.

## Users and frequency
Assumption: Claude Code나 Codex를 쓰는 개발자가 도입을 검토하거나 설치 명령을 다시 찾을 때 방문한다.

## Screen purpose
Assumption: 처음 10초 안에 어떤 경우에 규칙이 바뀌는지 이해한 뒤 자신의 환경에 맞는 설치 명령으로 이동한다.

## Functions and content
요청은 “gh이용해서 vibeapp self-improvement 소개페이지 개편해보자”. 2026-12-15 gh로 [Vibe_app 원본](https://github.com/sh5623/Vibe_app/blob/f05f64f/app/routes/self-improvement.tsx), [제품 설명](https://github.com/sh5623/self-improvement/blob/4aa3b6e/README.md), [v0.7.1](https://github.com/sh5623/self-improvement/releases/tag/v0.7.1)을 대조했다.
- 기존 /dev 복귀, GitHub 링크, 설치 이동, 차트 색상 중복 예시, 3원칙, 문서 5개 층, 감지 → 분류 → 검증 → 규약화 → 전파 → 기록, 훅·스킬, 사례와 FAQ가 있다.
- 재발할 위치를 두 곳 이상 특정하고 로그·측정치·파일 위치 등 증거가 있을 때만 규칙을 만든다. 일회성 문제와 검증 대기를 구별한다. 도구로 강제할 수 있으면 도구가 우선이다. 기존 이력을 유지하고 문서 예산 초과 또는 지목된 사문화·중복 조항은 si-archive로 정리한다.
- 공개판 Claude Code 권장 경로는 sh5623/guardrail, Codex는 sh5623/self-improvement.git에서 설치한다. Codex는 새 세션에서 /hooks로 SessionStart를 검토·신뢰한 뒤 다시 새 세션을 시작한다. 각각 /self-improvement:si-init, $self-improvement:si-init으로 초기화하고 동일한 이력 파일을 쓴다.
- Assumption: 현재 Claude 전용 안내를 두 환경별로 갱신하고 명령 복사를 제공한다.

사용자 선택 “A A A” — 기존 디자인 전면 재탐색, 체험 중심으로 재구성, 코드와 SVG로 상호작용을 표현한 3개 시안 비교.

## Screens
주 화면 /self-improvement 한 페이지. 다른 소개 페이지와 플러그인 자체는 범위 밖이다.

## Mood words
Assumption: 명확한, 차분한, 구체적인.

## Dislikes
명시한 비선호 없음. 기존 390px에서 긴 경로와 판정이 화면 아래로 밀린다.

## Loved references
/dev와 /e2e-rail처럼 제품마다 고유한 색감과 상호작용을 갖는 방향을 선택했다.

## Assets
한국어 원고와 차트 예시, GitHub의 실제 사례 및 docs/assets/loop.svg 등 도표 3개, Lucide, 시스템 글꼴이 있다. 별도 사진·영상·로고·전용 폰트는 확인되지 않았다. 사용자 선택에 따라 추가 외부 자료 없이 SVG와 코드로 제작한다.

## Required states
1440·768·390px 첫 화면과 긴 본문, 설치 이동, 긴 명령, FAQ 열림·닫힘, 키보드 포커스, 모션 감소. 환경 전환과 복사를 제공하면 선택 상태와 성공·실패 및 수동 복사를 확인한다.

## Languages
한국어 설명, 영문 제품명·명령·경로. 좌에서 우로 읽는다.

## Stack and constraints
React 19, React Router 7, TypeScript, Vite 8, Tailwind CSS 4, framer-motion 12, lucide-react, pnpm. Chromium에서 captures/brief/current/에 기존 화면을 기록했다. 공통 스타일과 다른 작업 중인 라우트를 보존한다.

## Failure conditions
설치 환경 혼동, 증거가 부족한데도 규칙을 만드는 설명, 작동하지 않는 링크·FAQ, 모바일 명령 잘림, 모션 감소 환경에서 결과가 사라지는 경우.

## Assumptions
- Users and frequency, Screen purpose — /dev의 프로젝트 링크와 기존 설치 버튼을 근거로 도입 검토와 설치를 우선한다.
- Functions and content — 제품 README와 현 페이지 간의 차이를 해소하고 긴 명령을 옮기기 쉽게 한다.
- Mood words — 규칙이 생기는 이유를 짧은 사례로 이해하도록 한다.

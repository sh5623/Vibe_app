# Brief

## Product verb
AI가 반복되는 실수를 근거로 프로젝트의 작업 규칙을 고친다.

## Users and frequency
Assumption: Claude Code나 Codex로 개발하는 사람이 도입을 검토할 때, 설치 방법을 다시 볼 때 찾는다.

## Screen purpose
Assumption: 첫 화면에서 AI가 이전 작업을 통해 다음 작업의 행동을 바꾸는 과정을 체험하고, 환경별 설치로 이동한다.

## Functions and content
사용자 요청 “기존 다른 작업들과 톤이랑 느낌이 너무 비슷해서 다르게 작업한번해보자. 내가 생각한 해당 이미지는 스스로 발전해나가는 AI 느낌이야”
gh로 [개편 이력](https://github.com/sh5623/Vibe_app/commit/9a302fda)과 [플러그인 README](https://github.com/sh5623/self-improvement/blob/4aa3b6e/README.md)를 확인했다. 기존 app/routes/self-improvement 의 기능과 내용을 유지한다.
- 차트 색 예시에서 한 곳이면 해당 파일만 수정, 의심만 있으면 검증 대기, KospiChart.tsx:82와 LgCnsChart.tsx:49에서 같은 상승 색 #34d399가 확인되면 CHART.up으로 통일. 둘 이상에서 재발할 근거가 있어야 프로젝트 규칙을 고친다.
- 감지·분류·검증·규약화·전파·기록, 기존 사례 3건, FAQ 7건, 홈(/dev)과 GitHub, 설치 이동과 환경별 명령 복사. Claude Code는 guardrail, Codex는 별도 패키지와 새 세션의 훅 신뢰 및 재시작 안내. 기존 문서 및 이력 유지.
- Assumption: 다음 차트를 만드는 짧은 후속 장면으로 규칙의 효과를 보여준다. 실제 모델 학습이나 방문자의 파일 접근으로 표현하지 않는다.

## Screens
주 화면 /self-improvement 단일 소개 페이지. /dev와 다른 작업은 비교용이다.

## Mood words
자율적인, 유기적인, 진화하는

## Dislikes
“기존 다른 작업들과 톤이랑 느낌이 너무 비슷”하다. 연한 파스텔, 굵은 두 줄 카피와 오른쪽 만화 삽화, 외곽선과 스티커, 3개 버튼이 나란한 체험 패턴을 반복하지 않는다.

## Loved references
None

## Assets
“코드로 직접 그리기 (추천)” 선택. 외부 이미지, 영상, 3D 모델, 유료 글꼴 없음. 기존 차트 사례, 원고, 설치 코드와 폰트 사용 가능. 그래픽은 직접 생성한다.

## Required states
사용자 선택 “A안으로 가는데 스크롤시도 변화하게끔 하자 마지막 장면에서 처음부터 버튼만 노출하고”. 1440·768·390px 초기와 변화 후, 한 곳·검증 대기·공통 규칙 반영, 동작 줄이기, 키보드, 설치 도구 전환, 긴 명령 복사 성공과 수동 복사, FAQ 열림·닫힘.

## Languages
한국어 중심, 영문 제품명·코드·명령 포함.

## Stack and constraints
React 19, React Router 7 SPA, TypeScript, Vite 8, Tailwind 4, framer-motion 12, lucide-react, pnpm. 전용 CSS 범위 안에서 작업. Chromium 기준 기존 화면은 captures/brief/current에 기록. 모바일에서도 그래픽이 본문을 방해하지 않아야 한다.

## Failure conditions
다른 소개 페이지에 색과 소재만 바꾼 인상, AI의 성장이 보이지 않는 그림, 근거 없는 규칙 추가, 모델 자체를 재훈련한다는 오해, 설치·모바일·접근성 기능 손실.

## Assumptions
- Users and frequency 및 Screen purpose는 기존 소개 페이지의 설치 흐름과 /dev 유입을 기준으로 했다.
- Functions and content에서 다음 차트로 확장하는 것은 스스로 발전한다는 요청을 사례 안에서 보여주기 위함이다.

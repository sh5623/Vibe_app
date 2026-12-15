# Review

## Summary
Vibe_app에서 pnpm dev --port 5217 실행 후 http://localhost:5217/parallel-worktree 를 연다. ‘합치는 순서 보기’로 A·B·C의 순차 반영을 확인한다. 2026-12-15 Chromium 검수 2회. 시각 검수 10개 Yes, 2개 해당 없음. 측정 9개 통과, 서체 수 1개는 아래 이유로 유지한다. 검수 자료는 captures/review-2/에 있으며 캡처와 외부 사이트 자료는 Git에서 제외한다.

## Measurements
parallel-worktree/measure.json. 1440·768·390px 모두 측정했다.
- 본문과 큰 제목 대비 최저 6.01 대 1. 기준은 각각 4.5와 3이다. 제목 비율 12.12, 행간 1.0. SVG 내부 글자의 좌표계 기준 수치이므로 실제 크기는 같은 폭의 시안과 비교했다.
- font-family-count 4개로 권장 1~3개보다 하나 많다. A에서 선택한 Anton 제품명, Black Han Sans 한글 제목, Pretendard 본문에 명령·상태 구분용 시스템 고정폭을 유지한다. 추가 네트워크 요청이 없는 시스템 글꼴이다.
- 강조색 면적 최대 0.7%, 최소 조작 크기 58.5×44px. 가로 넘침 없음. CSS 반응과 자동 실행 모션은 0ms. 사용자 재생은 별도로 단계별 상태를 관찰했다.
- 키보드로 재생하고 각 단계, 재시작, 모션 감소 시 즉시 완료, 설치 링크, 세 명령의 실제 클립보드 문자열, 클립보드 비활성 시 선택된 문자열, 세 목록의 열기와 닫기를 확인했다. 세 폭에서 순서대로 실행했다.

## Pattern scan
node <showpiece>/scripts/slop-scan.mjs app/routes/parallel-worktree.tsx app/routes/parallel-worktree 실행. acceptedPatterns가 비어 있으므로 생략했다. 두 번 모두 발견 항목 없음.

## Pass check
구현과 별개로 시안 및 캡처를 대조했다. 아래 경로는 captures/review-2/ 기준이다.

1. Yes — states/1440-start.png에서 세 트랙과 재생 조작부가 첫 화면에 있다.
2. Yes — states/1440-stage1.png에서 세 작업이 같은 방향으로 합류한다. 나머지 본문은 정지해 있다.
3. Yes — states/1440-stage2.png에서 두 결과를 반영하고 C를 확인한다. 워크트리별 작성과 순차 반영에 맞는다.
4. Yes — states/768-start.png의 제품명·한글 제목·본문은 서로 다른 역할을 맡는다. states/768-install.png의 고정폭은 명령 표기용이다.
5. Yes — states/390-start.png의 전폭 제품명과 두 줄 요약이 설명보다 뚜렷하게 크다.
6. Yes — states/1440-start.png의 주홍·먹색 위에서 흰 표시와 버튼 글자가 눈에 띈다.
7. Yes — parallel-worktree/1440/full.png에서 비교표, 곡선, 순서 목록, 상세 펼침, 조건 목록과 설치 블록으로 구분된다.
8. Yes — parallel-worktree/390/full.png에 319턴 실측과 30턴 추정 구분, states/390-install.png에 실제 명령이 있다.
9. Yes — states/390-stage0.png부터 stage3까지 A, B, C 순서로 이동하고 states/390-reduced.png에서는 바로 결과가 나타난다. 2.3초 시연 외에는 기다리는 동작이 없다.
   - 퇴장 시간 비교는 N/A. states/1440-stage3.png처럼 결과가 남아 별도 퇴장이 없다.
10. Yes — states/390-start.png와 parallel-worktree/390-reduced/full.png에서 가로 잘림 없이 본문과 재생 컨트롤이 보인다.
11. N/A — 소개 페이지다. states/390-fallback.png에서 수동 복사 안내는 따로 확인했다.
12. N/A — 반복 사용 도구가 아니다. states/390-start.png에서 설치로 바로 이동한다.

10 Yes / 10, 2 N/A. No 없음.

## Fidelity to chosen concept
- 동작 유지. states/1440-stage0.png부터 stage3까지와 chosen/index.html의 합류 순서가 같다.
- 서체 유지. states/1440-chosen.png와 1440-start.png에서 위계와 행간을 비교했다. 작은 작업 문자와 화살표의 Arial은 본문 서체로 통일했다.
- 색 유지. states/768-chosen.png와 768-start.png에서 바탕·선·흰 표시의 역할이 같다.
- 배치 유지. states/390-chosen.png와 390-start.png에서 제목, 작업선, 설명, 설치가 같은 순서로 보인다. 모바일에서 선을 좌우로 자르지 않고 전체 폭에 맞춰 굽히는 지점이 조금 다르다. 본문은 요청 범위에 맞게 내용을 복원했고 설치 명령을 줄별로 복사할 수 있다.

## Licenses
- [Anton](https://github.com/google/fonts/blob/main/ofl/anton/OFL.txt) · 제품명, 순서 번호 · Google Fonts CSS2 · SIL OFL-1.1.
- [Black Han Sans](https://github.com/google/fonts/blob/main/ofl/blackhansans/OFL.txt) · 한글 제목 · Google Fonts CSS2 · SIL OFL-1.1.
- [Pretendard Variable](https://github.com/orioncactus/pretendard/blob/v1.3.9/LICENSE) · 본문과 조작부 · jsDelivr 공식 1.3.9 동적 분할 CSS · SIL OFL-1.1.
- 글꼴 파일은 수정하거나 재배포하지 않는다. 상태와 명령은 시스템 고정폭, 작업 표시는 Pretendard다. SVG는 직접 그렸다. 새 패키지나 아이콘 세트 없음.

## Not verified
Chromium 창으로 검수했다. 실제 iPhone의 주소 표시줄과 저전력 모드, Safari와 Firefox는 확인하지 않았다. 설치 명령 자체는 실행하지 않았다. 저장소에 e2e-rail 구성과 CLI가 없어서 별도 E2E 스위트는 실행하지 않았다.

## Rounds
- 1회차 — 첫 화면과 합류 동작을 대조했다. 5개 서체 중 Arial을 제거했다. 모바일 명령의 단어 잘림과 이전 복사 알림이 쌓이는 현상을 수정했다. 여러 창이 같은 클립보드를 덮어쓰므로 창별 검사를 순차로 바꿨다.
- 2회차 — 모든 폭의 일반·모션 감소 캡처와 시안 대조, 측정과 패턴 검사, 키보드와 복사 확인을 반복했다. 서체 수의 예외만 남았다. Biome 변경 파일 검사, 프로젝트의 CSS 범위와 Tailwind 및 대기 규칙, 타입 검사, 프로덕션 빌드, Vitest 12개 파일 212개 테스트 통과.

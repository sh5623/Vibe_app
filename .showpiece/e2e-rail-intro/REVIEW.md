# Review

## Summary
2026-12-15 · Vibe_app 기준 커밋 6604415. pnpm dev로 연 뒤 /e2e-rail에서 cart.ts와 README.md를 번갈아 누르면 각각 여섯 역, 실행 대상 없음으로 바뀐다. 예시에서만 동작하며 저장소의 테스트를 실행하지 않는다.

Chromium에서 1440·768·390px, 일반 및 모션 감소 설정으로 검토했다. 3차 실측 9 pass, 0 needs-reason, 1 n/a. 캡처 기반 검토는 10개 Yes, 2개 N/A다. 추가 제공물과 새 의존성은 없다.

## Measurements
최종 근거는 로컬 captures/review-3/e2e-rail/의 manifest.json, measure.json, fidelity.json에 있다. 리뷰 자료와 참고 캡처는 Git에서 제외한다.

- 본문 대비 최저 5.98 대 1(대상 4.5), 제목과 본문 크기 비율 4.79(최소 2.7), 제목 행간 1.08(최대 1.08), 서체 3종.
- contrast-large는 n/a다. 자동 측정은 그라데이션 위 56개 텍스트 요소를 건너뛴다. 별도로 브라우저의 계산색과 그라데이션 네 지점의 색을 sRGB로 변환해 비교했다. 제목의 진한 글자는 최소 14.19 대 1, 보라색은 최소 5.02 대 1로 기준 3을 넘는다. 모든 배경 픽셀을 측정한 값은 아니다.
- 첫 화면 강조색 비중 최대 2.8%(기준 15%). 조작 요소 전환 0ms, 390px에서 대상 26개의 터치 영역 모두 44×44px 이상. 390px 가로 넘침 0, 모션 감소 시 실행 중인 애니메이션 2개에서 0개로 감소.
- 별도 비교에서 320~1920px 사이 18개 폭을 바꾸고 화면이 안정된 뒤 측정했다. 모두 가로 넘침이 없었다.
- 세 기준 폭에서 키보드 본문 건너뛰기, 파일 6개(2·1·0·6·6·6), 바로가기, 근거 갱신, 설치 위치, 환경 3종과 명령, 복사 성공·실패, 접기와 펼치기, Home·GitHub 주소를 확인했다. 390/keyboard.png, 390/copied.png, 390/fallback.png, 390/ignored.png 참조.

## Pattern scan
`node <skill>/scripts/slop-scan.mjs app/routes/e2e-rail.tsx app/routes/e2e-rail --accepted cream-terracotta` 종료 코드 0. 승인안에 기록된 조합 외 새 항목은 없다.

## Pass check
캡처와 승인 시안을 별도 순서로 비교했다. 아래 파일명은 captures/review-3/e2e-rail/ 기준이다.

1. Yes — 1440/hero.png에서 변경 파일 선택과 두 종착역이 함께 보인다.
2. Yes — 390/moving.png의 한 동작은 열차가 선택 대상인 역으로 달리는 것이다.
3. Yes — 390/all.png와 390/ignored.png의 차이가 변경 범위에 따른 테스트 선택을 보여 준다.
4. Yes — 1440/hero.png의 한글 제목, 설명, 파일명에 서로 다른 서체가 쓰인다.
5. Yes — 1440/hero.png의 제목은 81.36px로 본문 17px와 구분된다. 390/hero.png는 44px로 두 줄이다.
6. Yes — 1440/all.png에서 UI 강조는 보라색이다. 사용자가 정한 나머지 여섯 색은 노선마다 열차와 도착점을 연결한다.
7. Yes — 1440/step-02.png와 768/step-03.png에서 검증 설명, 설치 탭과 코드, FAQ 순으로 구성이 바뀐다.
8. Yes — 390/copied.png에 공개 v0.4.4 명령이 보인다. 390/all.png는 예시라고 표시한다.
9. Yes — 390/moving.png와 390/static.png에서 일반 주행과 모션 감소 시 정지 상태가 다르다. 결과는 주행 전에 갱신된다.
   - 퇴장이 더 짧은가? Yes. 390/all.png에서 390/ignored.png로 바꾸면 기존 열차는 즉시 사라진다. 들어올 때만 1150ms 동안 달린다.
10. Yes — 390/hero.png에서 지도와 설명이 한 열에 들어간다. 고정된 스크롤 장면이 없다.
11. N/A — 반복 이용하는 도구 화면에 대한 문항이다. 소개 페이지의 예외 상태는 390/fallback.png와 390/ignored.png에서 별도로 확인했다.
12. N/A — 설치를 검토하는 소개 페이지여서 일상적으로 반복하는 작업이 없다.

## Fidelity to chosen concept
- 동작 유지. 예시 파일을 바꾸면 대상 노선에만 열차가 나타난다. 휘어진 곳에 열차가 비스듬히 멈추지 않도록 중앙 두 갈래의 분기 위치와 정차 간격을 소폭 조정했다.
- 서체 유지. chosen/index.html과 3개 폭 모두 같은 폰트 3종이 로드됐다. 설치 화살표도 본문 서체를 쓴다.
- 색 유지. 하늘색·라벤더 배경, 보라색 강조와 A의 여섯 노선색을 적용했다.
- 배치 유지. 1440px의 노선도 크기와 위치가 같다. 누르기 쉽도록 바로가기 영역을 넓혀 390px에서 지도 시작점이 6px, 768px에서 5px 내려갔다. 아래쪽은 선택 규칙, 측정과 분산, 변경 이력 등을 펼쳐 볼 수 있다.

## Licenses
<!-- Recorded during build: one line per font, icon set, component and library, with its license. The review step checks each line against what the code loads and completes it. -->
- [Black Han Sans](https://github.com/google/fonts/blob/main/ofl/blackhansans/OFL.txt) · 첫 화면 제목 · Google Fonts CSS · OFL-1.1.
- [Wanted Sans](https://github.com/wanteddev/wanted-sans/blob/main/OFL.txt) · 한글 본문과 소제목 · jsDelivr v1.0.3 분할 CSS · OFL-1.1.
- [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt) · 역과 파일 이름, 코드 · Google Fonts CSS · OFL-1.1.
- 표식과 노선도는 직접 그린 인라인 SVG와 CSS다. 폰트 원본은 수정하거나 재배포하지 않았다. 추가 패키지는 없다.

## Not verified
- 실제 iOS·Android 기기, 모바일 주소창과 저전력 모드, Safari·Firefox는 확인하지 않았다.
- 자동 복사의 성공과 거부는 브라우저의 Clipboard API 응답을 모의해 확인했다. 운영체제의 실제 클립보드와 플러그인 설치는 변경하지 않았다.
- Vibe_app에 e2e-rail 설정과 이 페이지용 E2E 명세가 없어 저장소 E2E는 실행하지 않았다. 별도 브라우저 검토와 타입 검사, Vitest 212개, 프로덕션 빌드를 진행했다.

## Rounds
1. 모바일 조작 영역 24개가 44px보다 작았고 화살표에서 네 번째 서체가 검출됐다. 클릭 영역을 넓히고 화살표에 본문 서체를 적용했다.
2. 재측정에서 두 항목을 해결했다. 문서 변경 결과의 ‘제외 0개’를 ‘실행 대상 0개’로 다듬었다.
3. 같은 세 폭에서 캡처·측정·패턴 검사와 동작 확인을 반복했다. 자동 검사에서 제외한 큰 글자 대비는 그라데이션 색상별로 별도 계산했다.

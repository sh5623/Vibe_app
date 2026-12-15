# Review

## Summary
pnpm dev 실행 후 /self-improvement에서 한 곳, 증거 부족, 두 곳 확인을 고른다. 프린터가 입력 파일에 맞춰 이번 작업의 결과를 출력한다. Chromium에서 2차 측정 10개와 적용 가능한 화면 검토 10개를 모두 통과했다. 미해결 항목은 없다.

## Measurements
captures/review-2/page/measure.json 및 manifest.json 기준. 1440·768·390px의 일반 및 모션 감소 화면을 캡처했다. 10 pass, 0 needs-reason, 0 n/a.
- 본문과 큰 글자의 최저 명암비가 각각 5.67:1이다. 서체는 세 종류다. 제목 행간 1.11, 첫 화면 보라색 강조 비율 1.3%다.
- 모바일 조작 영역 25개 모두 44×44px 이상이다. 390px에서 가로 넘침이 없다. 버튼 전환 160ms, 별도로 확인한 급지 350ms와 출력 400ms 모두 기준 이내다.
- 추가로 320·390·768·1024·1440px에서 본문 건너뛰기, 키보드 입력, 세 판정과 출력 문구, 모션 감소, 설치 이동, 두 환경의 설치·초기화 명령, 복사 성공과 거부, 사례와 FAQ 열고 닫기를 확인했다. 390-copied.png, 390-manual.png와 390-faq.png에 결과가 있다.

## Pattern scan
node "$S/scripts/slop-scan.mjs" app/routes/self-improvement app/routes/self-improvement.tsx
두 차례 모두 발견 항목 0건. 승인된 예외도 없다.

## Pass check
구현 코드를 보지 않고 최종 화면과 선택 시안을 대조했다. 경로는 captures/review-2/page/ 기준이다.

1. Yes. 1440/full.png 첫 화면에 차트 입력물과 결과, 세 가지 선택이 함께 보인다.
2. Yes. 390-한 곳.png와 390-두 곳 확인.png에서 상황에 맞는 쪽지를 인쇄하는 동작 하나만 강조된다.
3. Yes. 390-증거 부족.png의 확인 대기와 390-두 곳 확인.png의 공용 상수는 재발과 근거를 확인하는 제품 동작을 보여 준다.
4. Yes. 1440/full.png의 굵은 제목, 본문, 고정폭 명령이 구별된다.
5. Yes. 390/full.png 제목 44.85px, 본문 16px, 768/full.png 제목 48px, 본문 17px로 기준 2.8배 이상이다.
6. Yes. 1440/full.png에서 보라색이 주요 강조를 맡고, 다른 색상은 프린터의 입력과 결과를 설명한다.
7. Yes. 1440/full.png에서 프린터, 코드 비교와 순서 목록, 접이식 사례, 명령 전환, FAQ 순으로 내용 배치가 바뀐다.
8. Yes. 768/step-01.png에 차트 파일과 행 번호가, 390/step-06.png에 마켓 설치 명령이 보인다.
9. Yes. 390-printing.png의 급지와 390-still.png의 즉시 출력 상태를 비교했다. 선택 중 브라우저 애니메이션 길이는 최장 400ms다.
   - 퇴장 시간이 진입보다 짧은가? Yes. 이전 종이는 즉시 교체되고 새 종이만 인쇄된다.
10. Yes. 390/full.png와 390-reduced/full.png에서 버튼, 출력물, 긴 명령 모두 화면 안에 있다.
11. N/A. 도입을 검토하는 소개 페이지다. 필요한 상태는 별도 조작 검토에 포함했다.
12. N/A. 반복 작업을 하는 앱 화면이 아니다.

10 Yes of 10 answered, 2 N/A.

## Fidelity to chosen concept
- 동작 유지. states.png에서 선택에 따라 입력지와 결과가 바뀐다. 모션 감소 시에도 모든 정보가 남는다.
- 서체 유지. 1440-concept.png와 1440/full.png의 제목, 본문, 명령 글꼴을 대조했다. 태블릿에서는 본문 대비를 위해 제목을 48px로 조정했다.
- 색 유지. 390-concept.png와 390/full.png에서 라벤더 바탕, 보라색 제목, 민트 출력물이 일치한다.
- 배치 유지. 큰 화면은 좌우 분할, 모바일은 조작부 아래에 프린터를 둔다. 선택 시안의 설치 절차에 초기화 명령 복사를 추가했다.

## Licenses
- [IBM Plex Sans KR](https://github.com/google/fonts/blob/main/ofl/ibmplexsanskr/OFL.txt) 제목, Google Fonts CSS, OFL-1.1.
- [Pretendard Variable](https://github.com/orioncactus/pretendard/blob/main/LICENSE) 본문과 조작부, jsDelivr 공식 v1.3.9 동적 분할 CSS, OFL-1.1.
- [IBM Plex Mono](https://github.com/google/fonts/blob/main/ofl/ibmplexmono/OFL.txt) 레이블과 명령, Google Fonts CSS, OFL-1.1.
- 프린터와 로고는 이 페이지를 위해 직접 그린 인라인 SVG다. 서체 파일을 수정하거나 별도로 배포하지 않는다. 기존 React와 React Router만 쓰며 추가 패키지는 없다.

## Not verified
- 실제 iOS·Android 단말의 주소창, 저전력 모드, Safari·Firefox는 확인하지 않았다.
- Clipboard API 응답을 모의했다. 실제 사용자 클립보드 및 개발 환경을 변경하지 않았고 플러그인 설치는 실행하지 않았다.
- 이 저장소에는 e2e-rail 설정이 없으며 이 경로 전용 E2E 명세도 없어 저장소 E2E를 실행하지 않았다. 별도 브라우저 검토와 타입 검사, 단위 테스트 212개, 프로덕션 빌드를 진행했다.

## Rounds
1. 390px 화면에서 하단 Home 링크의 너비가 43.5px로 측정돼 최소 너비를 44px로 늘렸다. 태블릿 제목을 48px로 맞췄다.
2. 세 폭에서 일반·모션 감소 캡처, 측정, 패턴 검사, 화면 검토, 시안 비교 및 다섯 폭의 동작 검토를 반복했다. 남은 수정 사항은 없다.

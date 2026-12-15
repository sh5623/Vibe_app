# Review

## Summary
<!-- Fill from the review step. -->
pnpm dev로 /self-improvement를 연다. 스크롤하면 차트 두 곳의 흔적이 연결되고, 새 차트에 규칙이 반영되는 마지막 장면에만 처음부터 버튼이 나온다. 위로 스크롤하면 그림과 글이 함께 돌아온다. 별도 검토 10 Yes / 10, 앱 전용 2 N/A. 열린 문제 없음.

## Measurements
<!-- Fill from the review step. -->
captures/review-2/self-improvement/measure.json. 1440·768·390에서 10 pass, 0 needs-reason, 0 n/a. 최소 본문 대비 10.99, 큰 글자 18.33. 그라데이션 위 5개 요소는 별도로 눈으로 확인했다. 제목 비율 3.92와 행간 1.16. 390 가로 넘침 없음. 터치 영역 최소 44px.

## Pattern scan
<!-- Fill from the review step. -->
node <skill>/scripts/slop-scan.mjs app/routes/self-improvement app/routes/self-improvement.tsx. acceptedPatterns는 빈 배열이며 감지 사항 없음.

## Pass check
<!-- Fill from the review step. -->
아래 표기는 captures/review-2/self-improvement/view-폭/ 아래의 경로다.
1. Yes. 1440/dense-01, dense-20에서 스크롤만으로 #34d399가 CHART.up으로 바뀌고 신호가 연결된다.
2. Yes. 390/dense-12의 얼굴 안 연결이 유일한 대표 장면이다.
3. Yes. 768/dense-08의 독립된 두 신호가 390/dense-12에서 같은 용도로 확인된 뒤에만 이어진다.
4. Yes. 1440/full의 Orbit 제목, Wanted Sans 본문과 고정폭 명령이 역할을 나눈다.
5. Yes. 1440/dense-01의 제목과 본문은 선택 시안의 3.92와 같다.
6. Yes. 1440/dense-20에서 하늘색은 진행·조작에, 금색은 지식의 연결에만 쓰인다.
7. Yes. 1440/full에 고정 초상, 코드 변경과 순서, 사례, 설치 선택, 질문이 이어진다. 같은 카드 세 개를 반복하지 않는다.
8. Yes. 390/step-07과 1440/full의 파일명, 코드와 설치 명령은 프로젝트 원고를 따른다.
9. Yes. 390-reduced/dense-17에서도 최종 상태를 볼 수 있다. 1440/dense-01~20에서 진행 방향을 따라 변한다.
   - 추가 질문은 Yes. 이전 문구는 즉시 사라지고 다음 문구만 320ms에 걸쳐 들어온다. 정지 화면만으로는 구분할 수 없어 CSS도 확인했다.
10. Yes. 390/dense-01~17에 동일한 네 장면이 보이고 데스크톱보다 고정 구간이 50svh 짧다.
11, 12. N/A. 매일 사용하는 업무 화면이 아닌 플러그인 소개 페이지다.
10 Yes of 10 answered, 2 N/A.

## Critique
<!-- Fill from the review step. -->
C1 accepted. “프로젝트 규칙이 구체적으로 보이려면 두 번 눌러야 한다.” 사용자 요청으로 스크롤로 두 장면을 지나면 규칙이 보인다. 1440/dense-01, 390/dense-12.
C2~C7 pass. 1440/dense-01, 768/dense-08, 390/dense-12와 추가 320·844 캡처에서 제목과 초상, 신호 위치와 대비를 확인했다.
C8~C10 pass. 1440/full과 390-reduced/dense-17에 구체적인 코드, 조작 가능한 설치 안내, 마지막 버튼이 보인다. 반복되는 FAQ 라벨은 제거했다.

## Fidelity to chosen concept
<!-- Fill from the review step. -->
chosen/index.html과 1440·768·390 첫 화면을 비교했다. 시안과 구현 모두 1440 제목 비율 3.92, Orbit 400과 Wanted Sans, 짙은 바탕의 푸른 초상과 금빛 기억, 중앙 문구와 한 열 본문을 유지한다. “A안으로 가는데 스크롤시도 변화하게끔 하자 마지막 장면에서 처음부터 버튼만 노출하고”에 맞춰 단계 버튼을 스크롤로 바꿨다. 진행 표시에는 현재 색상 값이나 규칙을 함께 둔다.

## Licenses
<!-- Recorded during build: one line per font, icon set, component and library, with its license. The review step checks each line against what the code loads and completes it. -->
- Orbit 400, 제목, Google Fonts CSS2, [SIL OFL 1.1](https://github.com/google/fonts/blob/main/ofl/orbit/OFL.txt).
- Wanted Sans Variable, 본문, jsDelivr wanteddev/wanted-sans v1.0.3, [SIL OFL 1.1](https://github.com/wanteddev/wanted-sans/blob/main/OFL.txt).
- 로고와 초상은 직접 그린 SVG와 Canvas 2D. 추가 패키지 없음.

## Not verified
<!-- Fill from the review step. -->
Chromium 브라우저의 화면 크기와 동작 줄이기 설정에서 확인했다. 실제 iOS 주소 표시줄 전환, 저전력 모드, 모바일 기기별 GPU 속도는 확인하지 않았다. 실제 플러그인 설치는 소개 페이지 범위 밖이다.

## Rounds
<!-- Fill from the review step. -->
1. 초기 측정 10개 통과. 모바일에서도 데스크톱과 고정 길이가 같아 단축하고 첫 스크롤부터 반응하게 했다. 코드 변화를 진행 표시에 넣고 FAQ 중복 라벨을 뺐다.
2. 세 너비에서 일반 및 동작 줄이기 설정으로 재캡처하고 100px 간격으로 장면을 확인했다. Chromium 320·390·768·844·1440에서 순방향과 역방향, 마지막 버튼과 Enter로 시작 복귀, 설치 이동, Codex 전환, 복사 성공·수동 복사 및 FAQ 열고 닫기를 확인했다. 타입 검사, 수정 경로 Biome, CSS 범위, 단위 테스트 212개 및 빌드 완료.

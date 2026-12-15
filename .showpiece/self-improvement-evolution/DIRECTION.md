# Direction

## User's choice
<!-- Quote the user's own words about the chosen concept, each quote line starting with "> ". -->
> A안으로 가는데 스크롤시도 변화하게끔 하자 마지막 장면에서 처음부터 버튼만 노출하고

## Chosen concept
<!-- Which concept was chosen and its one-line description. Then "Accepted cost:" with what the concept gives up, as the user saw it. -->
A 기억의 얼굴. 푸른 입자로 빚은 AI의 얼굴 속 금빛 신호가 이어진다. 원 시안은 chosen/index.html이고, 사용자 요청에 따라 진행 버튼을 스크롤로 바꾼다.
Accepted cost: 프로젝트 규칙이 구체적으로 보이려면 두 번 눌러야 한다. (변경 후에도 세 번째 장면에서 규칙이 보인다.)

## Signature move
<!-- The one memorable move that makes this design recognisable. -->
첫 발견, 두 번째 단서, 근거 확인, 새 차트 적용을 스크롤에 연결한다. 마지막에는 눈까지 빛이 닿고 처음부터 버튼 하나로 되돌린다.

## Type
<!-- Typefaces, sizes, weights, line heights. Then "Measured heading ratio:" with the ratio measured on the chosen concept. -->
Orbit 400, 4.35vw(44~84px) / 1.16, 모바일 7.6vw. 본문과 내비게이션은 Wanted Sans Variable 400~600, 16~21px / 1.6. 명령은 시스템 고정폭 14px. Google Fonts CSS2 및 jsDelivr의 공식 Wanted Sans 1.0.3, 모두 OFL-1.1.
Measured heading ratio: 3.92

## Color roles
<!-- Each color and its role (background, text, accent, ...). -->
바탕 oklch(14.2% .016 250), 본문 oklch(97.2% .014 240), 강조 oklch(86% .096 226). 차가운 입자와 대비되는 금빛은 기억과 연결에만 사용한다.

## Scale and spacing
<!-- The spacing scale and the grid. -->
간격은 8, 12, 18, 26, 56, 68px. 전체 폭 초상과 좌우 4.5% 여백, 본문은 88% 안에서 최대 850px 한 열. 좁거나 낮은 화면에서는 제목 비율과 그림을 줄여 설명과 조작을 한눈에 보이게 한다.

## Motion budget
<!-- What moves, how long, and what must not. -->
M3. 스크롤에 맞춰 캔버스 연결을 그린다. 텍스트와 빛의 전환은 400ms 이내. 동작 줄이기에서는 장면별 완성 그림과 문구를 즉시 표시한다.

## Layout principles
<!-- The layout rules to hold on every screen. -->
큰 초상 아래 제목과 사례, 좌우에는 환경과 진행도. 처음 세 장면은 아래로 읽는 안내만 둔다. 마지막 버튼은 첫 장면으로 되돌린다. 설치 링크로 바로 건너뛸 수 있다. 본문은 한 열로 이어진다.

## Accepted patterns
<!-- Patterns that look like common templates but are kept on purpose, with the reason. -->
None

## Not doing
<!-- What this direction deliberately leaves out. -->
프린터, 파스텔 만화 장식, 단계별 진행 버튼, 자동 재생, 외부 3D 모델과 모델 자체 재훈련을 암시하는 설명은 쓰지 않는다.

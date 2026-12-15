# References

## Looking for
1. 방문자가 문단을 읽기 전에, 기능 요청 하나가 PR 이 열릴 때까지 끝까지 가는 모습과 그동안 사람이 딱 두 번만 끼어든다는 사실을 본다.
2. 방문자가 이 하네스가 무엇은 막고 무엇은 경고만 하는지 한눈에 가려, 자기 저장소를 맡겨도 되겠다고 믿는다.
3. 방문자가 많은 참고 정보(스킬 5 · 에이전트 15 · 훅 13 · 설치 · FAQ)를 한국어·영어로, 책상에서도 폰에서도 훑거나 건너뛸 수 있다.

## Adopted

### Mergify
- Link: https://mergify.com, collected 2026-12-15
- From: search
- Signature: 첫 화면 오른쪽 절반이 머지 큐 패널이다 — 머리 «main · merge queue»(초록 점) + 칩 «2 PRs per CI run», 그 아래 배치 묶음마다 상태 칩(«checking» 에 도는 아이콘, «queued»)과 PR 줄(제목 · 아바타 · #번호). 제목 둘째 줄 «Same green main.» 만 초록. 패널이 그림이 아니라 HTML 인지는 확인하지 않았다(추정: HTML).
- Principle: 제품의 대기열을 작게 돌아가는 패널로 첫 화면에 두고, 항목마다 평이한 상태 낱말을 달아, 방문자가 문구보다 먼저 작동 방식을 읽게 한다.
- Structure: 두 칸 약 55/45(왼쪽 글 · 오른쪽 패널). 390 에서는 패널이 버튼 아래로 내려온다. 그 아래 로고 띠, 기능 묶음은 «왼쪽 소개 + 카드 셋».
- Type: Inter 하나. h1 500 · 64px · lh 1.1 · 자간 -1.92px, 본문 약 20px → 비 약 3.2. 굵기 대비는 작다.
- Color: 옅은 청회색 바탕이 대부분, 글자·주 버튼은 검정, 초록 강조 하나가 제목 한 줄과 상태 점에만(면적 5% 미만). 패널은 흰 카드.
- Motion: «checking» 칩의 도는 아이콘. 줄이 실제로 앞으로 나아가는지는 정지 화면이라 확인 못 함.
- In our product: Looking for 1·2 — 기능 요청 한 장이 spec → build → review → PR 줄을 지나며 상태 칩이 바뀐다(«구현할까요? — 당신 차례», «tsc · lint · 테스트 8», «차단: git add .»). 승인 두 번은 사람 칩으로만 표시.

### Conductor
- Link: https://www.conductor.build, collected 2026-12-15
- From: search
- Signature: 선명한 하늘색 면에 글자(점) 로 그린 구름, 픽셀 블록 워드마크, 그 아래 실제 앱 창 — 대화가 «Commit and push all changes» → «Done and pushed.» 로 끝나고 오른쪽에 «#8376 Ready to merge» 와 파일별 +/− 수. 구름이 문자로 그려졌다는 것은 화면으로 본 추정.
- Principle: 배경을 제품의 재료(글자)로 만들고, 제품 장면을 가치가 생기는 순간(머지 가능한 PR)에서 끝내, 장면 하나가 «이건 PR 로 끝난다» 를 말하게 한다.
- Structure: 가운데 좁은 칸(약 600px)에 워드마크·제목·버튼, 뒤는 화면 폭 하늘. 그 아래 넓은 앱 창(약 1260px), 이후는 좁은 칸 구간(제목 + 문단 + 영상).
- Type: 시스템 산세리프 600 · 36px 의 작은 제목, 크기 역할은 픽셀 워드마크가 맡는다. 비 약 2.2.
- Color: 첫 화면의 약 60% 가 채도 높은 하늘색, 글자·버튼은 흰색. 아래는 흰 바탕에 짙은 글자.
- Motion: 구름이 흐르는지 확인 못 함(정지 화면). 아래 구간에 영상.
- In our product: Looking for 1 — 공개 README 의 실제 터미널 출력(`/fe-rail:fe-spec` → … → «드래프트 PR #42»)을 장면으로 두고 PR 에서 끝낸다. 배경은 터미널 글자로, 색은 «생기» 쪽.

### Vestaboard
- Link: https://www.vestaboard.com, collected 2026-12-15
- From: search (다른 분야 — 스플릿 플랩 안내판)
- Signature: 제품이 똑같은 플랩 칸(6 줄 × 22 칸)의 판이고, 글자와 색 칩으로 메시지를 쓴다 — 집 벽과 카페 메뉴판 사진으로 보인다(사진에서 확인). 첫 화면은 영상(video 요소 확인). 플랩이 넘어가는 동작은 사진으로만 봤다.
- Principle: 상태를 고정된 같은 칸 격자 위에 두고 칸이 제자리에서 바뀌게 해, 멀리서도 한눈에 변화를 읽고 배치는 절대 흔들리지 않게 한다.
- Structure: 화면 폭 영상 히어로 + 가운데 제목, 제품 사진 회전판, 큰 카드 둘(At Home · At Work), 검정·흰 띠가 번갈아.
- Type: InterVariable 400 · 88px · lh 1.02(가는 굵기의 큰 제목). 판 위 글자는 대문자 고정폭.
- Color: 페이지는 검정·흰색, 색은 사진과 판의 칩 일곱 가지(빨강·주황·노랑·초록·파랑·보라·흰색)에서만.
- Motion: 히어로 영상, 사진 회전판 자동 넘김(일시정지 단추 확인). 플랩 회전은 실제로 보지 못함.
- In our product: Looking for 1·3 — 출발 안내판 한 장에 이번 실행을 줄로 적는다(FEATURE · SPEC · BUILD · REVIEW · PR), 칸이 대기 → 진행 → 통과로 넘어가고 승인 두 번은 «정지» 칸. 같은 판이 훅을 차단/경고로 나열할 수 있다.

### Ptable
- Link: https://ptable.com/?lang=en, collected 2026-12-15
- From: search (다른 분야 — 참조 표)
- Signature: 원소 118개가 한 격자에 있고 위치 = 족·주기, 칸 색 = 분류. 범례는 격자 위쪽 빈자리에 들어가 있고, 왼쪽 고정 상세 패널이 가리킨 원소를 보여 준다. 온도 슬라이더가 상태 표시를 바꾼다(확인).
- Principle: 큰 집합의 모든 항목을 한 격자에 두고 위치와 색으로 종류를 말하게 하며 상세는 패널 하나로 보여 줘, 스크롤 없이 전체를 훑고 비교하게 한다.
- Structure: 왼쪽 상세 약 20% · 격자 약 80%, 위 도구 탭. 390 에서는 상세가 위, 격자는 가로로 넘친다(따라 하지 않을 점) + 아래 탭 바.
- Type: 시스템 산세리프. 칸 안에서 기호(굵게 약 20px)와 번호·이름(9–10px)의 크기 대비가 크다.
- Color: 파스텔 분류색 약 8가지가 격자 면적의 절반 이상, 글자는 검정, 바탕 옅은 회색.
- Motion: 등장 모션 없음. 가리키면 패널이 즉시 바뀐다.
- In our product: Looking for 3·2 — 스킬 5 · 에이전트 15 · 훅 13 을 한 표에: 열은 단계(spec · build · review · PR), 칸 색은 모델 티어(opus · sonnet · haiku) 또는 훅의 동작(차단 · 경고), 상세 패널 하나. 390 에서는 가로 넘침 없이 다시 접는다.

### Graphite
- Link: https://graphite.dev, collected 2026-12-15
- From: search
- Signature: 제목 옆 빛나는 육각형 윤곽 물체. 아래 기능 구간은 왼쪽 그림 틀이 고정되고 오른쪽 기능 목록이 한 줄씩 펼쳐진다 — 활성 줄은 밝고 세로 진행 막대, 나머지는 흐림(확인). 자동으로 넘어가는지는 추정.
- Principle: 그림 틀 하나를 고정하고 짧은 이름 목록이 차례로 그 틀을 채우게 해, 많은 기능을 긴 페이지 대신 화면 한 높이에서 읽게 한다.
- Structure: 히어로 50/50, 기능 구간 틀 55 · 목록 45, 접힌 줄 약 60px. 390 에서는 영상 아래 아이콘 탭 띠로 바뀐다.
- Type: matterFont 500 · 60px · lh 1.0 · 자간 -1.5px, 목록 제목 약 20px. 비 약 3.
- Color: 거의 검정 바탕이 대부분, 흰 글자·회색 흐린 글자, 주황 링크와 가입 버튼의 무지개 테두리 빛은 작은 면적.
- Motion: 활성 줄의 진행 막대(확인), 육각형의 빛·회전(추정).
- In our product: Looking for 3 — 스킬 5개(또는 훅 묶음)를 목록으로 두고 고른 항목이 틀 하나를 실제 터미널 출력으로 채운다. 390 에서는 탭.

### Subframe
- Link: https://www.subframe.com, collected 2026-12-15 (다시 열어 확인)
- From: site list
- Signature: 기울어진 창 셋(캔버스 · 브라우저 · 에이전트 대화)이 큰 제목 위에 떠 있고, 아래로 가면 같은 샘플 앱이 든 전체 앱 창(확인).
- Principle: 제품의 부분들을 따로 떨어진 물건으로 한꺼번에 보여 주고, 작업 하나가 그 사이를 지나가는 것을 따라가게 한다.
- Structure: 가운데 정렬. 창 무리가 폭의 약 50% 로 제목 위, 제목 96px, 버튼 둘.
- Type: PP Neue Montreal 500 · 96px · lh 0.92 · 자간 -3.36px, 본문 약 22px 회색 → 비 약 4.4. 작은 라벨은 Fragment Mono.
- Color: 거의 흰 바탕(#f9f9f9), 검정 글자, 색은 창 안 화면에만(10% 미만).
- Motion: 스크롤에 따라 창이 움직인다(사이트 목록 기준 M2, 정지 화면으로는 확인 못 함).
- In our product: Looking for 1 — 창 넷: feature.md(spec) · 편집기(build) · 리뷰 보고(review) · PR 페이지(PR). 같은 기능이 네 창에 다 보이고, 요청 하나가 창에서 창으로 넘어간다.

### Tines
- Link: https://www.tines.com, collected 2026-12-15 (다시 열어 확인)
- From: site list
- Signature: 꽃·기계·마스코트 선화가 제품 녹화 화면을 둘러싸고 페이지 전체가 보라 한 색. «Build · Deploy · Operationalize» 세 칸은 칸마다 제 색(보라 · 주황 · 초록)과 고정폭 소제목, 인용은 파스텔 상자(라벤더 · 민트 · 피치)(확인).
- Principle: 진지한 제품을 색과 그림으로 데우되 제품 화면은 사실대로 두고, 단계마다 제 색을 줘 방문자가 지금 어느 단계인지 알게 한다.
- Structure: 가운데 히어로, 화면 폭 제품 녹화(재생 막대 «YOUR WORKSPACE»), 단계별 같은 폭 세 칸.
- Type: Roobert 400 · 64px · lh 1.05, 소제목·인용은 Reckless 세리프, 작은 라벨은 Roobert Mono. 비 약 3.5.
- Color: 크림 바탕, 글자는 거의 보라 한 색, 단계색 주황·초록, 파스텔 면.
- Motion: canvas 8개 — 그림 요소가 움직일 가능성(추정). 녹화의 재생 막대.
- In our product: Looking for 2 + 분위기(믿음직 · 생기) — 차단과 경고에 각자 색, spec · build · review · PR 단계마다 한 색. 가드 제품을 차갑지 않게.

## No references
<!-- Fill this only when there are no references to adopt: say why (user has none, search was blocked, ...). Leave as _TODO_ otherwise. -->
_TODO_

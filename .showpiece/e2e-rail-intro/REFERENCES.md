# References

## Looking for
<!-- Three design problems the primary screen has to solve, one line each, written before you open any reference. No site, effect or style in them. The scout stage says how. -->
1. 처음 온 개발자가 파일 하나를 고르면 어떤 테스트가 영향을 받는지 바로 이해해야 한다.
2. 방문자가 선택한 근거를 따라가고, 언제 전체 테스트로 범위가 넓어지는지 비교해야 한다.
3. 휴대폰에서도 예시와 검증 결과를 구분하고, 자기 환경에 맞는 설치 명령을 찾아야 한다.

## Adopted

원본 화면과 계산 스타일은 refs/에만 보관한다. 면적 비율은 캡처에서 추정했다. 앞의 두 곳은 선택지 A에 포함된 로컬 화면이다. 외부 페이지의 스크립트 이름에서는 공통 모션 라이브러리를 특정하지 못했다.

### Dev
- Link: [/dev](http://127.0.0.1:5286/dev), collected 2026-12-15
- From: user
- Signature: 역할 문구와 기술 스티커를 두 커서가 고친다. 로컬 live-edit.ts에서 확인했다.
- Principle: 바뀐 항목을 위치와 색으로 찾아내게 한다.
- Structure: 한 장 안에 왼쪽 큰 자기소개, 오른쪽 작은 작업 표시. 설명보다 이름이 먼저 읽힌다.
- Type: Wanted Sans Variable 800 제목이 400 본문보다 7.5배 크다.
- Color: 밝은 중성면이 8할 이상이고 작은 파스텔 면을 진한 글자로 묶는다.
- Motion: 커서가 항목을 집고 옮기는 동작을 반복한다.
- In our product: 1. 파일을 바꿨을 때 선택된 테스트 이름만 주변과 다른 색으로 강조한다.

### Showpiece
- Link: [/showpiece](http://127.0.0.1:5286/showpiece), collected 2026-12-15
- From: user
- Signature: 같은 요청이 단계별로 보드 위에서 결과물이 된다. 스크롤과 하단 진행선의 연동을 확인했다.
- Principle: 처리 단계가 바뀌어도 입력과 결과의 연결을 유지한다.
- Structure: 넓은 작업 영역 대부분을 대상에 쓰고 하단 한 줄에 단계를 압축한다.
- Type: Work Sans 500 제목이 400 설명의 6배다. 짧은 표식만 Boldonse로 구분한다.
- Color: 연한 웜톤 바탕이 대부분이고 보드의 작은 강조면과 검은 바닥이 대비된다.
- Motion: 스크롤에 따라 읽는 위치가 이동하고 구성물이 늘어난다.
- In our product: 2. 파일명이 선택 근거와 검증 설명까지 이어지도록 한다.

### Resend
- Link: https://resend.com, collected 2026-12-15
- From: search
- Signature: 예시 요청과 받은 편지함을 나란히 둔다. 두 패널을 캡처에서 확인했다.
- Principle: 사용자가 한 행동과 결과를 한눈에 대조하도록 한다.
- Structure: 첫 화면은 제목과 물체가 반씩 차지하고 실습에서는 좌우의 정보량을 맞춘다.
- Type: Domaine 400 제목이 Inter 설명의 5배 이상이다. 굵기보다 크기로 구분한다.
- Color: 거의 검은 바탕 위 중성 글자와 작은 상태색에 시선이 간다.
- Motion: 첫 장면에서 실행 중인 애니메이션을 관찰했다. 반복 주기는 미확인이다.
- In our product: 1. 입력한 변경과 그로부터 나온 테스트 목록을 동시에 제시한다.

### Astro
- Link: https://astro.build, collected 2026-12-15
- From: search
- Signature: 첫 행동 바로 밑에서 설치 명령과 복사 아이콘을 볼 수 있다. 실제 렌더에서 확인했다.
- Principle: 설명을 읽다가 바로 쓸 수 있는 실행 단위를 준다.
- Structure: 중앙의 짧은 소개를 따라 행동과 명령이 세로로 이어진다.
- Type: Obviously 700 제목이 Inter 200 본문의 2.7배이고 명령은 고정폭이다.
- Color: 짙은 보라와 남색이 거의 전부이며 밝은 행동 버튼이 한 점으로 남는다.
- Motion: 진입 후 두 애니메이션이 감지됐다. 명령은 정지해 있다.
- In our product: 3. 설치 방법을 고른 자리에서 복사할 명령을 보여준다.

### Visual Math
- Link: https://visualmath.dev, collected 2026-12-15
- From: search
- Signature: 수학 문제마다 결과에 이르는 관계를 점과 선으로 그린다. 렌더 확인, 그림 구현 방식은 미확인이다.
- Principle: 변화의 범위를 작은 단위 하나씩 세어 볼 수 있다.
- Structure: 한 줄의 큰 제목 밑에 그림이 절반을 차지하는 동등한 실험들이 배치된다.
- Type: Major Mono Display 400 제목과 IBM Plex Sans 본문은 약 5.5배 차이가 난다. 표식은 JetBrains Mono다.
- Color: 9할 가까운 검은 면을 밝은 두 색의 작은 표시가 나눈다.
- Motion: 초기 애니메이션 한 개가 감지됐다. 반복 여부는 확인하지 않았다.
- In our product: 2. 각 spec을 한 단위로 그려 일부와 전체 범위의 차이를 읽게 한다.

### EntCS
- Link: https://entcs.org, collected 2026-12-15
- From: search
- Signature: 설명과 함께 작은 연결 그래프가 보이고 각 주제에는 사용자가 직접 해 볼 행동이 적혀 있다. 캡처 확인.
- Principle: 먼저 구체적인 입력을 제시해 규칙을 발견하게 한다.
- Structure: 첫 장은 설명과 도식이 비슷한 무게다. 좁은 화면의 실습은 한 열로 읽는다.
- Type: system-ui 780 제목이 본문의 3.7배이고 실습 제목은 중간 굵기의 세리프다.
- Color: 밝은 종이색이 8할 이상이며 도식과 핵심 단어에 소량의 색을 쓴다.
- Motion: 측정 순간 실행 중인 CSS 애니메이션은 없었다.
- In our product: 1. 주문 필터, 공용 파일 등 결과가 뚜렷이 다른 입력을 먼저 고르게 한다.

## No references
_TODO_

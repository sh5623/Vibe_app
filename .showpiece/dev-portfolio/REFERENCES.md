# References

> 2026-12-14 수집. 캡처는 `refs/`(커밋 안 함). 사용자가 준 다섯 곳 + 우리 `/showpiece` + 다른 분야(타입 파운드리) 두 곳. 서체·라이브러리는 페이지에서 계산된 `font-family` 와 `<script>` 이름으로 실측했다. 사용자가 무엇을 좋아했는지는 말하지 않아 «Assumption:» 으로 적는다.
> **kite.new** 는 이 환경의 헤드리스 브라우저로 열리지 않아서, 사용자가 준 65초 화면 기록(`refs/kite/video/` 프레임 16장)으로 봤다.

## Adopted

### kite
- Link: https://kite.new/?ref=lapaninja, collected 2026-12-14 (사용자 화면 기록 65초로 확인 — 헤드리스 직접 렌더는 열리지 않음)
- Signature: 이름표 달린 커서 여럿(Claude·Cursor·ChatGPT·Codex·사람 이름)이 **페이지 자신을 직접 고치는 모습**. 히어로 제목의 «agents» 를 커서 색 캐럿이 지우고 «Claude»·«ChatGPT» 로 다시 치며, 단어를 선택하면 커서 색 하이라이트 + 이름 깃발. 로고를 선택 박스(모서리 핸들)로 잡고 18° 돌리며 각도 배지, 카드 묶음 선택 시 «638 × 400» 크기 배지, 속성 패널의 Gap 28 을 커서가 끌어 바꾼다. 아래 제품 창에서는 «Claude is designing Phone — Player · Following» 토스트와 함께 화면이 그려진다. (화면 기록으로 확인, 구현 방식은 추정.)
- Structure: 가운데 정렬 히어로(큰 제목 2줄 · 회색 두 줄 소개 · 버튼 둘 · 측정 한 줄) → 메시 빛 위 제품 창 → «Bring your own agents» 아이콘 줄(커서가 아이콘을 가리킴) → 왼쪽 정렬 굵은 첫 문장 + 회색 이어지는 문장 단락과 장면 카드가 번갈아. 성긴 밀도.
- Type: 굵은 그로테스크 한 가지(제목 약 64px, 자간 좁게, lh ≈1.0). 단락은 첫 문장 검정 굵게 + 나머지 회색으로 위계(plnty 와 같은 수법). 배지·이름표는 작은 산세리프.
- Color: 흰 바탕이 대부분, 거의 검정 글자. 색은 커서 이름표(Claude 주황·Cursor 검정·ChatGPT 초록·Codex 남색·Loukman 파랑·Maya 자홍)와 선택 박스 파랑, 제품 창 뒤 메시 띠(청록·보라·주황)에만.
- Motion: 커서가 상시 돌아다니며 고침(반복), 제품 창은 스크롤에 맞춰 진행. 커서 이동은 부드러운 곡선, 글자 수정은 한 글자씩.
- In our product: 사용자 말 «이런식으로 마우스 커서와 요소들을 직접 선택해서 변경 하는 듯한 모습». /dev 의 요소를 이 사람이 만든 도구 이름의 커서(Claude·Codex 그리고 You)가 직접 고른다 — 역할 문구 «Frontend Developer» 를 선택해 «React / Next.js Developer» → «Vue.js / Nuxt.js Developer» 로 다시 치고(현재 타이핑을 대신함), 프로젝트 카드를 선택 박스로 잡아 크기 배지를 띄우고, 스택 칩을 끌어 옮긴다.

### butter
- Link: https://www.butter.video/, collected 2026-12-14
- Signature: 제목 바로 위에 매달린 3D 키링 묶음(크롬 카라비너·네온 초록 글자 키링·분홍 원판·열쇠). 장난감 같은 오브젝트 하나가 첫 화면의 그림을 다 맡는다. 렌더 이미지·영상으로 보인다(추정 — 3D 라이브러리 스크립트는 없음).
- Structure: 첫 화면은 가운데 한 줄 — 오브젝트(위 35%) → 아주 큰 제목 → 한 줄 소개 → 버튼 하나. 아래로 내려가면 4열 카드, 검정 모서리 둥근 패널. 성긴 밀도.
- Type: DieGrotesk 400(h1 108px / lh 0.99, h2 60px) + ABCDiatype, 작은 모노 캡션. 제목과 본문 크기비 약 5:1, 굵기 대비는 거의 없음(전부 400) — 크기로만 위계를 만든다.
- Color: 밝은 회색 그라디언트 바탕이 90% 이상, 글자는 거의 검정, 색은 오브젝트(크롬·네온 초록·핫핑크)에만. 버튼은 검정 알약.
- Motion: 키링이 천천히 흔들림(추정), 스크롤하면 패널이 올라옴. 대부분 한 번만.
- In our product: Assumption: 사용자가 좋아한 것은 «제목 위 장난감 오브젝트 하나». 우리 다섯 프로젝트를 «직접 만든 도구 다섯 개»로 보고, 이름 위에 매단 키링 태그 다섯 개로 만든다 — 태그를 누르면 그 소개 페이지로.

### vs-goods
- Link: https://vs-goods.store/, collected 2026-12-14
- Signature: 화면 위에 떠다니는 알림 카드(awwwards·Dribbble·Behance 등)와 비스듬히 붙은 라벨 스티커(«FREE», «Cookies») — 제목 한 단어를 검정/크림 라벨로 기울여 붙인다. 원근으로 기운 타일 벽.
- Structure: 위 알약 내비(Menu [+] · 워드마크 · Account) — 전체 폭 장면 — 큰 한 줄 제목 + 버튼. 장면마다 바탕이 바뀐다(우주 사진 → 베이지 타일 → 검정). 중간 밀도.
- Type: Roobert 500(h2 40–50px, 자간 −1px). 한 서체로 크기만 바꿔 쓴다. 라벨 스티커 속 단어도 같은 서체.
- Color: 베이지·검정·흰 바탕이 번갈아 넓게, 포인트는 스티커 한두 개(핑크·크림) — 면적 5% 안쪽.
- Motion: 카드가 떠다님, 타일 벽이 스크롤에 따라 기울기 변화(추정), 스티커가 살짝 기울어 붙음.
- In our product: Assumption: 사용자가 /showpiece 때도 강조한 «떠다니는 카드 + 기울인 라벨 스티커». 히어로의 역할 단어(Frontend · React · Vue)를 라벨 스티커로, «Available for work» 를 떠 있는 알림 카드로.

### plnty
- Link: https://plnty.app/, collected 2026-12-14
- Signature: 화면 위를 «You» 이름표 달린 커서가 돌아다니고, 흐릿하게 떠 있는 작품 카드들이 캔버스처럼 겹친다 — 여럿이 함께 쓰는 캔버스 제품을 페이지 자체가 흉내 낸다. 스크립트 이름 `Cursor`·`CardToss`·`CanvasStack`·`SmoothScroll` 으로 확인.
- Structure: 위 흐릿한 카드 띠 → 왼쪽 큰 제목 두 줄(두 번째 줄 회색) + 오른쪽 버튼 → 넓은 보라 패널 안 제품 화면. 아래 인용 + 큰 숫자 두 개(75h · 326). 중간 밀도.
- Type: Suisse Intl 500(h1 105px / lh 1.0 / 자간 −4px, h2 72–89px) + KMR Apparat(작은 글). 두 번째 줄을 회색으로 낮춰 위계를 만든다.
- Color: 거의 흰 회색 바탕(#f8f8f8), 검정 글자, 큰 면 하나만 채도 높은 보라, 이름표·버튼에 주황 한 색.
- Motion: 커서가 계속 움직임, 카드 던지기·쌓기, 부드러운 스크롤. 상시 모션.
- In our product: Assumption: 사용자가 좋아한 것은 «살아 있는 커서». 우리 페이지에서는 «You» 커서 옆에 AI 에이전트 커서가 함께 다니며 페이지를 조립한다 — AI를 개발 과정에 넣는 사람이라는 About 의 핵심을 그대로 보여 준다.

### showpiece
- Link: http://localhost:5180/showpiece (우리 페이지, 배포본 /showpiece), collected 2026-12-14
- Signature: 스크롤하면 고정된 보드에 카드·배지·스티커가 붙으며 이야기가 진행되고, 아래 검은 타임라인의 재생 헤드가 함께 움직인다(끌어서 이동 가능). 우리 코드라 확인됨.
- Structure: 위 알약 내비 세 개 · 100svh 고정 보드(캡션 왼쪽 아래, 장면 오른쪽) · 보드 아래 전체 폭 타임라인 패널. 이후 구간은 큰 제목 + 브라우저 창 틀 카드.
- Type: Work Sans 500(큰 제목 clamp 60–150px, lh 0.86) + Boldonse(스티커 단어만) + Space Mono(타임라인 라벨).
- Color: 따뜻한 종이 바탕, 잉크 글자, 파스텔 6색은 스티커·클립·뒤쪽 빛에만, 타임라인은 짙은 패널.
- Motion: M3 — 스크롤에 묶인 장면 전환 한 개, 반응은 0.4s 이하.
- In our product: Assumption: 사용자가 좋아한 것은 «스크롤에 따라 하나씩 붙는 보드 + 스티커». /dev 에서는 «에이전트가 이 포트폴리오를 조립하는 보드»로 — 다만 같은 사이트처럼 보이지 않게 타임라인·파스텔 빛은 가져오지 않는다.

### xyztype
- Link: https://xyztype.com/, collected 2026-12-14
- Signature: 모서리가 아주 둥근 거대한 색 카드가 화면 밖까지 가로로 이어지고, 카드마다 서체 하나가 화면을 꽉 채운다(«RETAIL FONTS»). 카드 = 상품.
- Structure: 위 얇은 내비 → 가로로 넘치는 카드 띠(가운데 카드가 화면의 65%, 양옆이 잘려 보임) 여러 줄. 카드 안은 글자뿐. 밀도 높음.
- Type: Escalator Variable 하나로 내비·본문, 카드 안은 각 상품 서체가 주인공. 크기비 10:1 이상.
- Color: 흰 바탕, 카드마다 채도 높은 단색 면(라임·하늘·크림슨·검정)이 면적의 70% 이상을 차지. 글자는 검정.
- Motion: 카드 띠가 가로로 흐름(추정), 호버 시 카드 테두리 빛.
- In our product: 다섯 프로젝트를 «견본 카드» 다섯 장으로 — 카드마다 단색 한 면, 프로젝트 이름이 카드를 꽉 채운다. 카드 = 소개 페이지로 가는 링크.

### blazetype
- Link: https://blazetype.eu/, collected 2026-12-14
- Signature: «Random font / Shuffle text» 버튼 두 개로 방문자가 큰 견본 문장을 직접 섞어 본다 — 견본이 장난감이 된다. 서체 카드에 «NEW!» 알약 배지.
- Structure: 왼쪽 정렬 큰 제목 → 큰 카드 1장 + 작은 카드 2장 격자 → 단색 카드 2×2 → 가운데 견본 놀이 구간. 중간 밀도, 여백 넉넉.
- Type: Area Variable(h1 88px 굵기 100 — 아주 가늘게, h2 30px 700) + 각 상품 서체. 가는 큰 제목과 굵은 작은 제목의 굵기 대비가 크다.
- Color: #fafafa 바탕, 카드마다 단색(라임·민트·노랑·연파랑) 위에 같은 색 계열의 짙은 글자, 버튼·배지는 빨강 한 색.
- Motion: 버튼을 누를 때만 견본이 바뀐다(M1). 스크롤 연출 없음.
- In our product: «Shuffle» 처럼 방문자가 직접 누르는 장치 — 역할 문구나 이름을 방문자가 직접 쳐서 견본처럼 바꿔 보는 «type tester» (현재 /dev 의 «try typing» 을 이어받는다).

### madewithgsap
- Link: https://madewithgsap.com/, collected 2026-12-14
- Signature: «Unique JS effects ··· ready to use» 두 단어 묶음 사이로 효과 썸네일 갤러리가 지나가고, 끌어서 넘긴다(«DRAG THE GALLERY»). 스크립트 `gsap`·`scrolltrigger`·`lenis`·`SplitText`·`Draggable`·`InertiaPlugin`·`matter` 확인.
- Structure: 첫 화면 좌우 끝에 제목 조각, 가운데 갤러리. 이어서 검정 구간에 화면을 채우는 큰 글자 효과. 오른쪽 아래 «ON SCREEN 090» 카운터.
- Type: LayGrotesk(h2 48–65px 500, 자간 −1px) + PPNeueMontrealMono(내비·라벨). 큰 제목과 모노 라벨 두 목소리.
- Color: 흰 구간과 #0a0a0b 검정 구간이 번갈아, 포인트는 라임 알약(JOIN) 한 색.
- Motion: 상시·스크롤 연동 많음(관성 드래그, 글자 쪼개기, 물리).
- In our product: 끌어서 넘기는 갤러리 — 프로젝트 카드 다섯 장을 관성 드래그로 넘기고 «ON SCREEN 03 / 05» 같은 카운터. 효과는 한 군데에만.

## No references
_TODO_

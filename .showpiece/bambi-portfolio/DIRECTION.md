# Direction

## User's choice
> C이고 마지막 포토갤러리는 자동으로 돌아가게 하자
> A안인데 맨 위에 랜딩페이지만 C안으로 바꾸자
> 2번으로 하자

(2026-12-19. 첫 화면은 C, 그 아래는 A인 합본을 글꼴 두 가지로 보여 주었고, 첫 화면 글꼴로 통일한 2번을 골랐다.)

## Chosen concept
mix «팔랑 + 배경지» — 첫 화면은 C의 팔랑이는 귀, 그 아래는 A의 색지 화보 구성. 사본: `chosen/index.html`

Accepted cost: A의 배경지 갈이는 사라지고, 매력 포인트 세 문장이 첫 화면과 바로 아래에 두 번 나온다.

## Signature move
귀를 누르면 양쪽 귀가 나비 날개처럼 접혔다 펴지고, 손그림 나비가 귀 끝에서 날아오른다.

## Type
- 제목: Bagel Fat One 400. 첫 화면 `clamp(60px, 13.4vw, 232px)` 줄 높이 0.95 자간 -0.035em, 구간 제목 `clamp(46px, 7vw, 110px)` 줄 높이 0.95 자간 -0.03em, 이력 제목 `clamp(28px, 3.4vw, 52px)`, 사진 설명 `clamp(21px, 2.1vw, 32px)`. 라우트 `links` 의 Google Fonts 스타일시트(OFL-1.1).
- 손글씨: Nanum Pen Script 400, 27~42px, 줄 높이 1.02. 첫 화면 주석에만. Google Fonts(OFL-1.1).
- 본문: Pretendard Variable 400~800, 17px, 줄 높이 1.5~1.6. jsDelivr dynamic-subset(OFL-1.1).

Measured heading ratio: 11.35 (1440px, h1 192.96px / 본문 17px)

## Color roles
- base 하늘 oklch(0.875 0.062 228): 첫 화면과 마지막 구간
- 우유색 oklch(0.985 0.006 70): Charm Points 와 Photo Gallery 바탕, 화살표 테두리
- support 코코아 oklch(0.31 0.05 42): 모든 글자와 갤러리 조작 버튼
- accent 버터 oklch(0.91 0.14 97): 첫 화면의 인스타그램 버튼에만
- 색지 노랑 oklch(0.915 0.125 99), 초록 oklch(0.78 0.125 150): Modeling Work 두 면에만
- 파랑 oklch(0.48 0.13 252): 마지막 인스타그램 큰 링크에만

## Scale and spacing
좌우 여백 3vw(휴대폰 5vw). 구간 위아래 `clamp(72px, 10vw, 150px)`. 사진 사이 20px(Charm), 12px(갤러리). 모서리 4px, 첫 화면 버튼만 알약 모양.

## Motion budget
M2. 귀 팔랑임 880ms 한 번의 연출, 나비 2.6초 뒤 사라짐, 첫 로드 때 한 번 자동으로 팔랑. 버튼 반응 200ms.
포토 갤러리는 사용자 요청으로 초당 45px 로 계속 흐른다. 마우스를 올리거나 만지거나 키보드로 들어오면 멈추고, 멈춤 버튼이 항상 보인다.
`prefers-reduced-motion` 에서는 귀와 나비가 움직이지 않고, 갤러리는 멈춘 상태로 시작한다.

## Layout principles
- 첫 화면은 밤비 한 마리가 가운데를 맡고, 귀는 어떤 폭에서도 잘리거나 글자에 가리지 않는다.
- Charm Points 는 5:4:3 폭의 사진 3장을 아래로 맞춘다. 이름, 견종, 생일은 이 제목 오른쪽에 둔다.
- Modeling Work 는 색지 두 면이 화면을 반씩 나눈다. 휴대폰에서는 위아래로 쌓는다.
- 갤러리 사진은 높이가 같고 폭은 원본 비율이다.
- 인스타그램으로 가는 길은 첫 화면과 마지막에 하나씩 있다.

## Accepted patterns
None

## Not doing
그라데이션, 유리 카드, 그림자 카드 격자, 구간마다 붙는 작은 라벨, 이모지 장식 추가(원래 문구의 🦋 하나는 유지), 커서 효과.

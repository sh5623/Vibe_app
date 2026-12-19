# Review

## Summary
- 여는 법: `pnpm dev` → `/portfolio`. 첫 화면부터 본다.
- 서명 동작: 밤비의 귀를 누르면 양쪽 귀가 나비 날개처럼 팔랑이고, 귀 끝에서 손그림 나비가 날아오른다. 처음 들어올 때 한 번은 저절로 팔랑인다.
- Pass check: 답한 8문항 모두 Yes, 4문항 N/A.
- 열어 둔 것: 390 에서 «귀를 톡 건드려 보세요» 끝이 가슴 털과 1~2px 까지 붙는다(minor). 768 제목이 시안보다 약 5% 작다.

## Measurements
`measure.mjs` 10개 항목이 1440 · 768 · 390 에서 모두 pass. 파일: `captures/review-3/portfolio/measure.json`(커밋하지 않음).

| 항목 | 값 | 기준 |
|---|---|---|
| 본문 대비 | 7.03 | 4.5 |
| 큰 글자 대비 | 4.56 | 3 |
| 제목 비율 | 11.35 | 4 |
| 제목 줄 높이 | 0.95 | 1.05 |
| 글꼴 수 | 3 | 1~3 |
| 강조색 면적 | 0.019 | 0.15 |
| 버튼 반응 | 200ms | 400ms |
| 터치 크기(최소) | 170×46 | 44×44 |
| 가로 넘침(390) | 없음 | 없음 |
| 모션 줄이기에서 도는 애니메이션 | 0 | 8 미만 |

따로 잰 것(Playwright Chromium):
- 첫 화면에서 받는 사진: 6.83MB → 745KB(13장).
- 사진을 0.9초 늦췄을 때 자리 밀림(CLS): 1440 에서 0.013, 390 에서 0.003.
- 갤러리: 1초에 45px 흐름. 멈춤 버튼과 마우스 올림에서 0px. 300px 끌면 300px 이동. 손을 떼고 2.7초 뒤 다시 흐름. 이전 버튼을 12번 눌러도 끝에 걸리지 않음.
- 귀: 클릭과 탭에서 나비 한 마리, 여덟 번 연타해도 3초 뒤 모두 정리됨.
- 320×568 부터 2560×1440 까지 가로 넘침 0, 콘솔 오류 0.

## Pattern scan
`slop-scan.mjs app/routes/portfolio app/routes/portfolio.tsx` (`--accepted` 없음): 0건.

## Pass check
만들지 않은 검토자가 캡처와 문서만 보고 답했다.

| 문항 | 답 | 근거 |
|---|---|---|
| Q1 | Yes | 첫 화면. 큰 귀를 펼친 밤비가 가운데를 채운다 |
| Q2 | Yes | 귀 팔랑임 장면(0 · 140 · 290 · 700 · 1300ms)이 DIRECTION.md 의 한 문장과 같다 |
| Q3 | Yes | 파피용의 귀와 나비에서 나온 동작이라 다른 제품에 옮길 수 없다 |
| Q4 | Yes | 제목 · 손글씨 · 본문의 글꼴 역할이 나뉜다 |
| Q5 | Yes | 제목 비율 11.35 |
| Q6 | Yes | 버터색은 첫 버튼에만, 노랑과 초록은 모델 이력 면에만, 파랑은 마지막 링크에만 |
| Q7 | Yes | 구간마다 배치가 다르고 아이콘 카드 줄이 없다 |
| Q8 | Yes | 실제 브랜드와 제품명 |
| Q9 | N/A | 속도는 캡처로 볼 수 없다(위 측정으로 확인) |
| Q9 extra | N/A | 나비가 사라지는 장면이 캡처에 없다 |
| Q10 | N/A | 390 에서의 팔랑임이 캡처에 없다(위 조작 검사에서 탭 동작 확인) |
| Q11 · Q12 | N/A | 한두 번 보는 페이지 |

8 Yes of 8 answered, 4 N/A.

## Critique
| 문항 | 답 | 처리 |
|---|---|---|
| C2 | minor | 390 에서 안내 문구 끝이 가슴 털과 1~2px 까지 붙는다. 겹치지 않고 읽힌다. **열어 둠** |
| C8 | accepted | DIRECTION.md «매력 포인트 세 문장이 첫 화면과 바로 아래에 두 번 나온다» |

나머지(C1 · C3 · C4 · C5 · C6 · C7 · C9 · C10)는 pass.

## Fidelity to chosen concept
- 서명 동작 · 색 · 배치: 유지.
- 글자: 1440 과 390 은 같다(제목 비율 11.35, 기록값 11.35). 768 의 첫 화면 제목만 약 5% 작다. 세로로 긴 화면에서 «활발하고 사랑스러운 성격» 주석이 제목과 겹치지 않게 줄였다. 검토자는 Drifted 로 답했고, 차이는 이탈 기준(약 10%) 안이다.
- 시안과 달라진 것: 휴대폰에도 «귀를 톡 건드려 보세요»를 보인다. 모델 이력 사진의 모서리도 4px 이다. 매력 포인트 사진 세 장의 아래선을 맞췄다(뒤의 둘은 DIRECTION.md 에 적힌 대로). 갤러리와 모델 사진의 색은 원본(Display P3)에 맞췄다. 시안 사본은 색 프로필이 빠져 있었다.

## Licenses
- Bagel Fat One — 제목 글꼴. 라우트 `links` 의 Google Fonts 스타일시트. OFL-1.1. https://github.com/google/fonts/blob/main/ofl/bagelfatone/OFL.txt
- Nanum Pen Script — 첫 화면 손글씨 주석. 같은 Google Fonts 스타일시트. OFL-1.1. https://github.com/google/fonts/blob/main/ofl/nanumpenscript/OFL.txt
- Pretendard Variable 1.3.9 — 본문. jsDelivr dynamic-subset 스타일시트. OFL-1.1. https://github.com/orioncactus/pretendard/blob/main/LICENSE
- lucide-react — 갤러리 조작 아이콘(Pause, Play, ArrowLeft, ArrowRight). 이미 있던 의존성. ISC. https://github.com/lucide-icons/lucide/blob/main/LICENSE
- 사진 — 전부 `app/assets/Bambi` 의 기존 사진에서 만든 WebP 사본(`web/`). 배경을 지운 첫 화면 컷은 `Bambi_3.jpeg` 에서 직접 만들었다. 새로 들여온 이미지 없음.
- 새 pnpm 의존성 없음.

## Not verified
- Safari(WebKit) 화면: 이 컴퓨터에 Playwright WebKit 이 없어 돌리지 못했다. 쓰인 기능(컨테이너 쿼리 단위 · subgrid)은 Safari 16 이상에서 지원한다.
- 실제 휴대폰에서만 보이는 것: iOS 주소창이 접힐 때의 첫 화면 높이, 저전력 모드에서의 갤러리 흐름.
- 갤러리 4~8번째 사진은 검토자의 캡처에 없었다.

## Rounds
- 1회: 검토자가 C3 major, C2 · C4 · C5 · C10 minor. 앞발에 닿은 주석, 사진 아래선, 768 좌우 여백, 모델 사진의 흰 실선과 모서리, 귀 가장자리, 휴대폰 안내를 고쳤다. 따로 찾은 사진 색 프로필 누락도 고쳤다.
- 2회: 일직선으로 잘린 앞발 바닥, 귀 끝 얼룩, 390 안내 문구 여백을 고쳤다.
- 3회: major 없음. minor 하나와 768 제목 차이를 열어 두고 끝냈다.

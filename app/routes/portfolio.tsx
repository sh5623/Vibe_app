import type { LinksFunction } from 'react-router'
import flapBody from '@/assets/Bambi/web/flap-body.webp'
import flapEarLeft from '@/assets/Bambi/web/flap-ear-left.webp'
import flapEarRight from '@/assets/Bambi/web/flap-ear-right.webp'
import bambi1 from '@/assets/Bambi/web/gallery-1.webp'
import bambi2 from '@/assets/Bambi/web/gallery-2.webp'
import bambi3 from '@/assets/Bambi/web/gallery-3.webp'
import bambi4 from '@/assets/Bambi/web/gallery-4.webp'
import bambi5 from '@/assets/Bambi/web/gallery-5.webp'
import bambi6 from '@/assets/Bambi/web/gallery-6.webp'
import bambi7 from '@/assets/Bambi/web/gallery-7.webp'
import bambi8 from '@/assets/Bambi/web/gallery-8.webp'
import workMist from '@/assets/Bambi/web/work-mist.webp'
import workSupplement from '@/assets/Bambi/web/work-supplement.webp'
import type { Route } from './+types/portfolio'
import { FlapHero } from './portfolio/FlapHero'
import { Gallery, type Photo } from './portfolio/Gallery'
import './portfolio/portfolio.css'

/* /portfolio — 반려견 밤비 포트폴리오.
 * 방향: .showpiece/bambi-portfolio/DIRECTION.md (첫 화면은 시안 C «팔랑», 그 아래는 시안 A «배경지 갈이» 의 구성).
 * 이미지는 app/assets/Bambi 원본을 화면 크기에 맞춰 줄인 WebP 사본(web/)을 쓴다.
 * 원본은 Display P3 라 사본을 다시 만들 때 sRGB 로 바꾸거나 `cwebp -metadata icc` 를 쓴다(그냥 cwebp 는 프로필을 버려 색이 흐려진다). */

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Nanum+Pen+Script&display=swap',
  },
  {
    rel: 'stylesheet',
    href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
  },
  ...[flapBody, flapEarLeft, flapEarRight].map((href) => ({
    rel: 'preload',
    as: 'image' as const,
    type: 'image/webp',
    href,
  })),
]

export function meta(_: Route.MetaArgs) {
  return [{ title: 'Bambi Portfolio | Vibe' }]
}

const INSTAGRAM = 'https://www.instagram.com/bambi.__.i'

const PHOTOS = {
  blossom: {
    src: bambi8,
    alt: '벚꽃 아래에서 귀가 바람에 날리는 밤비',
    width: 886,
    height: 886,
  },
  sofa: { src: bambi3, alt: '초록 소파에 앉아 귀를 활짝 편 밤비', width: 768, height: 1024 },
  floor: { src: bambi1, alt: '바닥에 서서 올려다보는 밤비', width: 900, height: 900 },
  braid: {
    src: bambi2,
    alt: '고개를 갸웃한 밤비, 한쪽 귀털을 땋았다',
    width: 886,
    height: 886,
  },
  chair: { src: bambi5, alt: '의자 위에서 혀를 내밀고 웃는 밤비', width: 768, height: 1024 },
  cushion: { src: bambi7, alt: '줄무늬 쿠션에 턱을 괸 밤비', width: 900, height: 900 },
  bed: { src: bambi4, alt: '흰 울타리 앞에 앉은 밤비', width: 886, height: 886 },
  cup: { src: bambi6, alt: '소파에 엎드린 밤비와 초록 컵', width: 886, height: 886 },
} as const satisfies Record<string, Photo>

const CHARMS: readonly { photo: Photo; text: string }[] = [
  { photo: PHOTOS.blossom, text: '이쁘고 아주 큰 귀\n(나비 같은 매력!)' },
  { photo: PHOTOS.braid, text: '반짝이는 눈망울' },
  { photo: PHOTOS.chair, text: '활발하고 사랑스러운 성격' },
]

const WORKS = [
  {
    paper: 'work-mist',
    title: '강아지 미스트 모델',
    brand: '펫생각 (ThinkPets)',
    description: '데일리케어 이지브러싱 강아지 미스트 (150ml) 메인 모델',
    image: workMist,
    alt: '노란 스튜디오에서 미스트와 함께 선 밤비',
    link: 'https://thinkpets.co.kr/product/%EB%8D%B0%EC%9D%BC%EB%A6%AC%EC%BC%80%EC%96%BC-%EC%9D%B4%EC%A7%80%EB%B8%8C%EB%9F%AC%EC%8B%B1-%EA%B0%95%EC%95%84%EC%A7%80-%EB%AF%B8%EC%8A%A4%ED%8A%B8-150ml/297/category/76/display/1/',
  },
  {
    paper: 'work-supplement',
    title: '강아지 영양제 모델',
    brand: '마이펫닥터',
    description: '시그니처 기관지 2.0 영양제 모델',
    image: workSupplement,
    alt: '초록 스튜디오에서 영양제 옆에 앉은 밤비',
    link: 'https://drmypet.co.kr/product/%EB%A7%88%EC%9D%B4%ED%8E%AB%EB%8B%A5%ED%84%B0-%EC%8B%9C%EA%B7%B8%EB%8B%88%EC%B2%98-%EA%B8%B0%EA%B4%80%EC%A7%80-20-%EC%98%81%EC%96%91%EC%A0%9C/948/category/90/display/1/',
  },
] as const

export default function Portfolio() {
  return (
    <main className="bp motion-scope">
      <FlapHero instagram={INSTAGRAM} />

      <section className="block-s" aria-labelledby="bp-charm">
        <div className="head head-stack">
          <h2 id="bp-charm">Charm Points</h2>
          <ul className="profile">
            <li>밤비 (Bambi)</li>
            <li>파피용 (Papillon)</li>
            <li>2021년 4월생</li>
          </ul>
        </div>
        <ul className="charm">
          {CHARMS.map(({ photo, text }) => (
            <li key={text}>
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
              <p className="whitespace-pre-line">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="bp-work">
        <h2 id="bp-work" className="work-title">
          Modeling Work
        </h2>
        <ul className="work">
          {WORKS.map((work) => (
            <li key={work.title} className={work.paper}>
              <a href={work.link} target="_blank" rel="noopener noreferrer">
                <img src={work.image} alt={work.alt} width={900} height={900} loading="lazy" />
                <h3>{work.title}</h3>
                <p>
                  {work.brand}
                  <br />
                  {work.description}
                  <br />
                  <span className="more">보러가기</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Gallery photos={Object.values(PHOTOS)} />

      <section className="goodbye" aria-label="Instagram">
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Follow on Instagram
        </a>
      </section>
    </main>
  )
}

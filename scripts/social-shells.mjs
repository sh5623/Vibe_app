// SNS·메신저 크롤러는 JS 를 실행하지 않아 SPA 셸(build/client/index.html)만 읽는다 — 라우트 모듈의 meta() 는 닿지 않는다.
// 공유 미리보기가 필요한 라우트마다 셸 사본 build/client/<route>/index.html 을 만들고 <head> 에 OG 태그를 넣는다.
// Vercel 은 rewrites 보다 실제 파일을 먼저 서빙하므로 /<route> 요청이 이 사본을 받고, 그 뒤는 같은 SPA 가 뜬다.
// `pnpm build` 가 react-router build 뒤에 실행한다.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = 'https://seungho-apps.vercel.app'
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'build', 'client')

// title·description 은 해당 라우트 모듈의 meta() 와 같은 문구로 둔다(app/routes/<route>.tsx).
const PAGES = [
  {
    route: 'showpiece',
    title: 'showpiece | Claude Code · Codex Skill',
    description:
      'A design skill for AI coding agents. It asks first, scouts real sites, draws three directions and builds only the one you pick, then checks it in a real browser.',
    image: '/showpiece-assets/og.png',
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      'showpiece: the headline "Pick before it\'s built." beside three design concepts labelled A, B and C, with B picked.',
  },
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function socialTags(page) {
  const url = `${SITE}/${page.route}`
  const image = `${SITE}${page.image}`
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}"/>`,
    '<meta property="og:type" content="website"/>',
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:title" content="${esc(page.title)}"/>`,
    `<meta property="og:description" content="${esc(page.description)}"/>`,
    `<meta property="og:image" content="${image}"/>`,
    `<meta property="og:image:width" content="${page.imageWidth}"/>`,
    `<meta property="og:image:height" content="${page.imageHeight}"/>`,
    `<meta property="og:image:alt" content="${esc(page.imageAlt)}"/>`,
    '<meta name="twitter:card" content="summary_large_image"/>',
    `<meta name="twitter:title" content="${esc(page.title)}"/>`,
    `<meta name="twitter:description" content="${esc(page.description)}"/>`,
    `<meta name="twitter:image" content="${image}"/>`,
  ]
  return tags.join('')
}

const shell = readFileSync(path.join(OUT, 'index.html'), 'utf8')
if (!shell.includes('</head>'))
  throw new Error('build/client/index.html 에 </head> 가 없다 — 셸 형식이 바뀌었는지 확인')

for (const page of PAGES) {
  const dir = path.join(OUT, page.route)
  mkdirSync(dir, { recursive: true })
  writeFileSync(
    path.join(dir, 'index.html'),
    shell.replace('</head>', () => `${socialTags(page)}</head>`)
  )
  process.stdout.write(`social shell: /${page.route}\n`)
}

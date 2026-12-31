// SNS·메신저 크롤러는 JS 를 실행하지 않아 SPA 셸(build/client/index.html)만 읽는다 — 라우트 모듈의 meta() 는 닿지 않는다.
// 공유 미리보기가 필요한 라우트마다 셸 사본 build/client/<route>/index.html 을 만들고 <head> 에 OG 태그를 넣는다.
// Vercel 이 /<route>(끝 슬래시 없음)를 디렉터리의 index.html 로 이어 준다는 보장이 없어, vercel.json rewrites 에
// /<route> → /<route>/index.html 를 catch-all 앞에 둔다. 이 스크립트가 그 짝이 있는지 확인하고 없으면 빌드를 멈춘다.
// `pnpm build` 가 react-router build 뒤에 실행한다.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = 'https://seungho-apps.vercel.app'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'build', 'client')

// title·description 은 해당 라우트 모듈의 meta() 와 같은 문구로 둔다(app/routes/<route>.tsx).
const PAGES = [
  {
    route: 'tactpin',
    title: 'Tactpin — Many agents. One way to work.',
    description:
      'Choose which instructions your agents share. Use Tactpin in compatible apps and terminals with a work folder you own.',
    document: 'tactpin-assets/index.html',
    image: '/tactpin-assets/og.png',
    imageWidth: 1440,
    imageHeight: 900,
    imageAlt: 'Seven agent and tool symbols gather around the blue Tactpin courier.',
  },
  {
    route: 'stillflow',
    title: 'Stillflow for Mac — Which agent needs you?',
    description:
      'Follow Claude, Codex, Gemini and Grok on your Mac. Put newer or older sessions first, track task time and spot questions by the pink knot.',
    document: 'stillflow-assets/index.html',
    image: '/stillflow-assets/og.png',
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      'Stillflow for Mac. A pink knot shows where Codex needs input while Claude and Gemini work and Grok finishes.',
  },
  {
    route: 'showpiece',
    title: 'showpiece | Claude Code · Codex Skill',
    description:
      'Try working designs, mix type and colors live, then check that the interactions you approved still work after Claude Code or Codex builds the screen.',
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

// vercel.json 에 /<route> → /<route>/index.html rewrite 가 catch-all(/index.html) 보다 앞에 있어야 한다.
const rewrites = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')).rewrites ?? []
const catchAll = rewrites.findIndex((r) => r.destination === '/index.html')
for (const page of PAGES) {
  const at = rewrites.findIndex(
    (r) => r.source === `/${page.route}` && r.destination === `/${page.route}/index.html`
  )
  if (at < 0 || (catchAll >= 0 && at > catchAll))
    throw new Error(
      `vercel.json rewrites 에 { "source": "/${page.route}", "destination": "/${page.route}/index.html" } 를 catch-all 앞에 넣는다`
    )
}

const shell = readFileSync(path.join(OUT, 'index.html'), 'utf8')
if (!shell.includes('</head>'))
  throw new Error('build/client/index.html 에 </head> 가 없다 — 셸 형식이 바뀌었는지 확인')

for (const page of PAGES) {
  const dir = path.join(OUT, page.route)
  mkdirSync(dir, { recursive: true })
  const template = page.document
    ? readFileSync(path.join(OUT, page.document), 'utf8').replace(/<title>[^<]*<\/title>/, '')
    : shell
  if (!template.includes('</head>') || !readFileSync(path.join(OUT, page.image)).length)
    throw new Error(`Missing social preview for ${page.route}`)
  writeFileSync(
    path.join(dir, 'index.html'),
    template.replace('</head>', () => `${socialTags(page)}</head>`)
  )
  process.stdout.write(`social shell: /${page.route}\n`)
}

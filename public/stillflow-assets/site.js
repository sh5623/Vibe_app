const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)]
const root = document.documentElement
const ko = () => root.lang === 'ko',
  l = (k, e) => (ko() ? k : e),
  pop = $('#preview')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const reduce = () => motion.matches
let done = false,
  choice = '',
  tween = 0,
  memStep = -1
const clamp = (x) => Math.max(0, Math.min(1, x))
function sync() {
  $('#pending').hidden = !!done
  $('#resolved').hidden = !done
  $('#num').textContent = done ? 0 : 1
  $('#answer').textContent =
    choice === 'first'
      ? l('날짜를 제목 맨 앞에 넣기', 'Start with the date.')
      : l('기존 제목 유지', 'Keep the original subject.')
  document.body.classList.toggle('replied', done)
  $$('.number').forEach((e) => (e.textContent = done ? '0' : '1'))
}
$$('.ask').forEach((n) => (n.onclick = () => $('#turn').scrollIntoView()))

// Keep previously shared language, playback and section links working.
const search = new URLSearchParams(location.search)
const historicalLinks = {
  board: 'turn',
  flow: 'turn',
  reply: 'turn',
  thread: 'turn',
  sources: 'glance',
  playground: 'turn',
  how: 'memory',
  garden: 'library',
}
const anchor = historicalLinks[location.hash.slice(1)]
if (typeof anchor === 'string')
  requestAnimationFrame(() => $('#' + anchor)?.scrollIntoView({ behavior: 'instant' }))
function theme(dark) {
  document.body.classList.toggle('alt', dark)
  $('#theme').setAttribute('aria-pressed', String(dark))
  document.querySelector('[name=theme-color]').content = dark ? '#0f231a' : '#fafbf6'
}
theme(location.hash === '#dark')
$('#theme').onclick = () => theme(!document.body.classList.contains('alt'))
$('#lang').onclick = () => {
  root.lang = ko() ? 'en' : 'ko'
  const url = new URL(location.href)
  url.searchParams.set('lang', root.lang)
  if (url.hash === '#ko') url.hash = ''
  history.replaceState(null, '', url)
  sync()
  schedule()
  progress()
}

function show(...nodes) {
  $('#body').replaceChildren(...nodes)
  pop.showModal()
}
$('.close').onclick = () => pop.close()
pop.addEventListener('close', () => $('#body').replaceChildren())
pop.onclick = (e) => {
  if (e.target === pop) pop.close()
}
function tour() {
  const video = document.createElement('video')
  video.playsInline = video.controls = video.muted = video.autoplay = true
  video.poster = '/stillflow-assets/media/light-' + root.lang + '.webp'
  video.addEventListener('error', () => {
    if (!video.isConnected) return
    const link = document.createElement('a')
    link.href = 'https://github.com/sh5623/stillflow/releases/latest/download/Stillflow-' + root.lang + '.mp4'
    link.textContent = l(
      '재생할 수 없습니다. 26초 영상을 내려받으세요.',
      'Unable to play. Download the 26s video.',
    )
    const message = document.createElement('p')
    message.append(link)
    video.replaceWith(message)
  })
  video.src = '/stillflow-assets/media/tour-' + root.lang + '.mp4'
  const toolbar = document.createElement('div')
  toolbar.className = 'doc-bar'
  const title = document.createElement('b')
  title.textContent = l('26초 소개', '26s tour')
  toolbar.append(title)
  if (document.fullscreenEnabled || video.webkitEnterFullscreen) {
    const expand = document.createElement('button')
    expand.className = 'magnify'
    expand.textContent = l('전체 화면', 'Full screen')
    expand.onclick = async () => {
      if (video.requestFullscreen) {
        try {
          await video.requestFullscreen()
          return
        } catch {
          /* Native controls remain available if the frame disallows fullscreen. */
        }
      }
      video.webkitEnterFullscreen?.()
    }
    video.addEventListener('error', () => expand.remove())
    toolbar.append(expand)
  }
  show(toolbar, video)
}
$('.video').onclick = tour
if (search.get('watch') === '1') tour()
$('.mast').addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || reduce()) return
  e.currentTarget.style.setProperty('--mx', e.clientX / innerWidth - 0.5)
  e.currentTarget.style.setProperty('--my', e.clientY / innerHeight - 0.5)
})
// Interpolate the knot and its incoming strands at the same join.
const knot = [
  182, 36, 221, 36, 234, 51, 269, 51, 302, 51, 302, 10, 280, 10, 263, 10, 258, 62, 239, 62, 219, 62, 218, 21,
  250, 21, 287, 21, 305, 36, 344, 36,
]
let current = 0
function morph(final) {
  cancelAnimationFrame(tween)
  const from = current,
    start = performance.now()
  function frame(now) {
    let t = reduce() ? 1 : clamp((now - start) / 835),
      u = 0.5 - 0.5 * Math.cos(t * Math.PI)
    current = from + u * (final - from)
    const span = 182 + 162 * current
    const lead = document.querySelector('.needs svg path')
    const templates = [
      [-6, 79],
      [24, 94],
      [-23, 62],
    ]
    lead.setAttribute(
      'd',
      templates
        .map(([y1, y2], i) => {
          const shift = (i - 1) * 13
          const mix = (a, b) => a + (b - a) * current
          const mid = mix(182, 172)
          const high = mix(36, 34 + shift)
          const x = mix(182, 251),
            y = mix(36, 1 + shift)
          return (
            'M3 36 C' +
            mix(51, 78) +
            ' ' +
            mix(y1, 34 + shift) +
            ' ' +
            mix(122, 98) +
            ' ' +
            mix(y2, 64 + shift) +
            ' ' +
            mid +
            ' ' +
            high +
            ' C' +
            x +
            ' ' +
            y +
            ' ' +
            mix(182, 277) +
            ' ' +
            mix(36, 36 + shift) +
            ' ' +
            span +
            ' 36'
          )
        })
        .join(' '),
    )
    const data = knot.map((v, i) =>
      i % 2 === 1 ? 36 + (v - 36) * (1 - current) : span + (v - 182) * (1 - current),
    )
    $('#track').setAttribute('d', 'M' + data.slice(0, 2).join(' ') + 'C' + data.slice(2).join(' '))
    $('#track').style.strokeWidth = 7 - current * 4.6
    $('#track').style.opacity = current > 0.99 ? '0' : '1'
    if (t < 1) tween = requestAnimationFrame(frame)
  }
  frame(start)
}
$$('[data-choice]').forEach(
  (b) =>
    (b.onclick = () => {
      choice = b.dataset.choice
      done = true
      sync()
      morph(1)
      $('#undo').focus({ preventScroll: true })
    }),
)
$('#undo').onclick = () => {
  done = false
  sync()
  morph(0)
  $('.prompt button').focus({ preventScroll: true })
}
$('.needs').onclick = () => {
  const target = $(done ? '#undo' : '.prompt button')
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'nearest' })
}
// Sticky screenshots and keyboard-accessible steps share the same index.
const steps = $$('[data-step]'),
  shots = $$('.frame')
function display(i) {
  if (i === memStep) return
  memStep = i
  steps.forEach((b, j) => {
    b.setAttribute('aria-pressed', String(i === j))
    shots[j].classList.toggle('on', j === i)
    shots[j].setAttribute('aria-hidden', String(i !== j))
  })
}
const memory = $('#memory'),
  pin = $('.memory-pin')
function state() {
  const r = memory.getBoundingClientRect()
  const space = r.height - pin.offsetHeight
  if (reduce() || getComputedStyle(pin).position !== 'sticky' || space < 2) return null
  return { space, r }
}
function progress() {
  let s = state()
  if (!s) return
  display(Math.min(2, Math.floor(clamp(-s.r.top / s.space) * 3)))
}
steps.forEach(
  (b, j) =>
    (b.onclick = () => {
      display(j)
      const s = state()
      if (s) scrollTo({ top: scrollY + s.r.top + s.space * (0.15 + j * 0.345), behavior: 'instant' })
    }),
)
display(0)
progress()
addEventListener('scroll', progress, { passive: true })
addEventListener('resize', progress)
const strip = $('.endword'),
  cv = strip.querySelector('canvas'),
  ctx = cv.getContext('2d'),
  [left, right] = strip.querySelectorAll('span')
// One transparent sprite, five columns. Leave the hero knot in place until the atlas has decoded.
const atlas = new Image()
function draw(n) {
  if (!ctx || !atlas.naturalWidth) return
  ctx.clearRect(0, 0, 704, 407)
  ctx.drawImage(atlas, (n % 5) * 704, Math.floor(n / 5) * 407, 704, 407, 0, 0, 704, 407)
  cv.classList.add('ready')
}
atlas.onload = () => draw(0)
function loadAtlas() {
  if (!atlas.src) atlas.src = '/stillflow-assets/media/unwind.webp'
}
if ('IntersectionObserver' in window) {
  const preload = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        loadAtlas()
        preload.disconnect()
      }
    },
    { rootMargin: '950px' },
  )
  preload.observe(strip)
} else {
  loadAtlas()
}
strip.addEventListener('focus', loadAtlas)
let playing = false
strip.onclick = () => {
  if (playing) return
  loadAtlas()
  if (reduce()) {
    draw(30)
    setTimeout(() => draw(0), 500)
    return
  }
  playing = true
  const start = performance.now()
  function frame(now) {
    const t = reduce() ? 1 : clamp((now - start) / 1700)
    const f = clamp(t / 0.38),
      r = clamp((t - 0.48) / 0.52),
      a = f * f * (3 - 2 * f),
      b = r * r * (3 - 2 * r)
    const ease = a - b,
      overshoot = reduce() ? 0 : Math.sin(r * Math.PI * 2) * 0.077
    draw(Math.round(ease * 30))
    cv.style.transform =
      'rotate(' + (-13 + ease * 13) + 'deg) scaleX(' + (1 + (reduce() ? 0 : ease * 1.74) + overshoot) + ')'
    const v = reduce() ? 0 : 17.2 * ease + overshoot * 26
    left.style.transform = 'translateX(' + -v + 'vw)'
    right.style.transform = 'translateX(' + v + 'vw)'
    if (t < 1) requestAnimationFrame(frame)
    else {
      playing = false
      left.style.transform = right.style.transform = 'translateX(0vw)'
      cv.style.transform = 'rotate(-13deg)'
      draw(0)
    }
  }
  requestAnimationFrame(frame)
}
sync()
// The Mac example only describes notifications. It never requests browser permission.
const desk = $('#glance')
function ease(x) {
  x = clamp(x)
  return x * x * (3 - 2 * x)
}
function phase(el) {
  const r = el.getBoundingClientRect()
  return r.height <= innerHeight + 10 || reduce() ? 1 : clamp(-r.top / (r.height - innerHeight))
}
let handle = 0
function onstage() {
  handle = 0
  const u = phase(desk)
  desk.style.setProperty('--close', ease((u - 0.08) / 0.55))
  desk.style.setProperty('--signal', ease((u - 0.49) / 0.3))
}
function schedule() {
  if (!handle) handle = requestAnimationFrame(onstage)
}
addEventListener('scroll', schedule, { passive: true })
addEventListener('resize', schedule)
motion.addEventListener('change', schedule)
onstage()
// A note opens an image from the static sample set, never a local file.
const archive = $('.archive'),
  compare = $('.compare'),
  apply = $('.apply')
function whenSeen(element, percentage, onAppear) {
  if (reduce() || !('IntersectionObserver' in window)) {
    onAppear(false)
    return
  }
  const observer = new IntersectionObserver(
    (rows) => {
      if (rows.some((r) => r.isIntersecting && r.intersectionRatio >= percentage)) {
        observer.disconnect()
        onAppear(!reduce())
      }
    },
    { threshold: [0, percentage] },
  )
  observer.observe(element)
}
function expand() {
  if (!archive.classList.contains('waiting')) return
  archive.classList.add('unfold')
  archive.classList.remove('waiting')
  setTimeout(() => archive.classList.remove('unfold'), 850)
}
if (!reduce() && archive.getBoundingClientRect().top > innerHeight && matchMedia('(min-width:761px)').matches)
  archive.classList.add('waiting')
whenSeen(archive, 0.17, expand)
archive.addEventListener('focusin', expand)
$$('.file').forEach((file) => {
  file.onclick = () => {
    const image = $('#records').content.querySelector(
      'img.' + root.lang + '[data-doc="' + file.dataset.doc + '"]',
    )
    const title = file.querySelector('.category b .' + root.lang).textContent
    const toolbar = document.createElement('div')
    toolbar.className = 'doc-bar'
    const heading = document.createElement('b')
    heading.textContent = title
    const zoom = document.createElement('button')
    zoom.className = 'magnify'
    zoom.textContent = l('원본 크기', 'Actual size')
    zoom.setAttribute('aria-pressed', 'false')
    toolbar.append(heading, zoom)
    const windowPane = document.createElement('div')
    windowPane.className = 'doc-window'
    windowPane.tabIndex = 0
    const copy = image.cloneNode()
    copy.loading = 'eager'
    windowPane.append(copy)
    show(toolbar, windowPane)
    zoom.onclick = () => {
      const large = windowPane.classList.toggle('actual')
      zoom.setAttribute('aria-pressed', String(large))
      zoom.textContent = large ? l('전체 보기', 'Fit to view') : l('원본 크기', 'Actual size')
      const focusNote = () => {
        if (!windowPane.isConnected || large !== windowPane.classList.contains('actual')) return
        windowPane.scrollTo({
          left: large ? windowPane.scrollWidth * 0.426 : 0,
          top: large ? windowPane.scrollHeight * 0.163 : 0,
          behavior: 'instant',
        })
      }
      const shot = windowPane.querySelector('img')
      if (shot.complete) focusNote()
      else shot.addEventListener('load', focusNote, { once: true })
    }
    if (matchMedia('(max-width:760px)').matches) zoom.click()
  }
  file.onpointermove = (e) => {
    if (e.pointerType !== 'mouse' || reduce()) return
    const r = file.getBoundingClientRect()
    file.style.setProperty('--rx', clamp((e.clientX - r.left) / r.width) - 0.5)
    file.style.setProperty('--ry', clamp((e.clientY - r.top) / r.height) - 0.5)
  }
  file.onpointerleave = () => {
    file.style.removeProperty('--rx')
    file.style.removeProperty('--ry')
  }
})
// Demo only. The comparison switch has no connection to a real agent.
let animations = []
function deliver() {
  animations.forEach((a) => a.cancel())
  if (reduce()) return
  const from = $('.tag').getBoundingClientRect(),
    to = $('.next .subject').getBoundingClientRect()
  const x = to.x + to.width * 0.22 - from.x - from.width * 0.5,
    y = to.y + to.height * 0.5 - from.y - from.height * 0.5
  const fly = $('.tag').cloneNode(true)
  fly.setAttribute('aria-hidden', 'true')
  fly.classList.add('travel')
  const dest = compare.getBoundingClientRect()
  Object.assign(fly.style, {
    position: 'absolute',
    pointerEvents: 'none',
    top: from.top - dest.top + 'px',
    left: from.left - dest.left + 'px',
    zIndex: 4,
    opacity: 0,
  })
  compare.append(fly)
  const a = fly.animate(
    [
      { transform: 'translate(0,0) scale(.87) rotate(-5deg)', opacity: 0 },
      {
        transform: 'translate(' + x * 0.36 + 'px,' + (y * 0.26 - 22) + 'px) scale(.83) rotate(5deg)',
        opacity: 1,
        offset: 0.38,
      },
      { transform: 'translate(' + x + 'px,' + y + 'px) scale(.18) rotate(0deg)', opacity: 0 },
    ],
    { duration: 560, easing: 'cubic-bezier(.32,.19,.27,1)' },
  )
  a.onfinish = a.oncancel = () => fly.remove()
  const row = $('.next .subject')
  const b = row.animate(
    [
      { opacity: 0.54, transform: 'translateX(6%)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 320, delay: 310, fill: 'backwards', easing: 'ease-out' },
  )
  const c = $('.subject mark').animate([{ backgroundSize: '0% 92%' }, { backgroundSize: '100% 92%' }], {
    duration: 310,
    delay: 400,
    fill: 'backwards',
    easing: 'ease-out',
  })
  animations = [a, b, c]
}
let interacted = false
apply.onclick = () => {
  interacted = true
  const on = !compare.classList.toggle('off')
  apply.setAttribute('aria-checked', String(on))
  animations.forEach((a) => a.cancel())
  if (on) deliver()
}
whenSeen($('.next'), 0.58, (animate) => {
  if (!interacted && animate) deliver()
})
motion.addEventListener('change', () => {
  progress()
  expand()
  animations.forEach((a) => a.cancel())
})

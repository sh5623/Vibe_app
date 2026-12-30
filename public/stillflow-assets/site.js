const ko = document.documentElement.lang === 'ko'
const lang = ko ? 'ko' : 'en'
const board = document.querySelector('#board')
const dialog = document.querySelector('#trailer')
const movie = dialog.querySelector('video')
const locale = document.querySelector('#locale')
const install = document.querySelector('#install')

function updateLinks() {
  const url = new URL(location.href)
  url.searchParams.set('lang', ko ? 'en' : 'ko')
  if (url.hash === '#ko') url.hash = ''
  locale.href = url.href
  if (url.hash === '#install') install.open = true
}

function sizeBoard() {
  const frame = board.parentElement
  const width = frame.clientWidth
  const scale = matchMedia('(max-width: 640px)').matches ? 1 : Math.min(1, width / 1000)
  board.style.width = width / scale + 'px'
  board.style.height = frame.clientHeight / scale + 'px'
  board.style.transform = 'scale(' + scale + ')'
}

if (ko) {
  document.title = 'Stillflow for Mac — 지금 누가 답을 기다릴까요?'
  dialog.setAttribute('aria-label', 'Stillflow 소개 영상')
  dialog.querySelector('button').setAttribute('aria-label', '닫기')
  board.title = 'Stillflow 예시 보드'
  for (const link of document.querySelectorAll('[data-guide]')) {
    link.href = link.href.replace('guide.md', 'guide.ko.md')
  }
}
const sample = board.dataset.path + '?lang=' + lang
board.src = sample
document.querySelector('[data-board]').href = sample
document.querySelector('#reset').addEventListener('click', () => { board.src = sample })
new ResizeObserver(sizeBoard).observe(board.parentElement)
sizeBoard()
updateLinks()
window.addEventListener('hashchange', updateLinks)
document.querySelector('a[href="#install"]').addEventListener('click', () => { install.open = true })
document.querySelector('[data-watch]').addEventListener('click', () => {
  if (!movie.src) movie.src = '/stillflow-assets/media/tour-' + lang + '.mp4'
  dialog.showModal()
  movie.play().catch(() => {})
})
dialog.querySelector('button').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close() })
dialog.addEventListener('close', () => movie.pause())

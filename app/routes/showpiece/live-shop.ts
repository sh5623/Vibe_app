// This adapter is only for the two sample pages shipped together in boards/shop.html.
// The original board keeps its own picker, download, and agent handoff.
export type Design = 0 | 1
export type Mix = { layout: Design; type: Design; palette: Design }

export const MOMENTS = [
  { label: 'In stock', size: '2', color: 'clay', item: '' },
  { label: 'Sold out', size: '5', color: 'lake', item: '' },
  { label: 'Added', size: '5', color: 'clay', item: '5 L · Clay' },
] as const

export type Selection = {
  size: '2' | '5'
  color: 'clay' | 'lake'
  item: string
}

const items = new Set(['', '2 L · Clay', '2 L · Lake', '5 L · Clay'])

export function isSelection(value: unknown): value is Selection {
  if (!value || typeof value !== 'object') return false
  const v = value as Partial<Selection>
  return (
    (v.size === '2' || v.size === '5') &&
    (v.color === 'clay' || v.color === 'lake') &&
    typeof v.item === 'string' &&
    items.has(v.item)
  )
}

export function currentMoment({ size, color, item }: Selection) {
  if (size === '5' && color === 'lake') return 'Sold out'
  return item ? 'Added' : 'In stock'
}

export function describePick({ layout, type, palette }: Mix) {
  const base = layout ? 'B' : 'A'
  const other = layout ? 'A' : 'B'
  const changes = [layout !== type && 'type', layout !== palette && 'colors'].filter(Boolean)
  return changes.length ? `${base} with ${other}’s ${changes.join(' and ')}` : base
}

export function firstBrief(mix: Mix | null, sample = false) {
  const product = mix?.layout
    ? 'an opening zipper that reveals what fits'
    : 'a gallery with close-ups of the strap and zip'
  const project = mix?.layout
    ? 'a hands-on preview of the main interaction'
    : 'an overview with selectable close-up details'
  const layout = sample ? product : project
  const type = mix?.type ? 'a serif headline' : 'bold sans-serif type'
  const palette = mix?.palette ? 'canvas, graphite and amber' : 'white, ink and blue'
  const direction = mix ? ` Give one design ${layout}, ${type} and a palette of ${palette}.` : ''
  if (!sample)
    return `Use showpiece on the main screen of this project. Study the existing UI and show two working designs that preserve its key task.${direction} Let me choose before you build.`
  return `Use showpiece to design a sling bag shop. Show two working designs. Offer 2 L for $64 and 5 L for $86 in Clay and Lake. Keep 5 L Lake sold out and let me undo adding a bag.${direction} Let me choose before you build.`
}

// The bundled fixture declares size, color, item and draw() in its own document.
// Share only these sample values. Never mount page scripts in the landing page.
const bridge = `<script>
(() => {
  const emit = () => parent.postMessage({kind:'sling-choice', size, color, item}, '*')
  document.addEventListener('click', e => {
    if (e.isTrusted && e.target.closest('button')) emit()
  })
  window.addEventListener('message', e => {
    const m = e.data
    if (e.source !== parent || !m || m.kind !== 'sling-select') return
    if (!['2','5'].includes(m.size) || !['clay','lake'].includes(m.color) ||
        !['','2 L · Clay','2 L · Lake','5 L · Clay'].includes(m.item)) return
    size = m.size
    color = m.color
    item = m.item
    if (typeof openPocket === 'function' && (m.reset || size === '5')) openPocket(size === '5')
    if (m.reset) document.querySelector('nav button')?.click()
    draw()
  })
})()
</script>`

export function readBoard(html: string) {
  // A template keeps the outer board inert, including its scripts and frames.
  const template = document.createElement('template')
  template.innerHTML = html
  const frames = template.content.querySelectorAll<HTMLIFrameElement>('.concept iframe[srcdoc]')
  const sources = Array.from(frames, (frame) => frame.srcdoc)
  if (sources.length !== 2 || !sources.every((source) => source.trim()))
    throw new Error('Invalid design pair')
  return sources
}

export function readShop(html: string) {
  const sources = readBoard(html)
  if (
    !sources.every(
      (s) => s.includes('sp-change') && s.includes('function draw()') && s.includes('id="choice"')
    )
  ) {
    throw new Error('Shop preview unavailable')
  }
  return sources.map((source) => source.replace('</body>', `${bridge}</body>`))
}

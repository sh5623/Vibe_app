// All the line studies are drawn locally. Scroll moves a group of static SVG
// paths, so there is no video to scrub or frame sequence to download.
;(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
  const { sin, cos, PI } = Math
  const tau = 2 * PI
  const ns = 'http://www.w3.org/2000/svg'

  function svg(parent, tag, attributes = {}) {
    const node = document.createElementNS(ns, tag)
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value)
    parent.append(node)
    return node
  }

  function trace(group, point, count, stroke, width = 1, opacity = 1) {
    const points = []
    for (let i = 0; i < count; i++) {
      const [x, y] = point((tau * i) / count)
      points.push(x.toFixed(2) + ',' + y.toFixed(2))
    }
    svg(group, 'path', { d: 'M' + points.join('L') + 'Z', stroke, 'stroke-width': width, opacity })
  }

  function gradient(root, id, colors) {
    const paint = svg(root, 'linearGradient', { id, x1: '0%', x2: '85%', y1: '10%', y2: '100%' })
    colors.forEach((color, i) =>
      svg(paint, 'stop', { offset: i / (colors.length - 1), 'stop-color': color })
    )
    return 'url(#' + id + ')'
  }

  function drawPlate(figure) {
    const name = figure.dataset.agent
    const canvas = svg(figure.querySelector('.line-art'), 'svg', {
      viewBox: '0 0 600 360',
      fill: 'none',
    })
    const halo = svg(canvas, 'g', { class: 'halo' })
    const group = svg(svg(halo, 'g', { class: 'ink' }), 'g', { transform: 'translate(300 180)' })
    // Claude — offset lobes winding out from a small open centre.
    if (name === 'claude') {
      const color = gradient(canvas, 'copper', ['#c74517', '#fc7136', '#9e371b'])
      for (let i = 0; i < 51; i++) {
        const k = i / 50
        trace(
          group,
          (a) => {
            const t = a + 0.09 + 0.54 * k
            const r = 27 + k * 117 + (9 + 29 * k) * cos(12 * a) + 6 * sin(3 * a)
            return [r * cos(t), r * sin(t)]
          },
          480,
          color,
          1.12,
          0.93
        )
      }
    }
    // Codex — an interlaced blue torus, joined by a half twist.
    if (name === 'codex') {
      const color = gradient(canvas, 'cobalt', ['#214393', '#487aff', '#073692'])
      for (let i = 0; i < 49; i++) {
        const k = i / 48 - 0.5
        trace(
          group,
          (a) => {
            const width = 71 * k
            const r = 147 + width * cos(3 * a) + 35 * cos(4 * a)
            return [
              1.13 * r * cos(a + 0.3),
              0.78 * r * sin(a + 0.3) + 32 * cos(2 * a + 0.6) + width * sin(3 * a),
            ]
          },
          260,
          color,
          1.17,
          0.9
        )
      }
    }
    // Gemini — a four-pointed surface, seen through a rotating family of cuts.
    if (name === 'gemini') {
      const color = gradient(canvas, 'spectrum', [
        '#ec6541',
        '#e79927',
        '#00a879',
        '#2482ec',
        '#7652cd',
      ])
      for (let i = 0; i < 55; i++) {
        const k = i / 54
        trace(
          group,
          (a) => {
            const r = 35 + 155 * k
            const x = r * cos(a) * (0.09 + 0.91 * cos(a) ** 2)
            const y = r * sin(a) * (0.09 + 0.91 * sin(a) ** 2)
            const turn = (1 - k) * 1.4 - 0.12
            return [x * cos(turn) - y * sin(turn), x * sin(turn) + y * cos(turn)]
          },
          240,
          color,
          1.65,
          0.96
        )
      }
    }
    // Grok — a globe of intersecting ellipses and an inclined orbit.
    if (name === 'grok') {
      const color = gradient(canvas, 'graphite', ['#56766b', '#0a2724', '#11181b'])
      const orbit = svg(group, 'g', { transform: 'rotate(-30)' })
      for (let i = 0; i < 37; i++) {
        const t = i / 36
        trace(
          orbit,
          (a) => [140 * cos(a), 140 * sin(a) * cos((t * PI) / 2)],
          168,
          color,
          1.12,
          0.94
        )
      }
      for (let i = 0; i < 23; i++) {
        const k = i / 22
        trace(
          orbit,
          (a) => [(214 + k * 40) * cos(a), (13 + 45 * k) * sin(a) + 15 * k * cos(a)],
          190,
          color,
          1,
          0.89
        )
      }
      svg(orbit, 'circle', { cx: 192, cy: -35, r: 10, fill: '#122c27' })
    }
  }

  function initAgents() {
    const host = document.querySelector('.agents')
    const stage = host.querySelector('.agent-stage')
    const spread = host.querySelector('.agent-spread')
    const steps = Array.from(host.querySelectorAll('.agent-step'))
    const buttons = steps.map((step) => step.querySelector('button'))
    const prints = host.querySelector('.prints')
    const slides = Array.from(prints.querySelectorAll('figure'))
    const indicators = prints.querySelectorAll('.page-strip i')
    let current = -1
    let scrollable = false
    let frame = 0
    function activate(index) {
      if (current === index) return
      current = index
      prints.dataset.current = steps[index].dataset.agent
      steps.forEach((step, i) => {
        const active = i === index
        step.classList.toggle('active', active)
        buttons[i].setAttribute('aria-expanded', String(active))
        slides[i].classList.toggle('active', active)
        slides[i].setAttribute('aria-hidden', String(!active))
        indicators[i].classList.toggle('active', active)
      })
    }
    function draw() {
      frame = 0
      if (!scrollable) return
      const box = host.getBoundingClientRect()
      const distance = box.height - stage.offsetHeight
      if (distance <= 0) return
      const page = clamp(-box.top / distance) * steps.length
      const index = Math.min(steps.length - 1, Math.floor(page))
      activate(index)
      // Continue the turn while reading a particular chapter.
      const phase = page - index - 0.5
      slides[index].style.setProperty('--twist', phase * 24 + 'deg')
      slides[index].style.setProperty('--zoom', 1.015 - 0.12 * phase ** 2)
    }
    function schedule() {
      if (!frame && scrollable) frame = requestAnimationFrame(draw)
    }
    function layout() {
      // Short/zoomed windows can always use the four direct selectors.
      const height = window.innerHeight
      scrollable = !reduced.matches && height >= 620 && height > spread.offsetHeight + 32
      host.classList.toggle('pinned', scrollable)
      if (!scrollable) {
        for (const slide of slides) {
          slide.style.removeProperty('--twist')
          slide.style.removeProperty('--zoom')
        }
      } else schedule()
    }
    function choose(index) {
      activate(index)
      if (!scrollable) return
      const box = host.getBoundingClientRect()
      const fraction = (index + 0.5) / steps.length
      window.scrollTo({
        top: window.scrollY + box.top + fraction * (box.height - stage.offsetHeight),
        behavior: 'instant',
      })
      schedule()
    }
    buttons.forEach((button, i) => {
      button.addEventListener('click', () => choose(i))
      button.addEventListener('keydown', (event) => {
        const next = event.key === 'ArrowDown' || event.key === 'ArrowRight'
        const previous = event.key === 'ArrowUp' || event.key === 'ArrowLeft'
        if (!next && !previous && event.key !== 'Home' && event.key !== 'End') return
        event.preventDefault()
        const index =
          event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? steps.length - 1
              : (i + (next ? 1 : -1) + steps.length) % steps.length
        buttons[index].focus({ preventScroll: true })
        choose(index)
      })
    })
    activate(0)
    host.classList.add('enhanced')
    const load = () => slides.forEach(drawPlate)
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return
          observer.disconnect()
          load()
        },
        { rootMargin: '100% 0px' }
      )
      observer.observe(host)
    } else load()
    layout()
    document.fonts.ready.then(layout)
    reduced.addEventListener('change', layout)
    window.addEventListener('resize', layout)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('pageshow', schedule)
  }

  const stamps = {
    detection:
      '<path d="M32 39c0-27 40-27 40-3 0 15-20 14-20 29"/><circle cx="52" cy="78" r="3" fill="currentColor"/>',
    timing: '<circle cx="50" cy="52" r="29"/><path d="M50 34v19l14 7M44 14h12M50 15v8M70 29l5-5"/>',
    windows:
      '<rect x="19" y="24" width="62" height="49" rx="6"/><path d="M19 36h62M26 30h1M32 30h1M48 80l25-26m-18 0h18v18" />',
    privacy:
      '<rect x="26" y="42" width="48" height="36" rx="6"/><path d="M35 42V32a15 15 0 0 1 30 0v10M50 57v8"/><circle cx="50" cy="57" r="2"/>',
    install:
      '<rect x="22" y="24" width="56" height="40" rx="4"/><path d="M15 74h70M50 33v21m-9-9 9 9 9-9"/>',
  }
  function initQuestions() {
    const faq = document.querySelector('#faq')
    const tabs = Array.from(faq.querySelectorAll('.topics a'))
    const pages = Array.from(faq.querySelectorAll('.answer'))
    const book = faq.querySelector('.book')
    const indexForHash = () => pages.findIndex((page) => '#' + page.id === location.hash)
    let current = 0
    book.setAttribute('aria-live', 'polite')
    function show(index, step = 1) {
      current = (index + pages.length) % pages.length
      book.style.setProperty('--slide', step < 0 ? '-25px' : '25px')
      pages.forEach((page, i) => {
        const active = i === current
        page.classList.toggle('active', active)
        page.setAttribute('aria-hidden', String(!active))
        page.inert = !active
        if (active) tabs[i].setAttribute('aria-current', 'true')
        else tabs[i].removeAttribute('aria-current')
      })
    }
    function go(index, step) {
      show(index, step)
      history.replaceState(null, '', '#' + pages[current].id)
      updateLinks()
    }
    pages.forEach((page) => {
      const stamp = page.querySelector('.stamp-drawing')
      const ring = svg(stamp, 'svg', {
        viewBox: '0 0 100 100',
        stroke: 'currentColor',
        fill: 'none',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      })
      for (let i = 0; i < 3; i++)
        trace(
          ring,
          (a) => {
            const r = 43 + i * 2 + 2 * Math.cos(22 * a)
            return [50 + r * cos(a), 50 + r * sin(a)]
          },
          350,
          'currentColor',
          0.82
        )
      svg(ring, 'g', { 'stroke-width': 3 }).innerHTML = stamps[page.id]
    })
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
        event.preventDefault()
        go(i, i - current)
      })
      tab.addEventListener('keydown', (event) => {
        const dir = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
        if (!dir) return
        event.preventDefault()
        go(i + dir, dir)
        tabs[current].focus({ preventScroll: true })
      })
    })
    faq.querySelector('.prev').addEventListener('click', () => go(current - 1, -1))
    faq.querySelector('.next').addEventListener('click', () => go(current + 1, 1))
    let start
    book.addEventListener(
      'touchstart',
      (event) => {
        start = event.touches.length === 1 ? event.touches[0] : null
      },
      { passive: true }
    )
    book.addEventListener(
      'touchend',
      (event) => {
        if (!start) return
        const dx = event.changedTouches[0].clientX - start.clientX
        const dy = event.changedTouches[0].clientY - start.clientY
        if (Math.abs(dx) > 54 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
          const dir = dx < 0 ? 1 : -1
          go(current + dir, dir)
        }
        start = null
      },
      { passive: true }
    )
    book.addEventListener('touchcancel', () => {
      start = null
    })
    faq.classList.add('enhanced')
    show(Math.max(0, indexForHash()))
    window.addEventListener('hashchange', () => {
      const index = indexForHash()
      if (index !== -1) show(index, index - current)
    })
    document.querySelector('a[href="#install"]').addEventListener('click', () => {
      show(pages.length - 1)
    })
  }

  // The final thread passes in front of some letters and behind others.
  // Each cubic keeps its endpoints as it unwinds into three parallel strands.
  const knot = [
    [0, 40],
    [57, 40],
    [76, 61],
    [126, 61],
    [174, 61],
    [172, 2],
    [142, 2],
    [115, 2],
    [109, 78],
    [82, 78],
    [52, 78],
    [50, 19],
    [98, 19],
    [148, 19],
    [167, 40],
    [224, 40],
  ]
  function initFinale() {
    const footer = document.querySelector('.end')
    const art = footer.querySelector('.end-art')
    const string = footer.querySelector('#string')
    const trigger = footer.querySelector('.play-thread')
    const contours = string.querySelector('.contours')
    const cut = svg(svg(string, 'defs'), 'clipPath', { id: 'weave' })
    for (const [x, width] of [
      [249, 128],
      [562, 321],
      [1085, 434],
    ])
      svg(cut, 'rect', { x, y: -200, width, height: 900 })
    const front = string.querySelector('.front-stroke')
    front.setAttribute('clip-path', 'url(#weave)')
    const threads = [-1, 0, 1].map((i) => {
      const id = 'fiber-' + (i + 1)
      const group = svg(string.querySelector('.back-stroke'), 'path', { id })
      svg(front, 'use', { href: '#' + id })
      return group
    })
    for (let i = 0; i < 26; i++) {
      const y = i * 6
      svg(contours, 'path', {
        d:
          'M-400 ' +
          (114 + y) +
          ' C48 ' +
          (496 - y) +
          ' 179 ' +
          (154 - y) +
          ' 464 ' +
          (263 - y * 0.49) +
          ' S1014 ' +
          (544 - y * 1.7) +
          ' 1728 ' +
          (30 + y),
      })
    }
    let loose = 0,
      target = 0,
      velocity = 0
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      vx = 0,
      vy = 0,
      frame = 0,
      last = 0
    let drag = null
    function paint() {
      const center = 655 + x
      const mid = 210 + y
      threads.forEach((thread, index) => {
        const lane = (index - 1) * loose
        const left = center - 165
        const right = center + 165
        const baseline = mid + lane * 26
        const points = knot.slice(1).map(([u, v], i) => {
          const px = left + 330 * (((1 - loose) * u) / 224 + (loose * (i + 1)) / 15)
          const py =
            baseline +
            (1 - loose) * (v - 40) * 1.8 +
            loose * (41 + lane * 9) * sin((tau * (i + 1)) / 15)
          return px.toFixed(2) + ',' + py.toFixed(2)
        })
        thread.setAttribute(
          'd',
          'M-370 ' +
            (342 + lane * 42) +
            ' C35 ' +
            (370 + lane * 44) +
            ' 165 ' +
            (33 + lane * 59) +
            ' 348 ' +
            (145 + lane * 24) +
            ' C395 ' +
            (173 + lane * 24) +
            ' ' +
            (left - 72) +
            ' ' +
            (baseline - 38 * loose) +
            ' ' +
            left +
            ' ' +
            baseline +
            ' C' +
            points.join(' ') +
            ' C' +
            (right + 124) +
            ' ' +
            (baseline + 59 * loose) +
            ' 937 ' +
            (397 + lane * 64) +
            ' 1163 ' +
            (249 + lane * 38) +
            ' S1530 ' +
            (44 + lane * 14) +
            ' 1770 ' +
            (154 + lane * 35)
        )
        thread.setAttribute('stroke-width', Math.max(3, 14 - 9 * loose))
      })
      contours.setAttribute('transform', 'translate(0 ' + (y * 0.35 + loose * 14) + ')')
    }
    function tick(time) {
      const dt = clamp((time - last) / 16.67, 0.25, 1.7)
      last = time
      vx = (vx + (tx - x) * 0.098 * dt) * 0.71 ** dt
      vy = (vy + (ty - y) * 0.098 * dt) * 0.71 ** dt
      x += vx * dt
      y += vy * dt
      velocity = (velocity + (target - loose) * 0.046 * dt) * 0.75 ** dt
      loose += velocity * dt
      paint()
      const moving =
        Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > 0.04 ||
        Math.abs(velocity) + Math.abs(target - loose) > 0.0005
      frame = moving ? requestAnimationFrame(tick) : 0
    }
    function play() {
      if (reduced.matches) {
        if (frame) cancelAnimationFrame(frame)
        frame = x = y = tx = ty = vx = vy = velocity = 0
        loose = target
        paint()
      } else if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    function toggle() {
      target = 1 - target
      footer.classList.toggle('loose', Boolean(target))
      tx = ty = 0
      play()
    }
    function pull(e) {
      if (reduced.matches) return
      if (drag == null && e.pointerType !== 'mouse') return
      const box = art.getBoundingClientRect()
      const px = clamp((e.clientX - box.left) / box.width)
      const py = clamp((e.clientY - box.top) / box.height)
      tx = (px - 0.5) * (drag ? 260 : 100)
      ty = (py - 0.5) * (drag ? 246 : 116)
      play()
    }
    function release() {
      drag = null
      tx = ty = 0
      play()
    }
    trigger.addEventListener('click', toggle)
    art.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0) return
      drag = e.pointerId
      art.setPointerCapture(e.pointerId)
      pull(e)
    })
    art.addEventListener('pointermove', pull)
    art.addEventListener('pointerleave', () => {
      if (drag == null) release()
    })
    art.addEventListener('pointerup', (e) => {
      if (drag !== e.pointerId) return
      drag = null
      toggle()
    })
    art.addEventListener('pointercancel', release)
    reduced.addEventListener('change', release)
    paint()
    footer.classList.add('ready')
  }
  initAgents()
  initQuestions()
  initFinale()
})()

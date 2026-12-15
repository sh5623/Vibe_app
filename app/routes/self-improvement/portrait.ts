// Coordinates are in the unrotated 1150 × 540 portrait. Keep the same particles on every visit.
const { cos, sin, exp, sqrt, PI } = Math
function noise(seed: number) {
  let state = seed
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Horizontal sections of the face, from the crown down to the neck.
const outline = [
  [0, 0],
  [5, 47],
  [16, 80],
  [38, 112],
  [74, 137],
  [108, 144],
  [131, 142],
  [143, 144],
  [151, 139],
  [163, 136],
  [182, 145],
  [201, 157],
  [208, 157],
  [213, 151],
  [218, 137],
  [222, 130],
  [232, 131],
  [239, 138],
  [244, 139],
  [248, 132],
  [253, 136],
  [259, 135],
  [266, 128],
  [274, 124],
  [286, 125],
  [297, 127],
  [307, 123],
  [315, 111],
  [321, 78],
  [336, 53],
  [355, 44],
  [405, 49],
  [456, 73],
] as const

function profile(y: number) {
  let [a, x]: [number, number] = [0, 0]
  for (const [b, z] of outline) {
    if (y <= b) return b === a ? z : x + ((z - x) * (y - a)) / (b - a)
    a = b
    x = z
  }
  return x
}

function bell(x: number) {
  return exp(-x * x)
}

function dot(g: CanvasRenderingContext2D, x: number, y: number, opacity: number, size: number) {
  g.globalAlpha = Math.min(1, opacity)
  g.fillRect(x, y, size, size)
}

export function drawPortrait(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')
  if (!g) return
  const rand = noise(991)
  g.save()
  g.clearRect(0, 0, canvas.width, canvas.height)
  g.setTransform(2, 0, 0, 2, 1150, 496)
  g.rotate(-0.19)
  g.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 1850; i++) {
    g.fillStyle = rand() < 0.11 ? '#ffac63' : '#7cd2ff'
    dot(g, (rand() - 0.5) * 1030, (rand() - 0.5) * 510, rand() ** 3 * 0.62, rand() * 1.6)
  }

  // Project elliptical slices. The depth at each angle shapes the eye socket, nose and jaw.
  g.fillStyle = '#7cd2ff'
  for (let row = 0; row < 245; row++) {
    const y = 0.4 + row * 1.82
    const front = profile(y)
    const back =
      y < 230 ? -181 * sqrt(1 - ((y - 157) / 157) ** 2) : -181 + 121 / (1 + exp((258 - y) / 19))
    const mid = (front + back) / 2,
      radius = (front - back) / 2
    const eye = bell((y - 166) / 12),
      lip = bell((y - 248) / 7),
      nose = bell((y - 205) / 17),
      chin = bell((y - 309) / 16),
      temple = bell((y - 129) / 14)
    const phase = rand() * 2 * PI
    for (let k = 0; k < 333; k++) {
      const t = k / 332,
        angle = t * 3.07,
        depth = sin(angle)
      const cheek = bell((angle - 0.62) / 0.31),
        rim = bell((angle - 0.32) / 0.24)
      const surface =
        mid +
        cos(angle) * radius -
        19 * eye * cheek +
        9 * temple * cheek -
        24 * nose * (1 - bell(angle / 0.19)) * (1 - t) +
        13 * cheek * bell((y - 198) / 25) -
        9 * lip * rim +
        16 * depth
      const height =
        y -
        178 -
        18 * depth +
        11 * cheek * eye -
        8 * lip * rim +
        15 * cheek * chin +
        7 * sin(angle * 4 + y * 0.023) * depth
      // Let the back dissolve into the fibre trails.
      const spread = Math.max(0, t - 0.32) ** 2 * 1.39
      const scatter = (rand() - 0.5) * (2 + 40 * spread)
      const x =
        surface - 5 + scatter + spread * (22 * sin(y * 0.028 + 3 * angle) - 244 - 155 * sin(phase))
      const py =
        height + scatter + spread * (68 * sin(angle * 4 + phase) + 41 * cos(y * 0.045 + angle * 4))
      const light =
        (0.04 +
          0.18 * bell((angle - 0.36) / 0.31) +
          0.51 * bell(angle / 0.145) +
          0.27 * temple * cheek +
          0.24 * cheek * bell((y - 189) / 14) +
          0.17 * nose * rim +
          0.13 * lip +
          0.22 * chin * cheek +
          0.18 * bell((y - 60) / 45)) *
        (1 - 0.93 * eye * cheek)
      const fade = y > 329 ? Math.max(0, 1 - (y - 329) / 107) : 1
      const r = rand()
      dot(g, x, py, light * fade * (0.24 + r * r * 2.3) + 0.11 * rand() * (1 - t), 0.38 + r * 0.99)
    }
  }
  for (let i = 0; i < 155; i++) {
    const angle = rand() * 2 * PI,
      dy = (rand() - 0.5) * 254,
      tx = rand() * 89 - 54,
      ty = dy * 0.53 - 50
    const x0 = -490 + rand() * 310,
      y0 = dy * 1.4 - 21
    const warm = i % 7 === 0
    g.lineWidth = 0.15 + rand() * 0.7
    g.strokeStyle = warm ? '#ffaf65' : '#70cfff'
    g.fillStyle = '#ffac63'
    g.beginPath()
    for (let j = 0; j <= 90; j++) {
      const t = j / 90,
        x = x0 * (1 - t) + tx * t,
        y = y0 * (1 - t) + ty * t + (1 - t) * sin(t * 6 + angle) * 96 + sin(t * 5) * 42
      g.lineTo(x, y)
      if (warm && rand() < 0.019) dot(g, x, y, rand() * 0.86, rand() * 2.2)
    }
    g.globalAlpha = 0.025 + rand() * 0.19
    g.stroke()
  }
  g.fillStyle = '#7cd2ff'
  for (let n = 0; n < 330; n++) {
    const t = n / 330
    dot(
      g,
      78 + 46 * t + rand() * 2,
      -41 + 9 * sin(t * PI) + 7 * t + rand() * 2,
      0.34 * (1 - t),
      rand() * 1.6
    )
  }
  g.restore()
}

// Cache the branching sparks once. Only the small overlay changes during scrolling.
function spark(seed: number) {
  const image = document.createElement('canvas')
  image.width = 260
  image.height = 260
  const g = image.getContext('2d')
  if (!g) return image
  const rand = noise(seed)
  g.setTransform(2, 0, 0, 2, 130, 130)
  g.globalCompositeOperation = 'lighter'
  g.fillStyle = '#ffae57'
  g.strokeStyle = '#ffa04d'
  for (let i = 0; i < 40; i++) {
    let angle = (i * PI) / 20
    const length = 12 + rand() * 49
    g.beginPath()
    g.moveTo(0, 0)
    for (let r = 3; r < length; r += 3) {
      angle += (rand() - 0.5) * 0.35
      const x = cos(angle) * r,
        y = sin(angle) * r * 0.82
      g.lineTo(x, y)
      if (rand() < 0.12) dot(g, x, y, rand(), 1.6)
    }
    g.globalAlpha = 0.26 + rand() * 0.54
    g.lineWidth = 0.34 + rand() * 0.58
    g.stroke()
  }
  for (let j = 0; j < 700; j++) {
    const t = rand() * PI * 2,
      r = rand() ** 2 * 41
    dot(g, cos(t) * r, sin(t) * r, 0.8 - r / 53, rand() * 1.7)
  }
  return image
}

const points = [
  [-76, -47],
  [-8, -94],
  [53, -56],
  [102, -37],
] as const

export function createSignals(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')
  if (!g) return
  const nodes = points.map(([x, y], i) => ({ x, y, image: spark(32 + i) }))
  // Cropped from the portrait at (375, 28), aligned with its rotation.
  g.setTransform(2, 0, 0, 2, 400, 440)
  g.rotate(-0.19)
  g.globalCompositeOperation = 'lighter'
  g.strokeStyle = '#ffb455'
  g.lineWidth = 1.25
  return (progress: number) => {
    g.clearRect(-300, -300, 600, 600)
    for (const [i, { x, y, image }] of nodes.entries()) {
      const amount = Math.min(1, Math.max(0, progress + 1 - i))
      if (!amount) break
      // The first two observations stay separate until their common purpose is verified.
      const link = Math.min(1, progress - Math.max(1, i - 1))
      const start = nodes[i - 1]
      if (start && link > 0) {
        g.globalAlpha = link
        g.beginPath()
        g.moveTo(start.x, start.y)
        g.quadraticCurveTo(x - 43, y + 9, x, y)
        g.stroke()
      }
      const size = amount * (i === 3 ? 41 : 130)
      g.globalAlpha = amount
      g.drawImage(image, x - size / 2, y - size / 2, size, size)
    }
  }
}

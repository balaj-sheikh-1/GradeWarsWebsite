// A small canvas confetti show: a cannon in each bottom corner fires twice
// while a shower falls from the top. It stops itself once everything has landed.

const COLORS = ['#35ab66', '#1c7a48', '#f4f2e9', '#ffffff', '#bcc4bf', '#0b0d0c']
const GRAVITY = 520
const DRAG = 1.7

const between = (min, max) => min + Math.random() * (max - min)

function piece(x, y, vx, vy, delay) {
  const ribbon = Math.random() < 0.18
  return {
    x,
    y,
    vx,
    vy,
    delay,
    width: ribbon ? between(3, 5) : between(7, 12),
    height: ribbon ? between(18, 30) : between(5, 9),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    angle: between(0, Math.PI * 2),
    spin: between(-7, 7),
    flip: between(0, Math.PI * 2),
    flipSpeed: between(6, 13),
    sway: between(15, 55),
  }
}

function createPieces(width, height) {
  const pieces = []
  const perBurst = Math.round(Math.min(110, 45 + width / 18))
  // Launch speed scales with the screen so the burst reaches the headline.
  const power = Math.max(height, 520)
  const reach = Math.min(width, 1400)

  for (const delay of [0.15, 1.1]) {
    for (const side of [1, -1]) {
      const x = side === 1 ? -10 : width + 10
      for (let i = 0; i < perBurst; i++) {
        const vx = side * between(0.1, 1.3) * reach
        const vy = -between(1.2, 3) * power
        pieces.push(piece(x, height + 10, vx, vy, delay + between(0, 0.18)))
      }
    }
  }

  for (let i = 0; i < perBurst * 1.5; i++) {
    pieces.push(piece(between(0, width), -30, between(-60, 60), between(0, 120), between(0.3, 3.2)))
  }

  return pieces
}

export function startConfetti(canvas) {
  const context = canvas.getContext('2d')
  let width = 0
  let height = 0

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  resize()
  window.addEventListener('resize', resize)

  let pieces = createPieces(width, height)
  let previous = null
  let elapsed = 0
  let frame = requestAnimationFrame(draw)

  function draw(time) {
    // Long gaps (a hidden tab) are capped so pieces don't jump.
    const dt = previous === null ? 0 : Math.min((time - previous) / 1000, 0.05)
    previous = time
    elapsed += dt
    context.clearRect(0, 0, width, height)
    const slow = Math.exp(-DRAG * dt)

    pieces = pieces.filter((p) => {
      if (elapsed < p.delay) return true
      p.vx *= slow
      p.vy = (p.vy + GRAVITY * dt) * slow
      p.angle += p.spin * dt
      p.flip += p.flipSpeed * dt
      p.x += (p.vx + Math.sin(p.flip * 0.5) * p.sway) * dt
      p.y += p.vy * dt

      context.save()
      context.translate(p.x, p.y)
      context.rotate(p.angle)
      // Squashing the height makes each piece look like it is tumbling.
      context.scale(1, Math.cos(p.flip))
      context.fillStyle = p.color
      context.fillRect(-p.width / 2, -p.height / 2, p.width, p.height)
      context.restore()

      return p.vy < 0 || p.y < height + 40
    })

    if (pieces.length) frame = requestAnimationFrame(draw)
  }

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
  }
}

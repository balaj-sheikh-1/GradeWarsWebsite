// Canvas drawing for one tube of water. All sizes scale from the tube height.

const TAU = Math.PI * 2

function tubePath(ctx, top, width, height) {
  ctx.beginPath()
  ctx.roundRect(0, top, width, height, height * 0.3)
}

// A body of water from the left wall to a rippling front edge.
function waterPath(ctx, { top, height, front, surface }) {
  const bottom = top + height
  const step = 3

  ctx.beginPath()
  ctx.moveTo(0, bottom)
  for (let x = 0; x < front; x += step) ctx.lineTo(x, surface(x))
  ctx.lineTo(front, surface(front))
  // Rounded, wobbling nose where the water is pushing forward.
  for (let i = 1; i <= 8; i += 1) {
    const part = i / 8
    const y = surface(front) + (bottom - surface(front)) * part
    ctx.lineTo(front + surface.nose(part), y)
  }
  ctx.closePath()
}

function makeSurface({ top, height, front, time, offset, depth, swell, speed }) {
  // Subtracting time from x makes the waves travel from left to right.
  const surface = (x) => {
    const base = top + height * depth
    const wave =
      Math.sin((x / (height * 3.2)) * TAU - time * speed + offset) * 0.65 +
      Math.sin((x / (height * 1.35)) * TAU - time * speed * 1.7 + offset * 2) * 0.35
    // Water heaps up just behind the front.
    const crest = Math.exp(-(((front - x) / (height * 1.3)) ** 2)) * height * swell * 0.35
    return base + wave * height * swell - crest
  }
  surface.nose = (part) =>
    Math.sin(part * Math.PI) * height * 0.22 +
    Math.sin(part * 7 - time * 6 + offset) * height * 0.07
  return surface
}

function spawnDrop(drops, front, top, height, force) {
  drops.push({
    x: front - Math.random() * height * 0.5,
    y: top + height * (0.15 + Math.random() * 0.4),
    // Thrown both back into the tube and forward over the end.
    vx: (Math.random() - 0.45) * height * 5.5 * force,
    vy: -(2.6 + Math.random() * 4.9) * height * force,
    radius: height * (0.07 + Math.random() * 0.12),
  })
}

// Water that has hit the end of the tube, rising over the rim and pouring down
// the outside. `pour` grows from 0 to 1 as the spill develops.
function drawOverflow(ctx, { time, top, width, height, colors, pour }) {
  const wobble = Math.sin(time * 9) * height * 0.06
  const ripple = Math.sin(time * 13 + 1) * height * 0.05
  const start = width - height * 2.4
  const crest = top - height * 0.38 * pour
  const outer = width + height * (0.2 + 0.45 * pour)
  const tip = top + height * (0.7 + 0.95 * pour)

  ctx.beginPath()
  ctx.moveTo(start, top + height * 0.38)
  // Swell that heaps up above the rim
  ctx.bezierCurveTo(
    width - height * 1.4, top + height * 0.3,
    width - height * 1.1, crest + wobble,
    width - height * 0.2, crest - wobble,
  )
  // Outer face of the falling water, ending in a rounded tip
  ctx.bezierCurveTo(
    outer, crest,
    outer + height * 0.12 + ripple, top + height * 0.4,
    outer - ripple, tip,
  )
  ctx.quadraticCurveTo(outer - height * 0.2, tip + height * 0.36, width + height * 0.1 + wobble, tip)
  // Inner face, back up against the end of the tube
  ctx.bezierCurveTo(
    width + height * 0.2 - ripple, top + height * 0.9,
    width + height * 0.16, top + height * 0.4,
    width - height * 0.25, top + height * 0.45,
  )
  ctx.quadraticCurveTo(width - height * 1.2, top + height * 0.8, start, top + height * 0.38)
  ctx.fillStyle = colors.water
  ctx.fill()

  // Foam running over the lip and down the stream
  ctx.save()
  ctx.strokeStyle = colors.foam
  ctx.lineCap = 'round'
  ctx.lineWidth = Math.max(1.5, height * 0.09)
  ctx.setLineDash([height * 0.55, height * 0.35])
  ctx.lineDashOffset = -time * height * 5
  ctx.globalAlpha = 0.85
  ctx.beginPath()
  ctx.moveTo(width - height * 1.3, top + height * 0.12)
  ctx.bezierCurveTo(
    width - height * 0.5, crest + height * 0.12,
    outer - height * 0.16, top,
    outer - height * 0.18 - ripple, tip,
  )
  ctx.stroke()
  ctx.restore()

  // Drips breaking off the bottom of the stream
  ctx.fillStyle = colors.water
  for (let i = 0; i < 3; i += 1) {
    const fall = (time * 1.5 + i / 3) % 1
    ctx.globalAlpha = pour * (1 - fall * 0.7)
    ctx.beginPath()
    ctx.ellipse(
      width + height * (0.34 + i * 0.12),
      tip + height * (0.15 + fall * fall),
      height * 0.1 * (1 - fall * 0.4),
      height * (0.13 + fall * 0.1),
      0,
      0,
      TAU,
    )
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

// Only called once the water has reached the end of the tube.
function drawSplash(ctx, { state, step, time, front, top, height, colors }) {
  if (!state.burst) {
    state.burst = true
    for (let i = 0; i < 36; i += 1) spawnDrop(state.drops, front, top, height, 1)
  }

  // The rate swells and eases so the splashing comes in surges.
  state.spawn += step * (30 + 34 * Math.max(0, Math.sin(time * 2.4)))
  while (state.spawn >= 1) {
    spawnDrop(state.drops, front, top, height, 0.9)
    state.spawn -= 1
  }

  // Tongues of water leaping where it hits the end.
  ctx.fillStyle = colors.water
  for (let i = 0; i < 3; i += 1) {
    const lift = height * (0.45 + 0.55 * Math.abs(Math.sin(time * (3.1 + i) + i * 2)))
    const base = front - height * (0.9 - i * 0.42)
    ctx.beginPath()
    ctx.moveTo(base - height * 0.35, top + height * 0.2)
    ctx.quadraticCurveTo(base, top - lift * 0.2, base + height * (0.1 + i * 0.18), top - lift)
    ctx.quadraticCurveTo(base + height * 0.2, top - height * 0.2, base + height * 0.4, top + height * 0.2)
    ctx.fill()
  }

  const gravity = height * 19
  state.drops = state.drops.filter((drop) => drop.y < top + height * 2.6 || drop.vy < 0)

  state.drops.forEach((drop, index) => {
    drop.vy += gravity * step
    drop.x += drop.vx * step
    drop.y += drop.vy * step

    // Stretch each droplet along the direction it is flying.
    const speed = Math.hypot(drop.vx, drop.vy)
    const stretch = 1 + Math.min(speed / (height * 14), 0.9)
    ctx.fillStyle = index % 3 === 0 ? colors.foam : colors.water
    ctx.beginPath()
    ctx.ellipse(
      drop.x,
      drop.y,
      drop.radius * stretch,
      drop.radius,
      Math.atan2(drop.vy, drop.vx),
      0,
      TAU,
    )
    ctx.fill()
  })
}

export function drawWater(ctx, options) {
  const { canvasWidth, canvasHeight, top, width, height, colors } = options
  const { time, step, state, progress, level, leader, animated, seed } = options
  const splash = leader && animated

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)

  // Empty tube
  tubePath(ctx, top, width, height)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)'
  ctx.fill()

  if (level > 0 && progress > 0) {
    const eased = 1 - (1 - progress) ** 3
    const target = Math.max(width * level, height * 0.5)
    const front = target * eased
    // Choppier while rushing in, then settles. The leader stays lively.
    const swell = 0.11 + (1 - progress) * 0.1 + (splash ? 0.03 : 0)
    const speed = 4.2 + (1 - progress) * 4
    const shared = { top, height, front, time, speed }

    ctx.save()
    tubePath(ctx, top, width, height)
    ctx.clip()

    // Back wave, darker, slightly out of step with the front one.
    const back = makeSurface({ ...shared, offset: seed + 2.4, depth: 0.2, swell, speed: speed * 0.7 })
    waterPath(ctx, { top, height, front, surface: back })
    ctx.fillStyle = colors.deep
    ctx.fill()

    const surface = makeSurface({ ...shared, offset: seed, depth: 0.3, swell })
    waterPath(ctx, { top, height, front, surface })
    ctx.fillStyle = colors.water
    ctx.fill()

    // Current: streaks and bubbles carried toward the front.
    ctx.save()
    ctx.clip()
    ctx.strokeStyle = colors.foam
    ctx.fillStyle = colors.foam
    ctx.lineCap = 'round'
    const spacing = height * 3.4
    const count = Math.ceil(front / spacing) + 1
    for (let i = 0; i < count; i += 1) {
      const drift = (i * spacing + time * height * (2.4 + (i % 3) * 0.5) + seed * 40) % (count * spacing)
      const y = top + height * (0.52 + ((i * 37) % 38) / 100)
      ctx.globalAlpha = 0.28
      ctx.lineWidth = Math.max(1, height * 0.07)
      ctx.beginPath()
      ctx.moveTo(drift, y)
      ctx.quadraticCurveTo(drift + height * 0.55, y - height * 0.11, drift + height * 1.15, y)
      ctx.stroke()
      ctx.globalAlpha = 0.5
      ctx.beginPath()
      ctx.arc(drift + height * 2.1, y - height * 0.08, height * 0.055, 0, TAU)
      ctx.fill()
    }
    ctx.restore()

    // Bright line along the surface
    ctx.beginPath()
    for (let x = 0; x < front; x += 3) ctx.lineTo(x, surface(x) + 1)
    ctx.strokeStyle = colors.foam
    ctx.globalAlpha = 0.75
    ctx.lineWidth = Math.max(1.5, height * 0.07)
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.restore()
  }

  // Tube outline sits on top of the water inside it
  tubePath(ctx, top, width, height)
  ctx.strokeStyle = 'rgba(211, 217, 213, 0.55)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  // The leader's water spills out over the outline once it reaches the end.
  if (leader && level > 0 && progress > 0.9) {
    state.pour = animated ? Math.min(1, state.pour + step * 1.4) : 1
    drawOverflow(ctx, { ...options, pour: state.pour })
    if (splash) drawSplash(ctx, { ...options, front: width })
  }
}

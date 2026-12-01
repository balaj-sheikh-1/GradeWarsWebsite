import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { drawWater } from '../lib/water.js'

export default function LiquidBar({ share, delay, duration, isLeader, seed }) {
  const tubeRef = useRef(null)
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const tube = tubeRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const styles = getComputedStyle(tube)
    const colors = {
      water: styles.getPropertyValue('--water').trim(),
      deep: styles.getPropertyValue('--water-deep').trim(),
      foam: styles.getPropertyValue('--water-foam').trim(),
    }
    const state = { drops: [], spawn: 0, burst: false, pour: 0 }
    let size
    let frame
    let start
    let previous

    const draw = (time, elapsed, step) => {
      const progress = reduceMotion ? 1 : Math.min(1, Math.max(0, (elapsed - delay) / duration))
      drawWater(ctx, {
        ...size,
        colors,
        state,
        time,
        step,
        progress,
        level: share,
        leader: isLeader,
        animated: !reduceMotion,
        seed,
      })
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      size = {
        canvasWidth: canvas.clientWidth,
        canvasHeight: canvas.clientHeight,
        top: -canvas.offsetTop,
        width: tube.clientWidth,
        height: tube.clientHeight,
      }
      state.drops = []
      if (reduceMotion) draw(0, 0, 0)
    }

    const tick = (now) => {
      start ??= now
      const step = Math.min((now - (previous ?? now)) / 1000, 0.05)
      previous = now
      draw(now / 1000, (now - start) / 1000, step)
      frame = requestAnimationFrame(tick)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(tube)
    if (!reduceMotion) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [share, delay, duration, isLeader, seed, reduceMotion])

  return (
    <div className="tube" ref={tubeRef} aria-hidden="true">
      <canvas className="tube__water" ref={canvasRef} />
    </div>
  )
}

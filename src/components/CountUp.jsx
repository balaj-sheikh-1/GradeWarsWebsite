import { useEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'motion/react'

// Points can include halves, so round to the nearest 0.5.
const format = (value) => (Math.round(value * 2) / 2).toLocaleString('en-US')

export default function CountUp({ value, delay, duration }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (reduceMotion) {
      node.textContent = format(value)
      return undefined
    }

    node.textContent = format(0)
    const controls = animate(0, value, {
      delay,
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = format(latest)
      },
    })
    return () => controls.stop()
  }, [value, delay, duration, reduceMotion])

  // The animated digits are hidden from screen readers, which get the final total.
  return (
    <>
      <span ref={ref} aria-hidden="true">
        {format(0)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </>
  )
}

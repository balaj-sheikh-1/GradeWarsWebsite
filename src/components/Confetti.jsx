import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { startConfetti } from '../lib/confetti.js'

// Covers the whole window without blocking taps or clicks.
export default function Confetti() {
  const canvasRef = useRef(null)

  useEffect(() => startConfetti(canvasRef.current), [])

  return createPortal(
    <canvas className="confetti" ref={canvasRef} aria-hidden="true" />,
    document.body,
  )
}

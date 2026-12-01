import { useEffect, useState } from 'react'

// While developing, add ?now=2026-12-08T12:00:00 to the address to preview how
// the site looks at another time. This is removed from the live site.
const preview = import.meta.env.DEV
  ? new URLSearchParams(window.location.search).get('now')
  : null
const offset = preview ? new Date(preview).getTime() - Date.now() || 0 : 0

const currentSecond = () => Math.floor((Date.now() + offset) / 1000) * 1000

// The current time, updated each second. It is read from the clock every tick,
// so it never drifts after the device sleeps.
export default function useNow() {
  const [now, setNow] = useState(currentSecond)

  useEffect(() => {
    const id = setInterval(() => setNow(currentSecond()), 250)
    return () => clearInterval(id)
  }, [])

  return now
}

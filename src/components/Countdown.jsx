import { useEffect, useState } from 'react'

function timeLeft(target) {
  const total = Math.max(0, Math.ceil((target - Date.now()) / 1000))
  return {
    total,
    units: [
      ['Days', Math.floor(total / 86400)],
      ['Hours', Math.floor(total / 3600) % 24],
      ['Mins', Math.floor(total / 60) % 60],
      ['Secs', total % 60],
    ],
  }
}

export default function Countdown({ to }) {
  // No timezone in the string, so it means local time on the viewer's device.
  const target = new Date(to).getTime()
  const [left, setLeft] = useState(() => timeLeft(target))

  useEffect(() => {
    // Recalculated from the clock each tick, so it never drifts after the tab sleeps.
    const id = setInterval(() => setLeft(timeLeft(target)), 250)
    return () => clearInterval(id)
  }, [target])

  const endDay = new Date(target).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  if (left.total === 0) {
    return <p className="countdown countdown--done">Time&rsquo;s up!</p>
  }

  return (
    <div className="countdown">
      <p className="countdown__label">Time left until {endDay.replace(/,/, '')}</p>
      <div className="countdown__clock" role="timer">
        {left.units.map(([label, value]) => (
          <div className="countdown__unit" key={label}>
            {/* The key changes with the value, which replays the flip animation. */}
            <span className="countdown__tile" key={value}>
              {String(value).padStart(2, '0')}
            </span>
            <span className="countdown__name">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

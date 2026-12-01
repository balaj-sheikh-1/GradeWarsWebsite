export default function Countdown({ to, now, label }) {
  const total = Math.max(0, Math.ceil((to - now) / 1000))
  const units = [
    ['Days', Math.floor(total / 86400)],
    ['Hours', Math.floor(total / 3600) % 24],
    ['Mins', Math.floor(total / 60) % 60],
    ['Secs', total % 60],
  ]

  return (
    <div className="countdown">
      <p className="countdown__label">{label}</p>
      <div className="countdown__clock" role="timer">
        {units.map(([name, value]) => (
          <div className="countdown__unit" key={name}>
            {/* The key changes with the value, which replays the flip animation. */}
            <span className="countdown__tile" key={value}>
              {String(value).padStart(2, '0')}
            </span>
            <span className="countdown__name">{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

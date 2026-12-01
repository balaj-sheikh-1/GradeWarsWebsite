// Each team's hanging banner. `tilt` is in degrees: negative leans left.
const BANNERS = {
  'Grade 9s': { icon: 'cap', tilt: -22, cloth: '#eeece2', ink: '#14663c', trim: '#14663c' },
  'Grade 10s': { icon: 'cap', tilt: -22, cloth: '#1c7a48', ink: '#f4f2e9', trim: '#f4f2e9' },
  'Grade 11s': { icon: 'cap', tilt: 0, cloth: '#b8bfbb', ink: '#111412', trim: '#111412' },
  'Grade 12s': { icon: 'cap', tilt: 22, cloth: '#111412', ink: '#d3d9d5', trim: '#d3d9d5' },
  Teachers: { icon: 'apple', tilt: 0, cloth: '#0d3b26', ink: '#f4f2e9', trim: '#b8bfbb' },
}

// Used if a team is renamed in points.json.
const FALLBACK = { icon: 'cap', tilt: 0, cloth: '#b8bfbb', ink: '#111412', trim: '#111412' }

function GradCap({ ink }) {
  return (
    <g fill={ink}>
      {/* flat top board */}
      <path d="M32 15 58 26 32 37 6 26Z" />
      {/* skull cap underneath */}
      <path d="M18 34.500 32 40.500 46 34.500V46C42 50 37 51.500 32 51.500S22 50 18 46Z" />
      {/* tassel cord, knot and fringe */}
      <path d="M32 26 52 29.500V44" fill="none" stroke={ink} strokeWidth="2.200" />
      <circle cx="32" cy="26" r="2.600" />
      <path d="M50.200 42H53.800L56 53H48Z" />
    </g>
  )
}

function Apple({ ink }) {
  return (
    <g fill={ink}>
      <path d="M32 25C27 20 15 21 15 34C15 45 23 54 28 54C30 54 30.500 53 32 53S34 54 36 54C41 54 49 45 49 34C49 21 37 20 32 25Z" />
      <path d="M31 23C31 18 32 15 35 12L37.500 13.500C35 16 34 19 34 23Z" />
      <path d="M36 18C38 12 44 11 48 13C46 18 41 20 36 18Z" />
    </g>
  )
}

export default function TeamBanner({ name }) {
  const { icon, tilt, cloth, ink, trim } = BANNERS[name] ?? FALLBACK

  return (
    <svg className="banner" viewBox="0 0 64 84" aria-hidden="true">
      {/* swallowtail cloth with a stitched border */}
      <path d="M5 7H59V81L32 68 5 81Z" fill={cloth} />
      <path
        d="M9 11H55V74.500L32 63.500 9 74.500Z"
        fill="none"
        stroke={trim}
        strokeWidth="1.200"
        strokeDasharray="3 2.200"
      />
      {/* hanging rod */}
      <rect x="1" y="3" width="62" height="5" rx="2.500" fill="#c9cfcb" />
      <g transform={`translate(32 36) rotate(${tilt}) scale(0.78) translate(-32 -34)`}>
        {icon === 'apple' ? <Apple ink={ink} /> : <GradCap ink={ink} />}
      </g>
    </svg>
  )
}

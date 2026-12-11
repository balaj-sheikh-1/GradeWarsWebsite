import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import Confetti from './Confetti.jsx'
import Crown from './Crown.jsx'
import TeamBanner from './TeamBanner.jsx'

const spring = (delay, stiffness = 260, damping = 16) => ({
  type: 'spring',
  stiffness,
  damping,
  delay,
})

// The celebration shown on an activity's page once it has a champion.
export default function Victory({ event }) {
  const [round, setRound] = useState(0)
  const calm = useReducedMotion()
  // A tie has several champions: `champion` is then a list of team names.
  const teams = [event.champion].flat()
  const tied = teams.length > 1

  return (
    <section className={`victory${tied ? ' victory--tied' : ''}`} aria-labelledby="victory-team">
      {!calm && <Confetti key={round} />}

      <m.div
        className="victory__prize"
        initial={{ opacity: 0, y: -90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring(0.15, 170, 11)}
      >
        <m.div
          initial={{ opacity: 0, y: -40, rotate: -25 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={spring(0.75, 300, 12)}
        >
          <Crown />
        </m.div>
        <div className="victory__banners">
          {teams.map((team) => (
            <div className="victory__banner" key={team}>
              <TeamBanner name={team} />
            </div>
          ))}
        </div>
      </m.div>

      <m.p
        className="victory__cheer"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.35 }}
      >
        Congratulations
      </m.p>

      <h2 className="victory__team" id="victory-team">
        <span className="sr-only">{teams.join(', ')}</span>
        {/* Letters drop in one at a time, one team per line */}
        {teams.map((team, row) => (
          <span className="victory__line" aria-hidden="true" key={team}>
            {[...team].map((letter, index) => (
              <m.span
                className="victory__letter"
                key={index}
                initial={{ opacity: 0, y: -50, scale: 1.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={spring(0.5 + row * 0.4 + index * 0.06, 420, 17)}
              >
                {letter === ' ' ? ' ' : letter}
              </m.span>
            ))}
          </span>
        ))}
      </h2>

      <m.p
        className="victory__title"
        initial={{ opacity: 0, scale: 0.6, rotate: -2.5 }}
        animate={{ opacity: 1, scale: 1, rotate: -2.5 }}
        transition={spring(1.15)}
      >
        {event.name} {tied ? 'co-champions' : 'champions'}
      </m.p>

      {!calm && (
        <button className="victory__again" type="button" onClick={() => setRound(round + 1)}>
          More confetti
        </button>
      )}
    </section>
  )
}

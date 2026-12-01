import * as m from 'motion/react-m'
import { useReducedMotion } from 'motion/react'
import CountUp from './CountUp.jsx'
import Crown from './Crown.jsx'

const GROW_SECONDS = 1.4

export default function TeamBar({ team, place, delay, isLeader, isTied }) {
  const reduceMotion = useReducedMotion()
  const width = `${team.share * 100}%`

  return (
    <m.li
      className={`team team--place-${place}${isLeader ? ' team--leader' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
    >
      <div className="team__rank">
        {isLeader && (
          <m.span
            className="team__crown"
            initial={{ opacity: 0, y: -28, scale: 1.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: delay + GROW_SECONDS * 0.7,
              type: 'spring',
              stiffness: 260,
              damping: 14,
            }}
          >
            <Crown />
          </m.span>
        )}
        <span>
          <span className="sr-only">Rank </span>
          {/* Nobody is ranked until at least one team has points. */}
          {place === 'even' ? '–' : team.rank}
        </span>
      </div>

      <div className="team__body">
        <div className="team__labels">
          <h2 className="team__name">{team.name}</h2>
          {isLeader && (
            <span className="team__badge">{isTied ? 'Tied for the lead' : 'In the lead'}</span>
          )}
          <p className="team__points">
            <CountUp value={team.points} delay={delay} duration={GROW_SECONDS} />
            <span className="team__unit"> pts</span>
          </p>
        </div>

        <div className="team__track" aria-hidden="true">
          {team.points > 0 && (
            <m.div
              className="team__fill"
              initial={{ width: reduceMotion ? width : '0%' }}
              animate={{ width }}
              transition={{ delay, duration: GROW_SECONDS, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
        </div>
      </div>
    </m.li>
  )
}

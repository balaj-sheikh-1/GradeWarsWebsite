import * as m from 'motion/react-m'
import CountUp from './CountUp.jsx'
import Crown from './Crown.jsx'
import LiquidBar from './LiquidBar.jsx'
import TeamBanner from './TeamBanner.jsx'

const FILL_SECONDS = 2.2

const SUFFIXES = { 1: 'st', 2: 'nd', 3: 'rd' }

export default function TeamBar({ team, place, delay, seed, isLeader, isTied }) {
  return (
    <m.li
      className={`team team--place-${place}${isLeader ? ' team--leader' : ''}`}
      initial={{ opacity: 0, x: -32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.45, ease: 'easeOut' }}
    >
      <div className="team__rank">
        {isLeader && (
          <m.span
            className="team__crown"
            initial={{ opacity: 0, y: -28, scale: 1.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: delay + FILL_SECONDS * 0.7,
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
          {place === 'even' ? (
            '–'
          ) : (
            <>
              {team.rank}
              <span className="team__suffix">{SUFFIXES[team.rank] ?? 'th'}</span>
            </>
          )}
        </span>
      </div>

      <TeamBanner name={team.name} />

      <div className="team__body">
        <div className="team__labels">
          <h2 className="team__name">{team.name}</h2>
          {isLeader && (
            <span className="team__tag">{isTied ? 'Tied for the lead' : 'In the lead'}</span>
          )}
        </div>

        <LiquidBar
          share={team.share}
          delay={delay}
          duration={FILL_SECONDS}
          isLeader={isLeader}
          seed={seed}
        />
      </div>

      <p className="team__points">
        <CountUp value={team.points} delay={delay} duration={FILL_SECONDS} />
        <span className="team__unit"> pts</span>
      </p>
    </m.li>
  )
}

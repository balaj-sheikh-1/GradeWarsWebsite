import { domAnimation, LazyMotion, MotionConfig, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import Countdown from './components/Countdown.jsx'
import TeamBar from './components/TeamBar.jsx'
import { rankTeams } from './lib/rankTeams.js'
import data from './data/points.json'

const teams = rankTeams(data.teams)
const hasScores = teams.some((team) => team.points > 0)
const leaderCount = hasScores ? teams.filter((team) => team.rank === 1).length : 0

// Teams are revealed from last place to first, so the leader lands last.
const REVEAL_STEP = 0.35
const REVEAL_START = 0.3

// Parsed as a local date so it never shows the previous day.
const [year, month, day] = data.lastUpdated.split('-').map(Number)
const lastUpdated = new Date(year, month - 1, day).toLocaleDateString('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

function Board() {
  const reduceMotion = useReducedMotion()

  return (
    <ol className="board">
      {teams.map((team, index) => (
        <TeamBar
          key={team.name}
          team={team}
          // Row size follows rank, so tied teams look identical.
          place={hasScores ? Math.min(team.rank, 5) : 'even'}
          delay={reduceMotion ? 0 : REVEAL_START + (teams.length - 1 - index) * REVEAL_STEP}
          // Offsets each tube's waves so they don't move in lockstep.
          seed={index * 1.7}
          isLeader={hasScores && team.rank === 1}
          isTied={leaderCount > 1}
        />
      ))}
    </ol>
  )
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <main className="page">
          <m.header
            className="header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1 className="title">Grade Wars</h1>
            <p className="subtitle">Team standings</p>
          </m.header>

          <Countdown to={data.countdownTo} />

          <Board />

          <footer className="footer">
            Scores last updated <time dateTime={data.lastUpdated}>{lastUpdated}</time>
          </footer>
        </main>
      </MotionConfig>
    </LazyMotion>
  )
}

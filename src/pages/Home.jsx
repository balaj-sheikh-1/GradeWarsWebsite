import { useReducedMotion } from 'motion/react'
import EventStatus from '../components/EventStatus.jsx'
import TeamBar from '../components/TeamBar.jsx'
import { rankTeams } from '../lib/rankTeams.js'
import data from '../data/points.json'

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

export default function Home() {
  return (
    <main className="page">
      <h1 className="sr-only">Grade Wars team standings</h1>
      <EventStatus />
      <Board />
      <footer className="footer">
        Scores last updated <time dateTime={data.lastUpdated}>{lastUpdated}</time>
      </footer>
    </main>
  )
}

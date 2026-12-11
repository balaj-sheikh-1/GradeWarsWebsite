import * as m from 'motion/react-m'
import { Link } from 'react-router'
import ComingSoon from '../components/ComingSoon.jsx'
import Victory from '../components/Victory.jsx'
import { councils, events } from '../data/events.js'
import useNow from '../hooks/useNow.js'
import { getSchedule, getStatus } from '../lib/schedule.js'

function StatusTag({ event }) {
  const now = useNow()
  const status = getStatus(event, getSchedule(events, now), now)

  return <p className={`event__status${status === 'Happening today' ? ' is-live' : ''}`}>{status}</p>
}

function EventDetails({ event }) {
  return (
    <div className="event__sheet">
      <dl className="facts">
        <div>
          <dt>When</dt>
          <dd>
            {event.date}
            <span>{event.time}</span>
          </dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{event.place}</dd>
        </div>
      </dl>

      <section>
        <h2>What it is</h2>
        <p className="event__summary">{event.summary}</p>
      </section>

      <div className="event__columns">
        <section>
          <h2>{event.games.length > 1 ? 'The games' : 'The game'}</h2>
          {event.games.map((game) => (
            <div className="game" key={game.name}>
              <h3>{game.name}</h3>
              <p>{game.text}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Rules</h2>
          <ol className="rules">
            {event.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </section>
      </div>

      {event.winning && !event.champion && (
        <section className="event__winning">
          <h2>{event.slug === 'bead-battle' ? 'The finish' : 'Winning'}</h2>
          <p>{event.winning}</p>
        </section>
      )}

      {event.extra && (
        <section className="event__extra">
          <h2>{event.extra.name}</h2>
          <p className="event__extra-when">{event.extra.when}</p>
          <ol className="rules">
            {event.extra.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}

export default function EventPage({ event }) {
  const council = councils[event.council]
  const index = events.indexOf(event)
  const previous = events[index - 1]
  const following = events[index + 1]

  return (
    <main className="event">
      <m.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <header className="event__header">
          <div className="event__meta">
            <p className="event__kicker">{event.kicker}</p>
            <StatusTag event={event} />
          </div>
          <h1 className="event__title">{event.name}</h1>
          {council && (
            <p className="event__host">
              Run by <strong>{council.name}</strong>
              {council.fullName && ` (${council.fullName})`}
            </p>
          )}
        </header>

        {event.champion && <Victory event={event} />}

        {event.locked ? (
          <ComingSoon event={event} />
        ) : (
          event.summary && <EventDetails event={event} />
        )}

        <nav className="pager" aria-label="Other activities">
          {previous && (
            <Link to={`/events/${previous.slug}`}>
              <span>Previous</span>
              {previous.name}
            </Link>
          )}
          {following && (
            <Link className="pager__next" to={`/events/${following.slug}`}>
              <span>Next</span>
              {following.name}
            </Link>
          )}
        </nav>
      </m.div>
    </main>
  )
}

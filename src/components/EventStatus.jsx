import { Link } from 'react-router'
import Countdown from './Countdown.jsx'
import { events } from '../data/events.js'
import useNow from '../hooks/useNow.js'
import { getSchedule, isSingleDay } from '../lib/schedule.js'

// Locked activities have no confirmed time or place yet, so those are left out.
function describe(event, isCurrent) {
  if (isCurrent && !isSingleDay(event)) {
    const lastDay = new Date(event.end).toLocaleDateString('en-US', { weekday: 'long' })
    return `Runs until ${lastDay} after school`
  }
  const day = isCurrent ? 'Today' : event.shortDate
  const extra = event.locked ? ['Details coming soon'] : [event.time, event.place]
  return [day, ...extra].join(' · ')
}

function Slot({ label, event, isCurrent, also, countdown, now }) {
  return (
    <section className={`slot${isCurrent ? ' slot--current' : ''}`}>
      <div className="slot__text">
        <h2 className="slot__label">{label}</h2>
        {event ? (
          <>
            <Link className="slot__name" to={`/events/${event.slug}`} data-theme={event.theme}>
              {event.name}
            </Link>
            <p className="slot__detail">{describe(event, isCurrent)}</p>
          </>
        ) : (
          <p className="slot__empty">{isCurrent ? 'No activity right now' : 'No more activities'}</p>
        )}
        {also && (
          <p className="slot__also">
            All week: <Link to={`/events/${also.slug}`}>{also.name}</Link>
            {also.time && `, ${also.time.toLowerCase()}`}
          </p>
        )}
      </div>
      {countdown && <Countdown to={countdown.to} label={countdown.label} now={now} />}
    </section>
  )
}

// "Happening now" and "Up next", switching on their own as the dates pass.
export default function EventStatus() {
  const now = useNow()
  const { current, next, countdown, finished, sideNow, sideNext } = getSchedule(events, now)

  if (finished) {
    return <p className="status status--done">That&rsquo;s a wrap on Grade Wars!</p>
  }

  return (
    <div className="status">
      <Slot
        label="Happening now"
        event={current}
        isCurrent
        also={sideNow}
        countdown={countdown?.on === 'current' ? countdown : null}
        now={now}
      />
      <Slot
        label="Up next"
        event={next}
        also={sideNext}
        countdown={countdown?.on === 'next' ? countdown : null}
        now={now}
      />
    </div>
  )
}

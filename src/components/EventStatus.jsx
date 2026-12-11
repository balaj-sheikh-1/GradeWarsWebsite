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

function Slot({ label, event, isCurrent, countdown, now }) {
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
          <p className="slot__empty">{isCurrent ? 'No activity today' : 'No more activities'}</p>
        )}
      </div>
      {countdown && <Countdown to={countdown.to} label={countdown.label} now={now} />}
    </section>
  )
}

// "Happening today" and "Up next", switching on their own as the dates pass.
export default function EventStatus() {
  const now = useNow()
  const { current, next, countdown, finished } = getSchedule(events, now)

  if (finished) {
    return <p className="status status--done">That&rsquo;s a wrap on Grade Wars!</p>
  }

  return (
    <div className="status">
      <Slot
        label="Happening today"
        event={current}
        isCurrent
        countdown={countdown?.on === 'current' ? countdown : null}
        now={now}
      />
      <Slot
        label="Up next"
        event={next}
        countdown={countdown?.on === 'next' ? countdown : null}
        now={now}
      />
    </div>
  )
}

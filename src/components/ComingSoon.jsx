import Lock from './Lock.jsx'

const SEALED = ['Time and location', 'How to play', 'Rules']

// The preview card shown while an activity's details are still being finalized.
export default function ComingSoon({ event }) {
  return (
    <div className="event__sheet soon">
      <div className="soon__badge">
        <Lock className="soon__lock" />
        <h2>Coming soon</h2>
      </div>

      <p className="soon__teaser">{event.teaser}</p>
      <p className="soon__date">{event.date}</p>

      <ul className="soon__sealed">
        {SEALED.map((item) => (
          <li key={item}>
            <Lock />
            {item}
          </li>
        ))}
      </ul>

      <p className="soon__note">Full details will be posted once they&rsquo;re finalized.</p>
    </div>
  )
}

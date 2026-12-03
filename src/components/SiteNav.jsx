import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import Lock from './Lock.jsx'
import { events } from '../data/events.js'

export default function SiteNav() {
  const listRef = useRef(null)
  const { pathname } = useLocation()

  // On narrow screens the tabs scroll sideways, so keep the open one in view.
  useEffect(() => {
    const list = listRef.current
    const active = list.querySelector('[aria-current="page"]')
    if (!active) return
    const offset = active.getBoundingClientRect().left - list.getBoundingClientRect().left
    list.scrollLeft += offset - (list.clientWidth - active.offsetWidth) / 2
  }, [pathname])

  return (
    <header className="nav">
      <Link className="nav__brand" to="/">
        Grade Wars
      </Link>
      <nav aria-label="Pages">
        <ul className="nav__tabs" ref={listRef}>
          <li>
            <NavLink className="nav__tab" to="/" end>
              Standings
            </NavLink>
          </li>
          {events.map((event) => (
            <li key={event.slug}>
              <NavLink className="nav__tab" to={`/events/${event.slug}`}>
                {event.tab}
                {event.champion && <span className="nav__done">Completed</span>}
                {event.locked && (
                  <>
                    <Lock />
                    <span className="sr-only"> (coming soon)</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

import { useLayoutEffect } from 'react'
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import SiteNav from './components/SiteNav.jsx'
import EventPage from './pages/EventPage.jsx'
import Home from './pages/Home.jsx'
import { events } from './data/events.js'

export default function App() {
  const { pathname } = useLocation()
  const event = events.find((item) => pathname.replace(/\/$/, '') === `/events/${item.slug}`)
  const theme = event?.theme ?? 'gradewars'

  // The theme goes on <html> so the whole window takes the council's colors.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    const color = getComputedStyle(document.documentElement).getPropertyValue('--page-bg').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [theme])

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    document.title = event ? `${event.name} | Grade Wars` : 'Grade Wars | Team Standings'
  }, [pathname, event])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className={`app${event ? '' : ' app--home'}`}>
          <SiteNav />
          <Routes>
            <Route path="/" element={<Home />} />
            {events.map((item) => (
              <Route
                key={item.slug}
                path={`/events/${item.slug}`}
                element={<EventPage key={item.slug} event={item} />}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}

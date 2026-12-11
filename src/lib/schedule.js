// Works out what is on now and what comes next for a given moment.

const startOf = (event) => new Date(event.start).getTime()
const endOf = (event) => new Date(event.end).getTime()
const isLive = (event, now) => now >= startOf(event) && now < endOf(event)

export const isSingleDay = (event) => event.start.slice(0, 10) === event.end.slice(0, 10)

export function getSchedule(events, now) {
  const main = events.filter((event) => !event.sideEvent)
  const side = events.find((event) => event.sideEvent) ?? null

  // An activity with a champion is over, even if its day hasn't ended yet.
  const current = main.find((event) => !event.champion && isLive(event, now)) ?? null
  const next = main.find((event) => startOf(event) > now) ?? null
  const finished = events.every((event) => now >= endOf(event))

  // One countdown at a time: to the end of a multi-day event while it runs,
  // otherwise to the day of the next event when nothing is on.
  let countdown = null
  if (current && !isSingleDay(current)) {
    countdown = { on: 'current', to: endOf(current), label: 'Ends in' }
  } else if (!current && next) {
    countdown = { on: 'next', to: startOf(next), label: 'Event day in' }
  }

  return {
    current,
    next,
    countdown,
    finished,
    // The all-week event also counts as "up next" if it starts the same day.
    sideNext:
      side && next && startOf(side) > now && side.start.slice(0, 10) === next.start.slice(0, 10)
        ? side
        : null,
  }
}

export function getStatus(event, schedule, now) {
  if (event.champion) return 'Completed'
  if (now >= endOf(event)) return 'Finished'
  if (isLive(event, now)) return 'Happening today'
  if (event === schedule.next || event === schedule.sideNext) return 'Up next'
  return 'Coming up'
}

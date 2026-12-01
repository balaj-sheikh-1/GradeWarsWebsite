// Runs before every build so a typo in points.json fails the deploy
// (Vercel then keeps the last working version of the site online).
import { readFileSync } from 'node:fs'

const file = new URL('../src/data/points.json', import.meta.url)

function fail(message) {
  console.error(`\nProblem in src/data/points.json: ${message}\n`)
  process.exit(1)
}

let data
try {
  data = JSON.parse(readFileSync(file, 'utf8'))
} catch (error) {
  fail(`the file is not valid JSON. Check for a missing or extra comma or quote.\n${error.message}`)
}

if (!/^\d{4}-\d{2}-\d{2}$/.test(data.lastUpdated)) {
  fail('"lastUpdated" must look like "2026-11-30".')
}

if (
  !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(data.countdownTo) ||
  Number.isNaN(Date.parse(data.countdownTo))
) {
  fail('"countdownTo" must be a real date and time like "2026-12-03T00:00:00".')
}

if (!Array.isArray(data.teams) || data.teams.length === 0) {
  fail('"teams" must be a list with at least one team.')
}

const names = new Set()
for (const team of data.teams) {
  if (typeof team?.name !== 'string' || !team.name.trim()) {
    fail('every team needs a "name".')
  }
  if (names.has(team.name)) fail(`"${team.name}" is listed twice.`)
  names.add(team.name)

  if (!Number.isInteger(team.points) || team.points < 0) {
    fail(`points for "${team.name}" must be a whole number, 0 or higher, without quotes.`)
  }
}

console.log(`points.json looks good (${data.teams.length} teams).`)

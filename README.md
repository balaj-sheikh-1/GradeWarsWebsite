# Grade Wars

A leaderboard showing the points for the five Grade Wars teams (Grade 9s,
Grade 10s, Grade 11s, Grade 12s and Teachers), with a page for each activity.
Built with React and Vite.

## Activities and schedule

Activity details, dates and host councils are in
[`src/data/events.js`](src/data/events.js). Edit that file to change a room,
time or rule.

Activities marked `locked: true` show only a "Coming soon" preview card. To
open one, add its final `time`, `place`, `summary`, `games`, `rules` and
`winning` (use the Bead Battle entry as the example; `winning` can be `null`),
then remove `locked` and `teaser`. Pages do not unlock on their own, even on
the day of the activity. This repository is public, so only add details that
are final. Page colors for each council are in
[`src/themes.css`](src/themes.css).

When an activity is over, add `champion: 'Grade 10s'` (the winning team's name)
to it (a list like `['Grade 10s', 'Teachers']` for a tie). Its tab gets a "Completed" badge and its page congratulates the winners
with confetti. If it has no `summary`, the page shows only that celebration.

The "Happening today" and "Up next" panels switch on their own, using the clock
on the viewer's device. Each activity ends at 3:30 PM on its last day.
Countdowns run to the end of Bead Battle, or to the start of the next event
day when nothing is on. 5th Caller runs alongside the daily activities.

To preview another date while running locally, add it to the address, for
example `http://localhost:5173/?now=2026-12-08T12:00:00`. This does not work on
the live site.

## Updating the points

1. On GitHub, open [`src/data/points.json`](src/data/points.json).
2. Click the pencil icon (**Edit this file**).
3. Change the `points` numbers and set `lastUpdated` to today's date (`YYYY-MM-DD`).
4. Click **Commit changes** and commit directly to `main`.

Once the repository is connected to Vercel, the site redeploys automatically,
usually within a minute or two. Pages that are already open need a refresh to
show the new points.

The order, ranks, bar lengths and leader highlight are worked out
automatically. Tied teams share a rank. Points must be whole or half numbers, 0 or
higher, without quotes. If the file has a mistake, the Vercel build fails and
the previous version of the site stays online. The build log says what to fix.

## Running locally

Requires Node.js 24.

```bash
npm install
npm run dev       # local development server
npm run build     # check the points file and build into dist/
npm run preview   # preview the production build
npm run lint
```

## Deploying to Vercel

1. In Vercel, choose **Add New > Project** and import this repository.
2. Keep the detected settings (they come from [`vercel.json`](vercel.json)).
3. Click **Deploy**. No environment variables are needed.

# Grade Wars

A leaderboard showing the points for the five Grade Wars teams: Grade 9s,
Grade 10s, Grade 11s, Grade 12s and Teachers. Built with React and Vite.

## Updating the points

1. On GitHub, open [`src/data/points.json`](src/data/points.json).
2. Click the pencil icon (**Edit this file**).
3. Change the `points` numbers and set `lastUpdated` to today's date (`YYYY-MM-DD`).
4. Click **Commit changes** and commit directly to `main`.

Once the repository is connected to Vercel, the site redeploys automatically,
usually within a minute or two. Pages that are already open need a refresh to
show the new points.

The order, ranks, bar lengths and leader highlight are worked out
automatically. Tied teams share a rank. Points must be whole numbers, 0 or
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

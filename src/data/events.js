// Every activity page and the "now / next" switching come from this file.
//
// `start` and `end` use "YYYY-MM-DDTHH:MM:SS" in the viewer's local time.
// Single-day events start at midnight and end after school (3:30 PM).
// `theme` picks the page colors (see src/themes.css).
// `sideEvent: true` marks something that runs alongside the daily activities.
// `champion` is the winning team's name, added once an activity is over. It puts
// a "Completed" badge on the tab and a celebration on the activity's page.
// A finished activity with no `summary` shows only the celebration.
//
// `locked: true` shows a "Coming soon" preview card instead of the full page.
// This file and the live site are public, so add `time`, `place`, `summary`,
// `games`, `rules` and `winning` only once they are final, then remove
// `locked` and `teaser`. Use the Bead Battle entry as the example.

export const councils = {
  sac: { name: 'SAC' },
  mentors: { name: 'Mentors' },
  aca: { name: 'ACA', fullName: 'Agincourt Art Council' },
  aac: { name: 'AAC' },
  musica: { name: 'MUSICA', fullName: 'Agincourt Music Council' },
}

export const events = [
  {
    slug: 'bead-battle',
    name: 'Bead Battle',
    tab: 'Bead Battle',
    kicker: 'Lead-up activity',
    council: null,
    theme: 'gradewars',
    champion: 'Grade 10s',
    start: '2026-11-30T00:00:00',
    end: '2026-12-03T15:30:00',
    date: 'Monday, November 30 to Thursday, December 3',
    shortDate: 'Nov 30 – Dec 3',
    time: 'Mornings, lunch and after school',
    place: 'Around school',
    summary:
      'A school-wide duel for beads. Every student gets a beaded necklace and can win more by beating students from other grades at rock paper scissors.',
    games: [
      {
        name: 'Rock paper scissors duels',
        text: 'Challenge a student from another grade. The winner takes the loser’s necklace.',
      },
    ],
    rules: [
      'Challenge only students from other grades.',
      'If you lose, hand your necklace to the winner.',
      'Duels are allowed only in the morning, at lunch and after school.',
    ],
    winning: 'There may be a final duel between the people holding the most necklaces.',
  },
  {
    slug: 'gradehoot',
    name: 'GradeHoot',
    tab: 'GradeHoot',
    kicker: 'Day 1',
    council: 'mentors',
    theme: 'mentors',
    champion: 'Grade 12s',
    start: '2026-12-09T00:00:00',
    end: '2026-12-09T15:30:00',
    date: 'Wednesday, December 9',
    shortDate: 'Wed, Dec 9',
  },
  {
    slug: 'mini-blitz',
    name: 'Mini Blitz',
    tab: 'Mini Blitz',
    kicker: 'Day 2',
    council: 'sac',
    theme: 'sac',
    start: '2026-12-08T00:00:00',
    end: '2026-12-08T15:30:00',
    date: 'Tuesday, December 8',
    shortDate: 'Tue, Dec 8',
    locked: true,
    teaser: 'A run of quick on-stage challenges where the grades go head-to-head.',
  },
  {
    slug: 'pictionary',
    name: 'Pictionary',
    tab: 'Pictionary',
    kicker: 'Day 3',
    council: 'aca',
    theme: 'aca',
    start: '2026-12-10T00:00:00',
    end: '2026-12-10T15:30:00',
    date: 'Thursday, December 10',
    shortDate: 'Thu, Dec 10',
    locked: true,
    teaser: 'The grades face off in a drawing-and-guessing showdown.',
  },
  {
    slug: 'hungry-hippos',
    name: 'Human Hungry Hungry Hippos',
    tab: 'Hungry Hippos',
    kicker: 'Day 4',
    council: 'aac',
    theme: 'aac',
    start: '2026-12-11T00:00:00',
    end: '2026-12-11T15:30:00',
    date: 'Friday, December 11',
    shortDate: 'Fri, Dec 11',
    locked: true,
    teaser: 'The classic board game, brought to life with real players.',
  },
  {
    slug: 'fifth-caller',
    name: '5th Caller',
    tab: '5th Caller',
    kicker: 'All week',
    sideEvent: true,
    council: 'musica',
    theme: 'musica',
    start: '2026-12-08T00:00:00',
    end: '2026-12-11T15:30:00',
    date: 'Tuesday, December 8 to Friday, December 11',
    shortDate: 'Dec 8 – 11',
    locked: true,
    teaser: 'A name-that-song challenge running across the week.',
  },
]

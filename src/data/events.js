// Every activity page and the "now / next" switching come from this file.
//
// `start` and `end` use "YYYY-MM-DDTHH:MM:SS" in the viewer's local time.
// Single-day events start at midnight and end after school (3:30 PM).
// `theme` picks the page colors (see src/themes.css).
// `sideEvent: true` marks something that runs alongside the daily activities.
// `champion` is the winning team's name, added once an activity is over (use a
// list like ['Grade 10s', 'Teachers'] for a tie). It puts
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
    slug: 'pictionary',
    name: 'Pictionary',
    tab: 'Pictionary',
    kicker: 'Day 2',
    council: 'aca',
    theme: 'aca',
    champion: ['Grade 10s', 'Grade 12s', 'Teachers'],
    start: '2026-12-10T00:00:00',
    end: '2026-12-10T15:30:00',
    date: 'Thursday, December 10',
    shortDate: 'Thu, Dec 10',
    time: 'Lunch',
    place: 'Auditorium',
    summary:
      'One artist from each grade draws a secret prompt while their grade races to guess it.',
    games: [
      {
        name: 'Draw and guess',
        text: 'Each round, a representative from every grade goes to the front and draws on their grade’s large whiteboard.',
      },
    ],
    rules: [
      'Each representative gets a secret prompt to draw.',
      'Each grade guesses what its own representative is drawing.',
      'Raise your hand and wait for the host to call on your team before guessing.',
    ],
    winning: 'The first team to guess its prompt correctly wins a point for that round.',
  },
  {
    slug: 'hungry-hippos',
    name: 'Human Hungry Hungry Hippos',
    tab: 'Hungry Hippos',
    kicker: 'Day 3',
    council: 'aac',
    theme: 'aac',
    champion: ['Grade 10s', 'Grade 12s', 'Teachers'],
    start: '2026-12-11T00:00:00',
    end: '2026-12-11T15:30:00',
    date: 'Friday, December 11',
    shortDate: 'Fri, Dec 11',
    time: 'Time to be announced',
    place: 'Gym',
    summary: 'The board game, played life-size with partners, scooter boards and baskets.',
    games: [
      {
        name: 'Collect the balls',
        text: 'A pile of balls sits in the center. Partners work together to scoop up as many as they can.',
      },
    ],
    rules: [
      'One partner lies chest-down on a scooter board while the other holds their legs up.',
      'The player on the board uses a basket to collect balls.',
      'The standing partner moves them around.',
    ],
    winning: null,
  },
  {
    slug: 'mini-blitz',
    name: 'Mini Blitz',
    tab: 'Mini Blitz',
    kicker: 'Day 4',
    council: 'sac',
    theme: 'sac',
    start: '2026-12-14T00:00:00',
    end: '2026-12-14T15:30:00',
    date: 'Monday, December 14',
    shortDate: 'Mon, Dec 14',
    time: 'Lunch',
    place: 'Auditorium stage',
    summary:
      'Quick head-to-head challenges on stage, with players picked from the audience. SAC will MC and run the event.',
    games: [
      {
        name: 'Action and speed',
        text: 'Minute to Win It speed challenges and stacking competitions.',
      },
      {
        name: 'Trivia and music',
        text: 'Trivia questions, Finish the Lyric, Name That Song and Bang the Drum to the Beat.',
      },
    ],
    rules: [
      'Students are pulled from the audience at random to play on stage.',
      'Individuals or groups go head-to-head to be first to finish the challenge or answer correctly.',
      'Players may not interfere with other contestants.',
    ],
    winning:
      'Each challenge win earns points. The grade with the highest score at the end wins the event.',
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
    end: '2026-12-14T15:30:00',
    date: 'Every school day, Tuesday, December 8 to Monday, December 14',
    shortDate: 'Dec 8 – 14',
    time: 'End of period 2',
    place: 'In your period 2 class',
    summary:
      'A clip of a song plays at the end of period 2. Classes race to name it by phoning the office.',
    games: [
      {
        name: 'Name that clip',
        text: 'The clip could be a chorus, bridge, verse or another part of the song. The class that is the 5th to call with the correct song name and artist wins.',
      },
    ],
    rules: [
      'No devices may help with the answer, including Shazam and similar apps or sites.',
      'The whole class must agree on an answer, then tell the teacher.',
      'The teacher must make the call to the office.',
    ],
    winning:
      'Each win earns 5 points for the winning class’s entire grade. For example, if a grade 12 period 2 class wins, all of grade 12 gets the points.',
    extra: {
      name: 'Tiebreaker',
      when: 'If needed: Friday, December 11, at lunch in the auditorium',
      rules: [
        'A representative from each grade in the tiebreaker goes to the front of the stage.',
        'Whitney Houston’s version of “I Will Always Love You” (originally by Dolly Parton) is played.',
        'A representative who hits the drum right on the beat drop before the chorus earns their grade a final 10 points.',
      ],
    },
  },
]

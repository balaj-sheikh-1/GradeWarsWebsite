// Sorts teams from most to fewest points. Tied teams share a rank (1, 1, 3...).
export function rankTeams(teams) {
  const sorted = [...teams].sort((a, b) => b.points - a.points)
  const topScore = sorted[0]?.points ?? 0

  return sorted.map((team) => ({
    ...team,
    rank: sorted.findIndex((other) => other.points === team.points) + 1,
    // Bar length is proportional to the leader's score, measured from zero.
    share: topScore > 0 ? team.points / topScore : 0,
  }))
}

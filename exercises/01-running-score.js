// 1. Running Score
// The job: Add up the points from every round of a quiz night.
// Hint: What happens on the very first pass through the loop?

export function totalScore(rounds) {
  let total = 0;
  for (const points of rounds) {
    total += points;
    return total;
  }
}

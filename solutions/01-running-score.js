// The return was inside the loop, so the function stopped after the first round.
// With no rounds the loop never ran, and the function returned undefined.
export function totalScore(rounds) {
  let total = 0;
  for (const points of rounds) {
    total += points;
  }
  return total;
}

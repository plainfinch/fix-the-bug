// 4. Due Date
// The job: Work out when a borrowed book is due back.
// Hint: How many date objects exist while this runs?

export function dueDate(borrowed, days) {
  borrowed.setUTCDate(borrowed.getUTCDate() + days);
  return borrowed;
}

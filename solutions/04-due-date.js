// setUTCDate changes the date object itself, so the borrowed date moved too.
// Copy the date first, then change the copy.
export function dueDate(borrowed, days) {
  const due = new Date(borrowed);
  due.setUTCDate(due.getUTCDate() + days);
  return due;
}

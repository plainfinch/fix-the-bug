// 10. Split the Bill
// The job: Split a bill, in cents, so the shares add up to the total exactly.
// Hint: Add the three shares of 10000 back together. What do you get?

export function splitBill(cents, people) {
  const share = Math.round(cents / people);
  return Array(people).fill(share);
}

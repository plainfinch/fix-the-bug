// Rounding every share the same way loses or invents a cent. Round down, then
// hand the leftover cents to the first few people, one each.
export function splitBill(cents, people) {
  const share = Math.floor(cents / people);
  const leftover = cents % people;
  return Array.from({ length: people }, (_, i) => share + (i < leftover ? 1 : 0));
}

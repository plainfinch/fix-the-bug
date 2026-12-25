// || swaps out every falsy value, and 0 is falsy. A sold-out screening was
// reported as unknown. ?? only steps in for null and undefined.
export function seatsLabel(screening) {
  const seats = screening.seatsLeft ?? "unknown";
  return `Seats left: ${seats}`;
}

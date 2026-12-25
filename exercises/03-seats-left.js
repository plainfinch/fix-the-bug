// 3. Seats Left
// The job: Say how many seats a screening has left, or "unknown" when nobody has counted.
// Hint: Which values does || treat as missing?

export function seatsLabel(screening) {
  const seats = screening.seatsLeft || "unknown";
  return `Seats left: ${seats}`;
}

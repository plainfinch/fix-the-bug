// There were two bugs. sort() with no function compares values as text, so 102
// comes before 61. It also reorders the list you give it. toSorted() makes a copy.
export function fastestFirst(seconds) {
  return seconds.toSorted((a, b) => a - b);
}

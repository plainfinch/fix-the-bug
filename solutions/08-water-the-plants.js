// forEach ignores the promises its function returns, so the report was written
// before any plant was watered. A for...of loop waits for each one.
export async function waterAll(plants, water) {
  let done = 0;
  for (const plant of plants) {
    await water(plant);
    done += 1;
  }
  return `${done} watered`;
}

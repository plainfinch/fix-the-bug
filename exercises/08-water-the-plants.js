// 8. Water the Plants
// The job: Water every plant, then report how many are done.
// Hint: Does forEach wait for the function you give it?

export async function waterAll(plants, water) {
  let done = 0;
  plants.forEach(async (plant) => {
    await water(plant);
    done += 1;
  });
  return `${done} watered`;
}

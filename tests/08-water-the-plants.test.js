import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { waterAll } = await import(`../${folder}/08-water-the-plants.js`);

test("8. Water the Plants", async () => {
  const wet = [];
  const water = async (plant) => {
    await new Promise((resolve) => setTimeout(resolve, 5));
    wet.push(plant);
  };
  assert.equal(await waterAll(["fern", "basil", "mint"], water), "3 watered");
  assert.deepEqual(wet, ["fern", "basil", "mint"]);
});

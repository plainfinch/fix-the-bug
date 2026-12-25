import test from "node:test";
import assert from "node:assert/strict";

const folder = process.env.CHECK === "solutions" ? "solutions" : "exercises";
const { fastestFirst } = await import(`../${folder}/02-lap-times.js`);

test("2. Lap Times", () => {
  const laps = [102, 98, 9, 61];
  assert.deepEqual(fastestFirst(laps), [9, 61, 98, 102]);
  assert.deepEqual(laps, [102, 98, 9, 61], "the original list should not change");
});
